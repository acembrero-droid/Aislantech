(()=>{var Eg=Object.create;var dd=Object.defineProperty;var Ag=Object.getOwnPropertyDescriptor;var Tg=Object.getOwnPropertyNames;var wg=Object.getPrototypeOf,Cg=Object.prototype.hasOwnProperty;var Rg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Ig=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Tg(e))!Cg.call(n,s)&&s!==t&&dd(n,s,{get:()=>e[s],enumerable:!(i=Ag(e,s))||i.enumerable});return n};var Pg=(n,e,t)=>(t=n!=null?Eg(wg(n)):{},Ig(e||!n||!n.__esModule?dd(t,"default",{value:n,enumerable:!0}):t,n));var md=Rg((Dc,Oc)=>{(function(n,e){typeof Dc=="object"&&typeof Oc<"u"?Oc.exports=e():typeof define=="function"&&define.amd?define(e):(n=typeof globalThis<"u"?globalThis:n||self,n.polygonClipping=e())})(Dc,(function(){"use strict";function n(F,u){var h={label:0,sent:function(){if(A[0]&1)throw A[1];return A[1]},trys:[],ops:[]},b,R,A,U;return U={next:B(0),throw:B(1),return:B(2)},typeof Symbol=="function"&&(U[Symbol.iterator]=function(){return this}),U;function B(D){return function(ee){return O([D,ee])}}function O(D){if(b)throw new TypeError("Generator is already executing.");for(;h;)try{if(b=1,R&&(A=D[0]&2?R.return:D[0]?R.throw||((A=R.return)&&A.call(R),0):R.next)&&!(A=A.call(R,D[1])).done)return A;switch(R=0,A&&(D=[D[0]&2,A.value]),D[0]){case 0:case 1:A=D;break;case 4:return h.label++,{value:D[1],done:!1};case 5:h.label++,R=D[1],D=[0];continue;case 7:D=h.ops.pop(),h.trys.pop();continue;default:if(A=h.trys,!(A=A.length>0&&A[A.length-1])&&(D[0]===6||D[0]===2)){h=0;continue}if(D[0]===3&&(!A||D[1]>A[0]&&D[1]<A[3])){h.label=D[1];break}if(D[0]===6&&h.label<A[1]){h.label=A[1],A=D;break}if(A&&h.label<A[2]){h.label=A[2],h.ops.push(D);break}A[2]&&h.ops.pop(),h.trys.pop();continue}D=u.call(F,h)}catch(ee){D=[6,ee],R=0}finally{b=A=0}if(D[0]&5)throw D[1];return{value:D[0]?D[1]:void 0,done:!0}}}var e=(function(){function F(u,h){this.next=null,this.key=u,this.data=h,this.left=null,this.right=null}return F})();function t(F,u){return F>u?1:F<u?-1:0}function i(F,u,h){for(var b=new e(null,null),R=b,A=b;;){var U=h(F,u.key);if(U<0){if(u.left===null)break;if(h(F,u.left.key)<0){var B=u.left;if(u.left=B.right,B.right=u,u=B,u.left===null)break}A.left=u,A=u,u=u.left}else if(U>0){if(u.right===null)break;if(h(F,u.right.key)>0){var B=u.right;if(u.right=B.left,B.left=u,u=B,u.right===null)break}R.right=u,R=u,u=u.right}else break}return R.right=u.left,A.left=u.right,u.left=b.right,u.right=b.left,u}function s(F,u,h,b){var R=new e(F,u);if(h===null)return R.left=R.right=null,R;h=i(F,h,b);var A=b(F,h.key);return A<0?(R.left=h.left,R.right=h,h.left=null):A>=0&&(R.right=h.right,R.left=h,h.right=null),R}function r(F,u,h){var b=null,R=null;if(u){u=i(F,u,h);var A=h(u.key,F);A===0?(b=u.left,R=u.right):A<0?(R=u.right,u.right=null,b=u):(b=u.left,u.left=null,R=u)}return{left:b,right:R}}function a(F,u,h){return u===null?F:(F===null||(u=i(F.key,u,h),u.left=F),u)}function o(F,u,h,b,R){if(F){b(""+u+(h?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+R(F)+`
`);var A=u+(h?"    ":"\u2502   ");F.left&&o(F.left,A,!1,b,R),F.right&&o(F.right,A,!0,b,R)}}var l=(function(){function F(u){u===void 0&&(u=t),this._root=null,this._size=0,this._comparator=u}return F.prototype.insert=function(u,h){return this._size++,this._root=s(u,h,this._root,this._comparator)},F.prototype.add=function(u,h){var b=new e(u,h);this._root===null&&(b.left=b.right=null,this._size++,this._root=b);var R=this._comparator,A=i(u,this._root,R),U=R(u,A.key);return U===0?this._root=A:(U<0?(b.left=A.left,b.right=A,A.left=null):U>0&&(b.right=A.right,b.left=A,A.right=null),this._size++,this._root=b),this._root},F.prototype.remove=function(u){this._root=this._remove(u,this._root,this._comparator)},F.prototype._remove=function(u,h,b){var R;if(h===null)return null;h=i(u,h,b);var A=b(u,h.key);return A===0?(h.left===null?R=h.right:(R=i(u,h.left,b),R.right=h.right),this._size--,R):h},F.prototype.pop=function(){var u=this._root;if(u){for(;u.left;)u=u.left;return this._root=i(u.key,this._root,this._comparator),this._root=this._remove(u.key,this._root,this._comparator),{key:u.key,data:u.data}}return null},F.prototype.findStatic=function(u){for(var h=this._root,b=this._comparator;h;){var R=b(u,h.key);if(R===0)return h;R<0?h=h.left:h=h.right}return null},F.prototype.find=function(u){return this._root&&(this._root=i(u,this._root,this._comparator),this._comparator(u,this._root.key)!==0)?null:this._root},F.prototype.contains=function(u){for(var h=this._root,b=this._comparator;h;){var R=b(u,h.key);if(R===0)return!0;R<0?h=h.left:h=h.right}return!1},F.prototype.forEach=function(u,h){for(var b=this._root,R=[],A=!1;!A;)b!==null?(R.push(b),b=b.left):R.length!==0?(b=R.pop(),u.call(h,b),b=b.right):A=!0;return this},F.prototype.range=function(u,h,b,R){for(var A=[],U=this._comparator,B=this._root,O;A.length!==0||B;)if(B)A.push(B),B=B.left;else{if(B=A.pop(),O=U(B.key,h),O>0)break;if(U(B.key,u)>=0&&b.call(R,B))return this;B=B.right}return this},F.prototype.keys=function(){var u=[];return this.forEach(function(h){var b=h.key;return u.push(b)}),u},F.prototype.values=function(){var u=[];return this.forEach(function(h){var b=h.data;return u.push(b)}),u},F.prototype.min=function(){return this._root?this.minNode(this._root).key:null},F.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},F.prototype.minNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.left;)u=u.left;return u},F.prototype.maxNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.right;)u=u.right;return u},F.prototype.at=function(u){for(var h=this._root,b=!1,R=0,A=[];!b;)if(h)A.push(h),h=h.left;else if(A.length>0){if(h=A.pop(),R===u)return h;R++,h=h.right}else b=!0;return null},F.prototype.next=function(u){var h=this._root,b=null;if(u.right){for(b=u.right;b.left;)b=b.left;return b}for(var R=this._comparator;h;){var A=R(u.key,h.key);if(A===0)break;A<0?(b=h,h=h.left):h=h.right}return b},F.prototype.prev=function(u){var h=this._root,b=null;if(u.left!==null){for(b=u.left;b.right;)b=b.right;return b}for(var R=this._comparator;h;){var A=R(u.key,h.key);if(A===0)break;A<0?h=h.left:(b=h,h=h.right)}return b},F.prototype.clear=function(){return this._root=null,this._size=0,this},F.prototype.toList=function(){return p(this._root)},F.prototype.load=function(u,h,b){h===void 0&&(h=[]),b===void 0&&(b=!1);var R=u.length,A=this._comparator;if(b&&_(u,h,0,R-1,A),this._root===null)this._root=c(u,h,0,R),this._size=R;else{var U=x(this.toList(),d(u,h),A);R=this._size+R,this._root=f({head:U},0,R)}return this},F.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(F.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(F.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),F.prototype.toString=function(u){u===void 0&&(u=function(b){return String(b.key)});var h=[];return o(this._root,"",!0,function(b){return h.push(b)},u),h.join("")},F.prototype.update=function(u,h,b){var R=this._comparator,A=r(u,this._root,R),U=A.left,B=A.right;R(u,h)<0?B=s(h,b,B,R):U=s(h,b,U,R),this._root=a(U,B,R)},F.prototype.split=function(u){return r(u,this._root,this._comparator)},F.prototype[Symbol.iterator]=function(){var u,h,b;return n(this,function(R){switch(R.label){case 0:u=this._root,h=[],b=!1,R.label=1;case 1:return b?[3,6]:u===null?[3,2]:(h.push(u),u=u.left,[3,5]);case 2:return h.length===0?[3,4]:(u=h.pop(),[4,u]);case 3:return R.sent(),u=u.right,[3,5];case 4:b=!0,R.label=5;case 5:return[3,1];case 6:return[2]}})},F})();function c(F,u,h,b){var R=b-h;if(R>0){var A=h+Math.floor(R/2),U=F[A],B=u[A],O=new e(U,B);return O.left=c(F,u,h,A),O.right=c(F,u,A+1,b),O}return null}function d(F,u){for(var h=new e(null,null),b=h,R=0;R<F.length;R++)b=b.next=new e(F[R],u[R]);return b.next=null,h.next}function p(F){for(var u=F,h=[],b=!1,R=new e(null,null),A=R;!b;)u?(h.push(u),u=u.left):h.length>0?(u=A=A.next=h.pop(),u=u.right):b=!0;return A.next=null,R.next}function f(F,u,h){var b=h-u;if(b>0){var R=u+Math.floor(b/2),A=f(F,u,R),U=F.head;return U.left=A,F.head=F.head.next,U.right=f(F,R+1,h),U}return null}function x(F,u,h){for(var b=new e(null,null),R=b,A=F,U=u;A!==null&&U!==null;)h(A.key,U.key)<0?(R.next=A,A=A.next):(R.next=U,U=U.next),R=R.next;return A!==null?R.next=A:U!==null&&(R.next=U),b.next}function _(F,u,h,b,R){if(!(h>=b)){for(var A=F[h+b>>1],U=h-1,B=b+1;;){do U++;while(R(F[U],A)<0);do B--;while(R(F[B],A)>0);if(U>=B)break;var O=F[U];F[U]=F[B],F[B]=O,O=u[U],u[U]=u[B],u[B]=O}_(F,u,h,B,R),_(F,u,B+1,b,R)}}let v=(F,u)=>F.ll.x<=u.x&&u.x<=F.ur.x&&F.ll.y<=u.y&&u.y<=F.ur.y,g=(F,u)=>{if(u.ur.x<F.ll.x||F.ur.x<u.ll.x||u.ur.y<F.ll.y||F.ur.y<u.ll.y)return null;let h=F.ll.x<u.ll.x?u.ll.x:F.ll.x,b=F.ur.x<u.ur.x?F.ur.x:u.ur.x,R=F.ll.y<u.ll.y?u.ll.y:F.ll.y,A=F.ur.y<u.ur.y?F.ur.y:u.ur.y;return{ll:{x:h,y:R},ur:{x:b,y:A}}},m=Number.EPSILON;m===void 0&&(m=Math.pow(2,-52));let M=m*m,C=(F,u)=>{if(-m<F&&F<m&&-m<u&&u<m)return 0;let h=F-u;return h*h<M*F*u?0:F<u?-1:1};class E{constructor(){this.reset()}reset(){this.xRounder=new T,this.yRounder=new T}round(u,h){return{x:this.xRounder.round(u),y:this.yRounder.round(h)}}}class T{constructor(){this.tree=new l,this.round(0)}round(u){let h=this.tree.add(u),b=this.tree.prev(h);if(b!==null&&C(h.key,b.key)===0)return this.tree.remove(u),b.key;let R=this.tree.next(h);return R!==null&&C(h.key,R.key)===0?(this.tree.remove(u),R.key):u}}let P=new E,y=11102230246251565e-32,S=134217729,L=(3+8*y)*y;function N(F,u,h,b,R){let A,U,B,O,D=u[0],ee=b[0],w=0,G=0;ee>D==ee>-D?(A=D,D=u[++w]):(A=ee,ee=b[++G]);let H=0;if(w<F&&G<h)for(ee>D==ee>-D?(U=D+A,B=A-(U-D),D=u[++w]):(U=ee+A,B=A-(U-ee),ee=b[++G]),A=U,B!==0&&(R[H++]=B);w<F&&G<h;)ee>D==ee>-D?(U=A+D,O=U-A,B=A-(U-O)+(D-O),D=u[++w]):(U=A+ee,O=U-A,B=A-(U-O)+(ee-O),ee=b[++G]),A=U,B!==0&&(R[H++]=B);for(;w<F;)U=A+D,O=U-A,B=A-(U-O)+(D-O),D=u[++w],A=U,B!==0&&(R[H++]=B);for(;G<h;)U=A+ee,O=U-A,B=A-(U-O)+(ee-O),ee=b[++G],A=U,B!==0&&(R[H++]=B);return(A!==0||H===0)&&(R[H++]=A),H}function V(F,u){let h=u[0];for(let b=1;b<F;b++)h+=u[b];return h}function W(F){return new Float64Array(F)}let Z=(3+16*y)*y,k=(2+12*y)*y,J=(9+64*y)*y*y,X=W(4),Y=W(8),ue=W(12),Q=W(16),se=W(4);function ce(F,u,h,b,R,A,U){let B,O,D,ee,w,G,H,re,ne,de,xe,$e,pe,Ae,ke,fe,He,ot,vt=F-R,Rt=h-R,Pt=u-A,wt=b-A;Ae=vt*wt,G=S*vt,H=G-(G-vt),re=vt-H,G=S*wt,ne=G-(G-wt),de=wt-ne,ke=re*de-(Ae-H*ne-re*ne-H*de),fe=Pt*Rt,G=S*Pt,H=G-(G-Pt),re=Pt-H,G=S*Rt,ne=G-(G-Rt),de=Rt-ne,He=re*de-(fe-H*ne-re*ne-H*de),xe=ke-He,w=ke-xe,X[0]=ke-(xe+w)+(w-He),$e=Ae+xe,w=$e-Ae,pe=Ae-($e-w)+(xe-w),xe=pe-fe,w=pe-xe,X[1]=pe-(xe+w)+(w-fe),ot=$e+xe,w=ot-$e,X[2]=$e-(ot-w)+(xe-w),X[3]=ot;let _n=V(4,X),Tn=k*U;if(_n>=Tn||-_n>=Tn||(w=F-vt,B=F-(vt+w)+(w-R),w=h-Rt,D=h-(Rt+w)+(w-R),w=u-Pt,O=u-(Pt+w)+(w-A),w=b-wt,ee=b-(wt+w)+(w-A),B===0&&O===0&&D===0&&ee===0)||(Tn=J*U+L*Math.abs(_n),_n+=vt*ee+wt*B-(Pt*D+Rt*O),_n>=Tn||-_n>=Tn))return _n;Ae=B*wt,G=S*B,H=G-(G-B),re=B-H,G=S*wt,ne=G-(G-wt),de=wt-ne,ke=re*de-(Ae-H*ne-re*ne-H*de),fe=O*Rt,G=S*O,H=G-(G-O),re=O-H,G=S*Rt,ne=G-(G-Rt),de=Rt-ne,He=re*de-(fe-H*ne-re*ne-H*de),xe=ke-He,w=ke-xe,se[0]=ke-(xe+w)+(w-He),$e=Ae+xe,w=$e-Ae,pe=Ae-($e-w)+(xe-w),xe=pe-fe,w=pe-xe,se[1]=pe-(xe+w)+(w-fe),ot=$e+xe,w=ot-$e,se[2]=$e-(ot-w)+(xe-w),se[3]=ot;let Vn=N(4,X,4,se,Y);Ae=vt*ee,G=S*vt,H=G-(G-vt),re=vt-H,G=S*ee,ne=G-(G-ee),de=ee-ne,ke=re*de-(Ae-H*ne-re*ne-H*de),fe=Pt*D,G=S*Pt,H=G-(G-Pt),re=Pt-H,G=S*D,ne=G-(G-D),de=D-ne,He=re*de-(fe-H*ne-re*ne-H*de),xe=ke-He,w=ke-xe,se[0]=ke-(xe+w)+(w-He),$e=Ae+xe,w=$e-Ae,pe=Ae-($e-w)+(xe-w),xe=pe-fe,w=pe-xe,se[1]=pe-(xe+w)+(w-fe),ot=$e+xe,w=ot-$e,se[2]=$e-(ot-w)+(xe-w),se[3]=ot;let is=N(Vn,Y,4,se,ue);Ae=B*ee,G=S*B,H=G-(G-B),re=B-H,G=S*ee,ne=G-(G-ee),de=ee-ne,ke=re*de-(Ae-H*ne-re*ne-H*de),fe=O*D,G=S*O,H=G-(G-O),re=O-H,G=S*D,ne=G-(G-D),de=D-ne,He=re*de-(fe-H*ne-re*ne-H*de),xe=ke-He,w=ke-xe,se[0]=ke-(xe+w)+(w-He),$e=Ae+xe,w=$e-Ae,pe=Ae-($e-w)+(xe-w),xe=pe-fe,w=pe-xe,se[1]=pe-(xe+w)+(w-fe),ot=$e+xe,w=ot-$e,se[2]=$e-(ot-w)+(xe-w),se[3]=ot;let Us=N(is,ue,4,se,Q);return Q[Us-1]}function Ie(F,u,h,b,R,A){let U=(u-A)*(h-R),B=(F-R)*(b-A),O=U-B,D=Math.abs(U+B);return Math.abs(O)>=Z*D?O:-ce(F,u,h,b,R,A,D)}let De=(F,u)=>F.x*u.y-F.y*u.x,oe=(F,u)=>F.x*u.x+F.y*u.y,Ee=(F,u,h)=>{let b=Ie(F.x,F.y,u.x,u.y,h.x,h.y);return b>0?-1:b<0?1:0},we=F=>Math.sqrt(oe(F,F)),Fe=(F,u,h)=>{let b={x:u.x-F.x,y:u.y-F.y},R={x:h.x-F.x,y:h.y-F.y};return De(R,b)/we(R)/we(b)},me=(F,u,h)=>{let b={x:u.x-F.x,y:u.y-F.y},R={x:h.x-F.x,y:h.y-F.y};return oe(R,b)/we(R)/we(b)},Pe=(F,u,h)=>u.y===0?null:{x:F.x+u.x/u.y*(h-F.y),y:h},ut=(F,u,h)=>u.x===0?null:{x:h,y:F.y+u.y/u.x*(h-F.x)},Be=(F,u,h,b)=>{if(u.x===0)return ut(h,b,F.x);if(b.x===0)return ut(F,u,h.x);if(u.y===0)return Pe(h,b,F.y);if(b.y===0)return Pe(F,u,h.y);let R=De(u,b);if(R==0)return null;let A={x:h.x-F.x,y:h.y-F.y},U=De(A,u)/R,B=De(A,b)/R,O=F.x+B*u.x,D=h.x+U*b.x,ee=F.y+B*u.y,w=h.y+U*b.y,G=(O+D)/2,H=(ee+w)/2;return{x:G,y:H}};class Ve{static compare(u,h){let b=Ve.comparePoints(u.point,h.point);return b!==0?b:(u.point!==h.point&&u.link(h),u.isLeft!==h.isLeft?u.isLeft?1:-1:le.compare(u.segment,h.segment))}static comparePoints(u,h){return u.x<h.x?-1:u.x>h.x?1:u.y<h.y?-1:u.y>h.y?1:0}constructor(u,h){u.events===void 0?u.events=[this]:u.events.push(this),this.point=u,this.isLeft=h}link(u){if(u.point===this.point)throw new Error("Tried to link already linked events");let h=u.point.events;for(let b=0,R=h.length;b<R;b++){let A=h[b];this.point.events.push(A),A.point=this.point}this.checkForConsuming()}checkForConsuming(){let u=this.point.events.length;for(let h=0;h<u;h++){let b=this.point.events[h];if(b.segment.consumedBy===void 0)for(let R=h+1;R<u;R++){let A=this.point.events[R];A.consumedBy===void 0&&b.otherSE.point.events===A.otherSE.point.events&&b.segment.consume(A.segment)}}}getAvailableLinkedEvents(){let u=[];for(let h=0,b=this.point.events.length;h<b;h++){let R=this.point.events[h];R!==this&&!R.segment.ringOut&&R.segment.isInResult()&&u.push(R)}return u}getLeftmostComparator(u){let h=new Map,b=R=>{let A=R.otherSE;h.set(R,{sine:Fe(this.point,u.point,A.point),cosine:me(this.point,u.point,A.point)})};return(R,A)=>{h.has(R)||b(R),h.has(A)||b(A);let{sine:U,cosine:B}=h.get(R),{sine:O,cosine:D}=h.get(A);return U>=0&&O>=0?B<D?1:B>D?-1:0:U<0&&O<0?B<D?-1:B>D?1:0:O<U?-1:O>U?1:0}}}let Ze=0;class le{static compare(u,h){let b=u.leftSE.point.x,R=h.leftSE.point.x,A=u.rightSE.point.x,U=h.rightSE.point.x;if(U<b)return 1;if(A<R)return-1;let B=u.leftSE.point.y,O=h.leftSE.point.y,D=u.rightSE.point.y,ee=h.rightSE.point.y;if(b<R){if(O<B&&O<D)return 1;if(O>B&&O>D)return-1;let w=u.comparePoint(h.leftSE.point);if(w<0)return 1;if(w>0)return-1;let G=h.comparePoint(u.rightSE.point);return G!==0?G:-1}if(b>R){if(B<O&&B<ee)return-1;if(B>O&&B>ee)return 1;let w=h.comparePoint(u.leftSE.point);if(w!==0)return w;let G=u.comparePoint(h.rightSE.point);return G<0?1:G>0?-1:1}if(B<O)return-1;if(B>O)return 1;if(A<U){let w=h.comparePoint(u.rightSE.point);if(w!==0)return w}if(A>U){let w=u.comparePoint(h.rightSE.point);if(w<0)return 1;if(w>0)return-1}if(A!==U){let w=D-B,G=A-b,H=ee-O,re=U-R;if(w>G&&H<re)return 1;if(w<G&&H>re)return-1}return A>U?1:A<U||D<ee?-1:D>ee?1:u.id<h.id?-1:u.id>h.id?1:0}constructor(u,h,b,R){this.id=++Ze,this.leftSE=u,u.segment=this,u.otherSE=h,this.rightSE=h,h.segment=this,h.otherSE=u,this.rings=b,this.windings=R}static fromRing(u,h,b){let R,A,U,B=Ve.comparePoints(u,h);if(B<0)R=u,A=h,U=1;else if(B>0)R=h,A=u,U=-1;else throw new Error(`Tried to create degenerate segment at [${u.x}, ${u.y}]`);let O=new Ve(R,!0),D=new Ve(A,!1);return new le(O,D,[b],[U])}replaceRightSE(u){this.rightSE=u,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let u=this.leftSE.point.y,h=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:u<h?u:h},ur:{x:this.rightSE.point.x,y:u>h?u:h}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(u){return u.x===this.leftSE.point.x&&u.y===this.leftSE.point.y||u.x===this.rightSE.point.x&&u.y===this.rightSE.point.y}comparePoint(u){if(this.isAnEndpoint(u))return 0;let h=this.leftSE.point,b=this.rightSE.point,R=this.vector();if(h.x===b.x)return u.x===h.x?0:u.x<h.x?1:-1;let A=(u.y-h.y)/R.y,U=h.x+A*R.x;if(u.x===U)return 0;let B=(u.x-h.x)/R.x,O=h.y+B*R.y;return u.y===O?0:u.y<O?-1:1}getIntersection(u){let h=this.bbox(),b=u.bbox(),R=g(h,b);if(R===null)return null;let A=this.leftSE.point,U=this.rightSE.point,B=u.leftSE.point,O=u.rightSE.point,D=v(h,B)&&this.comparePoint(B)===0,ee=v(b,A)&&u.comparePoint(A)===0,w=v(h,O)&&this.comparePoint(O)===0,G=v(b,U)&&u.comparePoint(U)===0;if(ee&&D)return G&&!w?U:!G&&w?O:null;if(ee)return w&&A.x===O.x&&A.y===O.y?null:A;if(D)return G&&U.x===B.x&&U.y===B.y?null:B;if(G&&w)return null;if(G)return U;if(w)return O;let H=Be(A,this.vector(),B,u.vector());return H===null||!v(R,H)?null:P.round(H.x,H.y)}split(u){let h=[],b=u.events!==void 0,R=new Ve(u,!0),A=new Ve(u,!1),U=this.rightSE;this.replaceRightSE(A),h.push(A),h.push(R);let B=new le(R,U,this.rings.slice(),this.windings.slice());return Ve.comparePoints(B.leftSE.point,B.rightSE.point)>0&&B.swapEvents(),Ve.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),b&&(R.checkForConsuming(),A.checkForConsuming()),h}swapEvents(){let u=this.rightSE;this.rightSE=this.leftSE,this.leftSE=u,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let h=0,b=this.windings.length;h<b;h++)this.windings[h]*=-1}consume(u){let h=this,b=u;for(;h.consumedBy;)h=h.consumedBy;for(;b.consumedBy;)b=b.consumedBy;let R=le.compare(h,b);if(R!==0){if(R>0){let A=h;h=b,b=A}if(h.prev===b){let A=h;h=b,b=A}for(let A=0,U=b.rings.length;A<U;A++){let B=b.rings[A],O=b.windings[A],D=h.rings.indexOf(B);D===-1?(h.rings.push(B),h.windings.push(O)):h.windings[D]+=O}b.rings=null,b.windings=null,b.consumedBy=h,b.leftSE.consumedBy=h.leftSE,b.rightSE.consumedBy=h.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let u=this.prev.consumedBy||this.prev;this._beforeState=u.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let u=this.beforeState();this._afterState={rings:u.rings.slice(0),windings:u.windings.slice(0),multiPolys:[]};let h=this._afterState.rings,b=this._afterState.windings,R=this._afterState.multiPolys;for(let B=0,O=this.rings.length;B<O;B++){let D=this.rings[B],ee=this.windings[B],w=h.indexOf(D);w===-1?(h.push(D),b.push(ee)):b[w]+=ee}let A=[],U=[];for(let B=0,O=h.length;B<O;B++){if(b[B]===0)continue;let D=h[B],ee=D.poly;if(U.indexOf(ee)===-1)if(D.isExterior)A.push(ee);else{U.indexOf(ee)===-1&&U.push(ee);let w=A.indexOf(D.poly);w!==-1&&A.splice(w,1)}}for(let B=0,O=A.length;B<O;B++){let D=A[B].multiPoly;R.indexOf(D)===-1&&R.push(D)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let u=this.beforeState().multiPolys,h=this.afterState().multiPolys;switch(Se.type){case"union":{let b=u.length===0,R=h.length===0;this._isInResult=b!==R;break}case"intersection":{let b,R;u.length<h.length?(b=u.length,R=h.length):(b=h.length,R=u.length),this._isInResult=R===Se.numMultiPolys&&b<R;break}case"xor":{let b=Math.abs(u.length-h.length);this._isInResult=b%2===1;break}case"difference":{let b=R=>R.length===1&&R[0].isSubject;this._isInResult=b(u)!==b(h);break}default:throw new Error(`Unrecognized operation type found ${Se.type}`)}return this._isInResult}}class ve{constructor(u,h,b){if(!Array.isArray(u)||u.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=h,this.isExterior=b,this.segments=[],typeof u[0][0]!="number"||typeof u[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let R=P.round(u[0][0],u[0][1]);this.bbox={ll:{x:R.x,y:R.y},ur:{x:R.x,y:R.y}};let A=R;for(let U=1,B=u.length;U<B;U++){if(typeof u[U][0]!="number"||typeof u[U][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let O=P.round(u[U][0],u[U][1]);O.x===A.x&&O.y===A.y||(this.segments.push(le.fromRing(A,O,this)),O.x<this.bbox.ll.x&&(this.bbox.ll.x=O.x),O.y<this.bbox.ll.y&&(this.bbox.ll.y=O.y),O.x>this.bbox.ur.x&&(this.bbox.ur.x=O.x),O.y>this.bbox.ur.y&&(this.bbox.ur.y=O.y),A=O)}(R.x!==A.x||R.y!==A.y)&&this.segments.push(le.fromRing(A,R,this))}getSweepEvents(){let u=[];for(let h=0,b=this.segments.length;h<b;h++){let R=this.segments[h];u.push(R.leftSE),u.push(R.rightSE)}return u}}class ge{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new ve(u[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let b=1,R=u.length;b<R;b++){let A=new ve(u[b],this,!1);A.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=A.bbox.ll.x),A.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=A.bbox.ll.y),A.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=A.bbox.ur.x),A.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=A.bbox.ur.y),this.interiorRings.push(A)}this.multiPoly=h}getSweepEvents(){let u=this.exteriorRing.getSweepEvents();for(let h=0,b=this.interiorRings.length;h<b;h++){let R=this.interiorRings[h].getSweepEvents();for(let A=0,U=R.length;A<U;A++)u.push(R[A])}return u}}class ye{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof u[0][0][0]=="number"&&(u=[u])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let b=0,R=u.length;b<R;b++){let A=new ge(u[b],this);A.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=A.bbox.ll.x),A.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=A.bbox.ll.y),A.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=A.bbox.ur.x),A.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=A.bbox.ur.y),this.polys.push(A)}this.isSubject=h}getSweepEvents(){let u=[];for(let h=0,b=this.polys.length;h<b;h++){let R=this.polys[h].getSweepEvents();for(let A=0,U=R.length;A<U;A++)u.push(R[A])}return u}}class ie{static factory(u){let h=[];for(let b=0,R=u.length;b<R;b++){let A=u[b];if(!A.isInResult()||A.ringOut)continue;let U=null,B=A.leftSE,O=A.rightSE,D=[B],ee=B.point,w=[];for(;U=B,B=O,D.push(B),B.point!==ee;)for(;;){let G=B.getAvailableLinkedEvents();if(G.length===0){let ne=D[0].point,de=D[D.length-1].point;throw new Error(`Unable to complete output ring starting at [${ne.x}, ${ne.y}]. Last matching segment found ends at [${de.x}, ${de.y}].`)}if(G.length===1){O=G[0].otherSE;break}let H=null;for(let ne=0,de=w.length;ne<de;ne++)if(w[ne].point===B.point){H=ne;break}if(H!==null){let ne=w.splice(H)[0],de=D.splice(ne.index);de.unshift(de[0].otherSE),h.push(new ie(de.reverse()));continue}w.push({index:D.length,point:B.point});let re=B.getLeftmostComparator(U);O=G.sort(re)[0].otherSE;break}h.push(new ie(D))}return h}constructor(u){this.events=u;for(let h=0,b=u.length;h<b;h++)u[h].segment.ringOut=this;this.poly=null}getGeom(){let u=this.events[0].point,h=[u];for(let D=1,ee=this.events.length-1;D<ee;D++){let w=this.events[D].point,G=this.events[D+1].point;Ee(w,u,G)!==0&&(h.push(w),u=w)}if(h.length===1)return null;let b=h[0],R=h[1];Ee(b,u,R)===0&&h.shift(),h.push(h[0]);let A=this.isExteriorRing()?1:-1,U=this.isExteriorRing()?0:h.length-1,B=this.isExteriorRing()?h.length:-1,O=[];for(let D=U;D!=B;D+=A)O.push([h[D].x,h[D].y]);return O}isExteriorRing(){if(this._isExteriorRing===void 0){let u=this.enclosingRing();this._isExteriorRing=u?!u.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let u=this.events[0];for(let R=1,A=this.events.length;R<A;R++){let U=this.events[R];Ve.compare(u,U)>0&&(u=U)}let h=u.segment.prevInResult(),b=h?h.prevInResult():null;for(;;){if(!h)return null;if(!b)return h.ringOut;if(b.ringOut!==h.ringOut)return b.ringOut.enclosingRing()!==h.ringOut?h.ringOut:h.ringOut.enclosingRing();h=b.prevInResult(),b=h?h.prevInResult():null}}}class Je{constructor(u){this.exteriorRing=u,u.poly=this,this.interiorRings=[]}addInterior(u){this.interiorRings.push(u),u.poly=this}getGeom(){let u=[this.exteriorRing.getGeom()];if(u[0]===null)return null;for(let h=0,b=this.interiorRings.length;h<b;h++){let R=this.interiorRings[h].getGeom();R!==null&&u.push(R)}return u}}class ze{constructor(u){this.rings=u,this.polys=this._composePolys(u)}getGeom(){let u=[];for(let h=0,b=this.polys.length;h<b;h++){let R=this.polys[h].getGeom();R!==null&&u.push(R)}return u}_composePolys(u){let h=[];for(let b=0,R=u.length;b<R;b++){let A=u[b];if(!A.poly)if(A.isExteriorRing())h.push(new Je(A));else{let U=A.enclosingRing();U.poly||h.push(new Je(U)),U.poly.addInterior(A)}}return h}}class rt{constructor(u){let h=arguments.length>1&&arguments[1]!==void 0?arguments[1]:le.compare;this.queue=u,this.tree=new l(h),this.segments=[]}process(u){let h=u.segment,b=[];if(u.consumedBy)return u.isLeft?this.queue.remove(u.otherSE):this.tree.remove(h),b;let R=u.isLeft?this.tree.add(h):this.tree.find(h);if(!R)throw new Error(`Unable to find segment #${h.id} [${h.leftSE.point.x}, ${h.leftSE.point.y}] -> [${h.rightSE.point.x}, ${h.rightSE.point.y}] in SweepLine tree.`);let A=R,U=R,B,O;for(;B===void 0;)A=this.tree.prev(A),A===null?B=null:A.key.consumedBy===void 0&&(B=A.key);for(;O===void 0;)U=this.tree.next(U),U===null?O=null:U.key.consumedBy===void 0&&(O=U.key);if(u.isLeft){let D=null;if(B){let w=B.getIntersection(h);if(w!==null&&(h.isAnEndpoint(w)||(D=w),!B.isAnEndpoint(w))){let G=this._splitSafely(B,w);for(let H=0,re=G.length;H<re;H++)b.push(G[H])}}let ee=null;if(O){let w=O.getIntersection(h);if(w!==null&&(h.isAnEndpoint(w)||(ee=w),!O.isAnEndpoint(w))){let G=this._splitSafely(O,w);for(let H=0,re=G.length;H<re;H++)b.push(G[H])}}if(D!==null||ee!==null){let w=null;D===null?w=ee:ee===null?w=D:w=Ve.comparePoints(D,ee)<=0?D:ee,this.queue.remove(h.rightSE),b.push(h.rightSE);let G=h.split(w);for(let H=0,re=G.length;H<re;H++)b.push(G[H])}b.length>0?(this.tree.remove(h),b.push(u)):(this.segments.push(h),h.prev=B)}else{if(B&&O){let D=B.getIntersection(O);if(D!==null){if(!B.isAnEndpoint(D)){let ee=this._splitSafely(B,D);for(let w=0,G=ee.length;w<G;w++)b.push(ee[w])}if(!O.isAnEndpoint(D)){let ee=this._splitSafely(O,D);for(let w=0,G=ee.length;w<G;w++)b.push(ee[w])}}}this.tree.remove(h)}return b}_splitSafely(u,h){this.tree.remove(u);let b=u.rightSE;this.queue.remove(b);let R=u.split(h);return R.push(b),u.consumedBy===void 0&&this.tree.add(u),R}}let it=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,be=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class z{run(u,h,b){Se.type=u,P.reset();let R=[new ye(h,!0)];for(let w=0,G=b.length;w<G;w++)R.push(new ye(b[w],!1));if(Se.numMultiPolys=R.length,Se.type==="difference"){let w=R[0],G=1;for(;G<R.length;)g(R[G].bbox,w.bbox)!==null?G++:R.splice(G,1)}if(Se.type==="intersection")for(let w=0,G=R.length;w<G;w++){let H=R[w];for(let re=w+1,ne=R.length;re<ne;re++)if(g(H.bbox,R[re].bbox)===null)return[]}let A=new l(Ve.compare);for(let w=0,G=R.length;w<G;w++){let H=R[w].getSweepEvents();for(let re=0,ne=H.length;re<ne;re++)if(A.insert(H[re]),A.size>it)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let U=new rt(A),B=A.size,O=A.pop();for(;O;){let w=O.key;if(A.size===B){let H=w.segment;throw new Error(`Unable to pop() ${w.isLeft?"left":"right"} SweepEvent [${w.point.x}, ${w.point.y}] from segment #${H.id} [${H.leftSE.point.x}, ${H.leftSE.point.y}] -> [${H.rightSE.point.x}, ${H.rightSE.point.y}] from queue.`)}if(A.size>it)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(U.segments.length>be)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let G=U.process(w);for(let H=0,re=G.length;H<re;H++){let ne=G[H];ne.consumedBy===void 0&&A.insert(ne)}B=A.size,O=A.pop()}P.reset();let D=ie.factory(U.segments);return new ze(D).getGeom()}}let Se=new z;var Le={union:function(F){for(var u=arguments.length,h=new Array(u>1?u-1:0),b=1;b<u;b++)h[b-1]=arguments[b];return Se.run("union",F,h)},intersection:function(F){for(var u=arguments.length,h=new Array(u>1?u-1:0),b=1;b<u;b++)h[b-1]=arguments[b];return Se.run("intersection",F,h)},xor:function(F){for(var u=arguments.length,h=new Array(u>1?u-1:0),b=1;b<u;b++)h[b-1]=arguments[b];return Se.run("xor",F,h)},difference:function(F){for(var u=arguments.length,h=new Array(u>1?u-1:0),b=1;b<u;b++)h[b-1]=arguments[b];return Se.run("difference",F,h)}};return Le}))});var ja=[{id:"cor1710",nombre:"COR-1710 \xB7 35,7 \xD7 18,4 mm",origen:"catalogo",insunits:4,materialPremarco:"acero",orientacion:{ladoInt:"L",ladoCarp:"B"},loops:[{pts:[[34.7,1,0],[34.7,17.4,0],[10.4,17.4,0],[10.4,1,0]],closed:!0},{pts:[[9.4,9.6536,0],[9.4,.5,.414214],[9.9,0,0],[35.2,0,.414214],[35.7,.5,0],[35.7,17.9,.414214],[35.2,18.4,0],[.5,18.4,.414214],[0,17.9,0],[0,15.9,.414214],[.5,15.4,.414214],[1,15.9,0],[1,17.4,0],[9.4,17.4,0],[9.4,10.3464,.57735]],closed:!0}]}],fd=n=>ja.find(e=>e.id===n)||null,Nc={1:25.4,2:304.8,4:1,5:10,6:1e3};function Lg(n,e,t){let i=4*Math.atan(t),s=e[0]-n[0],r=e[1]-n[1],a=Math.hypot(s,r);if(a<1e-12||Math.abs(t)<1e-9)return[[e[0],e[1]]];let o=a/(2*Math.sin(i/2)),l=o*Math.cos(i/2),c=(n[0]+e[0])/2-r/a*l,d=(n[1]+e[1])/2+s/a*l,p=Math.atan2(n[1]-d,n[0]-c),f=Math.max(2,Math.ceil(Math.abs(i)/(Math.PI/24))),x=Math.abs(o),_=[];for(let v=1;v<=f;v++){let g=p+i*v/f;_.push([c+x*Math.cos(g),d+x*Math.sin(g)])}return _[_.length-1]=[e[0],e[1]],_}function pd(n){let e=n.pts,t=[[e[0][0],e[0][1]]];for(let r=0;r<e.length&&!(r+1>=e.length&&!n.closed);r++)t.push(...Lg(e[r],e[(r+1)%e.length],e[r][2]||0));let i=t[0],s=t[t.length-1];return Math.hypot(i[0]-s[0],i[1]-s[1])<1e-9&&t.pop(),t}var Ng=Pg(md(),1);var Fs={L:[-1,0],R:[1,0],T:[0,1],B:[0,-1]},Uc=n=>{let e=0;for(let t=0;t<n.length;t++){let i=n[t],s=n[(t+1)%n.length];e+=i[0]*s[1]-s[0]*i[1]}return e/2},wr=n=>Math.abs(Uc(n));function gd(n,e){let t=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){let r=e[i],a=e[s];r[1]>n[1]!=a[1]>n[1]&&n[0]<(a[0]-r[0])*(n[1]-r[1])/(a[1]-r[1])+r[0]&&(t=!t)}return t}function Dg(n){let e=1/0,t=1/0,i=-1/0,s=-1/0;for(let r of n)for(let a of r)e=Math.min(e,a[0]),t=Math.min(t,a[1]),i=Math.max(i,a[0]),s=Math.max(s,a[1]);return{x0:e,y0:t,x1:i,y1:s}}var qa=n=>Math.round(n*1e4)/1e4;var Bs=new Map;function xd(n,{ladoInt:e="L",ladoCarp:t="B",unidades:i="auto"}={}){let s=`${n.id}|${e}|${t}|${i}`;if(Bs.has(s))return Bs.get(s);let r=[],a=i==="auto"?Nc[n.insunits]||1:Number(i)||1;i==="auto"&&n.origen==="dxf"&&!Nc[n.insunits]&&r.push("El DXF no declara unidades: se toma mil\xEDmetros.");let o=n.loops.map(y=>pd(y).map(S=>[S[0]*a,S[1]*a])).filter(y=>y.length>2&&wr(y)>1e-6).sort((y,S)=>wr(S)-wr(y));if(!o.length)throw new Error("el perfil no tiene contornos cerrados con \xE1rea");let l=o[0],c=o.slice(1).filter(y=>gd(Og(y),l)&&gd(y[0],l)),d=o.length-1-c.length;d>0&&r.push(`Se ignoran ${d} contorno(s) fuera del perfil principal (cotas, textos o piezas sueltas).`);let p=Fs[e]||Fs.L,f=Fs[t]||Fs.B;p[0]*f[0]+p[1]*f[1]!==0&&(r.push("La cara interior y la de la carpinter\xEDa deben ser perpendiculares: se toma la carpinter\xEDa abajo (o a la izquierda)."),f=p[0]!==0?Fs.B:Fs.L);let x=[-p[0],-p[1]],_=[-f[0],-f[1]],v=y=>y.map(S=>[S[0]*x[0]+S[1]*x[1],S[0]*_[0]+S[1]*_[1]]),g=v(l),m=c.map(v),M=Dg([g]),C=y=>y.map(S=>[qa(S[0]-M.x0),qa(S[1]-M.y0)]);g=C(g),m=m.map(C),Uc(g)<0&&g.reverse(),m.forEach(y=>{Uc(y)>0&&y.reverse()});let E=qa(M.x1-M.x0),T=qa(M.y1-M.y0);(E>200||T>200)&&r.push(`El perfil mide ${E.toFixed(1)} \xD7 ${T.toFixed(1)} mm: revisa las unidades del DXF.`),(E<5||T<5)&&r.push(`El perfil mide ${E.toFixed(1)} \xD7 ${T.toFixed(1)} mm: revisa las unidades del DXF (\xBFest\xE1 en metros o pulgadas?).`);let P={exterior:g,huecos:m,D:E,H:T,avisos:r,areaAcero:wr(g)-m.reduce((y,S)=>y+wr(S),0)};for(Bs.set(s,P);Bs.size>20;)Bs.delete(Bs.keys().next().value);return P}function Og(n){let e=0,t=0;for(let i of n)e+=i[0],t+=i[1];return[e/n.length,t/n.length]}var pi=230,os={P:[210,250,270],L:[25,35,45],testero:[15,9]},Ug=[{P:210,L:35},{P:210,L:45}],as={holgura:.5,ligamento:6},vd=()=>null;function bd(n){vd=n}function Md(n){if(!n)return null;let e=fd(n)||vd(n);if(!e)return null;let t=xd(e,e.orientacion||{});return{id:n,nombre:e.nombre,po:t,xP:t.D+as.holgura,yP:t.H+as.holgura}}var Fg=n=>(Math.round(n*10)/10).toString().replace(".",",");function Bc({premarco:n,L:e,lamina:t=0}){if(!n)return[];let i;try{i=Md(n)}catch(a){return["Premarco no v\xE1lido: "+a.message]}if(!i)return["El premarco de esta l\xEDnea no est\xE1 en este navegador: s\xFAbelo en el presupuestador de fundas de premarco o elige otro."];let s=Number(t)||0;return e+9-s-i.xP>=as.ligamento?[]:[`Premarco ${i.nombre} (${Fg(i.po.D)} mm de fondo): no cabe bajo la pared interior. Hacen falta \u2265 ${as.ligamento} mm de EPS entre el alojamiento y la c\xE1mara del rollo; usa una pared interior \u2265 ${Math.ceil(i.xP+as.ligamento+s-9)} mm${s?" o una l\xE1mina m\xE1s fina":""}.`]}var yn=Math.PI/180,en={lado:25,e:.5,pliegue:5},ht={y1:11.9226,y2:10.7679,prof:10,rLabio:3,rFondo:1,holgura:.5},kt=class{constructor(e,t){this.segs=[],this.x=e,this.y=t,this.x0=e,this.y0=t}L(e,t){return Math.hypot(e-this.x,t-this.y)>1e-9&&this.segs.push({t:"L",x0:this.x,y0:this.y,x1:e,y1:t}),this.x=e,this.y=t,this}A(e,t,i,s,r){let a=Math.atan2(this.y-t,this.x-e);if(Math.abs(Math.hypot(this.x-e,this.y-t)-i)>1e-6)throw new Error("Arco: el punto inicial no est\xE1 sobre la circunferencia");return this.segs.push({t:"A",cx:e,cy:t,r:i,a0:a,a1:s,ccw:r}),this.x=e+i*Math.cos(s),this.y=t+i*Math.sin(s),this}S(e){for(let t of e){let i=Sd(t);Math.hypot(i[0]-this.x,i[1]-this.y)>1e-6&&this.L(i[0],i[1]),this.segs.push(t);let s=Ed(t);this.x=s[0],this.y=s[1]}return this}cerrar(){return this.L(this.x0,this.y0),this.segs}};function Sd(n){return n.t==="L"?[n.x0,n.y0]:[n.cx+n.r*Math.cos(n.a0),n.cy+n.r*Math.sin(n.a0)]}function Ed(n){return n.t==="L"?[n.x1,n.y1]:[n.cx+n.r*Math.cos(n.a1),n.cy+n.r*Math.sin(n.a1)]}function Ya(n){let e=2*Math.PI;if(n.ccw){let i=(n.a1-n.a0)%e;return i<=1e-12&&(i+=e),i}let t=(n.a0-n.a1)%e;return t<=1e-12&&(t+=e),-t}function Xa(n,e,t){let i=a=>a.t==="L"?{t:"L",x0:2*e-a.x0,y0:a.y0,x1:2*e-a.x1,y1:a.y1}:{t:"A",cx:2*e-a.cx,cy:a.cy,r:a.r,a0:Math.PI-a.a0,a1:Math.PI-a.a1,ccw:!a.ccw},s=a=>a.t==="L"?{t:"L",x0:a.x1,y0:a.y1,x1:a.x0,y1:a.y0}:{...a,a0:a.a1,a1:a.a0,ccw:!a.ccw},r=n.map(i);return t?r.reverse().map(s):r}function Li(n,e,t,i){return new kt(n,e).L(t,e).L(t,i).L(n,i).cerrar()}var _d={estandar:{nombre:"Est\xE1ndar",ext:15,sup:22,tapa:40},grande:{nombre:"Gran formato",ext:27,sup:33,tapa:60}},Cr=n=>n?_d.grande:_d.estandar;function ls(n,e){return!Ug.some(t=>t.P===n&&t.L===e)}function Ad({P:n,L:e,H:t=pi}){return os.P.includes(n)&&os.L.includes(e)&&t===pi&&ls(n,e)}var zc={P:[180,280],L:[20,100],H:[200,280]},Za={P:[280,380],L:[20,100],H:[280,380]},yd=2;function kc({P:n,L:e,H:t=pi,lamina:i=0,grande:s=!1}){let r=[],a=s?Za:zc,o=Cr(s);for(let[x,_,v]of[["P",n,"Profundidad"],["L",e,"Pared interior"],["H",t,"Altura"]])(!Number.isFinite(_)||_<a[x][0]||_>a[x][1])&&r.push(`${v}: entre ${a[x][0]} y ${a[x][1]} mm`);if(r.length)return r;let l=(n-e-o.ext)/2,c=e+9,d=e+l,p=t-o.sup-l;if(l<50)r.push(`C\xE1mara del rollo demasiado peque\xF1a: \xD8 ${2*l} mm (m\xEDnimo 100 mm). Aumenta la profundidad o reduce la pared interior.`);else{let x=Math.hypot(c-d,20-p);if(x<=l+1)r.push("La c\xE1mara del rollo invade el arranque de las paredes: aumenta la altura o reduce el \xD8 de la c\xE1mara.");else{let _=Math.atan2(20-p,c-d)-Math.acos(l/x);p+l*Math.sin(_)<=21&&r.push("Geometr\xEDa no v\xE1lida: la cara de la pared no sube hacia la c\xE1mara. Aumenta la altura.")}}let f=Number(i)||0;return f>0&&c-f-24<yd&&r.push(`L\xE1mina ac\xFAstica de ${f} mm: con pared interior de ${e} mm no queda EPS junto al perfil T. Usa una pared interior \u2265 ${15+f+yd} mm o una l\xE1mina m\xE1s fina.`),r}var $c=[3,4,5],Bg=4,Ja=["paredInt","tapa","perfilTInt","laminaAcustica"],Ni={claves:["recSup","recInt","recExt"],min:10,max:200},Fc=n=>Number.isFinite(Number(n))&&Number(n)>0?Number(n):0;function Di({P:n,L:e,H:t=pi,lamina:i=0,recSup:s=0,recInt:r=0,recExt:a=0,premarco:o="",grande:l=!1}){l=!!l;let c=Cr(l),d=[...kc({P:n,L:e,H:t,lamina:i,grande:l}),...Bc({premarco:o,L:e,lamina:i})],p=$c.includes(Number(i))?Number(i):0;if(d.length)throw new Error(d.join(" \xB7 "));let f=e+9,x=n-c.ext-9,_=(n-e-c.ext)/2,v=e+_,g=t-c.sup-_,m=t-c.tapa/2,M=t-c.tapa,C=o?Md(o):null,E=C?C.xP:0,T=C?C.yP:0,P=f,y=20,S=P-v,L=y-g,N=Math.hypot(S,L),V=Math.atan2(L,S)-Math.acos(_/N),W=Math.acos((f-v)/_),Z=new kt(f,20);Z.L(v+_*Math.cos(V),g+_*Math.sin(V)),Z.A(v,g,_,W,!1),Z.L(f,m-ht.y1);let k=Z.segs.length;Z.A(f-ht.rLabio,m-ht.y1,ht.rLabio,120*yn,!0),Z.L(f-9+ht.rFondo*Math.cos(-60*yn),m-ht.y2+ht.rFondo*Math.sin(-60*yn)),Z.A(f-9,m-ht.y2,ht.rFondo,-180*yn,!1),Z.L(f-ht.prof,m+ht.y2),Z.A(f-9,m+ht.y2,ht.rFondo,60*yn,!1),Z.L(f-ht.rLabio+ht.rLabio*Math.cos(240*yn),m+ht.y1+ht.rLabio*Math.sin(240*yn)),Z.A(f-ht.rLabio,m+ht.y1,ht.rLabio,0,!0);let J=Z.segs,X=J.slice(k),Y=ht.holgura,ue=ht.rLabio+Y,Q=ht.rFondo-Y,se=new kt(f+Y,m+ht.y1);se.A(f-ht.rLabio,m+ht.y1,ue,240*yn,!1),se.L(f-9+Q*Math.cos(60*yn),m+ht.y2+Q*Math.sin(60*yn)),se.A(f-9,m+ht.y2,Q,180*yn,!0),se.L(f-9-Q,m-ht.y2),se.A(f-9,m-ht.y2,Q,300*yn,!0),se.L(f-ht.rLabio+ue*Math.cos(120*yn),m-ht.y1+ue*Math.sin(120*yn)),se.A(f-ht.rLabio,m-ht.y1,ue,0,!1);let ce=se.segs,Ie=u=>{let h=[[0,0],[24,0],[24,1],[13.3,1],[13.3,28.1],[15.65,28.1],[15.65,39.5],[8.35,39.5],[8.35,28.1],[10.7,28.1],[10.7,1],[0,1]].map(([R,A])=>[u(R),A]),b=new kt(...h[0]);return h.slice(1).forEach(R=>b.L(...R)),b.cerrar()},De=u=>[[10.7,1],[10.7,28.1],[8.35,28.1],[8.35,39.5],[15.65,39.5],[15.65,28.1],[13.3,28.1],[13.3,1]].map(([h,b])=>[u(h),b]),oe=null,Ee=null,we=0,Fe=M+Bg;if(p>0){let u=Math.cos(V-Math.PI/2),h=Math.sin(V-Math.PI/2),b=[v+(_+p)*Math.cos(V),g+(_+p)*Math.sin(V)],R=(f-p-b[0])/u,A=[f-p,b[1]+R*h],U=Math.acos((f-p-v)/(_+p)),B=g+(_+p)*Math.sin(U),O=g+_*Math.sin(W);if(!(A[1]>0&&A[1]<b[1]&&B<M&&O<M&&Fe<m-ht.y1-1))throw new Error("L\xE1mina ac\xFAstica: geometr\xEDa no v\xE1lida para esta secci\xF3n");oe=new kt(f-p,0).L(f,0).L(f,20).L(v+_*Math.cos(V),g+_*Math.sin(V)).A(v,g,_,W,!1).L(f,Fe).L(f-p,Fe).L(f-p,B).A(v,g,_+p,V,!0).L(...A).cerrar(),we=20+Math.hypot(v+_*Math.cos(V)-f,g+_*Math.sin(V)-20)+_*Math.abs(Ya({t:"A",a0:V,a1:W,ccw:!1}))+(Fe-O),Ee=new kt(f-p,0).L(...A).L(...b).A(v,g,_+p,U,!1).L(f-p,Fe).L(f,Fe).L(f,m-ht.y1).segs}let me=new kt(0,t-40.5);C?me.L(0,T).L(E,T).L(E,0):(me.L(0,1),De(u=>u).forEach(u=>me.L(...u)),me.L(24,1).L(24,0)),p>0?me.S(Ee).S(X):me.L(f,0).L(f,20).S(J),me.L(f,t).L(9.5,t).L(9.5,t-40.5);let Pe=me.cerrar(),ut=Xa(J,v,!0),Be=new kt(n,1).L(n,t-30).L(n-1,t-30).L(n-1,t-1).L(x,t-1).L(x,m+ht.y1).S(ut);x<n-24-1e-9?Be.L(x,0).L(n-24,0).L(n-24,1):Be.L(x,1),De(u=>n-u).reverse().forEach(u=>Be.L(...u));let Ve=Be.cerrar(),Ze=Math.sqrt(_*_-(M-g)**2),le=new kt(f+Y,M).L(v-Ze,M);le.A(v,g,_,Math.atan2(M-g,Ze),!1),le.L(x-Y,M).L(x-Y,m-ht.y1).S(Xa(ce,v,!0)).L(x-Y,t-1).L(x-6,t-1).L(x-6,t).L(f+Y,t).L(f+Y,m+ht.y1).S(ce);let ve=le.cerrar(),{lado:ge,e:ye,pliegue:ie}=en,Je=new kt(n-ge,t).L(n,t).L(n,t-ge).L(n-2*ye,t-ge).L(n-2*ye,t-ge+ie).L(n-ye,t-ge+ie).L(n-ye,t-ye).L(n-ge+ie,t-ye).L(n-ge+ie,t-2*ye).L(n-ge,t-2*ye).cerrar(),ze=new kt(E,0).L(x,0).L(x,20).S(Xa(J,v,!1)).L(x,t).L(9.5,t).L(9.5,t-40.5).L(0,t-40.5);C&&ze.L(0,T).L(E,T);let rt=ze.cerrar(),it=[{id:"paredInt",nombre:"Pared interior",material:"EPS",capa:"EPS_PARED_INTERIOR",contorno:Pe},{id:"paredExt",nombre:"Pared exterior",material:"EPS",capa:"EPS_PARED_EXTERIOR",contorno:Ve},{id:"tapa",nombre:"Tapa superior",material:"EPS",capa:"EPS_TAPA",contorno:ve},{id:"inserto",nombre:"Inserto superior OSB 9 \xD7 40",material:"OSB",capa:"OSB_INSERTO",contorno:Li(0,t-40,9,t)},...C?[]:[{id:"perfilTInt",nombre:"Perfil T acero galvanizado 0,5 mm \xB7 lado interior",material:"ACERO",capa:"ACERO_PERFIL_T",contorno:Ie(u=>u),islas:[Li(9,28.75,15,38.85)],alojamiento:!0}],{id:"perfilTExt",nombre:"Perfil T acero galvanizado 0,5 mm \xB7 lado exterior",material:"ACERO",capa:"ACERO_PERFIL_T",contorno:Ie(u=>n-u),islas:[Li(n-15,28.75,n-9,38.85)],alojamiento:!0},...oe?[{id:"laminaAcustica",nombre:`L\xE1mina ac\xFAstica de alta densidad ${p} mm`,material:"ACUSTICA",capa:"LAMINA_ACUSTICA",contorno:oe,espesor:p}]:[],{id:"angulo",nombre:`\xC1ngulo de refuerzo ${en.lado} \xD7 ${en.lado} acero galvanizado ${en.e} mm`,material:"ACERO",capa:"ACERO_ANGULO",contorno:Je}],be=u=>{let h=new kt(...u[0]);return u.slice(1).forEach(b=>h.L(...b)),h.cerrar()};C&&it.push({id:"premarco",nombre:`Premarco ${C.nombre} (de obra, no se suministra)`,material:"ACERO",capa:"PREMARCO",deObra:!0,sinBorde:!0,islasAire:!0,contorno:be(C.po.exterior),islas:C.po.huecos.map(be)});let z=Math.atan2(M-g,Ze),Ge=new kt(f,0).L(x,0).L(x,20).L(2*v-(v+_*Math.cos(V)),g+_*Math.sin(V)).A(v,g,_,Math.PI-W,!0).L(x,M).L(v+Ze,M).A(v,g,_,Math.PI-z,!0).L(f,M).L(f,g+_*Math.sin(W)).A(v,g,_,V,!0).L(f,20).cerrar(),at=u=>new kt(f,M).L(f,m-ht.y1).S(X).L(f,u).L(f+Y,u).L(f+Y,m+ht.y1).S(ce).L(f+Y,M).cerrar(),_e=[at(t),Xa(at(t-1),v,!0),Li(x-6,t-1,n-ge,t),new kt(n-ge+ie,t-ye).L(n-ye,t-ye).L(n-ye,t-ge+ie).L(n-2*ye,t-ge+ie).L(n-2*ye,t-2*ye).L(n-ge+ie,t-2*ye).cerrar(),Li(n-1,t-30,n,t-ge),Li(9,t-40.5,9.5,t),Li(0,t-40.5,9,t-40),...C?[Li(0,0,E,T)]:[]],Ye={sup:Fc(s),int:Fc(r),ext:Fc(a)},Le=t+Ye.sup;if(Ye.sup||Ye.int||Ye.ext){let u=[];for(let A of[...it.filter(U=>!U.sinBorde).flatMap(U=>[U.contorno,...U.islas||[]]),Ge,..._e])for(let U of A)u.push(Sd(U),Ed(U));let h=(A,U,B,O)=>[...new Set(u.filter(D=>Math.abs(D[A]-U)<1e-9).map(D=>D[1-A]).filter(D=>D>B+1e-9&&D<O-1e-9))].sort((D,ee)=>D-ee),b=[];if(Ye.sup){let A=new kt(0,t);h(1,t,0,n).forEach(U=>A.L(U,t)),b.push({id:"recSup",nombre:`Recrecido superior \xB7 taco EPS grafitado ${Ye.sup} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"sup",espesor:Ye.sup,contorno:A.L(n,t).L(n,Le).L(0,Le).cerrar()})}let R=A=>{let U=h(0,A,0,Le);return Ye.sup&&!U.includes(t)&&U.push(t),U.sort((B,O)=>B-O)};if(Ye.int){let A=new kt(-Ye.int,0).L(0,0);R(0).forEach(U=>A.L(0,U)),b.push({id:"recInt",nombre:`Recrecido interior \xB7 taco EPS grafitado ${Ye.int} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"int",espesor:Ye.int,contorno:A.L(0,Le).L(-Ye.int,Le).cerrar()})}if(Ye.ext){let A=new kt(n,0).L(n+Ye.ext,0).L(n+Ye.ext,Le).L(n,Le);R(n).reverse().forEach(U=>A.L(n,U)),b.push({id:"recExt",nombre:`Recrecido exterior \xB7 taco EPS grafitado ${Ye.ext} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"ext",espesor:Ye.ext,contorno:A.cerrar()})}it.push(...b)}let F={x0:Ye.int?-Ye.int:0,x1:n+Ye.ext,y0:0,y1:Le,ancho:n+Ye.int+Ye.ext,alto:Le};return{P:n,L:e,H:t,a:f,b:x,rollo:{cx:v,cy:g,r:_,D:2*_},piezas:it,testero:rt,abertura:{x0:f,x1:x},aire:{camara:Ge,holguras:_e},lamina:{espesor:p,desarrollo:we,yMax:p?Fe:0},rec:Ye,envolvente:F,grande:l,formato:c,ext:c.ext,yTapa:M,catalogo:!l&&Ad({P:n,L:e,H:t}),premarco:C?{id:C.id,nombre:C.nombre,D:C.po.D,H:C.po.H,xP:E,yP:T}:null}}function tn(n,e=.5){let t=[];for(let i of n){if(i.t==="L"){t.push([i.x0,i.y0]);continue}let s=Ya(i),r=Math.max(2,Math.ceil(Math.abs(s)*i.r/e));for(let a=0;a<r;a++){let o=i.a0+s*a/r;t.push([i.cx+i.r*Math.cos(o),i.cy+i.r*Math.sin(o)])}}return t}function zs(n){let e=0;for(let t=0;t<n.length;t++){let[i,s]=n[t],[r,a]=n[(t+1)%n.length];e+=i*a-r*s}return e/2}function Ka(n,e=.2){return Math.abs(zs(tn(n.contorno,e)))}var Vc=[12.5,15],Gc=[1,2],Qa={estandar:{nombre:"Placa de yeso laminado est\xE1ndar (tipo A)",corto:"est\xE1ndar",lambda:.25,masa:{12.5:8.6,15:10.5}},acustica:{nombre:"Placa de yeso ac\xFAstica de alta densidad",corto:"ac\xFAstica alta densidad",lambda:.27,masa:{12.5:12.8,15:15.5}}},zg=n=>String(n).replace(".",",");function Hn(n,e={}){if(!n||!n.pyl)return null;let t={...Qa};for(let[l,c]of Object.entries(e||{}))t[l]={...t[l]||{},...c,masa:{...(t[l]||{}).masa||{},...(c||{}).masa||{}}};let i=t[n.pylTipo]?n.pylTipo:"estandar",s=t[i],r=Vc.includes(Number(n.pylEspesor))?Number(n.pylEspesor):12.5,a=Gc.includes(Number(n.pylCapas))?Number(n.pylCapas):1,o=(s.masa||{})[r]??0;return{tipo:i,capas:a,espesor:r,lambda:s.lambda,nombre:s.nombre,masa:a*o,masaPlaca:o,espesorTotal:a*r,texto:`${a===2?"2 \xD7 ":""}${zg(r)} mm ${s.corto||s.nombre}`,clave:`${i}:${a}x${r}:${s.lambda}`}}var Td=[["EPS_PARED_INTERIOR",1,"CONTINUOUS"],["EPS_PARED_EXTERIOR",5,"CONTINUOUS"],["EPS_TAPA",3,"CONTINUOUS"],["OSB_INSERTO",30,"CONTINUOUS"],["ACERO_PERFIL_T",6,"CONTINUOUS"],["ACERO_ANGULO",6,"CONTINUOUS"],["PREMARCO",9,"CONTINUOUS"],["LAMINA_ACUSTICA",14,"CONTINUOUS"],["EPS_RECRECIDO",8,"CONTINUOUS"],["PYL_OBRA",8,"CONTINUOUS"],["EJE_ROLLO",4,"DASHED"],["COTAS",2,"CONTINUOUS"],["TEXTO",7,"CONTINUOUS"]],Ot=n=>(Math.abs(n)<1e-9?0:n).toFixed(4),wd=n=>{let e=n*180/Math.PI%360;return e<0&&(e+=360),e},eo=class{constructor(){this.e=[],this.min=[1/0,1/0],this.max=[-1/0,-1/0],this.ox=0}ext(e,t){this.min=[Math.min(this.min[0],e),Math.min(this.min[1],t)],this.max=[Math.max(this.max[0],e),Math.max(this.max[1],t)]}linea(e,t,i,s,r){t+=this.ox,s+=this.ox,this.ext(t,i),this.ext(s,r),this.e.push("0","LINE","8",e,"10",Ot(t),"20",Ot(i),"30","0.0","11",Ot(s),"21",Ot(r),"31","0.0")}arco(e,t,i,s,r,a){t+=this.ox,this.ext(t-s,i-s),this.ext(t+s,i+s),this.e.push("0","ARC","8",e,"10",Ot(t),"20",Ot(i),"30","0.0","40",Ot(s),"50",wd(r).toFixed(6),"51",wd(a).toFixed(6))}circulo(e,t,i,s){t+=this.ox,this.ext(t-s,i-s),this.ext(t+s,i+s),this.e.push("0","CIRCLE","8",e,"10",Ot(t),"20",Ot(i),"30","0.0","40",Ot(s))}texto(e,t,i,s,r,a=!1,o=0){t+=this.ox,this.ext(t,i);let l=["0","TEXT","8",e,"10",Ot(t),"20",Ot(i),"30","0.0","40",Ot(s),"1",r];o&&l.push("50",o.toFixed(3)),a&&l.push("72","1","11",Ot(t),"21",Ot(i),"31","0.0"),this.e.push(...l)}contorno(e,t){for(let i of t)i.t==="L"?this.linea(e,i.x0,i.y0,i.x1,i.y1):Ya(i)>0?this.arco(e,i.cx,i.cy,i.r,i.a0,i.a1):this.arco(e,i.cx,i.cy,i.r,i.a1,i.a0)}cota(e,t,i,s,r,a=3.5){let o="COTAS";if(r==="h"){let c=i,[d,p]=e,[f,x]=t;this.linea(o,d,p,d,c+Math.sign(c-p)*2),this.linea(o,f,x,f,c+Math.sign(c-x)*2),this.linea(o,d,c,f,c),this.linea(o,d-2/2,c-2/2,d+2/2,c+2/2),this.linea(o,f-2/2,c-2/2,f+2/2,c+2/2),this.texto(o,(d+f)/2,c+1.5,a,s,!0)}else{let c=i,[d,p]=e,[f,x]=t;this.linea(o,d,p,c+Math.sign(c-d)*2,p),this.linea(o,f,x,c+Math.sign(c-f)*2,x),this.linea(o,c,p,c,x),this.linea(o,c-2/2,p-2/2,c+2/2,p+2/2),this.linea(o,c-2/2,x-2/2,c+2/2,x+2/2),this.texto(o,c-1.5,(p+x)/2,a,s,!0,90)}}documento(){let t=this.min.map(a=>a-5),i=this.max.map(a=>a+5),s=["0","SECTION","2","HEADER","9","$ACADVER","1","AC1009","9","$DWGCODEPAGE","3","ANSI_1252","9","$INSBASE","10","0.0","20","0.0","30","0.0","9","$EXTMIN","10",Ot(t[0]),"20",Ot(t[1]),"30","0.0","9","$EXTMAX","10",Ot(i[0]),"20",Ot(i[1]),"30","0.0","9","$LIMMIN","10",Ot(t[0]),"20",Ot(t[1]),"9","$LIMMAX","10",Ot(i[0]),"20",Ot(i[1]),"9","$LTSCALE","40","5.0","0","ENDSEC"],r=["0","SECTION","2","TABLES","0","TABLE","2","LTYPE","70","2","0","LTYPE","2","CONTINUOUS","70","0","3","Solid line","72","65","73","0","40","0.0","0","LTYPE","2","DASHED","70","0","3","__ __ __","72","65","73","2","40","0.75","49","0.5","49","-0.25","0","ENDTAB","0","TABLE","2","LAYER","70",String(Td.length+1),"0","LAYER","2","0","70","0","62","7","6","CONTINUOUS",...Td.flatMap(([a,o,l])=>["0","LAYER","2",a,"70","0","62",String(o),"6",l]),"0","ENDTAB","0","TABLE","2","STYLE","70","1","0","STYLE","2","STANDARD","70","0","40","0.0","41","1.0","50","0.0","71","0","42","2.5","3","txt","4","","0","ENDTAB","0","ENDSEC"];return[...s,...r,"0","SECTION","2","ENTITIES",...this.e,"0","ENDSEC","0","EOF"].join(`\r
`)+`\r
`}};function Cd(n){let e=new Uint8Array(n.length);for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);e[t]=i<256?i:63}return e}function Rd(n,e,t={}){let i=new eo;return Id(i,n,e,t),i.documento()}function Hc(n,e={}){let t=new eo,i=0;for(let{sec:s,cfg:r,titulo:a}of n){let o=s.envolvente||{x0:0,x1:s.P};t.ox=i+20-o.x0,Id(t,s,r,{...e,titulo:a}),i+=o.x1-o.x0+20+330}return t.documento()}function Id(n,e,t,{cotas:i=!0,pyl:s=!0,titulo:r=""}={}){for(let g of e.piezas){n.contorno(g.capa,g.contorno);for(let m of g.islas||[])n.contorno(g.capa,m)}let a=s?Hn(t,t.catalogoPlacas):null,o=e.envolvente||{x0:0,x1:e.P,y1:e.H},l=e.rec||{},c=o.y1;if(a){for(let g=0;g<a.capas;g++){let m=o.x0-g*a.espesor,M=o.x0-(g+1)*a.espesor;n.linea("PYL_OBRA",m,0,M,0),n.linea("PYL_OBRA",M,0,M,c),n.linea("PYL_OBRA",M,c,m,c)}n.texto("TEXTO",o.x0-a.espesorTotal/2,c/2,3,`PYL ${a.texto} (obra, solo c\xE1lculo)`,!0,90)}let{cx:d,cy:p,r:f}=e.rollo;if(n.circulo("EJE_ROLLO",d,p,f),n.linea("EJE_ROLLO",d-6,p,d+6,p),n.linea("EJE_ROLLO",d,p-6,d,p+6),n.texto("TEXTO",d,p-14,4,`\xD8 c\xE1mara rollo ${un(2*f)}`,!0),i){let{P:g,H:m,L:M}=e;n.cota([0,0],[g,0],-22,`${un(g)}`,"h"),n.cota([o.x1,0],[o.x1,m],o.x1+22,`${un(m)}`,"v"),(l.sup||l.int||l.ext)&&(n.cota([o.x0,0],[o.x1,0],-34,`total ${un(o.x1-o.x0)}`,"h"),n.cota([o.x1,0],[o.x1,c],o.x1+36,`total ${un(c)}`,"v"),l.sup&&n.cota([o.x1,m],[o.x1,c],o.x1+22,`${un(l.sup)}`,"v",3)),n.cota([0,p],[M,p],p+16,`${un(M)}`,"h",3);let C=e.ext??15;n.cota([g-C,p],[g,p],p+16,un(C),"h",3),n.cota([e.a,0],[e.b,0],-10,`abertura ${un(e.b-e.a)}`,"h",3)}n.texto("TEXTO",o.x0+2,c+10,5,"INTERIOR"),n.texto("TEXTO",o.x1-28,c+10,5,"EXTERIOR");let x=t.ancho+t.apoyoIzq+t.apoyoDer,_=[`AISLANTECH - Caj\xF3n t\xFAnel a medida - SECCI\xD3N TRANSVERSAL${r?" - "+r:""}`,`Profundidad ${e.P} mm \xB7 Pared interior ${e.L} mm \xB7 Altura ${e.H} mm \xB7 \xD8 c\xE1mara ${un(2*f)} mm`,`Longitud ${x} mm (hueco ${t.ancho} + apoyos ${t.apoyoIzq} / ${t.apoyoDer}) \xB7 Testeros OSB ${t.testero} mm`,`${t.referencia?"Ref.: "+t.referencia+" \xB7 ":""}Unidades: mm \xB7 Escala 1:1 \xB7 ${t.fecha||""}`];(l.sup||l.int||l.ext)&&_.splice(3,0,`Recrecidos EPS grafitado: superior ${l.sup||0} \xB7 interior ${l.int||0} \xB7 exterior ${l.ext||0} mm \xB7 secci\xF3n total ${un(o.x1-o.x0)} \xD7 ${un(c)} mm`),e.lamina&&e.lamina.espesor&&_.splice(3,0,`L\xE1mina ac\xFAstica de alta densidad ${e.lamina.espesor} mm en la cara de la pared interior (lado del rollo)`),e.grande&&_.push(`GRAN FORMATO - tapa ${un(e.formato.tapa)} mm (m\xEDn. ${un(e.formato.sup)} sobre el rollo) y pared exterior m\xEDn. ${un(e.ext)} mm`),e.catalogo||_.push("CONFIGURACI\xD3N PERSONALIZADA - pendiente de revisi\xF3n t\xE9cnica");let v=l.sup||l.int||l.ext?-46:-40;_.forEach((g,m)=>n.texto("TEXTO",o.x0,v-m*7,4,g))}function un(n){return Number.isInteger(n)?String(n):n.toFixed(1).replace(".",",")}var kg="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";function an(){let n=new Uint8Array(16);globalThis.crypto.getRandomValues(n),n[6]=n[6]&15|64,n[8]=n[8]&63|128;let e=0n;for(let i of n)e=e<<8n|BigInt(i);let t="";for(let i=0;i<22;i++)t=kg[Number(e&63n)]+t,e>>=6n;return t}function Bt(n){if(n==null)return"$";let e="";for(let t of String(n)){let i=t.codePointAt(0);t==="'"?e+="''":t==="\\"?e+="\\\\":i>=32&&i<=126?e+=t:i<=65535?e+="\\X2\\"+i.toString(16).toUpperCase().padStart(4,"0")+"\\X0\\":e+="\\X4\\"+i.toString(16).toUpperCase().padStart(8,"0")+"\\X0\\"}return`'${e}'`}function Mt(n){if(!Number.isFinite(n))throw new Error("IFC: n\xFAmero no v\xE1lido");let e=(Math.abs(n)<1e-9?0:n).toPrecision(12).replace(/0+$/,"").replace(/\.$/,".");return!e.includes(".")&&!e.includes("e")&&(e+="."),e.replace("e","E").replace(/\.E/,".E")}var Wc=class{constructor(){this.l=[]}add(e){return this.l.push(e),`#${this.l.length}`}texto(e){return["ISO-10303-21;","HEADER;",...e,"ENDSEC;","DATA;",...this.l.map((t,i)=>`#${i+1}=${t};`),"ENDSEC;","END-ISO-10303-21;",""].join(`
`)}},$g={EPS:[.894,.906,.918],OSB:[.788,.635,.153],ACERO:[.663,.702,.741],ACUSTICA:[.365,.251,.216],NEOPOR:[.655,.678,.706]},Vg={EPS:".INSULATION.",OSB:".USERDEFINED.",ACERO:".USERDEFINED.",ACUSTICA:".USERDEFINED.",NEOPOR:".INSULATION."},Gg={EPS:"$",OSB:"'Tablero OSB'",ACERO:"'Pieza de acero galvanizado'",ACUSTICA:"'L\xE1mina ac\xFAstica'",NEOPOR:"'Recrecido'"};function Pd(n,e={}){let t=new Wc,i=e.lambdaFijos||{OSB:.13,ACERO:50},s=e.fecha||new Date,r=Math.floor(s.getTime()/1e3),a=(be,z,Se)=>t.add(`IFCCARTESIANPOINT((${Mt(be)},${Mt(z)},${Mt(Se)}))`),o=(be,z)=>t.add(`IFCCARTESIANPOINT((${Mt(be)},${Mt(z)}))`),l=(be,z,Se)=>t.add(`IFCDIRECTION((${Mt(be)},${Mt(z)},${Mt(Se)}))`),c=a(0,0,0),d=l(0,0,1),p=l(1,0,0),f=l(0,-1,0),x=(be=c,z="$",Se="$")=>t.add(`IFCAXIS2PLACEMENT3D(${be},${z},${Se})`),_=t.add("IFCORGANIZATION($,'AISLANTECH',$,$,$)"),v=t.add(`IFCPERSON($,${Bt("Presupuestador web")},$,$,$,$,$,$)`),g=t.add(`IFCPERSONANDORGANIZATION(${v},${_},$)`),m=t.add(`IFCAPPLICATION(${_},'2',${Bt("Presupuestador caj\xF3n t\xFAnel AISLANTECH")},'aislantech-cajon')`),M=t.add(`IFCOWNERHISTORY(${g},${m},$,.ADDED.,${r},$,$,${r})`),C=t.add("IFCSIUNIT(*,.LENGTHUNIT.,.MILLI.,.METRE.)"),E=t.add("IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.)"),T=t.add("IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.)"),P=t.add("IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.)"),y=t.add("IFCSIUNIT(*,.MASSUNIT.,.KILO.,.GRAM.)"),S=t.add("IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.DEGREE_CELSIUS.)"),L=t.add("IFCSIUNIT(*,.POWERUNIT.,$,.WATT.)"),N=t.add("IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)"),V=t.add("IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.KELVIN.)"),W=(be,z)=>t.add(`IFCDERIVEDUNITELEMENT(${be},${z})`),Z=t.add(`IFCDERIVEDUNIT((${W(L,1)},${W(N,-1)},${W(V,-1)}),.THERMALCONDUCTANCEUNIT.,$)`),k=t.add(`IFCDERIVEDUNIT((${W(L,1)},${W(N,-2)},${W(V,-1)}),.THERMALTRANSMITTANCEUNIT.,$)`),J=t.add("IFCSIUNIT(*,.PRESSUREUNIT.,$,.PASCAL.)"),X=t.add("IFCSIUNIT(*,.TIMEUNIT.,$,.SECOND.)"),Y=t.add(`IFCDERIVEDUNIT((${W(N,1)},${W(X,-1)}),.LINEARVELOCITYUNIT.,$)`),ue=t.add("IFCMONETARYUNIT('EUR')"),Q=t.add(`IFCUNITASSIGNMENT((${[C,E,T,P,y,S,Z,k,J,X,Y,ue].join(",")}))`),se=t.add(`IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,${x()},$)`),ce=t.add(`IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,${se},$,.MODEL_VIEW.,$)`),Ie=t.add(`IFCPROJECT('${an()}',${M},${Bt(e.nombreProyecto||"Presupuesto caj\xF3n t\xFAnel")},${Bt("Generado por el presupuestador de caj\xF3n t\xFAnel a medida de AISLANTECH")},$,$,$,(${se}),${Q})`),De=t.add(`IFCLOCALPLACEMENT($,${x()})`),oe=t.add(`IFCSITE('${an()}',${M},'Emplazamiento',$,$,${De},$,$,.ELEMENT.,$,$,$,$,$)`),Ee=t.add(`IFCLOCALPLACEMENT(${De},${x()})`),we=t.add(`IFCBUILDING('${an()}',${M},'Edificio',$,$,${Ee},$,$,.ELEMENT.,$,$,$)`),Fe=t.add(`IFCLOCALPLACEMENT(${Ee},${x()})`),me=t.add(`IFCBUILDINGSTOREY('${an()}',${M},'Planta',$,$,${Fe},$,$,.ELEMENT.,0.)`);t.add(`IFCRELAGGREGATES('${an()}',${M},$,$,${Ie},(${oe}))`),t.add(`IFCRELAGGREGATES('${an()}',${M},$,$,${oe},(${we}))`),t.add(`IFCRELAGGREGATES('${an()}',${M},$,$,${we},(${me}))`);let Pe=new Map,ut=new Map,Be=(be,z,Se,Ge,at)=>{let _e=`${be}|${z}|${Se}`;if(Pe.has(_e))return Pe.get(_e);let Ye=t.add(`IFCMATERIAL(${Bt(z)},$,${Bt(Ge)})`),Le=[`IFCPROPERTYSINGLEVALUE('ThermalConductivity',$,IFCTHERMALCONDUCTIVITYMEASURE(${Mt(Se)}),$)`].map(u=>t.add(u));t.add(`IFCMATERIALPROPERTIES('Pset_MaterialThermal',$,(${Le.join(",")}),${Ye})`),at&&t.add(`IFCMATERIALPROPERTIES('Pset_MaterialCommon',$,(${t.add(`IFCPROPERTYSINGLEVALUE('MassDensity',$,IFCMASSDENSITYMEASURE(${Mt(at)}),$)`)}),${Ye})`);let F={m:Ye,piezas:[],clave:be};return Pe.set(_e,F),F},Ve=be=>{if(ut.has(be))return ut.get(be);let[z,Se,Ge]=$g[be]||[.7,.7,.7],at=t.add(`IFCSURFACESTYLE(${Bt(be)},.BOTH.,(${t.add(`IFCSURFACESTYLESHADING(${t.add(`IFCCOLOURRGB($,${Mt(z)},${Mt(Se)},${Mt(Ge)})`)},0.)`)}))`);return ut.set(be,at),at},Ze=be=>{let Se=tn(be,.5).map(([Ge,at])=>o(Ge,at));return Se.push(Se[0]),t.add(`IFCPOLYLINE((${Se.join(",")}))`)},le=(be,z,Se,Ge)=>t.add(`IFCPOLYLINE((${[o(be,z),o(Se,z),o(Se,Ge),o(be,Ge),o(be,z)].join(",")}))`),ve=(be,z,Se)=>t.add(`IFCEXTRUDEDAREASOLID(${be},${x(a(0,Se,0),f,p)},${l(0,0,1)},${Mt(Se-z)})`),ge=(be,z,Se)=>z&&z.length?t.add(`IFCARBITRARYPROFILEDEFWITHVOIDS(.AREA.,${Bt(Se)},${Ze(be)},(${z.map(Ze).join(",")}))`):t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,${Bt(Se)},${Ze(be)})`),ye=(be,z)=>{for(let Se of be)t.add(`IFCSTYLEDITEM(${Se},(${Ve(z)}),$)`);return t.add(`IFCPRODUCTDEFINITIONSHAPE($,$,(${t.add(`IFCSHAPEREPRESENTATION(${ce},'Body','SweptSolid',(${be.join(",")}))`)}))`)},ie=(be,z,Se)=>t.add(`IFCPROPERTYSINGLEVALUE(${Bt(be)},${Se?Bt(Se):"$"},${z},$)`),Je=(be,z,Se)=>{let Ge=t.add(`IFCPROPERTYSET('${an()}',${M},${Bt(be)},$,(${Se.join(",")}))`);t.add(`IFCRELDEFINESBYPROPERTIES('${an()}',${M},$,$,(${z.join(",")}),${Ge})`)},ze=[],rt=0;n.forEach((be,z)=>{let{sec:Se,cfg:Ge,pre:at,termico:_e}=be,Ye=Ge.ancho+Ge.apoyoIzq+Ge.apoyoDer,Le=Ge.testero,F=0,u=Ye,h=["Caj\xF3n t\xFAnel",be.titulo,Ge.referencia].filter(Boolean).join(" \xB7 "),b=t.add(`IFCLOCALPLACEMENT(${Fe},${x(a(rt,0,0))})`),R=Se.envolvente||{x0:0,x1:Se.P,y1:Se.H},A=Se.rec||{},U=!!(A.sup||A.int||A.ext);rt+=R.x1-R.x0+600;let B=`P ${Se.P} \xD7 H ${Se.H} \xD7 L ${Ye} mm \xB7 pared interior ${Se.L} mm \xB7 \xD8 c\xE1mara ${+Se.rollo.D.toFixed(1)} mm${U?` \xB7 recrecidos sup. ${A.sup||0} / int. ${A.int||0} / ext. ${A.ext||0} mm (total ${R.x1-R.x0} \xD7 ${R.y1})`:""}`,O=t.add(`IFCELEMENTASSEMBLY('${an()}',${M},${Bt(h)},${Bt(B)},${Bt("Caj\xF3n t\xFAnel de persiana")},${b},$,${Bt(Ge.referencia||null)},.FACTORY.,.USERDEFINED.)`);ze.push(O);let D=[],ee=(fe,He,ot,vt,Rt=null)=>{let Pt=t.add(`IFCLOCALPLACEMENT(${b},${x()})`),wt=t.add(`IFCBUILDINGELEMENTPART('${an()}',${M},${Bt(fe)},${Bt(Rt)},${Gg[He]},${Pt},${ye(vt,He)},$,${Vg[He]})`);return D.push(wt),ot.piezas.push(wt),wt},w=be.lamina||{};for(let fe of Se.piezas){let He=Ja.includes(fe.id),ot=[ve(ge(fe.contorno,fe.islas,fe.nombre),He?F+Le:F,He?u-Le:u)],vt;if(fe.material==="EPS")vt=Be("EPS",be.matEPS.nombre,be.matEPS.lambda,"Aislamiento",be.matEPS.densidad);else if(fe.material==="NEOPOR"){let Rt=be.matRec||be.matEPS;vt=Be("NEOPOR",Rt.nombre,Rt.lambda,"Aislamiento",Rt.densidad)}else fe.material==="OSB"?vt=Be("OSB","Tablero OSB",i.OSB,"Madera"):fe.material==="ACUSTICA"?vt=Be("ACUSTICA",`${w.nombre||"L\xE1mina ac\xFAstica de alta densidad"} (\u03BB provisional)`,w.lambda??.25,"Ac\xFAstico"):vt=Be("ACERO","Acero galvanizado",i.ACERO,"Acero",7850);if(fe.id==="angulo"){let{lado:Rt,e:Pt}=en,wt=Se.P,_n=Se.H,Tn=(Vn,is,Us,Ga)=>t.add(`IFCEXTRUDEDAREASOLID(${t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,${le(Vn,is,Us,Ga)})`)},${x()},${d},${Mt(_n)})`);ot.push(Tn(wt,F,wt+Pt,F+Rt),Tn(wt-Rt,F-Pt,wt+Pt,F),Tn(wt,u-Rt,wt+Pt,u),Tn(wt-Rt,u,wt+Pt,u+Pt))}ee(fe.nombre,fe.material,vt,ot,fe.alojamiento?"Geometr\xEDa del alojamiento del perfil; la chapa de 0,5 mm va plegada dentro":null)}let G=Be("OSB","Tablero OSB",i.OSB,"Madera"),H=()=>t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,'Testero',${Ze(Se.testero)})`);ee(`Testero izquierdo OSB ${Le} mm`,"OSB",G,[ve(H(),F,F+Le)]),ee(`Testero derecho OSB ${Le} mm`,"OSB",G,[ve(H(),u-Le,u)]),t.add(`IFCRELAGGREGATES('${an()}',${M},$,$,${O},(${D.join(",")}))`);let re=fe=>`IFCPOSITIVELENGTHMEASURE(${Mt(fe)})`,ne=fe=>`IFCLABEL(${Bt(fe)})`,de=fe=>`IFCTEXT(${Bt(fe)})`,xe=[ie("Fabricante",ne("AISLANTECH")),ie("Producto",ne("Caj\xF3n t\xFAnel a medida")),ie("Referencia",ne(Ge.referencia||"\u2014")),ie("TipoSeccion",ne(Se.catalogo?"Cat\xE1logo":`${Se.grande?"Gran formato":"Personalizada"} (requiere revisi\xF3n t\xE9cnica)`)),ie("Profundidad",re(Se.P)),ie("Altura",re(Se.H)),ie("ParedInterior",re(Se.L),"Espesor m\xEDnimo de la pared interior frente al rollo"),ie("ParedExterior",re(Se.ext??15),"Espesor m\xEDnimo de la pared exterior frente al rollo"),ie("Serie",ne(Se.grande?"Gran formato (pared exterior \xD7 1,8 y tapa \xD7 1,5)":"Est\xE1ndar")),ie("EspesorTapa",re(Se.formato?Se.formato.tapa:40)),ie("Longitud",re(Ye)),ie("AnchoHueco",re(Ge.ancho)),ie("ApoyoIzquierdo",re(Ge.apoyoIzq)),ie("ApoyoDerecho",re(Ge.apoyoDer)),ie("DiametroCamaraRollo",re(Se.rollo.D)),ie("AberturaInferior",re(Se.b-Se.a)),ie("Testeros",ne(`2 \xD7 OSB ${Le} mm`)),ie("MaterialAislante",ne(be.matEPS.nombre)),ie("LambdaAislante",`IFCTHERMALCONDUCTIVITYMEASURE(${Mt(be.matEPS.lambda)})`),ie("PerfilesT",ne("2 \xD7 perfil T de acero galvanizado plegado 0,5 mm")),ie("AnguloRefuerzo",ne(`${en.lado} \xD7 ${en.lado} mm acero galvanizado ${en.e} mm con pliegues de ${en.pliegue} mm`)),ie("LaminaAcustica",ne(Se.lamina&&Se.lamina.espesor?`${w.nombre||"L\xE1mina ac\xFAstica de alta densidad"} ${Se.lamina.espesor} mm (cara del rollo, pared interior)`:"Sin l\xE1mina")),ie("Recrecidos",ne(U?`${(be.matRec||be.matEPS).nombre}: superior ${A.sup||0} \xB7 interior ${A.int||0} \xB7 exterior ${A.ext||0} mm`:"Sin recrecidos"),"Tacos pegados al caj\xF3n en toda su longitud"),...U?[ie("AnchoTotalSeccion",re(R.x1-R.x0),"Profundidad con recrecidos"),ie("AltoTotalSeccion",re(R.y1),"Altura con recrecido superior")]:[],ie("PlacaYesoEnCalculo",`IFCBOOLEAN(${be.placa?".T.":".F."})`,"Placa de yeso de obra considerada solo en el c\xE1lculo; no se suministra"),...be.placa?[ie("PlacaYeso",ne(`${be.placa.texto} \xB7 ${be.placa.masa} kg/m\xB2 \xB7 \u03BB ${be.placa.lambda}`),"Obra; no forma parte del suministro")]:[],ie("Cantidad",`IFCCOUNTMEASURE(${Math.max(1,Math.floor(Ge.cantidad||1))})`)];at&&xe.push(ie("PrecioUnitarioSinIVA",`IFCMONETARYMEASURE(${Mt(at.unidad)})`,"Orientativo, sujeto a revisi\xF3n t\xE9cnica")),Je("Pset_AislantechCajonTunel",[O],xe);let $e=e.condiciones||{},pe=_e?[ie("ThermalTransmittance",`IFCTHERMALTRANSMITTANCEMEASURE(${Mt(+_e.U.toFixed(3))})`,"Usb del caj\xF3n aislado (EN ISO 10077-2)"),ie("L2D",`IFCREAL(${Mt(+_e.L2D.toFixed(4))})`,"Coeficiente de acoplamiento t\xE9rmico 2D, W/(m\xB7K)"),ie("fRsi",`IFCPOSITIVERATIOMEASURE(${Mt(+_e.fRsi.toFixed(3))})`,`EN ISO 13788 \xB7 Rsi 0,25 \xB7 criterio \u2265 ${_e.fRsiMin??$e.fRsiMin??.7}`),ie("CumpleFRsi",`IFCBOOLEAN(${_e.cumpleFRsi?".T.":".F."})`),ie("TsiMin",`IFCTHERMODYNAMICTEMPERATUREMEASURE(${Mt(+_e.tsiMin.toFixed(2))})`,`\u03B8i ${_e.ti} \xB0C / \u03B8e ${_e.te} \xB0C`),ie("Metodo",de(`Diferencias finitas 2D, n\xFAcleo Aislantherm ${_e.version||e.nucleo||""}; caj\xF3n aislado, base y coronaci\xF3n adiab\xE1ticas`))]:[ie("Estado",ne("Sin calcular"),"Calcula la t\xE9rmica en el presupuestador antes de exportar")];Je("Pset_AislantechCajonTermico",[O],pe);let Ae=be.persiana;if(Ae){let fe=vt=>`IFCBOOLEAN(${vt?".T.":".F."})`,He=Ae.viento,ot=[ie("AltoHueco",re(Ae.alto)),ie("SistemaLama",ne(Ae.sistema)),ie("DiametroEje",re(Ae.eje)),ie("DiametroRollo",re(+Ae.D.toFixed(1)),"Persiana subida, \u221A(eje\xB2 + k \xB7 alto); estimaci\xF3n"),ie("RolloCabeEnCamara",fe(Ae.cabe)),ie("Estado",ne({ok:"Cumple",panos:`Necesita ${He&&He.panos} pa\xF1os`,consultar:"Fuera de la tabla ensayada: consultar","no-cabe":"El rollo no cabe en la c\xE1mara"}[Ae.estado]))];He&&ot.push(ie("ZonaEolica",ne(He.zona),"CTE DB-SE-AE, Anejo D, Figura D.1"),ie("VelocidadBasica",`IFCLINEARVELOCITYMEASURE(${Mt(He.vb)})`),ie("GradoAspereza",ne(He.entorno)),ie("AlturaReferencia",re(He.altura*1e3),"Altura del hueco m\xE1s alto de la obra"),ie("PresionViento",`IFCPRESSUREMEASURE(${Mt(Math.round(He.pa))})`,`p = \xBD\xB71,25\xB7vb\xB2\xB7ce\xB7Cp, Cp ${be.cp??.18}`),ie("ClaseVientoRequerida",ne(He.clase||"< V2"),"UNE-EN 13659"),...He.fuera?[]:[ie("AnchoMaximoPano",re(Math.round(He.anchoMax))),ie("NumeroPanos",`IFCCOUNTMEASURE(${He.panos})`)]),Ae.estado!=="ok"&&Ae.alternativa&&ot.push(ie("SistemaAlternativo",ne(`${Ae.alternativa.sistema} \xB7 eje \xD8 ${Ae.alternativa.eje}`))),Je("Pset_AislantechPersiana",[O],ot)}let ke=at&&at.medidas;if(ke){let fe=[t.add(`IFCQUANTITYLENGTH('Longitud',$,$,${Mt(Ye)},$)`),t.add(`IFCQUANTITYVOLUME('VolumenAislante',$,$,${Mt(ke.volEPS)},$)`),t.add(`IFCQUANTITYAREA('SuperficieTesteros',$,$,${Mt(ke.m2Testeros)},$)`),t.add(`IFCQUANTITYLENGTH('LongitudPerfilesT',$,$,${Mt(ke.mlPerfiles*1e3)},$)`),t.add(`IFCQUANTITYLENGTH('LongitudAngulo',$,$,${Mt(ke.mlAngulo*1e3)},$)`)];ke.m2Lamina>0&&fe.push(t.add(`IFCQUANTITYAREA('SuperficieLaminaAcustica',$,$,${Mt(ke.m2Lamina)},$)`)),ke.volRecrecido>0&&fe.push(t.add(`IFCQUANTITYVOLUME('VolumenRecrecidos',$,$,${Mt(ke.volRecrecido)},$)`));let He=t.add(`IFCELEMENTQUANTITY('${an()}',${M},'Qto_AislantechCajonTunel',$,$,(${fe.join(",")}))`);t.add(`IFCRELDEFINESBYPROPERTIES('${an()}',${M},$,$,(${O}),${He})`)}}),t.add(`IFCRELCONTAINEDINSPATIALSTRUCTURE('${an()}',${M},$,$,(${ze.join(",")}),${me})`);for(let{m:be,piezas:z}of Pe.values())z.length&&t.add(`IFCRELASSOCIATESMATERIAL('${an()}',${M},$,$,(${z.join(",")}),${be})`);let it=s.toISOString().slice(0,19);return t.texto(["FILE_DESCRIPTION(('ViewDefinition [ReferenceView_V1.2]'),'2;1');",`FILE_NAME(${Bt(e.nombreArchivo||"cajon_tunel.ifc")},'${it}',(''),('AISLANTECH'),'Presupuestador cajon tunel','Presupuestador cajon tunel AISLANTECH','');`,"FILE_SCHEMA(('IFC4'));"])}function vn(n,e){return(n.materiales||[]).find(t=>t.id===e)||(n.materiales||[])[0]}function hs(n){return vn(n,(n.recrecido||{}).material||"eps_g")}function jc(n,e){let t=e.ancho+e.apoyoIzq+e.apoyoDer,i=e.testero,s={};for(let c of n.piezas)s[c.id]=Ka(c);let r=n.piezas.filter(c=>c.recrecido),a=Math.abs(zs(tn(n.testero,.2))),o=t-2*i,l=c=>c/1e9;return{longitud:t,volEPS:l(s.paredExt*t+(s.paredInt+s.tapa)*o),mlInserto:t/1e3,nPerfiles:n.piezas.some(c=>c.id==="perfilTInt")?2:1,mlPerfiles:(t+(n.piezas.some(c=>c.id==="perfilTInt")?o:0))/1e3,mlAngulo:(t+2*n.H)/1e3,m2Testeros:2*a/1e6,volRecrecido:l(r.reduce((c,d)=>c+s[d.id],0)*t),mlRecrecido:r.length*t/1e3,m2Lamina:n.lamina&&n.lamina.espesor?n.lamina.desarrollo*o/1e6:0,areaSeccion:{...s,testero:a}}}function to(n,e,t){let i=jc(n,e),s=vn(t,e.material),r=Math.max(1,Math.floor(e.cantidad||1)),a=[],o=(M,C,E,T)=>a.push({concepto:M,cant:C,ud:E,precio:T,importe:C*T});if(o(`${s.nombre} (paredes y tapa)`,i.volEPS,"m\xB3",s.precio_m3??t.eps_m3),o("Inserto OSB 9 \xD7 40 mm",i.mlInserto,"m",t.osbInserto_ml),o(`Perfiles T acero galvanizado 0,5 mm (${i.nPerfiles} ud${i.nPerfiles>1?"s":""}.)`,i.mlPerfiles,"m",t.perfilT_ml??t.pvcPerfil_ml),o(`\xC1ngulo de refuerzo ${en.lado} \xD7 ${en.lado} acero galvanizado`,i.mlAngulo,"m",t.angulo_ml??0),o(`Testeros OSB ${e.testero} mm (2 uds.)`,i.m2Testeros,"m\xB2",t.testero_m2[e.testero]),o("Corte CNC y montaje",i.longitud/1e3,"m",t.manoObra_ml),o("Preparaci\xF3n de pedido",1,"ud",t.fijoUnidad),i.m2Lamina>0){let M=t.laminaAcustica||{},C=n.lamina.espesor;o(`${M.nombre||"L\xE1mina ac\xFAstica de alta densidad"} ${C} mm`,i.m2Lamina,"m\xB2",(M.precio_m2||{})[C]??0)}if(i.volRecrecido>0){let M=hs(t),C=n.rec,E=[C.sup&&`sup. ${C.sup}`,C.int&&`int. ${C.int}`,C.ext&&`ext. ${C.ext}`].filter(Boolean).join(" \xB7 ");o(`Recrecidos ${M.nombre} (${E} mm)`,i.volRecrecido,"m\xB3",M.precio_m3??t.eps_m3),o("Corte y pegado de recrecidos",i.mlRecrecido,"m",t.recrecido_ml??0)}let l=a.reduce((M,C)=>M+C.importe,0),c=!n.catalogo&&t.recargoPersonalizada>0?t.recargoPersonalizada:0,d=cs(l*t.coeficienteVenta*(1+c)),p=Math.max(0,Math.min(6,Math.floor(Number(e.nCartelas)||0))),f=t.flecha||{},x=n.H+(n.rec&&n.rec.sup||0)+20>(f.cartelaAltaDesde??300),_=x&&typeof f.cartelaAlta_ud=="number"&&typeof f.cartela_ud=="number"?f.cartelaAlta_ud:f.cartela_ud,v=typeof _=="number"&&_>=0,g={alta:x,porCajon:p,total:p*r,unidad:v?_:null,importe:v?cs(p*r*_):0,pendiente:p>0&&!v},m=cs(d*r+g.importe);return{medidas:i,lineas:a,coste:l,recargo:c,unidad:d,cantidad:r,base:m,cartelas:g,moneda:t.moneda}}function Ld(n,e){let t=a=>typeof a=="number"&&Number.isFinite(a)?a:void 0,i={eps_g:t(e.eps_g_m3),eps:t(e.eps_m3)};n.materiales=(n.materiales||[]).map(a=>i[a.id]!==void 0?{...a,precio_m3:i[a.id]}:a);for(let a of["osbInserto_ml","perfilT_ml","angulo_ml","manoObra_ml","fijoUnidad","recrecido_ml","coeficienteVenta","recargoPersonalizada","envioBarcelonaMinimo"])t(e[a])!==void 0&&(n[a]=e[a]);n.testero_m2={...n.testero_m2,...t(e.testero15_m2)!==void 0?{15:e.testero15_m2}:{},...t(e.testero9_m2)!==void 0?{9:e.testero9_m2}:{}};let s=n.laminaAcustica||(n.laminaAcustica={precio_m2:{}}),r={};for(let a of[3,4,5])t(e[`lamina${a}_m2`])!==void 0&&(r[a]=e[`lamina${a}_m2`]);return s.precio_m2={...s.precio_m2||{},...r},n}var qc={barcelona:"Env\xEDo gratuito a la provincia de Barcelona",taller:"Recogida en taller (Caldes d'Estrac)",consultar:"Transporte a consultar"};var Hg=2e3,Xc=n=>n.envioBarcelonaMinimo??Hg,Yc=n=>/^08\d{3}$/.test(String(n??"").trim());function Zc(n,e,t,i){if(!qc[n])return"Modo de entrega no v\xE1lido.";if(n!=="barcelona")return"";let s=Xc(i);return e<s?`El env\xEDo gratuito a la provincia de Barcelona es para pedidos desde ${s.toLocaleString("es-ES")} \u20AC sin IVA.`:t!==void 0&&!Yc(t)?"El env\xEDo gratuito es solo para la provincia de Barcelona (c\xF3digos postales 08xxx).":""}function Nd(n,e,t){let s=cs(n.reduce((r,a)=>r+a,0));return{subtotal:s,portes:0,...no([s,0],e)}}function no(n,e){let t=cs(n.reduce((s,r)=>s+r,0)),i=cs(t*e.iva);return{base:t,iva:i,total:cs(t+i)}}var cs=n=>Math.round(n*100)/100;function Jc(n,e){let t=[],i=(o,l,c,d)=>{(!Number.isFinite(o)||o<c||o>d)&&t.push(`${l}: entre ${c} y ${d} mm`)};i(n.ancho,"Ancho del hueco",e.anchoMin,e.anchoMax),i(n.apoyoIzq,"Apoyo izquierdo",e.apoyoMin,e.apoyoMax),i(n.apoyoDer,"Apoyo derecho",e.apoyoMin,e.apoyoMax);let s=n.ancho+n.apoyoIzq+n.apoyoDer;Number.isFinite(s)&&s>e.longitudMax&&t.push(`Longitud total ${s} mm: supera el m\xE1ximo de fabricaci\xF3n (${e.longitudMax} mm)`);let r=e.recrecidoMin??Ni.min,a=e.recrecidoMax??Ni.max;for(let[o,l]of[["recSup","Recrecido superior"],["recInt","Recrecido interior"],["recExt","Recrecido exterior"]]){let c=n[o]??0;c===0||Number.isFinite(c)&&c>=r&&c<=a||t.push(`${l}: 0 (sin recrecido) o entre ${r} y ${a} mm`)}return n.personalizada?t.push(...kc(n)):ls(n.P,n.L)||t.push(`Profundidad ${n.P} mm con pared interior ${n.L} mm: combinaci\xF3n no disponible en cat\xE1logo`),t.push(...Bc(n)),n.cantidad>=1&&n.cantidad<=e.cantidadMax||t.push(`Cantidad: entre 1 y ${e.cantidadMax}`),t}var Wg="aislantech.co2.importar",io=7850,us={epsGrafitado:"eps_grafitado",epsBlanco:"eps_blanco",osb:"osb_panel",acero:"acero_galvanizado_chapa",lamina:"lamina_acustica_alta_densidad"},Dd=n=>/grafit/i.test(n.nombre||"")||n.id==="eps_g"?us.epsGrafitado:us.epsBlanco,Od=n=>Math.round(n*1e4)/1e4,jg=1;function Ud(n){return n?(Math.abs(zs(tn(n.contorno,.2)))-(n.islas||[]).reduce((t,i)=>t+Math.abs(zs(tn(i,.2))),0))*en.e/jg:0}function Fd(n,e,t){let i=jc(n,e),s=i.areaSeccion,r=i.longitud/1e3,a=(i.longitud-2*e.testero)/1e3,o=n.H/1e3,l=t.acustica||{},c=m=>m&&m.densidad>0?m.densidad:l.densidadEPS||20,d=l.densidadOSB||600,p=(t.laminaAcustica||{}).densidad||1600,f=vn(t,e.material),x=hs(t),_=m=>n.piezas.find(M=>M.id===m),v=[],g=(m,M,C,E,T)=>{(C>0||E>0)&&v.push({materialId:m,nombre:M,kgM:C,kgFijo:E,kg:C*r+E,densidad:T})};return g(Dd(f),`${f.nombre} (paredes y tapa)`,i.volEPS*c(f)/r,0,c(f)),g(Dd(x),`${x.nombre} (recrecidos)`,i.volRecrecido*c(x)/r,0,c(x)),g(us.osb,"OSB (inserto y testeros)",(s.inserto||0)/1e6*d,i.m2Testeros*e.testero/1e3*d,d),g(us.acero,"Acero galvanizado (perfiles T y \xE1ngulo)",(Ud(_("perfilTInt"))*a+Ud(_("perfilTExt"))*r+(s.angulo||0)*r)/1e6*io/r,(s.angulo||0)*2*o/1e6*io,io),g(us.lamina,`L\xE1mina ac\xFAstica ${e.lamina||0} mm`,i.m2Lamina*(e.lamina||0)/1e3*p/r,0,p),{longitud:i.longitud,filas:v,total:v.reduce((m,M)=>m+M.kg,0)}}function Bd(n,e,t){let i=Fd(n,e,t),s=`P${n.P}_L${n.L}_H${n.H}_${i.longitud}mm`,r=String(e.referencia||"").trim(),a=`aislantech_cajon_${s}${e.lamina?`_lam${e.lamina}`:""}${r?"_"+r:""}`.replace(/[^A-Za-z0-9_-]+/g,"_").slice(0,80),o=`Caj\xF3n t\xFAnel ${n.P} \xD7 ${n.H} \xD7 ${i.longitud} mm${e.lamina?` \xB7 l\xE1mina ${e.lamina} mm`:""}${r?` \xB7 ${r}`:""}`,l=`Caj\xF3n t\xFAnel de Aislantech (pared interior ${n.L} mm, longitud ${i.longitud} mm con apoyos). Masas de la geometr\xEDa del presupuestador: EPS ${i.filas[0].densidad} kg/m\xB3, OSB ${i.filas.find(d=>d.materialId===us.osb).densidad} kg/m\xB3, acero ${io} kg/m\xB3${e.lamina?`, l\xE1mina ${i.filas.find(d=>d.materialId===us.lamina).densidad} kg/m\xB3 (orientativa)`:""}. Sin placa de yeso (de obra), cola, tornillos ni embalaje.`;return{sistemas:[{id:a,nombre:o,descripcion:l.slice(0,400),imagenVertical:"",imagenHorizontal:"",materiales:i.filas.map(d=>({materialId:d.materialId,pesoML_Vertical:0,pesoML_Horizontal:Od(d.kgM),pesoFijo:Od(d.kgFijo)}))}],seleccionar:a,producto:{tipo:"cajon",anchoCajon:i.longitud/1e3},origen:"Aislantech \xB7 presupuestador de caj\xF3n t\xFAnel",fecha:new Date().toISOString()}}function zd(n,e){try{localStorage.setItem(Wg,JSON.stringify(n))}catch{alert("No se ha podido preparar el c\xE1lculo: el navegador no deja guardar datos (modo privado).");return}window.open(`${e}?importar=1`,"_blank","noopener")}var qg={eps_grafitado:3.5,eps_blanco:3.5,osb_panel:.418,acero_galvanizado_chapa:2.7,lamina_acustica_alta_densidad:1.51};function so(n,e,t){let i=Fd(n,e,t),s=i.filas.map(r=>({...r,co2:r.kg*(qg[r.materialId]??NaN)}));return{kg:i.total,co2:s.reduce((r,a)=>r+a.co2,0),filas:s}}var Xg={densidadEPS:20,densidadOSB:600,pyl_kg_m2:8.6,densidadLamina:1600,A0:10,masaMinimaFiable:5},kd=n=>Math.max(0,n<=150?16.6*Math.log10(n)+5:36.5*Math.log10(n)-38.5);function ks(n,e,t={}){let i={...Xg,...t},s=n.H,r=n.yTapa??s-40,a=n.piezas.find(T=>T.id==="paredInt"),o=Ka(a)/s,l=n.rec&&n.rec.int||0,c=(i.densidadRecrecido??i.densidadEPS)*l/1e3,d=i.densidadEPS*o/1e3+c,p=e.pyl?i.masaPlaca??i.pyl_kg_m2:0,f=n.lamina&&n.lamina.espesor||0,x=i.densidadLamina*f/1e3,_=d+x+p,v=d+i.densidadOSB*9/1e3+p,g=(f&&n.lamina.yMax?n.lamina.yMax:r)/s,m=kd(_),M=kd(v),C=-10*Math.log10(g*10**(-m/10)+(1-g)*10**(-M/10)),E=s*(e.ancho+e.apoyoIzq+e.apoyoDer)/1e6;return{RA:C,rInf:m,rSup:M,mInf:_,mSup:v,S:E,Dne:C+10*Math.log10(i.A0/E),fiable:_>=i.masaMinimaFiable,lamina:f,pyl:!!e.pyl,mPyl:p,mRec:c}}var $d="Valor orientativo, calculado por inferencia: ley de masa emp\xEDrica del DB-HR (RA = 16,6\xB7log m + 5) sobre la pared interior del caj\xF3n y normalizaci\xF3n a 10 m\xB2 para elementos peque\xF1os. No es un ensayo: no sustituye al Dn,e,w (C; Ctr) medido seg\xFAn UNE-EN ISO 10140-2 y UNE-EN ISO 717-1, ni sirve para justificar el DB-HR, que pide el Dn,e,Atr de ensayo. No tiene en cuenta rendijas, juntas, testeros, transmisiones por la obra ni la rigidez del EPS. En la pr\xE1ctica, la estanqueidad de las juntas suele decidir el aislamiento real.";function Kc(n,e){let t=vn(e,n.material).densidad,i=Hn(n,e.placasYeso||{}),s=e.laminaAcustica||{},r=hs(e);return{...e.acustica||{},...s.densidad?{densidadLamina:s.densidad}:{},...t>0?{densidadEPS:t}:{},...i?{masaPlaca:i.masa}:{},...r.densidad>0?{densidadRecrecido:r.densidad}:{}}}function Vd(n,e,t){let i=null,s=null;try{let r=ks(n,e,Kc(e,t));i={Dne:r.Dne,RA:r.RA,fiable:r.fiable,mInf:r.mInf,lamina:r.lamina,pyl:r.pyl}}catch{i=null}try{let r=so(n,e,t);s=Number.isFinite(r.co2)?r:null}catch{s=null}return{acustica:i,co2:s}}var Yg={EPS:"#e4e7ea",OSB:"#d8b43a",ACERO:"#6f7b86",ACUSTICA:"#5d4037",NEOPOR:"#b0b6bd"},Oi=n=>(Number.isInteger(n)?n:+n.toFixed(1)).toString().replace(".",",");function ro(n,e,t){let i=Hn(e,t),s=i?i.espesorTotal:0,{P:r,H:a}=n,o=n.envolvente||{x0:0,x1:r,y1:a},l=n.rec||{},c=!!(l.sup||l.int||l.ext),d=42,p=i?s+2:0,f=c?22:0,x=o.y1,_=[o.x0-d-p,-d,o.x1-o.x0+2*d+p+f,x+2*d+8+f],v=y=>x-y,g=y=>"M"+tn(y,.4).map(([S,L])=>`${S.toFixed(2)},${v(L).toFixed(2)}`).join("L")+"Z",m=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${_.join(" ")}" class="svg-seccion" role="img" aria-label="Secci\xF3n transversal del caj\xF3n">`;if(m+='<defs><pattern id="tramaPyl" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="#bbb" stroke-width="1"/></pattern></defs>',i)for(let y=0;y<i.capas;y++)m+=`<rect x="${o.x0-(y+1)*i.espesor}" y="0" width="${i.espesor}" height="${x}" fill="url(#tramaPyl)" stroke="#999" stroke-width=".5"><title>Placa de yeso ${i.texto} (obra; solo c\xE1lculo, no se suministra)</title></rect>`;let{cx:M,cy:C,r:E}=n.rollo;for(let y of n.piezas){m+=`<path d="${g(y.contorno)}" fill="${Yg[y.material]}" stroke="#333" stroke-width=".45"><title>${y.nombre} (${y.material})</title></path>`;for(let S of y.islas||[])m+=`<path d="${g(S)}" fill="none" stroke="#333" stroke-width=".3"/>`}m+=`<circle cx="${M}" cy="${v(C)}" r="${E}" fill="none" stroke="#1976d2" stroke-width=".5" stroke-dasharray="4 2"/>`,m+=`<text x="${M}" y="${v(C)+4}" class="t-diam" text-anchor="middle">\xD8 ${Oi(2*E)}</text>`;let T=(y,S,L,N)=>`<g class="cota"><line x1="${y}" y1="${L}" x2="${S}" y2="${L}"/><line x1="${y}" y1="${L-4}" x2="${y}" y2="${L+4}"/><line x1="${S}" y1="${L-4}" x2="${S}" y2="${L+4}"/><text x="${(y+S)/2}" y="${L-3}" text-anchor="middle">${N}</text></g>`,P=(y,S,L,N)=>`<g class="cota"><line x1="${L}" y1="${y}" x2="${L}" y2="${S}"/><line x1="${L-4}" y1="${y}" x2="${L+4}" y2="${y}"/><line x1="${L-4}" y1="${S}" x2="${L+4}" y2="${S}"/><text x="${L+5}" y="${(y+S)/2}" transform="rotate(90 ${L+5} ${(y+S)/2})" text-anchor="middle">${N}</text></g>`;return m+=T(0,r,v(0)+26,Oi(r)),m+=P(v(a),v(0),o.x1+18,Oi(a)),c&&(m+=T(o.x0,o.x1,v(0)+46,"total "+Oi(o.x1-o.x0)),m+=P(v(x),v(0),o.x1+40,"total "+Oi(x)),l.sup&&(m+=P(v(x),v(a),o.x1+18,Oi(l.sup)))),m+=T(0,n.L,v(C)-8,Oi(n.L)),m+=T(n.a,n.b,v(0)+12,"abertura "+Oi(n.b-n.a)),m+=`<text x="${o.x0}" y="${-d+16}" class="t-lado int">INTERIOR</text><text x="${o.x1}" y="${-d+16}" text-anchor="end" class="t-lado ext">EXTERIOR</text>`,m+"</svg>"}var qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Tf=0,Uh=1,wf=2;var ya=1,Cf=2,gr=3,Yi=0,gn=1,zn=2,bs=0,xr=1,Fh=2,Bh=3,zh=4,Rf=5;var Ms=100,If=101,Pf=102,Lf=103,Nf=104,Df=200,Of=201,Uf=202,Ff=203,kh=204,$h=205,Bf=206,zf=207,kf=208,$f=209,Vf=210,Gf=211,Hf=212,Wf=213,jf=214,Uo=0,Fo=1,Bo=2,nr=3,zo=4,ko=5,$o=6,Vo=7,Vh=0,qf=1,Xf=2,ri=0,Gh=1,Hh=2,Wh=3,jh=4,qh=5,Xh=6,Yh=7;var Zh=300,Ss=301,_r=302,bl=303,Ml=304,Go=1e3,ti=1001,Ho=1002,Yt=1003,Yf=1004;var va=1005;var pn=1006,Sl=1007;var wi=1008;var Mn=1009,Jh=1010,Kh=1011,yr=1012,El=1013,Yn=1014,Zn=1015,Jn=1016,Al=1017,Tl=1018,Es=1020,Qh=35902,eu=35899,tu=1021,nu=1022,Kn=1023,Si=1026,Ci=1027,iu=1028,wl=1029,Zi=1030,Cl=1031;var Rl=1033,ba=33776,Ma=33777,Sa=33778,Ea=33779,Il=35840,Pl=35841,Ll=35842,Nl=35843,Dl=36196,Ol=37492,Ul=37496,Fl=37488,Bl=37489,Aa=37490,zl=37491,kl=37808,$l=37809,Vl=37810,Gl=37811,Hl=37812,Wl=37813,jl=37814,ql=37815,Xl=37816,Yl=37817,Zl=37818,Jl=37819,Kl=37820,Ql=37821,ec=36492,tc=36494,nc=36495,ic=36283,sc=36284,Ta=36285,rc=36286;var zr=2300,Wo=2301,Do=2302,Eh=2303,Ah=2400,Th=2401,wh=2402;var Zf=3200;var ac=0,Jf=1,Ri="",Rn="srgb",kr="srgb-linear",$r="linear",Et="srgb";var Oo=7680;var Kf=519,Qf=512,ep=513,tp=514,su=515,np=516,ip=517,ru=518,au=519,sp=35044;var ou="300 es",Un=2e3,ir=2001;function Zg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Jg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rp(){let n=Vr("canvas");return n.style.display="block",n}var Gd={},sr=null;function lu(...n){let e="THREE."+n.shift();sr?sr("log",e,...n):console.log(e,...n)}function ap(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=ap(n);let e="THREE."+n.shift();if(sr)sr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function nt(...n){n=ap(n);let e="THREE."+n.shift();if(sr)sr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Or(...n){let e=n.join(" ");e in Gd||(Gd[e]=!0,tt(...n))}function op(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var lp={[Uo]:Uo,[Bo]:$o,[zo]:zo,[nr]:ko,[Fo]:Fo,[$o]:Bo,[Vo]:Vo,[ko]:nr},Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hd=1234567,er=Math.PI/180,rr=180/Math.PI;function As(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function cu(n,e){return(n%e+e)%e}function Kg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Qg(n,e,t){return n!==e?(t-n)/(e-n):0}function Ur(n,e,t){return(1-t)*n+t*e}function e0(n,e,t,i){return Ur(n,e,1-Math.exp(-t*i))}function t0(n,e=1){return e-Math.abs(cu(n,e*2)-e)}function n0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function i0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function s0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function r0(n,e){return n+Math.random()*(e-n)}function a0(n){return n*(.5-Math.random())}function o0(n){n!==void 0&&(Hd=n);let e=Hd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function l0(n){return n*er}function c0(n){return n*rr}function h0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function u0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function hu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function d0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),d=a((e+i)/2),p=r((e-i)/2),f=a((e-i)/2),x=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*d,l*p,l*f,o*c);break;case"YZY":n.set(l*f,o*d,l*p,o*c);break;case"ZXZ":n.set(l*p,l*f,o*d,o*c);break;case"XZX":n.set(o*d,l*_,l*x,o*c);break;case"YXY":n.set(l*x,o*d,l*_,o*c);break;case"ZYZ":n.set(l*_,l*x,o*d,o*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cp(n,e){if(e.constructor===Float32Array)return n;let t=uu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function hp(n,e){if(e.constructor===Float32Array)return n;let t=uu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var wa={DEG2RAD:er,RAD2DEG:rr,generateUUID:As,clamp:dt,euclideanModulo:cu,mapLinear:Kg,inverseLerp:Qg,lerp:Ur,damp:e0,pingpong:t0,smoothstep:n0,smootherstep:i0,randInt:s0,randFloat:r0,randFloatSpread:a0,seededRandom:o0,degToRad:l0,radToDeg:c0,isPowerOfTwo:h0,ceilPowerOfTwo:u0,floorPowerOfTwo:hu,setQuaternionFromProperEuler:d0,normalize:hp,denormalize:cp},xu=class xu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xu.prototype.isVector2=!0;var Me=xu,In=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],p=i[s+3],f=r[a+0],x=r[a+1],_=r[a+2],v=r[a+3];if(p!==v||l!==f||c!==x||d!==_){let g=l*f+c*x+d*_+p*v;g<0&&(f=-f,x=-x,_=-_,v=-v,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),C=Math.sin(M);m=Math.sin(m*M)/C,o=Math.sin(o*M)/C,l=l*m+f*o,c=c*m+x*o,d=d*m+_*o,p=p*m+v*o}else{l=l*m+f*o,c=c*m+x*o,d=d*m+_*o,p=p*m+v*o;let M=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=M,c*=M,d*=M,p*=M}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],p=r[a],f=r[a+1],x=r[a+2],_=r[a+3];return e[t]=o*_+d*p+l*x-c*f,e[t+1]=l*_+d*f+c*p-o*x,e[t+2]=c*_+d*x+o*f-l*p,e[t+3]=d*_-o*p-l*f-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),p=o(r/2),f=l(i/2),x=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*d*p+c*x*_,this._y=c*x*p-f*d*_,this._z=c*d*_+f*x*p,this._w=c*d*p-f*x*_;break;case"YXZ":this._x=f*d*p+c*x*_,this._y=c*x*p-f*d*_,this._z=c*d*_-f*x*p,this._w=c*d*p+f*x*_;break;case"ZXY":this._x=f*d*p-c*x*_,this._y=c*x*p+f*d*_,this._z=c*d*_+f*x*p,this._w=c*d*p-f*x*_;break;case"ZYX":this._x=f*d*p-c*x*_,this._y=c*x*p+f*d*_,this._z=c*d*_-f*x*p,this._w=c*d*p+f*x*_;break;case"YZX":this._x=f*d*p+c*x*_,this._y=c*x*p+f*d*_,this._z=c*d*_-f*x*p,this._w=c*d*p-f*x*_;break;case"XZY":this._x=f*d*p-c*x*_,this._y=c*x*p-f*d*_,this._z=c*d*_+f*x*p,this._w=c*d*p+f*x*_;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],p=t[10],f=i+o+p;if(f>0){let x=.5/Math.sqrt(f+1);this._w=.25/x,this._x=(d-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(i>o&&i>p){let x=2*Math.sqrt(1+i-o-p);this._w=(d-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>p){let x=2*Math.sqrt(1+o-i-p);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+d)/x}else{let x=2*Math.sqrt(1+p-i-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+d)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_u=class _u{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*d,this.y=i+l*d+o*c-r*p,this.z=s+l*p+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qc.copy(this).projectOnVector(e),this.sub(Qc)}reflect(e){return this.sub(Qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_u.prototype.isVector3=!0;var q=_u,Qc=new q,Wd=new In,yu=class yu{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],p=i[7],f=i[2],x=i[5],_=i[8],v=s[0],g=s[3],m=s[6],M=s[1],C=s[4],E=s[7],T=s[2],P=s[5],y=s[8];return r[0]=a*v+o*M+l*T,r[3]=a*g+o*C+l*P,r[6]=a*m+o*E+l*y,r[1]=c*v+d*M+p*T,r[4]=c*g+d*C+p*P,r[7]=c*m+d*E+p*y,r[2]=f*v+x*M+_*T,r[5]=f*g+x*C+_*P,r[8]=f*m+x*E+_*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=d*a-o*c,f=o*l-d*r,x=c*r-a*l,_=t*p+i*f+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=p*v,e[1]=(s*c-d*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(d*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=x*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eh.makeScale(e,t)),this}rotate(e){return Or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eh.makeRotation(-e)),this}translate(e,t){return Or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};yu.prototype.isMatrix3=!0;var st=yu,eh=new st,jd=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f0(){let n={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[kr]:{primaries:e,whitePoint:i,transfer:$r,toXYZ:jd,fromXYZ:qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:jd,fromXYZ:qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}var _t=f0();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $s,jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$s===void 0&&($s=Vr("canvas")),$s.width=e.width,$s.height=e.height;let s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=$s}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},p0=0,ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=As(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(th(s[a].image)):r.push(th(s[a]))}else r=th(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var m0=0,nh=new q,bn=class n extends Xn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ti,s=ti,r=pn,a=wi,o=Kn,l=Mn,c=n.DEFAULT_ANISOTROPY,d=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=As(),this.name="",this.source=new ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nh).x}get height(){return this.source.getSize(nh).y}get depth(){return this.source.getSize(nh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Go:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Go:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Zh;bn.DEFAULT_ANISOTROPY=1;var vu=class vu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],d=l[4],p=l[8],f=l[1],x=l[5],_=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(d-f)<.01&&Math.abs(p-v)<.01&&Math.abs(_-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(p+v)<.1&&Math.abs(_+g)<.1&&Math.abs(c+x+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,E=(x+1)/2,T=(m+1)/2,P=(d+f)/4,y=(p+v)/4,S=(_+g)/4;return C>E&&C>T?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=P/i,r=y/i):E>T?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=P/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=y/r,s=S/r),this.set(i,s,r,t),this}let M=Math.sqrt((g-_)*(g-_)+(p-v)*(p-v)+(f-d)*(f-d));return Math.abs(M)<.001&&(M=1),this.x=(g-_)/M,this.y=(p-v)/M,this.z=(f-d)/M,this.w=Math.acos((c+x+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vu.prototype.isVector4=!0;var Lt=vu,qo=class extends Xn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends qo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Gr=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var vl=class vl{constructor(e,t,i,s,r,a,o,l,c,d,p,f,x,_,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,p,f,x,_,v,g)}set(e,t,i,s,r,a,o,l,c,d,p,f,x,_,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=p,m[14]=f,m[3]=x,m[7]=_,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*d,x=a*p,_=o*d,v=o*p;t[0]=l*d,t[4]=-l*p,t[8]=c,t[1]=x+_*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=_+x*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*d,x=l*p,_=c*d,v=c*p;t[0]=f+v*o,t[4]=_*o-x,t[8]=a*c,t[1]=a*p,t[5]=a*d,t[9]=-o,t[2]=x*o-_,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*d,x=l*p,_=c*d,v=c*p;t[0]=f-v*o,t[4]=-a*p,t[8]=_+x*o,t[1]=x+_*o,t[5]=a*d,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*d,x=a*p,_=o*d,v=o*p;t[0]=l*d,t[4]=_*c-x,t[8]=f*c+v,t[1]=l*p,t[5]=v*c+f,t[9]=x*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,x=a*c,_=o*l,v=o*c;t[0]=l*d,t[4]=v-f*p,t[8]=_*p+x,t[1]=p,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=x*p+_,t[10]=f-v*p}else if(e.order==="XZY"){let f=a*l,x=a*c,_=o*l,v=o*c;t[0]=l*d,t[4]=-p,t[8]=c*d,t[1]=f*p+v,t[5]=a*d,t[9]=x*p-_,t[2]=_*p-x,t[6]=o*d,t[10]=v*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g0,e,x0)}lookAt(e,t,i){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ui.crossVectors(i,wn),Ui.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ui.crossVectors(i,wn)),Ui.normalize(),ao.crossVectors(wn,Ui),s[0]=Ui.x,s[4]=ao.x,s[8]=wn.x,s[1]=Ui.y,s[5]=ao.y,s[9]=wn.y,s[2]=Ui.z,s[6]=ao.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],p=i[5],f=i[9],x=i[13],_=i[2],v=i[6],g=i[10],m=i[14],M=i[3],C=i[7],E=i[11],T=i[15],P=s[0],y=s[4],S=s[8],L=s[12],N=s[1],V=s[5],W=s[9],Z=s[13],k=s[2],J=s[6],X=s[10],Y=s[14],ue=s[3],Q=s[7],se=s[11],ce=s[15];return r[0]=a*P+o*N+l*k+c*ue,r[4]=a*y+o*V+l*J+c*Q,r[8]=a*S+o*W+l*X+c*se,r[12]=a*L+o*Z+l*Y+c*ce,r[1]=d*P+p*N+f*k+x*ue,r[5]=d*y+p*V+f*J+x*Q,r[9]=d*S+p*W+f*X+x*se,r[13]=d*L+p*Z+f*Y+x*ce,r[2]=_*P+v*N+g*k+m*ue,r[6]=_*y+v*V+g*J+m*Q,r[10]=_*S+v*W+g*X+m*se,r[14]=_*L+v*Z+g*Y+m*ce,r[3]=M*P+C*N+E*k+T*ue,r[7]=M*y+C*V+E*J+T*Q,r[11]=M*S+C*W+E*X+T*se,r[15]=M*L+C*Z+E*Y+T*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],p=e[6],f=e[10],x=e[14],_=e[3],v=e[7],g=e[11],m=e[15],M=l*x-c*f,C=o*x-c*p,E=o*f-l*p,T=a*x-c*d,P=a*f-l*d,y=a*p-o*d;return t*(v*M-g*C+m*E)-i*(_*M-g*T+m*P)+s*(_*C-v*T+m*y)-r*(_*E-v*P+g*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=e[9],f=e[10],x=e[11],_=e[12],v=e[13],g=e[14],m=e[15],M=t*o-i*a,C=t*l-s*a,E=t*c-r*a,T=i*l-s*o,P=i*c-r*o,y=s*c-r*l,S=d*v-p*_,L=d*g-f*_,N=d*m-x*_,V=p*g-f*v,W=p*m-x*v,Z=f*m-x*g,k=M*Z-C*W+E*V+T*N-P*L+y*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/k;return e[0]=(o*Z-l*W+c*V)*J,e[1]=(s*W-i*Z-r*V)*J,e[2]=(v*y-g*P+m*T)*J,e[3]=(f*P-p*y-x*T)*J,e[4]=(l*N-a*Z-c*L)*J,e[5]=(t*Z-s*N+r*L)*J,e[6]=(g*E-_*y-m*C)*J,e[7]=(d*y-f*E+x*C)*J,e[8]=(a*W-o*N+c*S)*J,e[9]=(i*N-t*W-r*S)*J,e[10]=(_*P-v*E+m*M)*J,e[11]=(p*E-d*P-x*M)*J,e[12]=(o*L-a*V-l*S)*J,e[13]=(t*V-i*L+s*S)*J,e[14]=(v*C-_*T-g*M)*J,e[15]=(d*T-p*C+f*M)*J,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,p=o+o,f=r*c,x=r*d,_=r*p,v=a*d,g=a*p,m=o*p,M=l*c,C=l*d,E=l*p,T=i.x,P=i.y,y=i.z;return s[0]=(1-(v+m))*T,s[1]=(x+E)*T,s[2]=(_-C)*T,s[3]=0,s[4]=(x-E)*P,s[5]=(1-(f+m))*P,s[6]=(g+M)*P,s[7]=0,s[8]=(_+C)*y,s[9]=(g-M)*y,s[10]=(1-(f+v))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wn.copy(this);let c=1/a,d=1/o,p=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=d,Wn.elements[5]*=d,Wn.elements[6]*=d,Wn.elements[8]*=p,Wn.elements[9]*=p,Wn.elements[10]*=p,t.setFromRotationMatrix(Wn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Un,l=!1){let c=this.elements,d=2*r/(t-e),p=2*r/(i-s),f=(t+e)/(t-e),x=(i+s)/(i-s),_,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===Un)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ir)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Un,l=!1){let c=this.elements,d=2/(t-e),p=2/(i-s),f=-(t+e)/(t-e),x=-(i+s)/(i-s),_,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===Un)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===ir)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};vl.prototype.isMatrix4=!0;var At=vl,Vs=new q,Wn=new At,g0=new q(0,0,0),x0=new q(1,1,1),Ui=new q,ao=new q,wn=new q,Xd=new At,Yd=new In,Ei=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],p=s[2],f=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,x),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_0=0,Zd=new q,Gs=new In,mi=new At,oo=new q,Rr=new q,y0=new q,v0=new In,Jd=new q(1,0,0),Kd=new q(0,1,0),Qd=new q(0,0,1),ef={type:"added"},b0={type:"removed"},Hs={type:"childadded",child:null},ih={type:"childremoved",child:null},Gt=class n extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new Ei,i=new In,s=new q(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new st}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Jd,e)}rotateY(e){return this.rotateOnAxis(Kd,e)}rotateZ(e){return this.rotateOnAxis(Qd,e)}translateOnAxis(e,t){return Zd.copy(e).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jd,e)}translateY(e){return this.translateOnAxis(Kd,e)}translateZ(e){return this.translateOnAxis(Qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oo.copy(e):oo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Rr,oo,this.up):mi.lookAt(oo,Rr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(mi),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ef),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b0),ih.child=e,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ef),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,v0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),p=a(e.shapes),f=a(e.skeletons),x=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),x.length>0&&(i.animations=x),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new q(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},M0={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=d.position.distanceTo(p.position),x=.02,_=.005;c.inputState.pinching&&f>x+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=x-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(M0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function sh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ft=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=_t.workingColorSpace){if(e=cu(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=sh(a,r,e+1/3),this.g=sh(a,r,e),this.b=sh(a,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){let i=up[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return _t.workingToColorSpace(ln.copy(this),e),Math.round(dt(ln.r*255,0,255))*65536+Math.round(dt(ln.g*255,0,255))*256+Math.round(dt(ln.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(ln.copy(this),t);let i=ln.r,s=ln.g,r=ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=d<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Rn){_t.workingToColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,s=ln.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(lo);let i=Ur(Fi.h,lo.h,t),s=Ur(Fi.s,lo.s,t),r=Ur(Fi.l,lo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new ft;ft.NAMES=up;var Hr=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new q,gi=new q,rh=new q,xi=new q,Ws=new q,js=new q,tf=new q,ah=new q,oh=new q,lh=new q,ch=new Lt,hh=new Lt,uh=new Lt,vi=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),jn.subVectors(e,t),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){jn.subVectors(s,t),gi.subVectors(i,t),rh.subVectors(e,t);let a=jn.dot(jn),o=jn.dot(gi),l=jn.dot(rh),c=gi.dot(gi),d=gi.dot(rh),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,x=(c*l-o*d)*f,_=(a*d-o*l)*f;return r.set(1-x-_,_,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ch.setScalar(0),hh.setScalar(0),uh.setScalar(0),ch.fromBufferAttribute(e,t),hh.fromBufferAttribute(e,i),uh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ch,r.x),a.addScaledVector(hh,r.y),a.addScaledVector(uh,r.z),a}static isFrontFacing(e,t,i,s){return jn.subVectors(i,t),gi.subVectors(e,t),jn.cross(gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),jn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,i),js.subVectors(r,i),ah.subVectors(e,i);let l=Ws.dot(ah),c=js.dot(ah);if(l<=0&&c<=0)return t.copy(i);oh.subVectors(e,s);let d=Ws.dot(oh),p=js.dot(oh);if(d>=0&&p<=d)return t.copy(s);let f=l*p-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(i).addScaledVector(Ws,a);lh.subVectors(e,r);let x=Ws.dot(lh),_=js.dot(lh);if(_>=0&&x<=_)return t.copy(r);let v=x*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(js,o);let g=d*_-x*p;if(g<=0&&p-d>=0&&x-_>=0)return tf.subVectors(r,s),o=(p-d)/(p-d+(x-_)),t.copy(s).addScaledVector(tf,o);let m=1/(g+v+f);return a=v*m,o=f*m,t.copy(i).addScaledVector(Ws,a).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),co.copy(i.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),ho.subVectors(this.max,Ir),qs.subVectors(e.a,Ir),Xs.subVectors(e.b,Ir),Ys.subVectors(e.c,Ir),Bi.subVectors(Xs,qs),zi.subVectors(Ys,Xs),ds.subVectors(qs,Ys);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-ds.z,ds.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,ds.z,0,-ds.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-ds.y,ds.x,0];return!dh(t,qs,Xs,Ys,ho)||(t=[1,0,0,0,1,0,0,0,1],!dh(t,qs,Xs,Ys,ho))?!1:(uo.crossVectors(Bi,zi),t=[uo.x,uo.y,uo.z],dh(t,qs,Xs,Ys,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new q,new q,new q,new q,new q,new q,new q,new q],qn=new q,co=new ii,qs=new q,Xs=new q,Ys=new q,Bi=new q,zi=new q,ds=new q,Ir=new q,ho=new q,uo=new q,fs=new q;function dh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){fs.fromArray(n,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),d=i.dot(fs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var $t=new q,fo=new Me,S0=0,Fn=class extends Xn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sp,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?uu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hp(e,this.array)}};var Wr=class extends Fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var jr=class extends Fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ft=class extends Fn{constructor(e,t,i){super(new Float32Array(e),t,i)}},E0=new ii,Pr=new q,fh=new q,gs=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):E0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Pr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(fh)),this.expandByPoint(Pr.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},A0=0,On=new At,ph=new Gt,Zs=new q,Cn=new ii,Lr=new ii,Xt=new q,mn=class n extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zg(e)?jr:Wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return ph.lookAt(e),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(Cn.min,Lr.min),Cn.expandByPoint(Xt),Xt.addVectors(Cn.max,Lr.max),Cn.expandByPoint(Xt)):(Cn.expandByPoint(Lr.min),Cn.expandByPoint(Lr.max))}Cn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Xt.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(e,c),Xt.add(Zs)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new q,l[L]=new q;let d=new q,p=new q,f=new q,x=new Me,_=new Me,v=new Me,g=new q,m=new q;function M(L,N,V){c[L]=c[N]=c[V]=1,d.fromBufferAttribute(i,L),p.fromBufferAttribute(i,N),f.fromBufferAttribute(i,V),x.fromBufferAttribute(r,L),_.fromBufferAttribute(r,N),v.fromBufferAttribute(r,V),p.sub(d),f.sub(d),_.sub(x),v.sub(x);let W=1/(_.x*v.y-v.x*_.y);isFinite(W)&&(g.copy(p).multiplyScalar(v.y).addScaledVector(f,-_.y).multiplyScalar(W),m.copy(f).multiplyScalar(_.x).addScaledVector(p,-v.x).multiplyScalar(W),o[L].add(g),o[N].add(g),o[V].add(g),l[L].add(m),l[N].add(m),l[V].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let L=0,N=C.length;L<N;++L){let V=C[L],W=V.start,Z=V.count;for(let k=W,J=W+Z;k<J;k+=3)M(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let E=new q,T=new q,P=new q,y=new q;function S(L){P.fromBufferAttribute(s,L),y.copy(P);let N=o[L];E.copy(N),E.sub(P.multiplyScalar(P.dot(N))).normalize(),T.crossVectors(y,N);let W=T.dot(l[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,W)}for(let L=0,N=i.count;L<N;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,x=i.count;f<x;f++)i.setXYZ(f,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,d=new q,p=new q;if(e)for(let f=0,x=e.count;f<x;f+=3){let _=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(d),l.add(d),c.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,x=t.count;f<x;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,p=o.normalized,f=new c.constructor(l.length*d),x=0,_=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?x=l[v]*o.data.stride+o.offset:x=l[v]*d;for(let m=0;m<d;m++)f[_++]=c[x++]}return new Fn(f,d,p)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,p=c.length;d<p;d++){let f=c[d],x=e(f,i);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let p=0,f=c.length;p<f;p++){let x=c[p];d.push(x.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],p=r[c];for(let f=0,x=p.length;f<x;f++)d.push(p[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mh=new q,T0=new q,w0=new st,dn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=mh.subVectors(i,t).cross(T0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||w0.getNormalMatrix(e),s=this.coplanarPoint(mh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},C0=0,Ai=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=As(),this.name="",this.type="Material",this.blending=xr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=$h,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new dn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yi=new q,gh=new q,po=new q,mo=new q,$i=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gh.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),mo.copy(this.origin).sub(gh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(po),o=mo.dot(this.direction),l=-mo.dot(po),c=mo.lengthSq(),d=Math.abs(1-a*a),p,f,x,_;if(d>0)if(p=a*l-o,f=a*o-l,_=r*d,p>=0)if(f>=-_)if(f<=_){let v=1/d;p*=v,f*=v,x=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),x=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),x=-p*p+f*(f+2*l)+c;else f<=-_?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),x=-p*p+f*(f+2*l)+c):f<=_?(p=0,f=Math.min(Math.max(-r,-l),r),x=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),x=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),x=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(gh).addScaledVector(po,f),x}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let i=yi.dot(this.direction),s=yi.dot(yi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,p=e.x-a.x,f=e.y-a.y,x=e.z-a.z,_=t.x-a.x,v=t.y-a.y,g=t.z-a.z,m=i.x-a.x,M=i.y-a.y,C=i.z-a.z,E=Math.abs(l),T=Math.abs(c),P=Math.abs(d),y,S,L,N,V,W,Z,k,J,X,Y,ue;if(E>=T&&E>=P?(L=l,W=p,J=_,ue=m,l>=0?(y=c,S=d,N=f,V=x,Z=v,k=g,X=M,Y=C):(y=d,S=c,N=x,V=f,Z=g,k=v,X=C,Y=M)):T>=P?(L=c,W=f,J=v,ue=M,c>=0?(y=d,S=l,N=x,V=p,Z=g,k=_,X=C,Y=m):(y=l,S=d,N=p,V=x,Z=_,k=g,X=m,Y=C)):(L=d,W=x,J=g,ue=C,d>=0?(y=l,S=c,N=p,V=f,Z=_,k=v,X=m,Y=M):(y=c,S=l,N=f,V=p,Z=v,k=_,X=M,Y=m)),L===0)return null;let Q=y/L,se=S/L,ce=1/L,Ie=N-Q*W,De=V-se*W,oe=Z-Q*J,Ee=k-se*J,we=X-Q*ue,Fe=Y-se*ue,me=we*Ee-Fe*oe,Pe=Ie*Fe-De*we,ut=oe*De-Ee*Ie;if(s){if(me<0||Pe<0||ut<0)return null}else if((me<0||Pe<0||ut<0)&&(me>0||Pe>0||ut>0))return null;let Be=me+Pe+ut;if(Be===0)return null;let Ve=ce*(me*W+Pe*J+ut*ue);return(Be>0?Ve<0:Ve>0)?null:this.at(Ve/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cr=class extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nf=new At,ps=new $i,go=new gs,sf=new q,xo=new q,_o=new q,yo=new q,xh=new q,vo=new q,rf=new q,bo=new q,Bn=class extends Gt{constructor(e=new mn,t=new cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],p=r[l];d!==0&&(xh.fromBufferAttribute(p,e),a?vo.addScaledVector(xh,d):vo.addScaledVector(xh.sub(t),d))}t.add(vo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(go.containsPoint(ps.origin)===!1&&(ps.intersectSphere(go,sf)===null||ps.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(nf.copy(r).invert(),ps.copy(e.ray).applyMatrix4(nf),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,f=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let g=f[_],m=a[g.materialIndex],M=Math.max(g.start,x.start),C=Math.min(o.count,Math.min(g.start+g.count,x.start+x.count));for(let E=M,T=C;E<T;E+=3){let P=o.getX(E),y=o.getX(E+1),S=o.getX(E+2);s=Mo(this,m,e,i,c,d,p,P,y,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),v=Math.min(o.count,x.start+x.count);for(let g=_,m=v;g<m;g+=3){let M=o.getX(g),C=o.getX(g+1),E=o.getX(g+2);s=Mo(this,a,e,i,c,d,p,M,C,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let g=f[_],m=a[g.materialIndex],M=Math.max(g.start,x.start),C=Math.min(l.count,Math.min(g.start+g.count,x.start+x.count));for(let E=M,T=C;E<T;E+=3){let P=E,y=E+1,S=E+2;s=Mo(this,m,e,i,c,d,p,P,y,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),v=Math.min(l.count,x.start+x.count);for(let g=_,m=v;g<m;g+=3){let M=g,C=g+1,E=g+2;s=Mo(this,a,e,i,c,d,p,M,C,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function R0(n,e,t,i,s,r,a,o){let l;if(e.side===gn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Yi,o),l===null)return null;bo.copy(o),bo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(bo);return c<t.near||c>t.far?null:{distance:c,point:bo.clone(),object:n}}function Mo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,xo),n.getVertexPosition(l,_o),n.getVertexPosition(c,yo);let d=R0(n,e,t,i,xo,_o,yo,rf);if(d){let p=new q;vi.getBarycoord(rf,xo,_o,yo,p),s&&(d.uv=vi.getInterpolatedAttribute(s,o,l,c,p,new Me)),r&&(d.uv1=vi.getInterpolatedAttribute(r,o,l,c,p,new Me)),a&&(d.normal=vi.getInterpolatedAttribute(a,o,l,c,p,new q),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new q,materialIndex:0};vi.getNormal(xo,_o,yo,f.normal),d.face=f,d.barycoord=p}return d}var Yo=class extends bn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Yt,d=Yt,p,f){super(null,a,o,l,c,d,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=new gs,I0=new Me(.5,.5),So=new q,Vi=class{constructor(e=new dn,t=new dn,i=new dn,s=new dn,r=new dn,a=new dn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Un,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],p=r[5],f=r[6],x=r[7],_=r[8],v=r[9],g=r[10],m=r[11],M=r[12],C=r[13],E=r[14],T=r[15];if(s[0].setComponents(c-a,x-d,m-_,T-M).normalize(),s[1].setComponents(c+a,x+d,m+_,T+M).normalize(),s[2].setComponents(c+o,x+p,m+v,T+C).normalize(),s[3].setComponents(c-o,x-p,m-v,T-C).normalize(),i)s[4].setComponents(l,f,g,E).normalize(),s[5].setComponents(c-l,x-f,m-g,T-E).normalize();else if(s[4].setComponents(c-l,x-f,m-g,T-E).normalize(),t===Un)s[5].setComponents(c+l,x+f,m+g,T+E).normalize();else if(t===ir)s[5].setComponents(l,f,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=I0.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(So.x=s.normal.x>0?e.max.x:e.min.x,So.y=s.normal.y>0?e.max.y:e.min.y,So.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},af=new At,Zo=class n{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Vi),i[s].setFromProjectionMatrix(af,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var hr=class extends Ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jo=new q,Ko=new q,of=new At,Nr=new $i,Eo=new gs,_h=new q,lf=new q,xs=class extends Gt{constructor(e=new mn,t=new hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Jo.fromBufferAttribute(t,s-1),Ko.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Jo.distanceTo(Ko);e.setAttribute("lineDistance",new Ft(i,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;of.copy(s).invert(),Nr.copy(e.ray).applyMatrix4(of);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){let x=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let v=x,g=_-1;v<g;v+=c){let m=d.getX(v),M=d.getX(v+1),C=Ao(this,e,Nr,l,m,M,v);C&&t.push(C)}if(this.isLineLoop){let v=d.getX(_-1),g=d.getX(x),m=Ao(this,e,Nr,l,v,g,_-1);m&&t.push(m)}}else{let x=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let v=x,g=_-1;v<g;v+=c){let m=Ao(this,e,Nr,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Ao(this,e,Nr,l,_-1,x,_-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ao(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Jo.fromBufferAttribute(o,s),Ko.fromBufferAttribute(o,r),t.distanceSqToSegment(Jo,Ko,_h,lf)>i)return;_h.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(_h);if(!(c<e.near||c>e.far))return{distance:c,point:lf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var cf=new q,hf=new q,qr=class extends xs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)cf.fromBufferAttribute(t,s),hf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+cf.distanceTo(hf);e.setAttribute("lineDistance",new Ft(i,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xr=class extends xs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var Yr=class extends bn{constructor(e=[],t=Ss,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ti=class extends bn{constructor(e,t,i=Yn,s,r,a,o=Yt,l=Yt,c,d=Si,p=1){if(d!==Si&&d!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zr=class extends Ti{constructor(e,t=Yn,i=Ss,s,r,a=Yt,o=Yt,l,c=Si){let d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Jr=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gi=class n extends mn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],p=[],f=0,x=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(p,2));function _(v,g,m,M,C,E,T,P,y,S,L){let N=E/y,V=T/S,W=E/2,Z=T/2,k=P/2,J=y+1,X=S+1,Y=0,ue=0,Q=new q;for(let se=0;se<X;se++){let ce=se*V-Z;for(let Ie=0;Ie<J;Ie++){let De=Ie*N-W;Q[v]=De*M,Q[g]=ce*C,Q[m]=k,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[g]=0,Q[m]=P>0?1:-1,d.push(Q.x,Q.y,Q.z),p.push(Ie/y),p.push(1-se/S),Y+=1}}for(let se=0;se<S;se++)for(let ce=0;ce<y;ce++){let Ie=f+ce+J*se,De=f+ce+J*(se+1),oe=f+(ce+1)+J*(se+1),Ee=f+(ce+1)+J*se;l.push(Ie,De,Ee),l.push(De,oe,Ee),ue+=6}o.addGroup(x,ue,L),x+=ue,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ur=class n extends mn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],f=[],x=[],_=0,v=[],g=i/2,m=0;M(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(d),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(x,2));function M(){let E=new q,T=new q,P=0,y=(t-e)/i;for(let S=0;S<=r;S++){let L=[],N=S/r,V=N*(t-e)+e;for(let W=0;W<=s;W++){let Z=W/s,k=Z*l+o,J=Math.sin(k),X=Math.cos(k);T.x=V*J,T.y=-N*i+g,T.z=V*X,p.push(T.x,T.y,T.z),E.set(J,y,X).normalize(),f.push(E.x,E.y,E.z),x.push(Z,1-N),L.push(_++)}v.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let N=v[L][S],V=v[L+1][S],W=v[L+1][S+1],Z=v[L][S+1];(e>0||L!==0)&&(d.push(N,V,Z),P+=3),(t>0||L!==r-1)&&(d.push(V,W,Z),P+=3)}c.addGroup(m,P,0),m+=P}function C(E){let T=_,P=new Me,y=new q,S=0,L=E===!0?e:t,N=E===!0?1:-1;for(let W=1;W<=s;W++)p.push(0,g*N,0),f.push(0,N,0),x.push(.5,.5),_++;let V=_;for(let W=0;W<=s;W++){let k=W/s*l+o,J=Math.cos(k),X=Math.sin(k);y.x=L*X,y.y=g*N,y.z=L*J,p.push(y.x,y.y,y.z),f.push(0,N,0),P.x=J*.5+.5,P.y=X*.5*N+.5,x.push(P.x,P.y),_++}for(let W=0;W<s;W++){let Z=T+W,k=V+W;E===!0?d.push(k,k+1,Z):d.push(k+1,k,Z),S+=3}c.addGroup(m,S,E===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kr=class n extends ur{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var To=new q,wo=new q,yh=new q,Co=new vi,Qr=class extends mn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(er*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],d=["a","b","c"],p=new Array(3),f=new Map,x=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:v,b:g,c:m}=Co;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Co.getNormal(yh),p[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,p[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,p[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let M=0;M<3;M++){let C=(M+1)%3,E=p[M],T=p[C],P=Co[d[M]],y=Co[d[C]],S=`${E}_${T}`,L=`${T}_${E}`,N=f.get(L);N?(yh.dot(N.normal)<=r&&(x.push(P.x,P.y,P.z),x.push(y.x,y.y,y.z)),f.set(L,null)):f.has(S)||f.set(S,{index0:c[M],index1:c[C],normal:yh.clone()})}}for(let _ of f.values())if(_){let{index0:v,index1:g}=_;To.fromBufferAttribute(o,v),wo.fromBufferAttribute(o,g),x.push(To.x,To.y,To.z),x.push(wo.x,wo.y,wo.z)}this.setAttribute("position",new Ft(x,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let d=i[s],f=i[s+1]-d,x=(a-d)/f;return(s+x)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new q,s=[],r=[],a=[],o=new q,l=new At;for(let x=0;x<=e;x++){let _=x/e;s[x]=this.getTangentAt(_,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let x=1;x<=e;x++){if(r[x]=r[x-1].clone(),a[x]=a[x-1].clone(),o.crossVectors(s[x-1],s[x]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(dt(s[x-1].dot(s[x]),-1,1));r[x].applyMatrix4(l.makeRotationAxis(o,_))}a[x].crossVectors(s[x],r[x])}if(t===!0){let x=Math.acos(dt(r[0].dot(r[e]),-1,1));x/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(x=-x);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],x*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},dr=class extends Ln{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,x=c-this.aY;l=f*d-x*p+this.aX,c=f*p+x*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qo=class extends dr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,p){let f=(a-r)/c-(o-r)/(c+d)+(o-a)/d,x=(o-a)/d-(l-a)/(d+p)+(l-o)/p;f*=d,x*=d,s(a,o,f,x)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var uf=new q,df=new q,vh=new du,bh=new du,Mh=new du,el=class extends Ln{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new q){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(df.subVectors(s[0],s[1]).add(s[0]),c=df);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(uf.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=uf),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),x),v=Math.pow(p.distanceToSquared(f),x),g=Math.pow(f.distanceToSquared(d),x);v<1e-4&&(v=1),_<1e-4&&(_=v),g<1e-4&&(g=v),vh.initNonuniformCatmullRom(c.x,p.x,f.x,d.x,_,v,g),bh.initNonuniformCatmullRom(c.y,p.y,f.y,d.y,_,v,g),Mh.initNonuniformCatmullRom(c.z,p.z,f.z,d.z,_,v,g)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(c.x,p.x,f.x,d.x,this.tension),bh.initCatmullRom(c.y,p.y,f.y,d.y,this.tension),Mh.initCatmullRom(c.z,p.z,f.z,d.z,this.tension));return i.set(vh.calc(l),bh.calc(l),Mh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ff(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function P0(n,e){let t=1-n;return t*t*e}function L0(n,e){return 2*(1-n)*n*e}function N0(n,e){return n*n*e}function Fr(n,e,t,i){return P0(n,e)+L0(n,t)+N0(n,i)}function D0(n,e){let t=1-n;return t*t*t*e}function O0(n,e){let t=1-n;return 3*t*t*n*e}function U0(n,e){return 3*(1-n)*n*n*e}function F0(n,e){return n*n*n*e}function Br(n,e,t,i,s){return D0(n,e)+O0(n,t)+U0(n,i)+F0(n,s)}var ea=class extends Ln{constructor(e=new Me,t=new Me,i=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Br(e,s.x,r.x,a.x,o.x),Br(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class extends Ln{constructor(e=new q,t=new q,i=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new q){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Br(e,s.x,r.x,a.x,o.x),Br(e,s.y,r.y,a.y,o.y),Br(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ta=class extends Ln{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends Ln{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Ln{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Fr(e,s.x,r.x,a.x),Fr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends Ln{constructor(e=new q,t=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new q){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Fr(e,s.x,r.x,a.x),Fr(e,s.y,r.y,a.y),Fr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(ff(o,l.x,c.x,d.x,p.x),ff(o,l.y,c.y,d.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Ch=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:el,CubicBezierCurve:ea,CubicBezierCurve3:tl,EllipseCurve:dr,LineCurve:ta,LineCurve3:nl,QuadraticBezierCurve:na,QuadraticBezierCurve3:il,SplineCurve:ia}),sl=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ch[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ch[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_s=class extends sl{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ta(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new na(this.currentPoint.clone(),new Me(e,t),new Me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new ea(this.currentPoint.clone(),new Me(e,t),new Me(i,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ia(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new dr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ys=class extends _s{constructor(e){super(e),this.uuid=As(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new _s().fromJSON(s))}return this}};function B0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=dp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=G0(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let d=o,p=l;for(let f=t;f<s;f+=t){let x=n[f],_=n[f+1];x<o&&(o=x),_<l&&(l=_),x>d&&(d=x),_>p&&(p=_)}c=Math.max(d-o,p-l),c=c!==0?32767/c:0}return sa(r,a,t,o,l,c,0),a}function dp(n,e,t,i,s){let r;if(s===ex(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=pf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=pf(a/i|0,n[a],n[a+1],r);return r&&fr(r,r.next)&&(aa(r),r=r.next),r}function vs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(fr(t,t.next)||Ut(t.prev,t,t.next)===0)){if(aa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function sa(n,e,t,i,s,r,a){if(!n)return;!a&&r&&X0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?k0(n,i,s,r):z0(n)){e.push(l.i,n.i,c.i),aa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=$0(vs(n),e),sa(n,e,t,i,s,r,2)):a===2&&V0(n,e,t,i,s,r):sa(vs(n),e,t,i,s,r,1);break}}}function z0(n){let e=n.prev,t=n,i=n.next;if(Ut(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,d=Math.min(s,r,a),p=Math.min(o,l,c),f=Math.max(s,r,a),x=Math.max(o,l,c),_=i.next;for(;_!==e;){if(_.x>=d&&_.x<=f&&_.y>=p&&_.y<=x&&Dr(s,o,r,l,a,c,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function k0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ut(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,p=r.y,f=a.y,x=Math.min(o,l,c),_=Math.min(d,p,f),v=Math.max(o,l,c),g=Math.max(d,p,f),m=Rh(x,_,e,t,i),M=Rh(v,g,e,t,i),C=n.prevZ,E=n.nextZ;for(;C&&C.z>=m&&E&&E.z<=M;){if(C.x>=x&&C.x<=v&&C.y>=_&&C.y<=g&&C!==s&&C!==a&&Dr(o,d,l,p,c,f,C.x,C.y)&&Ut(C.prev,C,C.next)>=0||(C=C.prevZ,E.x>=x&&E.x<=v&&E.y>=_&&E.y<=g&&E!==s&&E!==a&&Dr(o,d,l,p,c,f,E.x,E.y)&&Ut(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;C&&C.z>=m;){if(C.x>=x&&C.x<=v&&C.y>=_&&C.y<=g&&C!==s&&C!==a&&Dr(o,d,l,p,c,f,C.x,C.y)&&Ut(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;E&&E.z<=M;){if(E.x>=x&&E.x<=v&&E.y>=_&&E.y<=g&&E!==s&&E!==a&&Dr(o,d,l,p,c,f,E.x,E.y)&&Ut(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function $0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!fr(i,s)&&pp(i,t,t.next,s)&&ra(i,s)&&ra(s,i)&&(e.push(i.i,t.i,s.i),aa(t),aa(t.next),t=n=s),t=t.next}while(t!==n);return vs(t)}function V0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&J0(a,o)){let l=mp(a,o);a=vs(a,a.next),l=vs(l,l.next),sa(a,e,t,i,s,r,0),sa(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function G0(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=dp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Z0(c))}s.sort(H0);for(let r=0;r<s.length;r++)t=W0(s[r],t);return t}function H0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function W0(n,e){let t=j0(n,e);if(!t)return e;let i=mp(t,n);return vs(i,i.next),vs(t,t.next)}function j0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(fr(n,t))return t;do{if(fr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&fp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);ra(t,n)&&(p<d||p===d&&(t.x>a.x||t.x===a.x&&q0(a,t)))&&(a=t,d=p)}t=t.next}while(t!==o);return a}function q0(n,e){return Ut(n.prev,n,e.prev)<0&&Ut(e.next,n,n.next)<0}function X0(n,e,t,i){let s=n;do s.z===0&&(s.z=Rh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Y0(s)}function Y0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Rh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Z0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function fp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Dr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&fp(n,e,t,i,s,r,a,o)}function J0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!K0(n,e)&&(ra(n,e)&&ra(e,n)&&Q0(n,e)&&(Ut(n.prev,n,e.prev)||Ut(n,e.prev,e))||fr(n,e)&&Ut(n.prev,n,n.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function fr(n,e){return n.x===e.x&&n.y===e.y}function pp(n,e,t,i){let s=Io(Ut(n,e,t)),r=Io(Ut(n,e,i)),a=Io(Ut(t,i,n)),o=Io(Ut(t,i,e));return!!(s!==r&&a!==o||s===0&&Ro(n,t,e)||r===0&&Ro(n,i,e)||a===0&&Ro(t,n,i)||o===0&&Ro(t,e,i))}function Ro(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Io(n){return n>0?1:n<0?-1:0}function K0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&pp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ra(n,e){return Ut(n.prev,n,n.next)<0?Ut(n,e,n.next)>=0&&Ut(n,n.prev,e)>=0:Ut(n,e,n.prev)<0||Ut(n,n.next,e)<0}function Q0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function mp(n,e){let t=Ih(n.i,n.x,n.y),i=Ih(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function pf(n,e,t,i){let s=Ih(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function aa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ih(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ex(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ph=class{static triangulate(e,t,i=2){return B0(e,t,i)}},ni=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];mf(e),gf(i,e);let a=e.length;t.forEach(mf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,gf(i,t[l]);let o=Ph.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function mf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function gf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var oa=class n extends mn{constructor(e=new ys([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ft(s,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,x=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:x-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:tx,C,E=!1,T,P,y,S;if(m){C=m.getSpacedPoints(d),E=!0,f=!1;let le=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(d,le),P=new q,y=new q,S=new q}f||(g=0,x=0,_=0,v=0);let L=o.extractPoints(c),N=L.shape,V=L.holes;if(!ni.isClockWise(N)){N=N.reverse();for(let le=0,ve=V.length;le<ve;le++){let ge=V[le];ni.isClockWise(ge)&&(V[le]=ge.reverse())}}function Z(le){let ge=10000000000000001e-36,ye=le[0];for(let ie=1;ie<=le.length;ie++){let Je=ie%le.length,ze=le[Je],rt=ze.x-ye.x,it=ze.y-ye.y,be=rt*rt+it*it,z=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(ye.x),Math.abs(ye.y)),Se=ge*z*z;if(be<=Se){le.splice(Je,1),ie--;continue}ye=ze}}Z(N),V.forEach(Z);let k=V.length,J=N;for(let le=0;le<k;le++){let ve=V[le];N=N.concat(ve)}function X(le,ve,ge){return ve||nt("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ve,ge)}let Y=N.length;function ue(le,ve,ge){let ye,ie,Je,ze=le.x-ve.x,rt=le.y-ve.y,it=ge.x-le.x,be=ge.y-le.y,z=ze*ze+rt*rt,Se=ze*be-rt*it;if(Math.abs(Se)>Number.EPSILON){let Ge=Math.sqrt(z),at=Math.sqrt(it*it+be*be),_e=ve.x-rt/Ge,Ye=ve.y+ze/Ge,Le=ge.x-be/at,F=ge.y+it/at,u=((Le-_e)*be-(F-Ye)*it)/(ze*be-rt*it);ye=_e+ze*u-le.x,ie=Ye+rt*u-le.y;let h=ye*ye+ie*ie;if(h<=2)return new Me(ye,ie);Je=Math.sqrt(h/2)}else{let Ge=!1;ze>Number.EPSILON?it>Number.EPSILON&&(Ge=!0):ze<-Number.EPSILON?it<-Number.EPSILON&&(Ge=!0):Math.sign(rt)===Math.sign(be)&&(Ge=!0),Ge?(ye=-rt,ie=ze,Je=Math.sqrt(z)):(ye=ze,ie=rt,Je=Math.sqrt(z/2))}return new Me(ye/Je,ie/Je)}let Q=[];for(let le=0,ve=J.length,ge=ve-1,ye=le+1;le<ve;le++,ge++,ye++)ge===ve&&(ge=0),ye===ve&&(ye=0),Q[le]=ue(J[le],J[ge],J[ye]);let se=[],ce,Ie=Q.concat();for(let le=0,ve=k;le<ve;le++){let ge=V[le];ce=[];for(let ye=0,ie=ge.length,Je=ie-1,ze=ye+1;ye<ie;ye++,Je++,ze++)Je===ie&&(Je=0),ze===ie&&(ze=0),ce[ye]=ue(ge[ye],ge[Je],ge[ze]);se.push(ce),Ie=Ie.concat(ce)}let De;if(g===0)De=ni.triangulateShape(J,V);else{let le=[],ve=[];for(let ge=0;ge<g;ge++){let ye=ge/g,ie=x*Math.cos(ye*Math.PI/2),Je=_*Math.sin(ye*Math.PI/2)+v;for(let ze=0,rt=J.length;ze<rt;ze++){let it=X(J[ze],Q[ze],Je);Pe(it.x,it.y,-ie),ye===0&&le.push(it)}for(let ze=0,rt=k;ze<rt;ze++){let it=V[ze];ce=se[ze];let be=[];for(let z=0,Se=it.length;z<Se;z++){let Ge=X(it[z],ce[z],Je);Pe(Ge.x,Ge.y,-ie),ye===0&&be.push(Ge)}ye===0&&ve.push(be)}}De=ni.triangulateShape(le,ve)}let oe=De.length,Ee=_+v;for(let le=0;le<Y;le++){let ve=f?X(N[le],Ie[le],Ee):N[le];E?(y.copy(T.normals[0]).multiplyScalar(ve.x),P.copy(T.binormals[0]).multiplyScalar(ve.y),S.copy(C[0]).add(y).add(P),Pe(S.x,S.y,S.z)):Pe(ve.x,ve.y,0)}for(let le=1;le<=d;le++)for(let ve=0;ve<Y;ve++){let ge=f?X(N[ve],Ie[ve],Ee):N[ve];E?(y.copy(T.normals[le]).multiplyScalar(ge.x),P.copy(T.binormals[le]).multiplyScalar(ge.y),S.copy(C[le]).add(y).add(P),Pe(S.x,S.y,S.z)):Pe(ge.x,ge.y,p/d*le)}for(let le=g-1;le>=0;le--){let ve=le/g,ge=x*Math.cos(ve*Math.PI/2),ye=_*Math.sin(ve*Math.PI/2)+v;for(let ie=0,Je=J.length;ie<Je;ie++){let ze=X(J[ie],Q[ie],ye);Pe(ze.x,ze.y,p+ge)}for(let ie=0,Je=V.length;ie<Je;ie++){let ze=V[ie];ce=se[ie];for(let rt=0,it=ze.length;rt<it;rt++){let be=X(ze[rt],ce[rt],ye);E?Pe(be.x,be.y+C[d-1].y,C[d-1].x+ge):Pe(be.x,be.y,p+ge)}}}we(),Fe();function we(){let le=s.length/3;if(f){let ve=0,ge=Y*ve;for(let ye=0;ye<oe;ye++){let ie=De[ye];ut(ie[2]+ge,ie[1]+ge,ie[0]+ge)}ve=d+g*2,ge=Y*ve;for(let ye=0;ye<oe;ye++){let ie=De[ye];ut(ie[0]+ge,ie[1]+ge,ie[2]+ge)}}else{for(let ve=0;ve<oe;ve++){let ge=De[ve];ut(ge[2],ge[1],ge[0])}for(let ve=0;ve<oe;ve++){let ge=De[ve];ut(ge[0]+Y*d,ge[1]+Y*d,ge[2]+Y*d)}}i.addGroup(le,s.length/3-le,0)}function Fe(){let le=s.length/3,ve=0;me(J,ve),ve+=J.length;for(let ge=0,ye=V.length;ge<ye;ge++){let ie=V[ge];me(ie,ve),ve+=ie.length}i.addGroup(le,s.length/3-le,1)}function me(le,ve){let ge=le.length;for(;--ge>=0;){let ye=ge,ie=ge-1;ie<0&&(ie=le.length-1);for(let Je=0,ze=d+g*2;Je<ze;Je++){let rt=Y*Je,it=Y*(Je+1),be=ve+ye+rt,z=ve+ie+rt,Se=ve+ie+it,Ge=ve+ye+it;Be(be,z,Se,Ge)}}}function Pe(le,ve,ge){l.push(le),l.push(ve),l.push(ge)}function ut(le,ve,ge){Ve(le),Ve(ve),Ve(ge);let ye=s.length/3,ie=M.generateTopUV(i,s,ye-3,ye-2,ye-1);Ze(ie[0]),Ze(ie[1]),Ze(ie[2])}function Be(le,ve,ge,ye){Ve(le),Ve(ve),Ve(ye),Ve(ve),Ve(ge),Ve(ye);let ie=s.length/3,Je=M.generateSideWallUV(i,s,ie-6,ie-3,ie-2,ie-1);Ze(Je[0]),Ze(Je[1]),Ze(Je[3]),Ze(Je[1]),Ze(Je[2]),Ze(Je[3])}function Ve(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function Ze(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return nx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ch[s.type]().fromJSON(s)),new n(i,e.options)}},tx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],d=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,d)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],d=e[i*3+1],p=e[i*3+2],f=e[s*3],x=e[s*3+1],_=e[s*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-p),new Me(f,1-_),new Me(v,1-m)]:[new Me(o,1-l),new Me(d,1-p),new Me(x,1-_),new Me(g,1-m)]}};function nx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var la=class n extends mn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,p=e/o,f=t/l,x=[],_=[],v=[],g=[];for(let m=0;m<d;m++){let M=m*f-a;for(let C=0;C<c;C++){let E=C*p-r;_.push(E,-M,0),v.push(0,0,1),g.push(C/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let C=M+c*m,E=M+c*(m+1),T=M+1+c*(m+1),P=M+1+c*m;x.push(C,E,P),x.push(E,T,P)}this.setIndex(x),this.setAttribute("position",new Ft(_,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ca=class n extends mn{constructor(e=new ys([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let d=0;d<e.length;d++)c(e[d]),this.addGroup(o,l,d),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(r,3)),this.setAttribute("uv",new Ft(a,2));function c(d){let p=s.length/3,f=d.extractPoints(t),x=f.shape,_=f.holes;ni.isClockWise(x)===!1&&(x=x.reverse());for(let g=0,m=_.length;g<m;g++){let M=_[g];ni.isClockWise(M)===!0&&(_[g]=M.reverse())}let v=ni.triangulateShape(x,_);for(let g=0,m=_.length;g<m;g++){let M=_[g];x=x.concat(M)}for(let g=0,m=x.length;g<m;g++){let M=x[g];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,m=v.length;g<m;g++){let M=v[g],C=M[0]+p,E=M[1]+p,T=M[2]+p;i.push(C,E,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ix(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function ix(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function Ts(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(xf(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(xf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function cn(n){let e={};for(let t=0;t<n.length;t++){let i=Ts(n[t]);for(let s in i)e[s]=i[s]}return e}function xf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function sx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var gp={clone:Ts,merge:cn},rx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ax=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rx,this.fragmentShader=ax,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=sx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new st().fromArray(s.value);break;case"m4":this.uniforms[i].value=new At().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rl=class extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ha=class extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var al=class extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ol=class extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Js(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Po(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Hi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ll=class extends Hi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Th:r=e,o=2*t-i;break;case wh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Th:a=e,l=2*i-t;break;case wh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,x=this._weightNext,_=(i-t)/(s-t),v=_*_,g=v*_,m=-f*g+2*f*v-f*_,M=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*_+1,C=(-1-x)*g+(1.5+x)*v+.5*_,E=x*g-x*v;for(let T=0;T!==o;++T)r[T]=m*a[d+T]+M*a[c+T]+C*a[l+T]+E*a[p+T];return r}},cl=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(i-t)/(s-t),p=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*d;return r}},hl=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ul=class extends Hi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let _=(i-t)/(s-t),v=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*_;return r}let f=o*2,x=e-1;for(let _=0;_!==o;++_){let v=a[c+_],g=a[l+_],m=x*f+_*2,M=p[m],C=p[m+1],E=e*f+_*2,T=d[E],P=d[E+1],y=lx(i,t,M,T,s);r[_]=xp(y,v,C,P,g)}return r}};function xp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function ox(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function lx(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=xp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=ox(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Nn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(t,this.TimeBufferType),this.values=Js(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Po(e.settings)&&(i.settings={inTangents:Js(e.settings.inTangents,Array),outTangents:Js(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case Wo:t=this.InterpolantFactoryMethodLinear;break;case Do:t=this.InterpolantFactoryMethodSmooth;break;case Eh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return tt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return Eh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Po(this.settings)&&(_f(this.settings.inTangents,e),_f(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Po(this.settings)&&(yf(this.settings.inTangents,e),yf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){nt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Jg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Do,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,f=p-i,x=p+i;for(let _=0;_!==i;++_){let v=t[p+_];if(v!==t[f+_]||v!==t[x+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,f=a*i;for(let x=0;x!==i;++x)t[f+x]=t[p+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _f(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function yf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Wo;var Wi=class extends Nn{constructor(e,t,i){super(e,t,i)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=zr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};dl.prototype.ValueTypeName="color";var fl=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};fl.prototype.ValueTypeName="number";var pl=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)In.slerpFlat(r,0,a,c-o,a,c,l);return r}},ua=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Nn{constructor(e,t,i){super(e,t,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=zr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};ml.prototype.ValueTypeName="vector";var gl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,f=c.length;p<f;p+=2){let x=c[p],_=c[p+1];if(x.global&&(x.lastIndex=0),x.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_p=new gl,xl=class{constructor(e){this.manager=e!==void 0?e:_p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fa=class extends da{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sh=new At,vf=new q,bf=new q,_l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(vf),bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ir||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lo=new q,No=new In,ei=new q,pa=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lo,No,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,No,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Lo,No,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,No,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ki=new q,Mf=new Me,Sf=new Me,fn=class extends pa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,Sf),t.subVectors(Sf,Mf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(er*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ma=class extends pa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lh=class extends _l{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ga=class extends da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Lh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ks=-90,Qs=1,pr=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Ks,Qs,e,t);s.layers=this.layers,this.add(s);let r=new fn(Ks,Qs,e,t);r.layers=this.layers,this.add(r);let a=new fn(Ks,Qs,e,t);a.layers=this.layers,this.add(a);let o=new fn(Ks,Qs,e,t);o.layers=this.layers,this.add(o);let l=new fn(Ks,Qs,e,t);l.layers=this.layers,this.add(l);let c=new fn(Ks,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,f,x),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},yl=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pu="\\[\\]\\.:\\/",cx=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",hx="[^"+pu.replace("\\.","")+"]",ux=/((?:WC+[\/:])*)/.source.replace("WC",mu),dx=/(WCOD+)?/.source.replace("WCOD",hx),fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),mx=new RegExp("^"+ux+dx+fx+px+"$"),gx=["material","materials","bones","map"],Nh=class{constructor(e,t,i){let s=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cx,"")}static parseTrackName(e){let t=mx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);gx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Nh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l1=new Float32Array(1);var Ef=new At,xa=class{constructor(e,t,i=0,s=1/0){this.ray=new $i(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ef.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ef),this}intersectObject(e,t=!0,i=[]){return Dh(e,this,i,t),i.sort(Af),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Dh(e[s],this,i,t);return i.sort(Af),i}};function Af(n,e){return n.distance-e.distance}function Dh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Dh(r[a],e,t,!0)}}var mr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var bu=class bu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};bu.prototype.isMatrix2=!0;var Oh=bu;var _a=class extends Xn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function gu(n,e,t,i){let s=xx(i);switch(t){case tu:return n*e;case iu:return n*e/s.components*s.byteLength;case wl:return n*e/s.components*s.byteLength;case Zi:return n*e*2/s.components*s.byteLength;case Cl:return n*e*2/s.components*s.byteLength;case nu:return n*e*3/s.components*s.byteLength;case Kn:return n*e*4/s.components*s.byteLength;case Rl:return n*e*4/s.components*s.byteLength;case ba:case Ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sa:case Ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pl:case Nl:return Math.max(n,16)*Math.max(e,8)/4;case Il:case Ll:return Math.max(n,8)*Math.max(e,8)/2;case Dl:case Ol:case Fl:case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ul:case Aa:case zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ql:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ec:case tc:case nc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ic:case sc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ta:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xx(n){switch(n){case Mn:case Jh:return{byteLength:1,components:1};case yr:case Kh:case Jn:return{byteLength:2,components:1};case Al:case Tl:return{byteLength:2,components:4};case Yn:case El:case Zn:return{byteLength:4,components:1};case Qh:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function kp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function yx(n){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,d),o.onUploadCallback();let x;if(c instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=n.SHORT;else if(c instanceof Uint32Array)x=n.UNSIGNED_INT;else if(c instanceof Int32Array)x=n.INT;else if(c instanceof Int8Array)x=n.BYTE;else if(c instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let d=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,d);else{p.sort((x,_)=>x.start-_.start);let f=0;for(let x=1;x<p.length;x++){let _=p[f],v=p[x];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,p[f]=v)}p.length=f+1;for(let x=0,_=p.length;x<_;x++){let v=p[x];n.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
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
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ex=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tx=`#ifdef USE_AOMAP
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
#endif`,wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cx=`#ifdef USE_BATCHING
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
#endif`,Rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nx=`#ifdef USE_IRIDESCENCE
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
#endif`,Dx=`#ifdef USE_BUMPMAP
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gx=`#define PI 3.141592653589793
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
} // validated`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a_=`#ifdef USE_GRADIENTMAP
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
}`,o_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u_=`#ifdef USE_ENVMAP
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
#endif`,d_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g_=`PhysicalMaterial material;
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
#endif`,x_=`uniform sampler2D dfgLUT;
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
}`,__=`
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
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
#endif`,v_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R_=`#if defined( USE_POINTS_UV )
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
#endif`,I_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N_=`#if defined( USE_MORPHCOLORS )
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
#endif`,D_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`#ifdef USE_MORPHTARGETS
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
#endif`,U_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V_=`#ifdef USE_NORMALMAP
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
#endif`,G_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sy=`float getShadowMask() {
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
}`,ry=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ly=`#ifdef USE_SKINNING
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
#endif`,cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vy=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform float backgroundBlurriness;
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`#include <common>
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
}`,Ty=`#if DEPTH_PACKING == 3200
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
}`,wy=`#define DISTANCE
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
}`,Cy=`#define DISTANCE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`uniform float scale;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Ny=`#include <common>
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Oy=`#define LAMBERT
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
}`,Uy=`#define LAMBERT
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
}`,Fy=`#define MATCAP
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
}`,By=`#define MATCAP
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
}`,zy=`#define NORMAL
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
}`,ky=`#define NORMAL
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
}`,$y=`#define PHONG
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
}`,Vy=`#define PHONG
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
}`,Gy=`#define STANDARD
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
}`,Hy=`#define STANDARD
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
}`,Wy=`#define TOON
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
}`,jy=`#define TOON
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
}`,qy=`uniform float size;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,Zy=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:vx,alphahash_pars_fragment:bx,alphamap_fragment:Mx,alphamap_pars_fragment:Sx,alphatest_fragment:Ex,alphatest_pars_fragment:Ax,aomap_fragment:Tx,aomap_pars_fragment:wx,batching_pars_vertex:Cx,batching_vertex:Rx,begin_vertex:Ix,beginnormal_vertex:Px,bsdfs:Lx,iridescence_fragment:Nx,bumpmap_pars_fragment:Dx,clipping_planes_fragment:Ox,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Bx,color_fragment:zx,color_pars_fragment:kx,color_pars_vertex:$x,color_vertex:Vx,common:Gx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Wx,displacementmap_vertex:jx,emissivemap_fragment:qx,emissivemap_pars_fragment:Xx,colorspace_fragment:Yx,colorspace_pars_fragment:Zx,envmap_fragment:Jx,envmap_common_pars_fragment:Kx,envmap_pars_fragment:Qx,envmap_pars_vertex:e_,envmap_physical_pars_fragment:u_,envmap_vertex:t_,fog_vertex:n_,fog_pars_vertex:i_,fog_fragment:s_,fog_pars_fragment:r_,gradientmap_pars_fragment:a_,lightmap_pars_fragment:o_,lights_lambert_fragment:l_,lights_lambert_pars_fragment:c_,lights_pars_begin:h_,lights_toon_fragment:d_,lights_toon_pars_fragment:f_,lights_phong_fragment:p_,lights_phong_pars_fragment:m_,lights_physical_fragment:g_,lights_physical_pars_fragment:x_,lights_fragment_begin:__,lights_fragment_maps:y_,lights_fragment_end:v_,lightprobes_pars_fragment:b_,logdepthbuf_fragment:M_,logdepthbuf_pars_fragment:S_,logdepthbuf_pars_vertex:E_,logdepthbuf_vertex:A_,map_fragment:T_,map_pars_fragment:w_,map_particle_fragment:C_,map_particle_pars_fragment:R_,metalnessmap_fragment:I_,metalnessmap_pars_fragment:P_,morphinstance_vertex:L_,morphcolor_vertex:N_,morphnormal_vertex:D_,morphtarget_pars_vertex:O_,morphtarget_vertex:U_,normal_fragment_begin:F_,normal_fragment_maps:B_,normal_pars_fragment:z_,normal_pars_vertex:k_,normal_vertex:$_,normalmap_pars_fragment:V_,clearcoat_normal_fragment_begin:G_,clearcoat_normal_fragment_maps:H_,clearcoat_pars_fragment:W_,iridescence_pars_fragment:j_,opaque_fragment:q_,packing:X_,premultiplied_alpha_fragment:Y_,project_vertex:Z_,dithering_fragment:J_,dithering_pars_fragment:K_,roughnessmap_fragment:Q_,roughnessmap_pars_fragment:ey,shadowmap_pars_fragment:ty,shadowmap_pars_vertex:ny,shadowmap_vertex:iy,shadowmask_pars_fragment:sy,skinbase_vertex:ry,skinning_pars_vertex:ay,skinning_vertex:oy,skinnormal_vertex:ly,specularmap_fragment:cy,specularmap_pars_fragment:hy,tonemapping_fragment:uy,tonemapping_pars_fragment:dy,transmission_fragment:fy,transmission_pars_fragment:py,uv_pars_fragment:my,uv_pars_vertex:gy,uv_vertex:xy,worldpos_vertex:_y,background_vert:yy,background_frag:vy,backgroundCube_vert:by,backgroundCube_frag:My,cube_vert:Sy,cube_frag:Ey,depth_vert:Ay,depth_frag:Ty,distance_vert:wy,distance_frag:Cy,equirect_vert:Ry,equirect_frag:Iy,linedashed_vert:Py,linedashed_frag:Ly,meshbasic_vert:Ny,meshbasic_frag:Dy,meshlambert_vert:Oy,meshlambert_frag:Uy,meshmatcap_vert:Fy,meshmatcap_frag:By,meshnormal_vert:zy,meshnormal_frag:ky,meshphong_vert:$y,meshphong_frag:Vy,meshphysical_vert:Gy,meshphysical_frag:Hy,meshtoon_vert:Wy,meshtoon_frag:jy,points_vert:qy,points_frag:Xy,shadow_vert:Yy,shadow_frag:Zy,sprite_vert:Jy,sprite_frag:Ky},Ne={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},oi={basic:{uniforms:cn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:cn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:cn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:cn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:cn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new ft(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:cn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:cn([Ne.points,Ne.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:cn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:cn([Ne.common,Ne.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:cn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:cn([Ne.sprite,Ne.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:cn([Ne.common,Ne.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:cn([Ne.lights,Ne.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};oi.physical={uniforms:cn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var oc={r:0,b:0,g:0},Qy=new At,$p=new st;$p.set(-1,0,0,0,1,0,0,0,1);function ev(n,e,t,i,s,r){let a=new ft(0),o=s===!0?0:1,l,c,d=null,p=0,f=null;function x(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){let E=M.backgroundBlurriness>0;C=e.get(C,E)}return C}function _(M){let C=!1,E=x(M);E===null?g(a,o):E&&E.isColor&&(g(E,1),C=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,C){let E=x(C);E&&E.isCubeTexture?(c===void 0&&(c=new Bn(new Gi(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Ts(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,P,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(C.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($p),c.material.toneMapped=_t.getTransfer(E.colorSpace)!==Et,(d!==E||p!==E.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=E,p=E.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Bn(new la(2,2),new si({name:"BackgroundMaterial",uniforms:Ts(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=_t.getTransfer(E.colorSpace)!==Et,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||p!==E.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=E,p=E.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,C){M.getRGB(oc,fu(n)),t.buffers.color.setClear(oc.r,oc.g,oc.b,C,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,C=1){a.set(M),o=C,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:_,addToRenderList:v,dispose:m}}function tv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(V,W,Z,k,J){let X=!1,Y=p(V,k,Z,W);r!==Y&&(r=Y,c(r.object)),X=x(V,k,Z,J),X&&_(V,k,Z,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,E(V,W,Z,k),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return n.createVertexArray()}function c(V){return n.bindVertexArray(V)}function d(V){return n.deleteVertexArray(V)}function p(V,W,Z,k){let J=k.wireframe===!0,X=i[W.id];X===void 0&&(X={},i[W.id]=X);let Y=V.isInstancedMesh===!0?V.id:0,ue=X[Y];ue===void 0&&(ue={},X[Y]=ue);let Q=ue[Z.id];Q===void 0&&(Q={},ue[Z.id]=Q);let se=Q[J];return se===void 0&&(se=f(l()),Q[J]=se),se}function f(V){let W=[],Z=[],k=[];for(let J=0;J<t;J++)W[J]=0,Z[J]=0,k[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:Z,attributeDivisors:k,object:V,attributes:{},index:null}}function x(V,W,Z,k){let J=r.attributes,X=W.attributes,Y=0,ue=Z.getAttributes();for(let Q in ue)if(ue[Q].location>=0){let ce=J[Q],Ie=X[Q];if(Ie===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(Ie=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(Ie=V.instanceColor)),ce===void 0||ce.attribute!==Ie||Ie&&ce.data!==Ie.data)return!0;Y++}return r.attributesNum!==Y||r.index!==k}function _(V,W,Z,k){let J={},X=W.attributes,Y=0,ue=Z.getAttributes();for(let Q in ue)if(ue[Q].location>=0){let ce=X[Q];ce===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(ce=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(ce=V.instanceColor));let Ie={};Ie.attribute=ce,ce&&ce.data&&(Ie.data=ce.data),J[Q]=Ie,Y++}r.attributes=J,r.attributesNum=Y,r.index=k}function v(){let V=r.newAttributes;for(let W=0,Z=V.length;W<Z;W++)V[W]=0}function g(V){m(V,0)}function m(V,W){let Z=r.newAttributes,k=r.enabledAttributes,J=r.attributeDivisors;Z[V]=1,k[V]===0&&(n.enableVertexAttribArray(V),k[V]=1),J[V]!==W&&(n.vertexAttribDivisor(V,W),J[V]=W)}function M(){let V=r.newAttributes,W=r.enabledAttributes;for(let Z=0,k=W.length;Z<k;Z++)W[Z]!==V[Z]&&(n.disableVertexAttribArray(Z),W[Z]=0)}function C(V,W,Z,k,J,X,Y){Y===!0?n.vertexAttribIPointer(V,W,Z,J,X):n.vertexAttribPointer(V,W,Z,k,J,X)}function E(V,W,Z,k){v();let J=k.attributes,X=Z.getAttributes(),Y=W.defaultAttributeValues;for(let ue in X){let Q=X[ue];if(Q.location>=0){let se=J[ue];if(se===void 0&&(ue==="instanceMatrix"&&V.instanceMatrix&&(se=V.instanceMatrix),ue==="instanceColor"&&V.instanceColor&&(se=V.instanceColor)),se!==void 0){let ce=se.normalized,Ie=se.itemSize,De=e.get(se);if(De===void 0)continue;let oe=De.buffer,Ee=De.type,we=De.bytesPerElement,Fe=Ee===n.INT||Ee===n.UNSIGNED_INT||se.gpuType===El;if(se.isInterleavedBufferAttribute){let me=se.data,Pe=me.isInterleavedBuffer===!0?me.stride:me.itemSize,ut=se.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Be=0;Be<Q.locationSize;Be++)m(Q.location+Be,me.meshPerAttribute);V.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Be=0;Be<Q.locationSize;Be++)g(Q.location+Be);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Be=0;Be<Q.locationSize;Be++)C(Q.location+Be,Ie/Q.locationSize,Ee,ce,Pe*we,(ut+Ie/Q.locationSize*Be)*we,Fe)}else{if(se.isInstancedBufferAttribute){for(let me=0;me<Q.locationSize;me++)m(Q.location+me,se.meshPerAttribute);V.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let me=0;me<Q.locationSize;me++)g(Q.location+me);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let me=0;me<Q.locationSize;me++)C(Q.location+me,Ie/Q.locationSize,Ee,ce,Ie*we,Ie/Q.locationSize*me*we,Fe)}}else if(Y!==void 0){let ce=Y[ue];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(Q.location,ce);break;case 3:n.vertexAttrib3fv(Q.location,ce);break;case 4:n.vertexAttrib4fv(Q.location,ce);break;default:n.vertexAttrib1fv(Q.location,ce)}}}}M()}function T(){L();for(let V in i){let W=i[V];for(let Z in W){let k=W[Z];for(let J in k){let X=k[J];for(let Y in X)d(X[Y].object),delete X[Y];delete k[J]}}delete i[V]}}function P(V){if(i[V.id]===void 0)return;let W=i[V.id];for(let Z in W){let k=W[Z];for(let J in k){let X=k[J];for(let Y in X)d(X[Y].object),delete X[Y];delete k[J]}}delete i[V.id]}function y(V){for(let W in i){let Z=i[W];for(let k in Z){let J=Z[k];if(J[V.id]===void 0)continue;let X=J[V.id];for(let Y in X)d(X[Y].object),delete X[Y];delete J[V.id]}}}function S(V){for(let W in i){let Z=i[W],k=V.isInstancedMesh===!0?V.id:0,J=Z[k];if(J!==void 0){for(let X in J){let Y=J[X];for(let ue in Y)d(Y[ue].object),delete Y[ue];delete J[X]}delete Z[k],Object.keys(Z).length===0&&delete i[W]}}}function L(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:N,dispose:T,releaseStatesOfGeometry:P,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function nv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let f=0;for(let x=0;x<d;x++)f+=c[x];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function iv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Kn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Mn&&y!==Zn&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(tt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:E,maxSamples:T,samples:P}}function sv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new dn,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let x=p.length!==0||f||i!==0||s;return s=f,i=p.length,x},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=d(p,f,0)},this.setState=function(p,f,x){let _=p.clippingPlanes,v=p.clipIntersection,g=p.clipShadows,m=n.get(p);if(!s||_===null||_.length===0||r&&!g)r?d(null):c();else{let M=r?0:i,C=M*4,E=m.clippingState||null;l.value=E,E=d(_,f,C,x);for(let T=0;T!==C;++T)E[T]=t[T];m.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,f,x,_){let v=p!==null?p.length:0,g=null;if(v!==0){if(g=l.value,_!==!0||g===null){let m=x+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let C=0,E=x;C!==v;++C,E+=4)a.copy(p[C]).applyMatrix4(M,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Ia=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gi(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:bs});r.uniforms.tEquirect.value=t;let a=new Bn(s,r),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=pn),new pr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},yp=256,rv=3,av=20,Vp=256,Gp=16,ov=3,lv=new q,cv=new ft,cc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pr(1,10,null),this._boxMesh=new Bn(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=lv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,x=l.autoClearDepth,_=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(cv));let g=new pr(i,s,d);return g.position.copy(o),g.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=x,l.autoClearStencil=_,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yp,hu(e))}_fromTexture(e,t){e.mapping===Ss||e.mapping===_r?this._setSize(e.image.length===0?yp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=vp(e,!1,!1),i=Math.log2(e)-rv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ss||e.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hv(),this._integrationMaterial=uv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Gp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-ov)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Vp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function vp(n,e,t){return new Ia(n,{minFilter:wi,generateMipmaps:e,type:Jn,colorSpace:kr,depthBuffer:t})}function Pa(n,e,t){return new si({name:n,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:gn,blending:bs,depthTest:!1,depthWrite:!1})}function hv(){return Pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vp}u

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
	`)}function uv(){return Pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gp}},`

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
	`)}function dv(){return Pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${av}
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
	`)}function bp(){return Pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mp(){return Pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,x=!1){return f==null?null:x?a(f):r(f)}function r(f){if(f&&f.isTexture){let x=f.mapping;if(x===bl||x===Ml)if(e.has(f)){let _=e.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let v=new Ia(_.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let x=f.mapping,_=x===bl||x===Ml,v=x===Ss||x===_r;if(_||v){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new cc(n)),g=_?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let M=f.image;return _&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new cc(n)),g=_?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",d),g.texture):null}}}return f}function o(f,x){return x===bl?f.mapping=Ss:x===Ml&&(f.mapping=_r),f}function l(f){let x=0,_=6;for(let v=0;v<_;v++)f[v]!==void 0&&x++;return x===_}function c(f){let x=f.target;x.removeEventListener("dispose",c);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function d(f){let x=f.target;x.removeEventListener("dispose",d);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function pv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Or("WebGLRenderer: "+i+" extension not supported."),s}}}function mv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let v=r.get(_);v&&(e.remove(v),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function d(_){let v=_.attributes;for(let g in v)e.update(v[g],n.ARRAY_BUFFER)}function p(_){let v=_.index,g=_.attributes.position,m=0;if(g===void 0)return;let M=v!==null?v.array.length:g.array.length/3-1,C=g.count>=65535?jr:Wr,E=new C(Math.ceil(M/3)*6,1),T=E.array;if(v!==null){let y=v.array;m=v.version;for(let S=0,L=0;S<M;S+=3){let N=y[S+0],V=y[S+1],W=y[S+2];T[L++]=N,T[L++]=V,T[L++]=V,T[L++]=W,T[L++]=W,T[L++]=N}}else{m=g.version;for(let y=0,S=0;y<M;y+=3){let L=y+0,N=y+1,V=y+2;T[S++]=L,T[S++]=N,T[S++]=N,T[S++]=V,T[S++]=V,T[S++]=L}}E.version=m;let P=r.get(_);P&&e.remove(P),r.set(_,E)}function f(_){let v=r.get(_);if(v){let g=_.index;g!==null&&v.version<g.version&&p(_)}else p(_);return r.get(_)}function x(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:d,getWireframeAttribute:f,dispose:x}}function gv(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*a),t.update(f,i,1)}function c(p,f,x){x!==0&&(n.drawElementsInstanced(i,f,r,p*a,x),t.update(f,i,x))}function d(p,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,x);let v=0;for(let g=0;g<x;g++)v+=f[g];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function xv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function _v(n,e,t){let i=new WeakMap,s=new Lt;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,f=i.get(o);if(f===void 0||f.count!==p){let L=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let x=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;x===!0&&(C=1),_===!0&&(C=2),v===!0&&(C=3);let E=o.attributes.position.count*C,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let P=new Float32Array(E*T*4*p),y=new Gr(P,E,T,p);y.type=Zn,y.needsUpdate=!0;let S=C*4;for(let N=0;N<p;N++){let V=g[N],W=m[N],Z=M[N],k=E*T*4*N;for(let J=0;J<V.count;J++){let X=J*S;x===!0&&(s.fromBufferAttribute(V,J),P[k+X+0]=s.x,P[k+X+1]=s.y,P[k+X+2]=s.z,P[k+X+3]=0),_===!0&&(s.fromBufferAttribute(W,J),P[k+X+4]=s.x,P[k+X+5]=s.y,P[k+X+6]=s.z,P[k+X+7]=0),v===!0&&(s.fromBufferAttribute(Z,J),P[k+X+8]=s.x,P[k+X+9]=s.y,P[k+X+10]=s.z,P[k+X+11]=Z.itemSize===4?s.w:1)}}f={count:p,texture:y,size:new Me(E,T)},i.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let x=0;for(let v=0;v<c.length;v++)x+=c[v];let _=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function yv(n,e,t,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,p=c.geometry,f=e.get(c,p);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==d&&(x.update(),r.set(x,d))}return f}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var vv={[Gh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Wh]:"CINEON_TONE_MAPPING",[jh]:"ACES_FILMIC_TONE_MAPPING",[Xh]:"AGX_TONE_MAPPING",[Yh]:"NEUTRAL_TONE_MAPPING",[qh]:"CUSTOM_TONE_MAPPING"};function bv(n,e,t,i,s,r){let a=new Pn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new mn;d.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let p=new rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Bn(d,p),x=new ma(-1,1,1,-1,0,1),_=null,v=null,g=!1,m,M=null,C=[],E=!1;this.setSize=function(T,P){a.setSize(T,P),o!==null&&o.setSize(T,P),l!==null&&l.setSize(T,P);for(let y=0;y<C.length;y++){let S=C[y];S.setSize&&S.setSize(T,P)}},this.setEffects=function(T){C=T,E=C.length>0&&C[0].isRenderPass===!0;let P=a.width,y=a.height;C.length>0&&o===null&&(o=new Pn(P,y,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(P,y,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&C.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ti(P,y),r===!0&&(c.format=Ci,c.type=Es)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<C.length;L++){let N=C[L];N.setSize&&N.setSize(P,y),S&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(T,P){if(g||T.toneMapping===ri&&C.length===0)return!1;if(M=P,P!==null){let y=P.width,S=P.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return E===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=ri,!0},this.hasRenderPass=function(){return E},this.end=function(T,P){T.toneMapping=m,g=!0;let y=a,S=o;for(let L=0;L<C.length;L++){let N=C[L];N.enabled!==!1&&(N.render(T,S,y,P),N.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(_!==T.outputColorSpace||v!==T.toneMapping){_=T.outputColorSpace,v=T.toneMapping,p.defines={},_t.getTransfer(_)===Et&&(p.defines.SRGB_TRANSFER="");let L=vv[v];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(M),T.render(f,x),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),p.dispose()}}var Hp=new bn,Wp=new Ti(1,1),jp=new Zr(1),qp=new Gr,Xp=new Xo,Yp=new Yr,Sp=[],Ep=[],Ap=new Float32Array(16),Tp=new Float32Array(9),wp=new Float32Array(4);function br(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Sp[s];if(r===void 0&&(r=new Float32Array(s),Sp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function uc(n,e){let t=Ep[e];t===void 0&&(t=new Int32Array(e),Ep[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function Ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function Tv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;wp.set(i),n.uniformMatrix2fv(this.addr,!1,wp),Wt(t,i)}}function wv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;Tp.set(i),n.uniformMatrix3fv(this.addr,!1,Tp),Wt(t,i)}}function Cv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;Ap.set(i),n.uniformMatrix4fv(this.addr,!1,Ap),Wt(t,i)}}function Rv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function Nv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function Uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function dc(n){return n.version===0&&(n.compareFunction=au,n.needsUpdate=!0),n}function Fv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=dc(Wp):r=Hp,t.setTexture2D(e||r,s)}function Bv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Xp,s)}function zv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=dc(jp):r=Yp,t.setTextureCube(e||r,s)}function kv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||qp,s)}function $v(n){switch(n){case 5126:return Mv;case 35664:return Sv;case 35665:return Ev;case 35666:return Av;case 35674:return Tv;case 35675:return wv;case 35676:return Cv;case 5124:case 35670:return Rv;case 35667:case 35671:return Iv;case 35668:case 35672:return Pv;case 35669:case 35673:return Lv;case 5125:return Nv;case 36294:return Dv;case 36295:return Ov;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return kv}}function Vv(n,e){n.uniform1fv(this.addr,e)}function Gv(n,e){let t=br(e,this.size,2);n.uniform2fv(this.addr,t)}function Hv(n,e){let t=br(e,this.size,3);n.uniform3fv(this.addr,t)}function Wv(n,e){let t=br(e,this.size,4);n.uniform4fv(this.addr,t)}function jv(n,e){let t=br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function qv(n,e){let t=br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Xv(n,e){let t=br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Yv(n,e){n.uniform1iv(this.addr,e)}function Zv(n,e){n.uniform2iv(this.addr,e)}function Jv(n,e){n.uniform3iv(this.addr,e)}function Kv(n,e){n.uniform4iv(this.addr,e)}function Qv(n,e){n.uniform1uiv(this.addr,e)}function eb(n,e){n.uniform2uiv(this.addr,e)}function tb(n,e){n.uniform3uiv(this.addr,e)}function nb(n,e){n.uniform4uiv(this.addr,e)}function ib(n,e,t){let i=this.cache,s=e.length,r=uc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=dc(Wp):a=Hp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function sb(n,e,t){let i=this.cache,s=e.length,r=uc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Xp,r[a])}function rb(n,e,t){let i=this.cache,s=e.length,r=uc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=dc(jp):a=Yp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function ab(n,e,t){let i=this.cache,s=e.length,r=uc(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qp,r[a])}function ob(n){switch(n){case 5126:return Vv;case 35664:return Gv;case 35665:return Hv;case 35666:return Wv;case 35674:return jv;case 35675:return qv;case 35676:return Xv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return Jv;case 35669:case 35673:return Kv;case 5125:return Qv;case 36294:return eb;case 36295:return tb;case 36296:return nb;case 35678:case 36198:case 36298:case 36306:case 35682:return ib;case 35679:case 36299:case 36307:return sb;case 35680:case 36300:case 36308:case 36293:return rb;case 36289:case 36303:case 36311:case 36292:return ab}}var Eu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$v(t.type)}},Au=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ob(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function Cp(n,e){n.seq.push(e),n.map[e.id]=e}function lb(n,e,t){let i=n.name,s=i.length;for(Mu.lastIndex=0;;){let r=Mu.exec(i),a=Mu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cp(t,c===void 0?new Eu(o,n,e):new Au(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Tu(o),Cp(t,p)),t=p}}}var vr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);lb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Rp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var cb=37297,hb=0;function ub(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Ip=new st;function db(n){_t._getMatrix(Ip,_t.workingColorSpace,n);let e=`mat3( ${Ip.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(n)){case $r:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Pp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ub(n.getShaderSource(e),o)}else return r}function fb(n,e){let t=db(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pb={[Gh]:"Linear",[Hh]:"Reinhard",[Wh]:"Cineon",[jh]:"ACESFilmic",[Xh]:"AgX",[Yh]:"Neutral",[qh]:"Custom"};function mb(n,e){let t=pb[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lc=new q;function gb(){_t.getLuminanceCoefficients(lc);let n=lc.x.toFixed(4),e=lc.y.toFixed(4),t=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function _b(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ra(n){return n!==""}function Lp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Np(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vb=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(n){return n.replace(vb,bb)}function bb(n,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wu(t)}var Mb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(n){return n.replace(Mb,Sb)}function Sb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Op(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Eb={[ya]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function Ab(n){return Eb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tb={[_r]:"ENVMAP_MODE_REFRACTION"};function wb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Tb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cb={[Vh]:"ENVMAP_BLENDING_MULTIPLY",[qf]:"ENVMAP_BLENDING_MIX",[Xf]:"ENVMAP_BLENDING_ADD"};function Rb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Cb[n.combine]||"ENVMAP_BLENDING_NONE"}function Ib(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ab(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=wb(t),p=Rb(t),f=xb(t),x=_b(r),_=s.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ra).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ra).join(`
`),g.length>0&&(g+=`
`)):(v=[Op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),g=[Op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?pt.tonemapping_pars_fragment:"",t.toneMapping!==ri?mb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,fb("linearToOutputTexel",t.outputColorSpace),gb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),a=wu(a),a=Lp(a,t),a=Np(a,t),o=wu(o),o=Lp(o,t),o=Np(o,t),a=Dp(a),o=Dp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+v+a,C=m+g+o,E=Rp(s,s.VERTEX_SHADER,M),T=Rp(s,s.FRAGMENT_SHADER,C);s.attachShader(_,E),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(N){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(_)||"",W=s.getShaderInfoLog(E)||"",Z=s.getShaderInfoLog(T)||"",k=V.trim(),J=W.trim(),X=Z.trim(),Y=!0,ue=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,T);else{let Q=Pp(s,E,"vertex"),se=Pp(s,T,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+k+`
`+Q+`
`+se)}else k!==""?tt("WebGLProgram: Program Info Log:",k):(J===""||X==="")&&(ue=!1);ue&&(N.diagnostics={runnable:Y,programLog:k,vertexShader:{log:J,prefix:v},fragmentShader:{log:X,prefix:g}})}s.deleteShader(E),s.deleteShader(T),y=new vr(s,_),S=yb(s,_)}let y;this.getUniforms=function(){return y===void 0&&P(this),y};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,cb)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=T,this}var Pb=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ru(e),t.set(e,i)),i}},Ru=class{constructor(e){this.id=Pb++,this.code=e,this.usedTimes=0}};function Lb(n){return n===Zi||n===Aa||n===Ta}function Nb(n,e,t,i,s,r){let a=new or,o=new Cu,l=new Set,c=[],d=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,S,L,N,V,W){let Z=N.fog,k=V.geometry,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Y=e.get(y.envMap||J,X),ue=f[y.type],Q=i.precision;y.precision!==null&&(Q=i.getMaxPrecision(y.precision),Q!==y.precision&&tt("WebGLProgram.getParameters:",y.precision,"not supported, using",Q,"instead."));let se=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ce=se!==void 0?se.length:0,Ie=0;k.morphAttributes.position!==void 0&&(Ie=1),k.morphAttributes.normal!==void 0&&(Ie=2),k.morphAttributes.color!==void 0&&(Ie=3);let De,oe,Ee,we;if(ue){let fe=oi[ue];De=fe.vertexShader,oe=fe.fragmentShader}else{De=y.vertexShader,oe=y.fragmentShader;let fe=o.getVertexShaderStage(y),He=o.getFragmentShaderStage(y);o.update(y,fe,He),Ee=fe.id,we=He.id}let Fe=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Pe=V.isInstancedMesh===!0,ut=V.isBatchedMesh===!0,Be=!!y.map,Ve=!!y.matcap,Ze=!!Y,le=Ze&&Y.isPMREMTexture===!0,ve=!!y.aoMap,ge=!!y.lightMap,ye=!!y.bumpMap&&y.wireframe===!1,ie=!!y.normalMap,Je=!!y.displacementMap,ze=!!y.emissiveMap,rt=!!y.metalnessMap,it=!!y.roughnessMap,be=y.anisotropy>0,z=y.clearcoat>0,Se=y.diffuseRoughness>0,Ge=y.dispersion>0,at=y.retroreflectivity>0,_e=y.iridescence>0,Ye=y.sheen>0,Le=y.transmission>0,F=be&&!!y.anisotropyMap,u=z&&!!y.clearcoatMap,h=z&&!!y.clearcoatNormalMap,b=z&&!!y.clearcoatRoughnessMap,R=Se&&!!y.diffuseRoughnessMap,A=_e&&!!y.iridescenceMap,U=_e&&!!y.iridescenceThicknessMap,B=Ye&&!!y.sheenColorMap,O=Ye&&!!y.sheenRoughnessMap,D=!!y.specularMap,ee=!!y.specularColorMap,w=!!y.specularIntensityMap,G=Le&&!!y.transmissionMap,H=Le&&!!y.thicknessMap,re=!!y.gradientMap,ne=!!y.alphaMap,de=y.alphaTest>0,xe=!!y.alphaHash,$e=!!y.extensions,pe=ri;y.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(pe=n.toneMapping);let Ae=le?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,ke={shaderID:ue,shaderType:y.type,shaderName:y.name,vertexShader:De,fragmentShader:oe,defines:y.defines,customVertexShaderID:Ee,customFragmentShaderID:we,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Q,batching:ut,batchingColor:ut&&V._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&V.instanceColor!==null,instancingMorph:Pe&&V.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Be,matcap:Ve,envMap:Ze,envMapMode:Ze&&Y.mapping,envMapPMREM:le,envMapMaxLod:le?Ae.length-1:null,envMapSize:le?Ae[0].width:null,aoMap:ve,lightMap:ge,bumpMap:ye,normalMap:ie,displacementMap:Je,emissiveMap:ze,normalMapObjectSpace:ie&&y.normalMapType===Jf,normalMapTangentSpace:ie&&y.normalMapType===ac,packedNormalMap:ie&&y.normalMapType===ac&&Lb(y.normalMap.format),metalnessMap:rt,roughnessMap:it,anisotropy:be,anisotropyMap:F,clearcoat:z,clearcoatMap:u,clearcoatNormalMap:h,clearcoatRoughnessMap:b,diffuseRoughness:Se,diffuseRoughnessMap:R,dispersion:Ge,retroreflection:at,iridescence:_e,iridescenceMap:A,iridescenceThicknessMap:U,sheen:Ye,sheenColorMap:B,sheenRoughnessMap:O,specularMap:D,specularColorMap:ee,specularIntensityMap:w,transmission:Le,transmissionMap:G,thicknessMap:H,gradientMap:re,opaque:y.transparent===!1&&y.blending===xr&&y.alphaToCoverage===!1,alphaMap:ne,alphaTest:de,alphaHash:xe,combine:y.combine,mapUv:Be&&x(y.map.channel),aoMapUv:ve&&x(y.aoMap.channel),lightMapUv:ge&&x(y.lightMap.channel),bumpMapUv:ye&&x(y.bumpMap.channel),normalMapUv:ie&&x(y.normalMap.channel),displacementMapUv:Je&&x(y.displacementMap.channel),emissiveMapUv:ze&&x(y.emissiveMap.channel),metalnessMapUv:rt&&x(y.metalnessMap.channel),roughnessMapUv:it&&x(y.roughnessMap.channel),anisotropyMapUv:F&&x(y.anisotropyMap.channel),clearcoatMapUv:u&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:h&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:b&&x(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&x(y.diffuseRoughnessMap.channel),iridescenceMapUv:A&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:U&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:B&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:O&&x(y.sheenRoughnessMap.channel),specularMapUv:D&&x(y.specularMap.channel),specularColorMapUv:ee&&x(y.specularColorMap.channel),specularIntensityMapUv:w&&x(y.specularIntensityMap.channel),transmissionMapUv:G&&x(y.transmissionMap.channel),thicknessMapUv:H&&x(y.thicknessMap.channel),alphaMapUv:ne&&x(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ie||be),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!k.attributes.uv&&(Be||ne),fog:!!Z,useFog:y.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&ie===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:me,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ie,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:W.filter(fe=>fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:Be&&y.map.isVideoTexture===!0&&_t.getTransfer(y.map.colorSpace)===Et,decodeVideoTextureEmissive:ze&&y.emissiveMap.isVideoTexture===!0&&_t.getTransfer(y.emissiveMap.colorSpace)===Et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===zn,flipSided:y.side===gn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$e&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&y.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function v(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)S.push(L),S.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(g(S,y),m(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function g(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function m(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let S=f[y.type],L;if(S){let N=oi[S];L=gp.clone(N.uniforms)}else L=y.uniforms;return L}function C(y,S){let L=d.get(S);return L!==void 0?++L.usedTimes:(L=new Ib(n,S,y,s),c.push(L),d.set(S,L)),L}function E(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),d.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function P(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:M,acquireProgram:C,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:P}}function Db(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ob(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Up(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let x=0;return f.isInstancedMesh&&(x+=2),f.isSkinnedMesh&&(x+=1),x}function o(f,x,_,v,g,m){let M=n[e];return M===void 0?(M={id:f.id,object:f,geometry:x,material:_,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},n[e]=M):(M.id=f.id,M.object=f,M.geometry=x,M.material=_,M.materialVariant=a(f),M.groupOrder=v,M.renderOrder=f.renderOrder,M.z=g,M.group=m),e++,M}function l(f,x,_,v,g,m,M){M.reversedDepth===!0&&(g=-g);let C=o(f,x,_,v,g,m);_.transmission>0?i.push(C):_.transparent===!0?s.push(C):t.push(C)}function c(f,x,_,v,g,m){let M=o(f,x,_,v,g,m);_.transmission>0?i.unshift(M):_.transparent===!0?s.unshift(M):t.unshift(M)}function d(f,x){t.length>1&&t.sort(f||Ob),i.length>1&&i.sort(x||Up),s.length>1&&s.sort(x||Up)}function p(){for(let f=e,x=n.length;f<x;f++){let _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:d}}function Ub(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Fp,n.set(i,[a])):s>=r.length?(a=new Fp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Fb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new ft};break;case"SpotLight":t={position:new q,direction:new q,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function Bb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var zb=0;function kb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $b(n){let e=new Fb,t=Bb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);let s=new q,r=new At,a=new At;function o(c){let d=0,p=0,f=0;for(let W=0;W<9;W++)i.probe[W].set(0,0,0);let x=0,_=0,v=0,g=0,m=0,M=0,C=0,E=0,T=0,P=0,y=0,S=0,L=0,N=0;c.sort(kb);for(let W=0,Z=c.length;W<Z;W++){let k=c[W],J=k.color,X=k.intensity,Y=k.distance,ue=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Zi?ue=k.shadow.map.texture:ue=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)d+=J.r*X,p+=J.g*X,f+=J.b*X;else if(k.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(k.sh.coefficients[Q],X);N++}else if(k.isSunLight){let Q=e.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let se=k.shadow,ce=t.get(k);ce.shadowIntensity=se.intensity,ce.shadowBias=se.bias,ce.shadowNormalBias=se.normalBias,ce.shadowRadius=se.radius,ce.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),i.sunShadow[_]=ce,i.sunShadowMap[_]=ue;let Ie=se.getViewportCount();for(let De=0;De<Ie;De++)i.sunShadowMatrix[v+De]=se.getMatrix(De),i.sunShadowCascade[v+De]=se._cascadeData[De];v+=Ie,_++}i.sun[x]=Q,x++}else if(k.isDirectionalLight){let Q=e.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let se=k.shadow,ce=t.get(k);ce.shadowIntensity=se.intensity,ce.shadowBias=se.bias,ce.shadowNormalBias=se.normalBias,ce.shadowRadius=se.radius,ce.shadowMapSize=se.mapSize,i.directionalShadow[g]=ce,i.directionalShadowMap[g]=ue,i.directionalShadowMatrix[g]=k.shadow.matrix,T++}i.directional[g]=Q,g++}else if(k.isSpotLight){let Q=e.get(k);Q.position.setFromMatrixPosition(k.matrixWorld),Q.color.copy(J).multiplyScalar(X),Q.distance=Y,Q.coneCos=Math.cos(k.angle),Q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Q.decay=k.decay,i.spot[M]=Q;let se=k.shadow;if(k.map&&(i.spotLightMap[S]=k.map,S++,se.updateMatrices(k),k.castShadow&&L++),i.spotLightMatrix[M]=se.matrix,k.castShadow){let ce=t.get(k);ce.shadowIntensity=se.intensity,ce.shadowBias=se.bias,ce.shadowNormalBias=se.normalBias,ce.shadowRadius=se.radius,ce.shadowMapSize=se.mapSize,i.spotShadow[M]=ce,i.spotShadowMap[M]=ue,y++}M++}else if(k.isRectAreaLight){let Q=e.get(k);Q.color.copy(J).multiplyScalar(X),Q.halfWidth.set(k.width*.5,0,0),Q.halfHeight.set(0,k.height*.5,0),i.rectArea[C]=Q,C++}else if(k.isPointLight){let Q=e.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),Q.distance=k.distance,Q.decay=k.decay,k.castShadow){let se=k.shadow,ce=t.get(k);ce.shadowIntensity=se.intensity,ce.shadowBias=se.bias,ce.shadowNormalBias=se.normalBias,ce.shadowRadius=se.radius,ce.shadowMapSize=se.mapSize,ce.shadowCameraNear=se.camera.near,ce.shadowCameraFar=se.camera.far,i.pointShadow[m]=ce,i.pointShadowMap[m]=ue,i.pointShadowMatrix[m]=k.shadow.matrix,P++}i.point[m]=Q,m++}else if(k.isHemisphereLight){let Q=e.get(k);Q.skyColor.copy(k.color).multiplyScalar(X),Q.groundColor.copy(k.groundColor).multiplyScalar(X),i.hemi[E]=Q,E++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=f;let V=i.hash;(V.sunLength!==x||V.directionalLength!==g||V.pointLength!==m||V.spotLength!==M||V.rectAreaLength!==C||V.hemiLength!==E||V.numSunShadows!==_||V.numDirectionalShadows!==T||V.numPointShadows!==P||V.numSpotShadows!==y||V.numSpotMaps!==S||V.numLightProbes!==N)&&(i.sun.length=x,i.directional.length=g,i.spot.length=M,i.rectArea.length=C,i.point.length=m,i.hemi.length=E,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=N,V.sunLength=x,V.directionalLength=g,V.pointLength=m,V.spotLength=M,V.rectAreaLength=C,V.hemiLength=E,V.numSunShadows=_,V.numDirectionalShadows=T,V.numPointShadows=P,V.numSpotShadows=y,V.numSpotMaps=S,V.numLightProbes=N,i.version=zb++)}function l(c,d){let p=0,f=0,x=0,_=0,v=0,g=0,m=d.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let E=c[M];if(E.isSunLight){let T=i.sun[p];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(m),p++}else if(E.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(E.isSpotLight){let T=i.spot[_];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),_++}else if(E.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){let T=i.point[x];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),x++}else if(E.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Bp(n){let e=new $b(n),t=[],i=[],s=[];function r(p){d.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){e.setupView(t,p)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vb(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Bp(n),e.set(s,[o])):r>=a.length?(o=new Bp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hb=`uniform sampler2D shadow_pass;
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
}`,Wb=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],jb=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],zp=new At,Ca=new q,Su=new q;function qb(n,e,t){let i=new Vi,s=new Me,r=new Me,a=new Lt,o=new al,l=new ol,c={},d=t.maxTextureSize,p={[Yi]:gn,[gn]:Yi,[zn]:zn},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Gb,fragmentShader:Hb}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let _=new mn;_.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Bn(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let m=this.type;this.render=function(P,y,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;this.type===Cf&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ya);let L=n.getRenderTarget(),N=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),W=n.state;W.setBlending(bs),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let Z=m!==this.type;Z&&y.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(J=>J.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,J=P.length;k<J;k++){let X=P[k],Y=X.shadow;if(Y===void 0){tt("WebGLShadowMap:",X,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ue=Y.getFrameExtents();s.multiply(ue),r.copy(Y.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ue.x),s.x=r.x*ue.x,Y.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ue.y),s.y=r.y*ue.y,Y.mapSize.y=r.y));let Q=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=Q,Y.map===null||Z===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===gr){if(X.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Pn(s.x,s.y,{format:Zi,type:Jn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),Y.map.texture.name=X.name+".shadowMap",Y.map.depthTexture=new Ti(s.x,s.y,Zn),Y.map.depthTexture.name=X.name+".shadowMapDepth",Y.map.depthTexture.format=Si,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Yt,Y.map.depthTexture.magFilter=Yt}else X.isPointLight?(Y.map=new Ia(s.x),Y.map.depthTexture=new Zr(s.x,Yn)):(Y.map=new Pn(s.x,s.y),Y.map.depthTexture=new Ti(s.x,s.y,Yn)),Y.map.depthTexture.name=X.name+".shadowMap",Y.map.depthTexture.format=Si,this.type===ya?(Y.map.depthTexture.compareFunction=Q?ru:su,Y.map.depthTexture.minFilter=pn,Y.map.depthTexture.magFilter=pn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Yt,Y.map.depthTexture.magFilter=Yt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let se=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();X.isPointLight!==!0&&Y.updateMatrices(X,S);let ce=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:S.layers;for(let Ie=0;Ie<se;Ie++){let De=Y.getCamera(Ie);if(X.isPointLight){let oe=Y.camera,Ee=Y.matrix,we=X.distance||oe.far;we!==oe.far&&(oe.far=we,oe.updateProjectionMatrix()),Ca.setFromMatrixPosition(X.matrixWorld),oe.position.copy(Ca),Su.copy(oe.position),Su.add(Wb[Ie]),oe.up.copy(jb[Ie]),oe.lookAt(Su),oe.updateMatrixWorld(),Ee.makeTranslation(-Ca.x,-Ca.y,-Ca.z),zp.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(zp,oe.coordinateSystem,oe.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,Ie),n.clear();else{Ie===0&&(n.setRenderTarget(Y.map),n.clear());let oe=Y.getViewport(Ie);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),W.viewport(a)}i=Y.getFrustum(Ie),E(y,S,De,X,ce,this.type)}Y.isPointLightShadow!==!0&&this.type===gr&&M(Y,S),Y.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(L,N,V)};function M(P,y){let S=e.update(v);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,x.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),P.mapPass===null?P.mapPass=new Pn(s.x,s.y,{format:Zi,type:Jn}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),f.uniforms.shadow_pass.value=P.map.depthTexture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(y,null,S,f,v,null),x.uniforms.shadow_pass.value=P.mapPass.texture,x.uniforms.resolution.value.set(P.map.width,P.map.height),x.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(y,null,S,x,v,null)}function C(P,y,S,L){let N=null,V=S.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(V!==void 0)N=V;else if(N=S.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let W=N.uuid,Z=y.uuid,k=c[W];k===void 0&&(k={},c[W]=k);let J=k[Z];J===void 0&&(J=N.clone(),k[Z]=J,y.addEventListener("dispose",T)),N=J}if(N.visible=y.visible,N.wireframe=y.wireframe,L===gr?N.side=y.shadowSide!==null?y.shadowSide:y.side:N.side=y.shadowSide!==null?y.shadowSide:p[y.side],N.alphaMap=y.alphaMap,N.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,N.map=y.map,N.clipShadows=y.clipShadows,N.clippingPlanes=y.clippingPlanes,N.clipIntersection=y.clipIntersection,N.displacementMap=y.displacementMap,N.displacementScale=y.displacementScale,N.displacementBias=y.displacementBias,N.wireframeLinewidth=y.wireframeLinewidth,N.linewidth=y.linewidth,S.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let W=n.properties.get(N);W.light=S}return N}function E(P,y,S,L,N,V){if(P.visible===!1)return;if(P.layers.test(N)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&V===gr)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,P.matrixWorld);let k=e.update(P),J=P.material;if(Array.isArray(J)){let X=k.groups;for(let Y=0,ue=X.length;Y<ue;Y++){let Q=X[Y],se=J[Q.materialIndex];if(se&&se.visible){let ce=C(P,se,L,V);P.onBeforeShadow(n,P,y,S,k,ce,Q),n.renderBufferDirect(S,null,k,ce,P,Q),P.onAfterShadow(n,P,y,S,k,ce,Q)}}}else if(J.visible){let X=C(P,J,L,V);P.onBeforeShadow(n,P,y,S,k,X,null),n.renderBufferDirect(S,null,k,X,P,null),P.onAfterShadow(n,P,y,S,k,X,null)}}let Z=P.children;for(let k=0,J=Z.length;k<J;k++)E(Z[k],y,S,L,N,V)}function T(P){P.target.removeEventListener("dispose",T);for(let S in c){let L=c[S],N=P.target.uuid;N in L&&(L[N].dispose(),delete L[N])}}}function Xb(n,e){function t(){let w=!1,G=new Lt,H=null,re=new Lt(0,0,0,0);return{setMask:function(ne){H!==ne&&!w&&(n.colorMask(ne,ne,ne,ne),H=ne)},setLocked:function(ne){w=ne},setClear:function(ne,de,xe,$e,pe){pe===!0&&(ne*=$e,de*=$e,xe*=$e),G.set(ne,de,xe,$e),re.equals(G)===!1&&(n.clearColor(ne,de,xe,$e),re.copy(G))},reset:function(){w=!1,H=null,re.set(-1,0,0,0)}}}function i(){let w=!1,G=!1,H=null,re=null,ne=null;return{setReversed:function(de){if(G!==de){let xe=e.get("EXT_clip_control");de?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),G=de;let $e=ne;ne=null,this.setClear($e)}},getReversed:function(){return G},setTest:function(de){de?me(n.DEPTH_TEST):Pe(n.DEPTH_TEST)},setMask:function(de){H!==de&&!w&&(n.depthMask(de),H=de)},setFunc:function(de){if(G&&(de=lp[de]),re!==de){switch(de){case Uo:n.depthFunc(n.NEVER);break;case Fo:n.depthFunc(n.ALWAYS);break;case Bo:n.depthFunc(n.LESS);break;case nr:n.depthFunc(n.LEQUAL);break;case zo:n.depthFunc(n.EQUAL);break;case ko:n.depthFunc(n.GEQUAL);break;case $o:n.depthFunc(n.GREATER);break;case Vo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=de}},setLocked:function(de){w=de},setClear:function(de){ne!==de&&(ne=de,G&&(de=1-de),n.clearDepth(de))},reset:function(){w=!1,H=null,re=null,ne=null,G=!1}}}function s(){let w=!1,G=null,H=null,re=null,ne=null,de=null,xe=null,$e=null,pe=null;return{setTest:function(Ae){w||(Ae?me(n.STENCIL_TEST):Pe(n.STENCIL_TEST))},setMask:function(Ae){G!==Ae&&!w&&(n.stencilMask(Ae),G=Ae)},setFunc:function(Ae,ke,fe){(H!==Ae||re!==ke||ne!==fe)&&(n.stencilFunc(Ae,ke,fe),H=Ae,re=ke,ne=fe)},setOp:function(Ae,ke,fe){(de!==Ae||xe!==ke||$e!==fe)&&(n.stencilOp(Ae,ke,fe),de=Ae,xe=ke,$e=fe)},setLocked:function(Ae){w=Ae},setClear:function(Ae){pe!==Ae&&(n.clearStencil(Ae),pe=Ae)},reset:function(){w=!1,G=null,H=null,re=null,ne=null,de=null,xe=null,$e=null,pe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,d={},p={},f={},x=new WeakMap,_=[],v=null,g=!1,m=null,M=null,C=null,E=null,T=null,P=null,y=null,S=new ft(0,0,0),L=0,N=!1,V=null,W=null,Z=null,k=null,J=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ue=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Y=ue>=1):Q.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Y=ue>=2);let se=null,ce={},Ie=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),oe=new Lt().fromArray(Ie),Ee=new Lt().fromArray(De);function we(w,G,H,re){let ne=new Uint8Array(4),de=n.createTexture();n.bindTexture(w,de),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xe=0;xe<H;xe++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(G,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,ne):n.texImage2D(G+xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ne);return de}let Fe={};Fe[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(n.DEPTH_TEST),a.setFunc(nr),ye(!1),ie(Uh),me(n.CULL_FACE),ve(bs);function me(w){d[w]!==!0&&(n.enable(w),d[w]=!0)}function Pe(w){d[w]!==!1&&(n.disable(w),d[w]=!1)}function ut(w,G){return f[w]!==G?(n.bindFramebuffer(w,G),f[w]=G,w===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=G),w===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=G),!0):!1}function Be(w,G){let H=_,re=!1;if(w){H=x.get(G),H===void 0&&(H=[],x.set(G,H));let ne=w.textures;if(H.length!==ne.length||H[0]!==n.COLOR_ATTACHMENT0){for(let de=0,xe=ne.length;de<xe;de++)H[de]=n.COLOR_ATTACHMENT0+de;H.length=ne.length,re=!0}}else H[0]!==n.BACK&&(H[0]=n.BACK,re=!0);re&&n.drawBuffers(H)}function Ve(w){return v!==w?(n.useProgram(w),v=w,!0):!1}let Ze={[Ms]:n.FUNC_ADD,[If]:n.FUNC_SUBTRACT,[Pf]:n.FUNC_REVERSE_SUBTRACT};Ze[Lf]=n.MIN,Ze[Nf]=n.MAX;let le={[Df]:n.ZERO,[Of]:n.ONE,[Uf]:n.SRC_COLOR,[kh]:n.SRC_ALPHA,[Vf]:n.SRC_ALPHA_SATURATE,[kf]:n.DST_COLOR,[Bf]:n.DST_ALPHA,[Ff]:n.ONE_MINUS_SRC_COLOR,[$h]:n.ONE_MINUS_SRC_ALPHA,[$f]:n.ONE_MINUS_DST_COLOR,[zf]:n.ONE_MINUS_DST_ALPHA,[Gf]:n.CONSTANT_COLOR,[Hf]:n.ONE_MINUS_CONSTANT_COLOR,[Wf]:n.CONSTANT_ALPHA,[jf]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(w,G,H,re,ne,de,xe,$e,pe,Ae){if(w===bs){g===!0&&(Pe(n.BLEND),g=!1);return}if(g===!1&&(me(n.BLEND),g=!0),w!==Rf){if(w!==m||Ae!==N){if((M!==Ms||T!==Ms)&&(n.blendEquation(n.FUNC_ADD),M=Ms,T=Ms),Ae)switch(w){case xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fh:n.blendFunc(n.ONE,n.ONE);break;case Bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:nt("WebGLState: Invalid blending: ",w);break}else switch(w){case xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bh:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",w);break}C=null,E=null,P=null,y=null,S.set(0,0,0),L=0,m=w,N=Ae}return}ne=ne||G,de=de||H,xe=xe||re,(G!==M||ne!==T)&&(n.blendEquationSeparate(Ze[G],Ze[ne]),M=G,T=ne),(H!==C||re!==E||de!==P||xe!==y)&&(n.blendFuncSeparate(le[H],le[re],le[de],le[xe]),C=H,E=re,P=de,y=xe),($e.equals(S)===!1||pe!==L)&&(n.blendColor($e.r,$e.g,$e.b,pe),S.copy($e),L=pe),m=w,N=!1}function ge(w,G){w.side===zn?Pe(n.CULL_FACE):me(n.CULL_FACE);let H=w.side===gn;G&&(H=!H),ye(H),w.blending===xr&&w.transparent===!1?ve(bs):ve(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let re=w.stencilWrite;o.setTest(re),re&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),ze(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(w){V!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),V=w)}function ie(w){w!==Tf?(me(n.CULL_FACE),w!==W&&(w===Uh?n.cullFace(n.BACK):w===wf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pe(n.CULL_FACE),W=w}function Je(w){w!==Z&&(Y&&n.lineWidth(w),Z=w)}function ze(w,G,H){w?(me(n.POLYGON_OFFSET_FILL),(k!==G||J!==H)&&(k=G,J=H,a.getReversed()&&(G=-G,H=-H),n.polygonOffset(G,H))):Pe(n.POLYGON_OFFSET_FILL)}function rt(w){w?me(n.SCISSOR_TEST):Pe(n.SCISSOR_TEST)}function it(w){w===void 0&&(w=n.TEXTURE0+X-1),se!==w&&(n.activeTexture(w),se=w)}function be(w,G,H){H===void 0&&(se===null?H=n.TEXTURE0+X-1:H=se);let re=ce[H];re===void 0&&(re={type:void 0,texture:void 0},ce[H]=re),(re.type!==w||re.texture!==G)&&(se!==H&&(n.activeTexture(H),se=H),n.bindTexture(w,G||Fe[w]),re.type=w,re.texture=G)}function z(){let w=ce[se];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function Se(){try{n.compressedTexImage2D(...arguments)}catch(w){nt("WebGLState:",w)}}function Ge(){try{n.compressedTexImage3D(...arguments)}catch(w){nt("WebGLState:",w)}}function at(){try{n.texSubImage2D(...arguments)}catch(w){nt("WebGLState:",w)}}function _e(){try{n.texSubImage3D(...arguments)}catch(w){nt("WebGLState:",w)}}function Ye(){try{n.compressedTexSubImage2D(...arguments)}catch(w){nt("WebGLState:",w)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(w){nt("WebGLState:",w)}}function F(){try{n.texStorage2D(...arguments)}catch(w){nt("WebGLState:",w)}}function u(){try{n.texStorage3D(...arguments)}catch(w){nt("WebGLState:",w)}}function h(){try{n.texImage2D(...arguments)}catch(w){nt("WebGLState:",w)}}function b(){try{n.texImage3D(...arguments)}catch(w){nt("WebGLState:",w)}}function R(w){return p[w]!==void 0?p[w]:n.getParameter(w)}function A(w,G){p[w]!==G&&(n.pixelStorei(w,G),p[w]=G)}function U(w){oe.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),oe.copy(w))}function B(w){Ee.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),Ee.copy(w))}function O(w,G){let H=c.get(G);H===void 0&&(H=new WeakMap,c.set(G,H));let re=H.get(w);re===void 0&&(re=n.getUniformBlockIndex(G,w.name),n.uniformBlockBinding(G,re,re),H.set(w,re))}function D(w,G,H){let ne=c.get(G).get(w);l[ne]!==H&&(n.bindBufferBase(n.UNIFORM_BUFFER,ne,H),l[ne]=H)}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},p={},se=null,ce={},f={},l={},x=new WeakMap,_=[],v=null,g=!1,m=null,M=null,C=null,E=null,T=null,P=null,y=null,S=new ft(0,0,0),L=0,N=!1,V=null,W=null,Z=null,k=null,J=null,oe.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Pe,bindFramebuffer:ut,drawBuffers:Be,useProgram:Ve,setBlending:ve,setMaterial:ge,setFlipSided:ye,setCullFace:ie,setLineWidth:Je,setPolygonOffset:ze,setScissorTest:rt,activeTexture:it,bindTexture:be,unbindTexture:z,compressedTexImage2D:Se,compressedTexImage3D:Ge,texImage2D:h,texImage3D:b,pixelStorei:A,getParameter:R,updateUBOMapping:O,uniformBlockBinding:D,texStorage2D:F,texStorage3D:u,texSubImage2D:at,texSubImage3D:_e,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Le,scissor:U,viewport:B,reset:ee}}function Yb(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,d=new WeakMap,p=new Set,f,x=new WeakMap,_=new Set,v=new FinalizationRegistry(u=>_.delete(u)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(u,h){return g?new OffscreenCanvas(u,h):Vr("canvas")}function M(u,h,b){let R=1,A=F(u);if((A.width>b||A.height>b)&&(R=b/Math.max(A.width,A.height)),R<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){let U=Math.floor(R*A.width),B=Math.floor(R*A.height);f===void 0&&(f=m(U,B));let O=h?m(U,B):f;return O.width=U,O.height=B,O.getContext("2d").drawImage(u,0,0,U,B),tt("WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+U+"x"+B+")."),O}else return"data"in u&&tt("WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),u;return u}function C(u){return u.generateMipmaps}function E(u){n.generateMipmap(u)}function T(u){return u.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?n.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(u,h,b,R,A,U=!1){if(u!==null){if(n[u]!==void 0)return n[u];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let B;R&&(B=e.get("EXT_texture_norm16"),B||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=h;if(h===n.RED&&(b===n.FLOAT&&(O=n.R32F),b===n.HALF_FLOAT&&(O=n.R16F),b===n.UNSIGNED_BYTE&&(O=n.R8),b===n.UNSIGNED_SHORT&&B&&(O=B.R16_EXT),b===n.SHORT&&B&&(O=B.R16_SNORM_EXT)),h===n.RED_INTEGER&&(b===n.UNSIGNED_BYTE&&(O=n.R8UI),b===n.UNSIGNED_SHORT&&(O=n.R16UI),b===n.UNSIGNED_INT&&(O=n.R32UI),b===n.BYTE&&(O=n.R8I),b===n.SHORT&&(O=n.R16I),b===n.INT&&(O=n.R32I)),h===n.RG&&(b===n.FLOAT&&(O=n.RG32F),b===n.HALF_FLOAT&&(O=n.RG16F),b===n.UNSIGNED_BYTE&&(O=n.RG8),b===n.UNSIGNED_SHORT&&B&&(O=B.RG16_EXT),b===n.SHORT&&B&&(O=B.RG16_SNORM_EXT)),h===n.RG_INTEGER&&(b===n.UNSIGNED_BYTE&&(O=n.RG8UI),b===n.UNSIGNED_SHORT&&(O=n.RG16UI),b===n.UNSIGNED_INT&&(O=n.RG32UI),b===n.BYTE&&(O=n.RG8I),b===n.SHORT&&(O=n.RG16I),b===n.INT&&(O=n.RG32I)),h===n.RGB_INTEGER&&(b===n.UNSIGNED_BYTE&&(O=n.RGB8UI),b===n.UNSIGNED_SHORT&&(O=n.RGB16UI),b===n.UNSIGNED_INT&&(O=n.RGB32UI),b===n.BYTE&&(O=n.RGB8I),b===n.SHORT&&(O=n.RGB16I),b===n.INT&&(O=n.RGB32I)),h===n.RGBA_INTEGER&&(b===n.UNSIGNED_BYTE&&(O=n.RGBA8UI),b===n.UNSIGNED_SHORT&&(O=n.RGBA16UI),b===n.UNSIGNED_INT&&(O=n.RGBA32UI),b===n.BYTE&&(O=n.RGBA8I),b===n.SHORT&&(O=n.RGBA16I),b===n.INT&&(O=n.RGBA32I)),h===n.RGB&&(b===n.UNSIGNED_SHORT&&B&&(O=B.RGB16_EXT),b===n.SHORT&&B&&(O=B.RGB16_SNORM_EXT),b===n.UNSIGNED_INT_5_9_9_9_REV&&(O=n.RGB9_E5),b===n.UNSIGNED_INT_10F_11F_11F_REV&&(O=n.R11F_G11F_B10F)),h===n.RGBA){let D=U?$r:_t.getTransfer(A);b===n.FLOAT&&(O=n.RGBA32F),b===n.HALF_FLOAT&&(O=n.RGBA16F),b===n.UNSIGNED_BYTE&&(O=D===Et?n.SRGB8_ALPHA8:n.RGBA8),b===n.UNSIGNED_SHORT&&B&&(O=B.RGBA16_EXT),b===n.SHORT&&B&&(O=B.RGBA16_SNORM_EXT),b===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),b===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return(O===n.R16F||O===n.R32F||O===n.RG16F||O===n.RG32F||O===n.RGBA16F||O===n.RGBA32F)&&e.get("EXT_color_buffer_float"),O}function y(u,h){let b;return u?h===null||h===Yn||h===Es?b=n.DEPTH24_STENCIL8:h===Zn?b=n.DEPTH32F_STENCIL8:h===yr&&(b=n.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===Yn||h===Es?b=n.DEPTH_COMPONENT24:h===Zn?b=n.DEPTH_COMPONENT32F:h===yr&&(b=n.DEPTH_COMPONENT16),b}function S(u,h){return C(u)===!0||u.isFramebufferTexture&&u.minFilter!==Yt&&u.minFilter!==pn?Math.log2(Math.max(h.width,h.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?h.mipmaps.length:1}function L(u){let h=new WeakRef(u);i.get(u).__ref=h,_.add(h),v.register(u,h,h)}function N(u){let h=i.get(u).__ref;h!==void 0&&(_.delete(h),v.unregister(h))}function V(u){Z(u.target)}function W(u){k(u.target)}function Z(u){u.removeEventListener("dispose",V),N(u),X(u),u.isVideoTexture&&d.delete(u),u.isHTMLTexture&&p.delete(u)}function k(u){u.removeEventListener("dispose",W),N(u),ue(u)}function J(){for(let u of _){let h=u.deref();h!==void 0&&(h.isRenderTarget===!0?k(h):Z(h))}_.clear(),p.clear()}function X(u){let h=i.get(u);if(h.__webglInit===void 0)return;let b=u.source,R=x.get(b);if(R){let A=R[h.__cacheKey];A.usedTimes--,A.usedTimes===0&&Y(u),Object.keys(R).length===0&&x.delete(b)}i.remove(u)}function Y(u){let h=i.get(u);n.deleteTexture(h.__webglTexture);let b=u.source,R=x.get(b);delete R[h.__cacheKey],a.memory.textures--}function ue(u){let h=i.get(u);h.__depthDisposeCallback&&h.__depthDisposeCallback();let b=u.depthTexture;if(b&&b.renderTarget===u&&Z(b),u.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(h.__webglFramebuffer[A]))for(let U=0;U<h.__webglFramebuffer[A].length;U++)n.deleteFramebuffer(h.__webglFramebuffer[A][U]);else n.deleteFramebuffer(h.__webglFramebuffer[A]);h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer[A])}else{if(Array.isArray(h.__webglFramebuffer))for(let A=0;A<h.__webglFramebuffer.length;A++)n.deleteFramebuffer(h.__webglFramebuffer[A]);else n.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&n.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let A=0;A<h.__webglColorRenderbuffer.length;A++)h.__webglColorRenderbuffer[A]&&n.deleteRenderbuffer(h.__webglColorRenderbuffer[A]);h.__webglDepthRenderbuffer&&n.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let R=u.textures;for(let A=0,U=R.length;A<U;A++){let B=i.get(R[A]);B.__webglTexture&&(n.deleteTexture(B.__webglTexture),a.memory.textures--),i.remove(R[A])}i.remove(u)}let Q=0;function se(){Q=0}function ce(){return Q}function Ie(u){Q=u}function De(){let u=Q;return u>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,u}function oe(u){let h=[];return h.push(u.wrapS),h.push(u.wrapT),h.push(u.wrapR||0),h.push(u.magFilter),h.push(u.minFilter),h.push(u.anisotropy),h.push(u.internalFormat),h.push(u.format),h.push(u.type),h.push(u.generateMipmaps),h.push(u.mipmapsAutoUpdate),h.push(u.premultiplyAlpha),h.push(u.flipY),h.push(u.unpackAlignment),h.push(u.colorSpace),h.join()}function Ee(u,h){let b=i.get(u);if(u.isVideoTexture&&Ye(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&b.__version!==u.version){let R=u.image;if(R===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(R.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(b,u,h);return}}else u.isExternalTexture&&(b.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,b.__webglTexture,n.TEXTURE0+h)}function we(u,h){let b=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&b.__version!==u.version){ge(b,u,h);return}else u.isExternalTexture&&(b.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,b.__webglTexture,n.TEXTURE0+h)}function Fe(u,h){let b=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&b.__version!==u.version){ge(b,u,h);return}t.bindTexture(n.TEXTURE_3D,b.__webglTexture,n.TEXTURE0+h)}function me(u,h){let b=i.get(u);if(u.version>0&&b.__version!==u.version){ye(b,u,h);return}t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+h)}let Pe={[Go]:n.REPEAT,[ti]:n.CLAMP_TO_EDGE,[Ho]:n.MIRRORED_REPEAT},ut={[Yt]:n.NEAREST,[Yf]:n.NEAREST_MIPMAP_NEAREST,[va]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[Sl]:n.LINEAR_MIPMAP_NEAREST,[wi]:n.LINEAR_MIPMAP_LINEAR},Be={[Qf]:n.NEVER,[au]:n.ALWAYS,[ep]:n.LESS,[su]:n.LEQUAL,[tp]:n.EQUAL,[ru]:n.GEQUAL,[np]:n.GREATER,[ip]:n.NOTEQUAL};function Ve(u,h){if(h.type===Zn&&e.has("OES_texture_float_linear")===!1&&(h.magFilter===pn||h.magFilter===Sl||h.magFilter===va||h.magFilter===wi||h.minFilter===pn||h.minFilter===Sl||h.minFilter===va||h.minFilter===wi)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(u,n.TEXTURE_WRAP_S,Pe[h.wrapS]),n.texParameteri(u,n.TEXTURE_WRAP_T,Pe[h.wrapT]),(u===n.TEXTURE_3D||u===n.TEXTURE_2D_ARRAY)&&n.texParameteri(u,n.TEXTURE_WRAP_R,Pe[h.wrapR]),n.texParameteri(u,n.TEXTURE_MAG_FILTER,ut[h.magFilter]),n.texParameteri(u,n.TEXTURE_MIN_FILTER,ut[h.minFilter]),h.compareFunction&&(n.texParameteri(u,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(u,n.TEXTURE_COMPARE_FUNC,Be[h.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===Yt||h.minFilter!==va&&h.minFilter!==wi||h.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||i.get(h).__currentAnisotropy){let b=e.get("EXT_texture_filter_anisotropic");n.texParameterf(u,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,s.getMaxAnisotropy())),i.get(h).__currentAnisotropy=h.anisotropy}}}function Ze(u,h){let b=!1;u.__webglInit===void 0&&(u.__webglInit=!0,h.addEventListener("dispose",V),L(h));let R=h.source,A=x.get(R);A===void 0&&(A={},x.set(R,A));let U=oe(h);if(U!==u.__cacheKey){A[U]===void 0&&(A[U]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,b=!0),A[U].usedTimes++;let B=A[u.__cacheKey];B!==void 0&&(A[u.__cacheKey].usedTimes--,B.usedTimes===0&&Y(h)),u.__cacheKey=U,u.__webglTexture=A[U].texture}return b}function le(u,h,b){return Math.floor(Math.floor(u/b)/h)}function ve(u,h,b,R){let U=u.updateRanges;if(U.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,h.width,h.height,b,R,h.data);else{U.sort((w,G)=>w.start-G.start);let B=0;for(let w=1;w<U.length;w++){let G=U[B],H=U[w],re=G.start+G.count,ne=le(H.start,h.width,4),de=le(G.start,h.width,4);H.start<=re+1&&ne===de&&le(H.start+H.count-1,h.width,4)===ne?G.count=Math.max(G.count,H.start+H.count-G.start):(++B,U[B]=H)}U.length=B+1;let O=t.getParameter(n.UNPACK_ROW_LENGTH),D=t.getParameter(n.UNPACK_SKIP_PIXELS),ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,h.width);for(let w=0,G=U.length;w<G;w++){let H=U[w],re=Math.floor(H.start/4),ne=Math.ceil(H.count/4),de=re%h.width,xe=Math.floor(re/h.width),$e=ne,pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(n.TEXTURE_2D,0,de,xe,$e,pe,b,R,h.data)}u.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,O),t.pixelStorei(n.UNPACK_SKIP_PIXELS,D),t.pixelStorei(n.UNPACK_SKIP_ROWS,ee)}}function ge(u,h,b){let R=n.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(R=n.TEXTURE_2D_ARRAY),h.isData3DTexture&&(R=n.TEXTURE_3D);let A=Ze(u,h),U=h.source;t.bindTexture(R,u.__webglTexture,n.TEXTURE0+b);let B=i.get(U);if(U.version!==B.__version||A===!0){if(t.activeTexture(n.TEXTURE0+b),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let pe=_t.getPrimaries(_t.workingColorSpace),Ae=h.colorSpace===Ri?null:_t.getPrimaries(h.colorSpace),ke=h.colorSpace===Ri||pe===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment);let D=M(h.image,!1,s.maxTextureSize);D=Le(h,D);let ee=r.convert(h.format,h.colorSpace),w=r.convert(h.type),G=P(h.internalFormat,ee,w,h.normalized,h.colorSpace,h.isVideoTexture);Ve(R,h);let H,re=h.mipmaps,ne=h.isVideoTexture!==!0,de=B.__version===void 0||A===!0,xe=U.dataReady,$e=S(h,D);if(h.isDepthTexture)G=y(h.format===Ci,h.type),de&&(ne?t.texStorage2D(n.TEXTURE_2D,1,G,D.width,D.height):t.texImage2D(n.TEXTURE_2D,0,G,D.width,D.height,0,ee,w,null));else if(h.isDataTexture)if(re.length>0){ne&&de&&t.texStorage2D(n.TEXTURE_2D,$e,G,re[0].width,re[0].height);for(let pe=0,Ae=re.length;pe<Ae;pe++)H=re[pe],ne?xe&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,H.width,H.height,ee,w,H.data):t.texImage2D(n.TEXTURE_2D,pe,G,H.width,H.height,0,ee,w,H.data);h.generateMipmaps=!1}else ne?(de&&t.texStorage2D(n.TEXTURE_2D,$e,G,D.width,D.height),xe&&ve(h,D,ee,w)):t.texImage2D(n.TEXTURE_2D,0,G,D.width,D.height,0,ee,w,D.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){ne&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,G,re[0].width,re[0].height,D.depth);for(let pe=0,Ae=re.length;pe<Ae;pe++)if(H=re[pe],h.format!==Kn)if(ee!==null)if(ne){if(xe)if(h.layerUpdates.size>0){let ke=gu(H.width,H.height,h.format,h.type);for(let fe of h.layerUpdates){let He=H.data.subarray(fe*ke/H.data.BYTES_PER_ELEMENT,(fe+1)*ke/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,fe,H.width,H.height,1,ee,He)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,H.width,H.height,D.depth,ee,H.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,G,H.width,H.height,D.depth,0,H.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,H.width,H.height,D.depth,ee,w,H.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,G,H.width,H.height,D.depth,0,ee,w,H.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{ne&&de&&t.texStorage2D(n.TEXTURE_2D,$e,G,re[0].width,re[0].height);for(let pe=0,Ae=re.length;pe<Ae;pe++)H=re[pe],h.format!==Kn?ee!==null?ne?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,H.width,H.height,ee,H.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,G,H.width,H.height,0,H.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?xe&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,H.width,H.height,ee,w,H.data):t.texImage2D(n.TEXTURE_2D,pe,G,H.width,H.height,0,ee,w,H.data)}else if(h.isDataArrayTexture)if(ne){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,G,D.width,D.height,D.depth),xe)if(h.layerUpdates.size>0){let pe=gu(D.width,D.height,h.format,h.type);for(let Ae of h.layerUpdates){let ke=D.data.subarray(Ae*pe/D.data.BYTES_PER_ELEMENT,(Ae+1)*pe/D.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,D.width,D.height,1,ee,w,ke)}h.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,ee,w,D.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,G,D.width,D.height,D.depth,0,ee,w,D.data);else if(h.isData3DTexture)ne?(de&&t.texStorage3D(n.TEXTURE_3D,$e,G,D.width,D.height,D.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,ee,w,D.data)):t.texImage3D(n.TEXTURE_3D,0,G,D.width,D.height,D.depth,0,ee,w,D.data);else if(h.isFramebufferTexture){if(de)if(ne)t.texStorage2D(n.TEXTURE_2D,$e,G,D.width,D.height);else{let pe=D.width,Ae=D.height;for(let ke=0;ke<$e;ke++)t.texImage2D(n.TEXTURE_2D,ke,G,pe,Ae,0,ee,w,null),pe>>=1,Ae>>=1}}else if(h.isHTMLTexture){if("texElementImage2D"in n){let pe=n.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),D.parentNode!==pe){pe.appendChild(D),p.add(h),pe.onpaint=Ae=>{let ke=Ae.changedElements;for(let fe of p)ke.includes(fe.image)&&(fe.needsUpdate=!0)},pe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,D);else{let ke=n.RGBA,fe=n.RGBA,He=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ke,fe,He,D)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(ne&&de){let pe=F(re[0]);t.texStorage2D(n.TEXTURE_2D,$e,G,pe.width,pe.height)}for(let pe=0,Ae=re.length;pe<Ae;pe++)H=re[pe],ne?xe&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ee,w,H):t.texImage2D(n.TEXTURE_2D,pe,G,ee,w,H);h.generateMipmaps=!1}else if(ne){if(de){let pe=F(D);t.texStorage2D(n.TEXTURE_2D,$e,G,pe.width,pe.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee,w,D)}else t.texImage2D(n.TEXTURE_2D,0,G,ee,w,D);C(h)&&h.mipmapsAutoUpdate===!0&&E(R),B.__version=U.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function ye(u,h,b){if(h.image.length!==6)return;let R=Ze(u,h),A=h.source;t.bindTexture(n.TEXTURE_CUBE_MAP,u.__webglTexture,n.TEXTURE0+b);let U=i.get(A);if(A.version!==U.__version||R===!0){t.activeTexture(n.TEXTURE0+b);let B=_t.getPrimaries(_t.workingColorSpace),O=h.colorSpace===Ri?null:_t.getPrimaries(h.colorSpace),D=h.colorSpace===Ri||B===O?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let ee=h.isCompressedTexture||h.image[0].isCompressedTexture,w=h.image[0]&&h.image[0].isDataTexture,G=[];for(let fe=0;fe<6;fe++)!ee&&!w?G[fe]=M(h.image[fe],!0,s.maxCubemapSize):G[fe]=w?h.image[fe].image:h.image[fe],G[fe]=Le(h,G[fe]);let H=G[0],re=r.convert(h.format,h.colorSpace),ne=r.convert(h.type),de=P(h.internalFormat,re,ne,h.normalized,h.colorSpace),xe=h.isVideoTexture!==!0,$e=U.__version===void 0||R===!0,pe=A.dataReady,Ae=S(h,H);Ve(n.TEXTURE_CUBE_MAP,h);let ke;if(h.isDepthTexture){if(de=y(h.format===Ci,h.type),$e)if(xe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,H.width,H.height);else for(let fe=0;fe<6;fe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,de,H.width,H.height,0,re,ne,null)}else if(ee){xe&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,de,H.width,H.height);for(let fe=0;fe<6;fe++){ke=G[fe].mipmaps;for(let He=0;He<ke.length;He++){let ot=ke[He];h.format!==Kn?re!==null?xe?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,0,0,ot.width,ot.height,re,ot.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,de,ot.width,ot.height,0,ot.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,0,0,ot.width,ot.height,re,ne,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,de,ot.width,ot.height,0,re,ne,ot.data)}}}else{if(ke=h.mipmaps,xe&&$e){ke.length>0&&Ae++;let fe=F(G[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,de,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(w){xe?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,G[fe].width,G[fe].height,re,ne,G[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,de,G[fe].width,G[fe].height,0,re,ne,G[fe].data);for(let He=0;He<ke.length;He++){let vt=ke[He].image[fe].image;xe?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,0,0,vt.width,vt.height,re,ne,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,de,vt.width,vt.height,0,re,ne,vt.data)}}else{xe?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,re,ne,G[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,de,re,ne,G[fe]);for(let He=0;He<ke.length;He++){let ot=ke[He];xe?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,0,0,re,ne,ot.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,de,re,ne,ot.image[fe])}}}C(h)&&h.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),U.__version=A.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function ie(u,h,b,R,A,U){let B=r.convert(b.format,b.colorSpace),O=r.convert(b.type),D=P(b.internalFormat,B,O,b.normalized,b.colorSpace),ee=i.get(h),w=i.get(b);if(w.__renderTarget=h,!ee.__hasExternalTextures){let G=Math.max(1,h.width>>U),H=Math.max(1,h.height>>U);A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?t.texImage3D(A,U,D,G,H,h.depth,0,B,O,null):t.texImage2D(A,U,D,G,H,0,B,O,null)}t.bindFramebuffer(n.FRAMEBUFFER,u),_e(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,R,A,w.__webglTexture,0,at(h)):(A===n.TEXTURE_2D||A>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&A<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,R,A,w.__webglTexture,U),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(u,h,b){if(n.bindRenderbuffer(n.RENDERBUFFER,u),h.depthBuffer){let R=h.depthTexture,A=R&&R.isDepthTexture?R.type:null,U=y(h.stencilBuffer,A),B=h.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(h),U,h.width,h.height):b?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(h),U,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,U,h.width,h.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,u)}else{let R=h.textures;for(let A=0;A<R.length;A++){let U=R[A],B=r.convert(U.format,U.colorSpace),O=r.convert(U.type),D=P(U.internalFormat,B,O,U.normalized,U.colorSpace);_e(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(h),D,h.width,h.height):b?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(h),D,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,D,h.width,h.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(u,h,b){let R=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,u),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let A=i.get(h.depthTexture);A.__renderTarget=h;let U=R?h.depthTexture.image[0]:h.depthTexture.image;(!A.__webglTexture||U.width!==h.width||U.height!==h.height)&&(U.width=h.width,U.height=h.height,h.depthTexture.needsUpdate=!0),R?me(h.depthTexture,0):Ee(h.depthTexture,0);let B=A.__webglTexture,O=at(h),D=R?n.TEXTURE_CUBE_MAP_POSITIVE_X+b:n.TEXTURE_2D,ee=h.depthTexture.format===Ci?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(h.depthTexture.format===Si)_e(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,D,B,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,ee,D,B,0);else if(h.depthTexture.format===Ci)_e(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,D,B,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,ee,D,B,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(u){let h=i.get(u),b=u.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==u.depthTexture){let R=u.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),R){let A=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,R.removeEventListener("dispose",A)};R.addEventListener("dispose",A),h.__depthDisposeCallback=A}h.__boundDepthTexture=R}if(u.depthTexture&&!h.__autoAllocateDepthBuffer)if(b)for(let R=0;R<6;R++)ze(h.__webglFramebuffer[R],u,R);else u.texture.mipmaps.length>0?ze(h.__webglFramebuffer[0],u,0):ze(h.__webglFramebuffer,u,0);else if(b){h.__webglDepthbuffer=[];for(let R=0;R<6;R++)if(t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[R]),h.__webglDepthbuffer[R]===void 0)h.__webglDepthbuffer[R]=n.createRenderbuffer(),Je(h.__webglDepthbuffer[R],u,!1);else{let A=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=h.__webglDepthbuffer[R];n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,A,n.RENDERBUFFER,U)}}else if(u.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=n.createRenderbuffer(),Je(h.__webglDepthbuffer,u,!1);else{let A=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=h.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,A,n.RENDERBUFFER,U)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(u,h,b){let R=i.get(u);h!==void 0&&ie(R.__webglFramebuffer,u,u.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),b!==void 0&&rt(u)}function be(u){let h=u.texture,b=i.get(u),R=i.get(h);u.addEventListener("dispose",W),L(u);let A=u.textures,U=u.isWebGLCubeRenderTarget===!0,B=A.length>1;if(B||(R.__webglTexture===void 0&&(R.__webglTexture=n.createTexture()),R.__version=h.version,a.memory.textures++),U){b.__webglFramebuffer=[];for(let O=0;O<6;O++)if(h.mipmaps.length>0){b.__webglFramebuffer[O]=[];for(let D=0;D<h.mipmaps.length;D++)b.__webglFramebuffer[O][D]=n.createFramebuffer()}else b.__webglFramebuffer[O]=n.createFramebuffer()}else{if(h.mipmaps.length>0){b.__webglFramebuffer=[];for(let O=0;O<h.mipmaps.length;O++)b.__webglFramebuffer[O]=n.createFramebuffer()}else b.__webglFramebuffer=n.createFramebuffer();if(B)for(let O=0,D=A.length;O<D;O++){let ee=i.get(A[O]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(u.samples>0&&_e(u)===!1){b.__webglMultisampledFramebuffer=n.createFramebuffer(),b.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let O=0;O<A.length;O++){let D=A[O];b.__webglColorRenderbuffer[O]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,b.__webglColorRenderbuffer[O]);let ee=r.convert(D.format,D.colorSpace),w=r.convert(D.type),G=P(D.internalFormat,ee,w,D.normalized,D.colorSpace,u.isXRRenderTarget===!0),H=at(u);n.renderbufferStorageMultisample(n.RENDERBUFFER,H,G,u.width,u.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,b.__webglColorRenderbuffer[O])}n.bindRenderbuffer(n.RENDERBUFFER,null),u.depthBuffer&&(b.__webglDepthRenderbuffer=n.createRenderbuffer(),Je(b.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(U){t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture),Ve(n.TEXTURE_CUBE_MAP,h);for(let O=0;O<6;O++)if(h.mipmaps.length>0)for(let D=0;D<h.mipmaps.length;D++)ie(b.__webglFramebuffer[O][D],u,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,D);else ie(b.__webglFramebuffer[O],u,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);C(h)?E(n.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(B){for(let O=0,D=A.length;O<D;O++){let ee=A[O],w=i.get(ee),G=n.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(G=u.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(G,w.__webglTexture),Ve(G,ee),ie(b.__webglFramebuffer,u,ee,n.COLOR_ATTACHMENT0+O,G,0),C(ee)&&E(G)}t.unbindTexture()}else{let O=n.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(O=u.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,R.__webglTexture),Ve(O,h),h.mipmaps.length>0)for(let D=0;D<h.mipmaps.length;D++)ie(b.__webglFramebuffer[D],u,h,n.COLOR_ATTACHMENT0,O,D);else ie(b.__webglFramebuffer,u,h,n.COLOR_ATTACHMENT0,O,0);C(h)?E(O):h.mipmaps.length>0&&n.texParameteri(O,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}u.depthBuffer&&rt(u)}function z(u){let h=u.textures;for(let b=0,R=h.length;b<R;b++){let A=h[b];if(C(A)&&A.mipmapsAutoUpdate===!0){let U=T(u),B=i.get(A).__webglTexture;t.bindTexture(U,B),E(U),t.unbindTexture()}}}let Se=[];function Ge(u){if(u.samples>0){if(_e(u)===!1){let h=u.textures,b=u.width,R=u.height,A=n.COLOR_BUFFER_BIT,U=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=i.get(u),O=h.length>1;if(O)for(let ee=0;ee<h.length;ee++)t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let ee=0;ee<h.length;ee++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(A|=n.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(A|=n.STENCIL_BUFFER_BIT)),O){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,B.__webglColorRenderbuffer[ee]);let w=i.get(h[ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,w,0)}n.blitFramebuffer(0,0,b,R,0,0,b,R,A,n.NEAREST),l===!0&&(Se.length=0,Se.push(n.COLOR_ATTACHMENT0+ee),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&Se.push(U),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),O)for(let ee=0;ee<h.length;ee++){t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,B.__webglColorRenderbuffer[ee]);let w=i.get(h[ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,w,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&l){let h=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[h])}}}function at(u){return Math.min(s.maxSamples,u.samples)}function _e(u){let h=i.get(u);return u.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function Ye(u){let h=a.render.frame;d.get(u)!==h&&(d.set(u,h),u.update())}function Le(u,h){let b=u.colorSpace,R=u.format,A=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||b!==kr&&b!==Ri&&(_t.getTransfer(b)===Et?(R!==Kn||A!==Mn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",b)),h}function F(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(c.width=u.naturalWidth||u.width,c.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(c.width=u.displayWidth,c.height=u.displayHeight):(c.width=u.width,c.height=u.height),c}this.allocateTextureUnit=De,this.resetTextureUnits=se,this.getTextureUnits=ce,this.setTextureUnits=Ie,this.setTexture2D=Ee,this.setTexture2DArray=we,this.setTexture3D=Fe,this.setTextureCube=me,this.rebindTextures=it,this.setupRenderTarget=be,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=_e,this.dispose=J}function Zb(n,e){function t(i,s=Ri){let r,a=_t.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===Al)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jh)return n.BYTE;if(i===Kh)return n.SHORT;if(i===yr)return n.UNSIGNED_SHORT;if(i===El)return n.INT;if(i===Yn)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===Jn)return n.HALF_FLOAT;if(i===tu)return n.ALPHA;if(i===nu)return n.RGB;if(i===Kn)return n.RGBA;if(i===Si)return n.DEPTH_COMPONENT;if(i===Ci)return n.DEPTH_STENCIL;if(i===iu)return n.RED;if(i===wl)return n.RED_INTEGER;if(i===Zi)return n.RG;if(i===Cl)return n.RG_INTEGER;if(i===Rl)return n.RGBA_INTEGER;if(i===ba||i===Ma||i===Sa||i===Ea)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Il||i===Pl||i===Ll||i===Nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dl||i===Ol||i===Ul||i===Fl||i===Bl||i===Aa||i===zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dl||i===Ol)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ul)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fl)return r.COMPRESSED_R11_EAC;if(i===Bl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Aa)return r.COMPRESSED_RG11_EAC;if(i===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kl||i===$l||i===Vl||i===Gl||i===Hl||i===Wl||i===jl||i===ql||i===Xl||i===Yl||i===Zl||i===Jl||i===Kl||i===Ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$l)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ql)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ql)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ec||i===tc||i===nc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ec)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ic||i===sc||i===Ta||i===rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Jb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kb=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new si({vertexShader:Jb,fragmentShader:Kb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bn(new la(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends Xn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,p=null,f=null,x=null,_=null,v=typeof XRWebGLBinding<"u",g=new Iu,m={},M=t.getContextAttributes(),C=null,E=null,T=[],P=[],y=new Me,S=null,L=null,N=new fn;N.viewport=new Lt;let V=new fn;V.viewport=new Lt;let W=[N,V],Z=new yl,k=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Ee=T[oe];return Ee===void 0&&(Ee=new lr,T[oe]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(oe){let Ee=T[oe];return Ee===void 0&&(Ee=new lr,T[oe]=Ee),Ee.getGripSpace()},this.getHand=function(oe){let Ee=T[oe];return Ee===void 0&&(Ee=new lr,T[oe]=Ee),Ee.getHandSpace()};function X(oe){let Ee=P.indexOf(oe.inputSource);if(Ee===-1)return;let we=T[Ee];we!==void 0&&(we.update(oe.inputSource,oe.frame,c||a),we.dispatchEvent({type:oe.type,data:oe.inputSource}))}function Y(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ue);for(let oe=0;oe<T.length;oe++){let Ee=P[oe];Ee!==null&&(P[oe]=null,T[oe].disconnect(Ee))}k=null,J=null,g.reset();for(let oe in m)delete m[oe];if(e.setRenderTarget(C),x=null,f=null,p=null,s=null,E=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),L!==null){let oe=L.camera;oe.fov=L.fov,oe.zoom=L.zoom,oe.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return f!==null?f:x},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ue),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Fe=null,me=null;M.depth&&(me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=M.stencil?Ci:Si,Fe=M.stencil?Es:Yn);let Pe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Pe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Pn(f.textureWidth,f.textureHeight,{format:Kn,type:Mn,depthTexture:new Ti(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let we={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),E=new Pn(x.framebufferWidth,x.framebufferHeight,{format:Kn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ue(oe){for(let Ee=0;Ee<oe.removed.length;Ee++){let we=oe.removed[Ee],Fe=P.indexOf(we);Fe>=0&&(P[Fe]=null,T[Fe].disconnect(we))}for(let Ee=0;Ee<oe.added.length;Ee++){let we=oe.added[Ee],Fe=P.indexOf(we);if(Fe===-1){for(let Pe=0;Pe<T.length;Pe++)if(Pe>=P.length){P.push(we),Fe=Pe;break}else if(P[Pe]===null){P[Pe]=we,Fe=Pe;break}if(Fe===-1)break}let me=T[Fe];me&&me.connect(we)}}function Q(oe,Ee){Ee===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Ee.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let Ee=oe.near,we=oe.far;g.texture!==null&&(g.depthNear>0&&(Ee=g.depthNear),g.depthFar>0&&(we=g.depthFar)),Z.near=V.near=N.near=Ee,Z.far=V.far=N.far=we,(k!==Z.near||J!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),k=Z.near,J=Z.far),Z.layers.mask=oe.layers.mask|6,N.layers.mask=Z.layers.mask&-5,V.layers.mask=Z.layers.mask&-3;let Fe=oe.parent,me=Z.cameras;Q(Z,Fe);for(let Pe=0;Pe<me.length;Pe++)Q(me[Pe],Fe);Z.projectionMatrix.copy(N.projectionMatrix),Z.projectionMatrixInverse.copy(N.projectionMatrixInverse),L===null&&oe.isPerspectiveCamera&&(L={camera:oe,fov:oe.fov,zoom:oe.zoom}),se(oe,Z,Fe)};function se(oe,Ee,we){we===null?oe.matrix.copy(Ee.matrixWorld):(oe.matrix.copy(we.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Ee.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Ee.projectionMatrix),oe.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=rr*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&x===null))return l},this.setFoveation=function(oe){l=oe,f!==null&&(f.fixedFoveation=oe),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=oe)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Z)},this.getCameraTexture=function(oe){return m[oe]};let ce=null;function Ie(oe,Ee){if(d=Ee.getViewerPose(c||a),_=Ee,d!==null){let we=d.views;x!==null&&(e.setRenderTargetFramebuffer(E,x.framebuffer),e.setRenderTarget(E));let Fe=!1;we.length!==Z.cameras.length&&(Z.cameras.length=0,Fe=!0);for(let Be=0;Be<we.length;Be++){let Ve=we[Be],Ze=null;if(x!==null)Ze=x.getViewport(Ve);else{let ve=p.getViewSubImage(f,Ve);Ze=ve.viewport,Be===0&&(e.setRenderTargetTextures(E,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(E))}let le=W[Be];le===void 0&&(le=new fn,le.layers.enable(Be),le.viewport=new Lt,W[Be]=le),le.matrix.fromArray(Ve.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Ve.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Be===0&&(Z.matrix.copy(le.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Fe===!0&&Z.cameras.push(le)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=i.getBinding();let Be=p.getDepthInformation(we[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),p=i.getBinding();for(let Be=0;Be<we.length;Be++){let Ve=we[Be].camera;if(Ve){let Ze=m[Ve];Ze||(Ze=new Jr,m[Ve]=Ze);let le=p.getCameraImage(Ve);Ze.sourceTexture=le}}}}for(let we=0;we<T.length;we++){let Fe=P[we],me=T[we];Fe!==null&&me!==void 0&&me.update(Fe,Ee,c||a)}ce&&ce(oe,Ee),Ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ee}),_=null}let De=new kp;De.setAnimationLoop(Ie),this.setAnimationLoop=function(oe){ce=oe},this.dispose=function(){}}},Qb=new At,Zp=new st;Zp.set(-1,0,0,0,1,0,0,0,1);function eM(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,fu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,C,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),p(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&x(g,m,E)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,C):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),C=M.envMap,E=M.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(Qb.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Zp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,C){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=C*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function x(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function tM(n,e,t,i){let s={},r={};function a(M,C){let E=C.program;i.uniformBlockBinding(M,E,s[M.id])}function o(M,C){let E=s[M.id];E===void 0&&(_(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",g));let T=C.program;i.updateUBOMapping(M,T);let P=e.render.frame;r[M.id]!==P&&(c(M),r[M.id]=P)}function l(M){let C=n.createBuffer(),E=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(M){let C=s[M.id],E=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let P=0,y=E.length;P<y;P++){let S=E[P];if(Array.isArray(S))for(let L=0,N=S.length;L<N;L++)d(S[L],P,L,T);else d(S,P,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,C,E,T){if(f(M,C,E,T)===!0){let P=M.__offset,y=M.value;if(Array.isArray(y)){let S=0;for(let L=0;L<y.length;L++){let N=y[L],V=v(N,!0);p(N,M.__data,S),S+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,P,M.__data)}}function p(M,C,E){typeof M=="number"||typeof M=="boolean"?C[E]=M:M.isMatrix3?(C[E]=M.elements[0],C[E+1]=M.elements[1],C[E+2]=M.elements[2],C[E+3]=0,C[E+4]=M.elements[3],C[E+5]=M.elements[4],C[E+6]=M.elements[5],C[E+7]=0,C[E+8]=M.elements[6],C[E+9]=M.elements[7],C[E+10]=M.elements[8],C[E+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-E),E):M.toArray(C,E)}function f(M,C,E,T){let P=M.value,y=C+"_"+E;if(Array.isArray(P)){T[y]===void 0&&(T[y]=[]);let S=T[y],L=!1;for(let N=0;N<P.length;N++)x(P[N],S,N)===!0&&(L=!0);return L}return x(P,T,y)}function x(M,C,E){if(C[E]===void 0)return typeof M=="number"||typeof M=="boolean"?C[E]=M:ArrayBuffer.isView(M)?C[E]=M.slice():C[E]=M.clone(),!0;{let T=C[E];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return C[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function _(M){let C=M.uniforms,E=0,T=16;for(let y=0,S=C.length;y<S;y++){let L=Array.isArray(C[y])?C[y]:[C[y]];for(let N=0,V=L.length;N<V;N++){let W=L[N],Z=Array.isArray(W.value)?W.value:[W.value],k=Array.isArray(C[y])||Array.isArray(W.value),J=E;for(let Y=0,ue=Z.length;Y<ue;Y++){let Q=Z[Y],se=v(Q,k),ce=E%T,Ie=ce%se.boundary,De=ce+Ie;E+=Ie,De!==0&&T-De<se.storage&&(E+=T-De),Y===0&&(J=E),E+=se.storage}let X=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new X((E-J)/Float32Array.BYTES_PER_ELEMENT),W.__offset=J}}let P=E%T;return P>0&&(E+=T-P),M.__size=E,M.__cache={},this}function v(M,C){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(M){let C=M.target;C.removeEventListener("dispose",g),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var nM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function iM(){return ai===null&&(ai=new Yo(nM,16,16,Zi,Jn),ai.name="DFG_LUT",ai.minFilter=pn,ai.magFilter=pn,ai.wrapS=ti,ai.wrapT=ti,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var hc=class{constructor(e={}){let{canvas:t=rp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:x=Mn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let v=x,g=new Set([Rl,Cl,wl]),m=new Set([Mn,Yn,yr,Es,Al,Tl]),M=new Uint32Array(4),C=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},T=null,P=null,y=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,V=!1,W=null,Z=null,k=null,J=null;this._outputColorSpace=Rn;let X=0,Y=0,ue=null,Q=-1,se=null,ce=new Lt,Ie=new Lt,De=null,oe=new ft(0),Ee=0,we=t.width,Fe=t.height,me=1,Pe=null,ut=null,Be=new Lt(0,0,we,Fe),Ve=new Lt(0,0,we,Fe),Ze=!1,le=new Vi,ve=new Zo,ge=!1,ye=!1,ie=new At,Je=new q,ze=new Lt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function be(){return ue===null?me:1}let z=i;function Se(I,j){return t.getContext(I,j)}let Ge,at,_e,Ye,Le,F,u,h,b,R,A,U,B,O,D,ee,w,G,H,re,ne,de,xe;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",fe,!1),z===null){let j="webgl2";if(z=Se(j,I),z===null)throw Se(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(I){throw t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),nt("WebGLRenderer: "+I.message),I}function $e(){Ge=new pv(z),Ge.init(),ne=new Zb(z,Ge),at=new iv(z,Ge,e,ne),_e=new Xb(z,Ge),at.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),Z=z.createFramebuffer(),k=z.createFramebuffer(),J=z.createFramebuffer(),Ye=new xv(z),Le=new Db,F=new Yb(z,Ge,_e,Le,at,ne,Ye),u=new fv(N),h=new yx(z),de=new tv(z,h),b=new mv(z,h,Ye,de),R=new yv(z,b,h,de,Ye),G=new _v(z,at,F),D=new sv(Le),A=new Nb(N,u,Ge,at,de,D),U=new eM(N,Le),B=new Ub,O=new Vb(Ge),w=new ev(N,u,_e,R,_,l),ee=new qb(N,R,at),xe=new tM(z,Ye,at,_e),H=new nv(z,Ge,Ye),re=new gv(z,Ge,Ye),Ye.programs=A.programs,N.capabilities=at,N.extensions=Ge,N.properties=Le,N.renderLists=B,N.shadowMap=ee,N.state=_e,N.info=Ye}v!==Mn&&(L=new bv(v,t.width,t.height,o,s,r));let pe=new Pu(N,z);this.xr=pe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let I=Ge.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ge.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(I){I!==void 0&&(me=I,this.setSize(we,Fe,!1))},this.getSize=function(I){return I.set(we,Fe)},this.setSize=function(I,j,ae=!0){if(pe.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}we=I,Fe=j,t.width=Math.floor(I*me),t.height=Math.floor(j*me),ae===!0&&(t.style.width=I+"px",t.style.height=j+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(we*me,Fe*me).floor()},this.setDrawingBufferSize=function(I,j,ae){we=I,Fe=j,me=ae,t.width=Math.floor(I*ae),t.height=Math.floor(j*ae),this.setViewport(0,0,I,j)},this.setEffects=function(I){if(v===Mn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let j=0;j<I.length;j++)if(I[j].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ce)},this.getViewport=function(I){return I.copy(Be)},this.setViewport=function(I,j,ae,K){I.isVector4?Be.set(I.x,I.y,I.z,I.w):Be.set(I,j,ae,K),_e.viewport(ce.copy(Be).multiplyScalar(be()).round())},this.getScissor=function(I){return I.copy(Ve)},this.setScissor=function(I,j,ae,K){I.isVector4?Ve.set(I.x,I.y,I.z,I.w):Ve.set(I,j,ae,K),_e.scissor(Ie.copy(Ve).multiplyScalar(be()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(I){_e.setScissorTest(Ze=I)},this.setOpaqueSort=function(I){Pe=I},this.setTransparentSort=function(I){ut=I},this.getClearColor=function(I){return I.copy(w.getClearColor())},this.setClearColor=function(){w.setClearColor(...arguments)},this.getClearAlpha=function(){return w.getClearAlpha()},this.setClearAlpha=function(){w.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,ae=!0){let K=0;if(I){let te=!1;if(ue!==null){let Re=ue.texture.format;te=g.has(Re)}if(te){let Re=ue.texture.type,We=m.has(Re),Ce=w.getClearColor(),Oe=w.getClearAlpha(),Xe=Ce.r,lt=Ce.g,gt=Ce.b;We?(M[0]=Xe,M[1]=lt,M[2]=gt,M[3]=Oe,z.clearBufferuiv(z.COLOR,0,M)):(C[0]=Xe,C[1]=lt,C[2]=gt,C[3]=Oe,z.clearBufferiv(z.COLOR,0,C))}else K|=z.COLOR_BUFFER_BIT}j&&(K|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),W=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),w.dispose(),B.dispose(),O.dispose(),F.dispose(),Le.dispose(),u.dispose(),R.dispose(),b.dispose(),de.dispose(),xe.dispose(),A.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",_n),pe.removeEventListener("sessionend",Tn),Vn.stop()};function Ae(I){I.preventDefault(),lu("WebGLRenderer: Context Lost."),V=!0}function ke(){lu("WebGLRenderer: Context Restored."),V=!1;let I=Ye.autoReset,j=ee.enabled,ae=ee.autoUpdate,K=ee.needsUpdate,te=ee.type;$e(),Ye.autoReset=I,ee.enabled=j,ee.autoUpdate=ae,ee.needsUpdate=K,ee.type=te}function fe(I){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function He(I){let j=I.target;j.removeEventListener("dispose",He),ot(j)}function ot(I){vt(I),Le.remove(I)}function vt(I){let j=Le.get(I).programs;j!==void 0&&(j.forEach(function(ae){A.releaseProgram(ae)}),I.isShaderMaterial&&A.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,ae,K,te,Re){j===null&&(j=rt);let We=te.isMesh&&te.matrixWorld.determinantAffine()<0,Ce=bg(I,j,ae,K,te);_e.setMaterial(K,We);let Oe=ae.index,Xe=1;if(K.wireframe===!0){if(Oe=b.getWireframeAttribute(ae),Oe===void 0)return;Xe=2}let lt=ae.drawRange,gt=ae.attributes.position,je=lt.start*Xe,xt=(lt.start+lt.count)*Xe;Re!==null&&(je=Math.max(je,Re.start*Xe),xt=Math.min(xt,(Re.start+Re.count)*Xe)),Oe!==null?(je=Math.max(je,0),xt=Math.min(xt,Oe.count)):gt!=null&&(je=Math.max(je,0),xt=Math.min(xt,gt.count));let zt=xt-je;if(zt<0||zt===1/0)return;de.setup(te,K,Ce,ae,Oe);let Ct,Tt=H;if(Oe!==null&&(Ct=h.get(Oe),Tt=re,Tt.setIndex(Ct)),te.isMesh)K.wireframe===!0?(_e.setLineWidth(K.wireframeLinewidth*be()),Tt.setMode(z.LINES)):Tt.setMode(z.TRIANGLES);else if(te.isLine){let sn=K.linewidth;sn===void 0&&(sn=1),_e.setLineWidth(sn*be()),te.isLineSegments?Tt.setMode(z.LINES):te.isLineLoop?Tt.setMode(z.LINE_LOOP):Tt.setMode(z.LINE_STRIP)}else te.isPoints?Tt.setMode(z.POINTS):te.isSprite&&Tt.setMode(z.TRIANGLES);if(te.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))Tt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let sn=te._multiDrawStarts,qe=te._multiDrawCounts,hn=te._multiDrawCount,bt=Oe?h.get(Oe).bytesPerElement:1,ss=Le.get(K).currentProgram.getUniforms();for(let rn=0;rn<hn;rn++)ss.setValue(z,"_gl_DrawID",rn),Tt.render(sn[rn]/bt,qe[rn])}else if(te.isInstancedMesh)Tt.renderInstances(je,zt,te.count);else if(ae.isInstancedBufferGeometry){let sn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,qe=Math.min(ae.instanceCount,sn);Tt.renderInstances(je,zt,qe)}else Tt.render(je,zt)};function Rt(I,j,ae,K){W!==null&&I.isNodeMaterial&&W.setObject(K,I),ge===!0&&D.setState(I,ae,!1),I.transparent===!0&&I.side===zn&&I.forceSinglePass===!1?(I.side=gn,I.needsUpdate=!0,Tr(I,j,K),I.side=Yi,I.needsUpdate=!0,Tr(I,j,K),I.side=zn):Tr(I,j,K)}this.compile=function(I,j,ae=null){ae===null&&(ae=I),W!==null&&W.renderStart(I,j,ae),P=O.get(ae),P.init(j),S.push(P),ae.traverseVisible(function(te){te.isLight&&te.layers.test(j.layers)&&(P.pushLight(te),te.castShadow&&P.pushShadow(te))}),I!==ae&&I.traverseVisible(function(te){te.isLight&&te.layers.test(j.layers)&&(P.pushLight(te),te.castShadow&&P.pushShadow(te))}),P.setupLights(),W!==null&&W.updateLights(P.state.lightsArray),ye=this.localClippingEnabled,ge=D.init(this.clippingPlanes,ye),ge===!0&&D.setGlobalState(this.clippingPlanes,j),W!==null&&ee.render(P.state.shadowsArray,ae,j);let K=new Set;return I.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Re=te.material;if(Re)if(Array.isArray(Re))for(let We=0;We<Re.length;We++){let Ce=Re[We];Rt(Ce,ae,j,te),K.add(Ce)}else Rt(Re,ae,j,te),K.add(Re)}),P=S.pop(),W!==null&&W.renderEnd(),K},this.compileAsync=function(I,j,ae=null){let K=this.compile(I,j,ae);return new Promise(te=>{function Re(){if(K.forEach(function(We){let Oe=Le.get(We).currentProgram;(Oe===void 0||Oe.isReady())&&K.delete(We)}),K.size===0){te(I);return}setTimeout(Re,10)}Ge.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Pt=null;function wt(I){Pt&&Pt(I)}function _n(){Vn.stop()}function Tn(){Vn.start()}let Vn=new kp;Vn.setAnimationLoop(wt),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(I){Pt=I,pe.setAnimationLoop(I),I===null?Vn.stop():Vn.start()},pe.addEventListener("sessionstart",_n),pe.addEventListener("sessionend",Tn),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;W!==null&&W.renderStart(I,j);let ae=pe.enabled===!0&&pe.isPresenting===!0,K=L!==null&&(ue===null||ae)&&L.begin(N,ue);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(j),j=pe.getCamera()),I.isScene===!0&&I.onBeforeRender(N,I,j,ue),P=O.get(I,S.length),P.init(j),P.state.textureUnits=F.getTextureUnits(),S.push(P),ie.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?ve.setFromArrayCamera(j):le.setFromProjectionMatrix(ie,Un,j.reversedDepth),ye=this.localClippingEnabled,ge=D.init(this.clippingPlanes,ye),T=B.get(I,y.length),T.init(),y.push(T),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let We=N.xr.getDepthSensingMesh();We!==null&&is(We,j,-1/0,N.sortObjects)}is(I,j,0,N.sortObjects),T.finish(),W!==null&&W.updateLights(P.state.lightsArray),N.sortObjects===!0&&T.sort(Pe,ut),it=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,it&&w.addToRenderList(T,I),this.info.autoReset===!0&&this.info.reset(),ge===!0&&D.beginShadows();let te=P.state.shadowsArray;if(ee.render(te,I,j),ge===!0&&D.endShadows(),(K&&L.hasRenderPass())===!1){let We=T.opaque,Ce=T.transmissive;if(P.setupLights(),j.isArrayCamera){let Oe=j.cameras;if(Ce.length>0)for(let Xe=0,lt=Oe.length;Xe<lt;Xe++){let gt=Oe[Xe];Ga(We,Ce,I,gt)}it&&w.render(I);for(let Xe=0,lt=Oe.length;Xe<lt;Xe++){let gt=Oe[Xe];Us(T,I,gt,gt.viewport)}}else Ce.length>0&&Ga(We,Ce,I,j),it&&w.render(I),Us(T,I,j)}ue!==null&&Y===0&&(F.updateMultisampleRenderTarget(ue),F.updateRenderTargetMipmap(ue)),K&&L.end(N),I.isScene===!0&&I.onAfterRender(N,I,j),de.resetDefaultState(),Q=-1,se=null,S.pop(),S.length>0?(P=S[S.length-1],F.setTextureUnits(P.state.textureUnits),ge===!0&&D.setGlobalState(N.clippingPlanes,P.state.camera)):P=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,W!==null&&W.renderEnd()};function is(I,j,ae,K){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)ae=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)P.pushLight(I),I.castShadow&&P.pushShadow(I);else if(I.isSprite){let We=j.isArrayCamera?ve:le;if(!I.frustumCulled||I.intersectsFrustum(We)){K&&ze.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ie);let Ce=R.update(I),Oe=I.material;Oe.visible&&T.push(I,Ce,Oe,ae,ze.z,null,j)}}else if(I.isMesh||I.isLine||I.isPoints){let We=j.isArrayCamera?ve:le;if(!I.frustumCulled||I.intersectsFrustum(We)){let Ce=R.update(I),Oe=I.material;if(K&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ze.copy(I.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ze.copy(Ce.boundingSphere.center)),ze.applyMatrix4(I.matrixWorld).applyMatrix4(ie)),Array.isArray(Oe)){let Xe=Ce.groups;for(let lt=0,gt=Xe.length;lt<gt;lt++){let je=Xe[lt],xt=Oe[je.materialIndex];xt&&xt.visible&&T.push(I,Ce,xt,ae,ze.z,je,j)}}else Oe.visible&&T.push(I,Ce,Oe,ae,ze.z,null,j)}}}let Re=I.children;for(let We=0,Ce=Re.length;We<Ce;We++)is(Re[We],j,ae,K)}function Us(I,j,ae,K){let{opaque:te,transmissive:Re,transparent:We}=I;P.setupLightsView(ae),ge===!0&&D.setGlobalState(N.clippingPlanes,ae),K&&_e.viewport(ce.copy(K)),te.length>0&&Ha(te,j,ae),Re.length>0&&Ha(Re,j,ae),We.length>0&&Ha(We,j,ae),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Ga(I,j,ae,K){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[K.id]===void 0){let je=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[K.id]=new Pn(1,1,{generateMipmaps:!0,type:je?Jn:Mn,minFilter:wi,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Re=P.state.transmissionRenderTarget[K.id],We=K.viewport||ce;Re.setSize(We.z*N.transmissionResolutionScale,We.w*N.transmissionResolutionScale);let Ce=N.getRenderTarget(),Oe=N.getActiveCubeFace(),Xe=N.getActiveMipmapLevel();N.setRenderTarget(Re),N.getClearColor(oe),Ee=N.getClearAlpha(),Ee<1&&N.setClearColor(16777215,.5),N.clear(),it&&w.render(ae);let lt=N.toneMapping;N.toneMapping=ri;let gt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),P.setupLightsView(K),ge===!0&&D.setGlobalState(N.clippingPlanes,K),Ha(I,ae,K),F.updateMultisampleRenderTarget(Re),F.updateRenderTargetMipmap(Re),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let xt=0,zt=j.length;xt<zt;xt++){let Ct=j[xt],{object:Tt,geometry:sn,material:qe,group:hn}=Ct;if(qe.side===zn&&Tt.layers.test(K.layers)){let bt=qe.side;qe.side=gn,qe.needsUpdate=!0,ad(Tt,ae,K,sn,qe,hn),qe.side=bt,qe.needsUpdate=!0,je=!0}}je===!0&&(F.updateMultisampleRenderTarget(Re),F.updateRenderTargetMipmap(Re))}N.setRenderTarget(Ce,Oe,Xe),N.setClearColor(oe,Ee),gt!==void 0&&(K.viewport=gt),N.toneMapping=lt}function Ha(I,j,ae){let K=j.isScene===!0?j.overrideMaterial:null;for(let te=0,Re=I.length;te<Re;te++){let We=I[te],{object:Ce,geometry:Oe,group:Xe}=We,lt=We.material;lt.allowOverride===!0&&K!==null&&(lt=K),Ce.layers.test(ae.layers)&&ad(Ce,j,ae,Oe,lt,Xe)}}function ad(I,j,ae,K,te,Re){W!==null&&te.isNodeMaterial&&W.setObject(I,te),I.onBeforeRender(N,j,ae,K,te,Re),I.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),te.onBeforeRender(N,j,ae,K,I,Re),te.transparent===!0&&te.side===zn&&te.forceSinglePass===!1?(te.side=gn,te.needsUpdate=!0,N.renderBufferDirect(ae,j,K,te,I,Re),te.side=Yi,te.needsUpdate=!0,N.renderBufferDirect(ae,j,K,te,I,Re),te.side=zn):N.renderBufferDirect(ae,j,K,te,I,Re),I.onAfterRender(N,j,ae,K,te,Re)}function od(I){let j=0;for(let ae of I)ae.texture!==null&&j++;return j}function Tr(I,j,ae){j.isScene!==!0&&(j=rt);let K=Le.get(I),te=P.state.lights,Re=P.state.shadowsArray,We=te.state.version,Ce=A.getParameters(I,te.state,Re,j,ae,P.state.lightProbeGridArray),Oe=A.getProgramCacheKey(Ce),Xe=K.programs;K.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?j.environment:null,K.fog=j.fog;let lt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;K.envMap=u.get(I.envMap||K.environment,lt),K.envMapRotation=K.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,Xe===void 0&&(I.addEventListener("dispose",He),Xe=new Map,K.programs=Xe,K.programVariants=new Map);let gt=Xe.get(Oe);if(gt!==void 0){if(K.currentProgram===gt&&K.lightsStateVersion===We)return cd(I,Ce),gt}else Ce.uniforms=A.getUniforms(I),W!==null&&I.isNodeMaterial&&W.build(I,ae,Ce),I.onBeforeCompile(Ce,N),gt=A.acquireProgram(Ce,Oe),Xe.set(Oe,gt),K.uniforms=Ce.uniforms;let je=K.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(je.clippingPlanes=D.uniform),cd(I,Ce),K.needsLights=Sg(I),K.lightsStateVersion=We,K.needsLights&&(je.ambientLightColor.value=te.state.ambient,je.lightProbe.value=te.state.probe,je.sunLights.value=te.state.sun,je.sunLightShadows.value=te.state.sunShadow,je.directionalLights.value=te.state.directional,je.directionalLightShadows.value=te.state.directionalShadow,je.spotLights.value=te.state.spot,je.spotLightShadows.value=te.state.spotShadow,je.rectAreaLights.value=te.state.rectArea,je.ltc_1.value=te.state.rectAreaLTC1,je.ltc_2.value=te.state.rectAreaLTC2,je.pointLights.value=te.state.point,je.pointLightShadows.value=te.state.pointShadow,je.hemisphereLights.value=te.state.hemi,je.sunShadowMatrix.value=te.state.sunShadowMatrix,je.sunShadowCascade.value=te.state.sunShadowCascade,je.directionalShadowMatrix.value=te.state.directionalShadowMatrix,je.spotLightMatrix.value=te.state.spotLightMatrix,je.spotLightMap.value=te.state.spotLightMap,je.pointShadowMatrix.value=te.state.pointShadowMatrix),K.numLightProbeGrids=od(P.state.lightProbeGridArray),K.currentProgram=gt,K.uniformsList=null,gt}function vg(I,j,ae,K,te){let Re=Le.get(I),We=Re.currentProgram.id+","+K+","+te,Ce=Re.programVariants.get(We);return Ce===void 0?(Ce=Tr(I,j,ae),Re.programVariants.set(We,Ce)):(Re.currentProgram=Ce,Re.uniformsList=null,Re.outputColorSpace=K,Re.toneMapping=te),Ce}function ld(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=vr.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function cd(I,j){let ae=Le.get(I);ae.outputColorSpace=j.outputColorSpace,ae.batching=j.batching,ae.batchingColor=j.batchingColor,ae.instancing=j.instancing,ae.instancingColor=j.instancingColor,ae.instancingMorph=j.instancingMorph,ae.skinning=j.skinning,ae.morphTargets=j.morphTargets,ae.morphNormals=j.morphNormals,ae.morphColors=j.morphColors,ae.morphTargetsCount=j.morphTargetsCount,ae.numClippingPlanes=j.numClippingPlanes,ae.numIntersection=j.numClipIntersection,ae.vertexAlphas=j.vertexAlphas,ae.vertexTangents=j.vertexTangents,ae.toneMapping=j.toneMapping}function bg(I,j,ae,K,te){j.isScene!==!0&&(j=rt),F.resetTextureUnits();let Re=j.fog,We=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?j.environment:null,Ce=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:_t.workingColorSpace,Oe=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Xe=u.get(K.envMap||We,Oe),lt=K.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,gt=!!ae.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),je=!!ae.morphAttributes.position,xt=!!ae.morphAttributes.normal,zt=!!ae.morphAttributes.color,Ct=ri;K.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Ct=N.toneMapping);let Tt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,sn=Tt!==void 0?Tt.length:0,qe=Le.get(K),hn=P.state.lights;if(ge===!0&&(ye===!0||I!==se)){let Dt=I===se&&K.id===Q;D.setState(K,I,Dt)}let bt=!1,ss=!1;K.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==hn.state.version||te.isBatchedMesh&&qe.batching===!1||!te.isBatchedMesh&&qe.batching===!0||te.isBatchedMesh&&qe.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&qe.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&qe.instancing===!1||!te.isInstancedMesh&&qe.instancing===!0||te.isSkinnedMesh&&qe.skinning===!1||!te.isSkinnedMesh&&qe.skinning===!0||te.isInstancedMesh&&qe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&qe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&qe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&qe.instancingMorph===!1&&te.morphTexture!==null||qe.envMap!==Xe||K.fog===!0&&qe.fog!==Re||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==D.numPlanes||qe.numIntersection!==D.numIntersection)||qe.vertexAlphas!==lt||qe.vertexTangents!==gt||qe.morphTargets!==je||qe.morphNormals!==xt||qe.morphColors!==zt||qe.morphTargetsCount!==sn||qe.numLightProbeGrids!==od(P.state.lightProbeGridArray)?bt=!0:(qe.outputColorSpace!==Ce||qe.toneMapping!==Ct)&&(ss=!0):(bt=!0,qe.__version=K.version);let rn=qe.currentProgram;(bt===!0||ss===!0)&&(rn=ss===!0?vg(K,j,te,Ce,Ct):Tr(K,j,te),W&&K.isNodeMaterial&&W.onUpdateProgram(K,rn,qe));let Wa=!1,Pi=!1,rs=!1,yt=rn.getUniforms(),Qt=qe.uniforms;if(_e.useProgram(rn.program)&&(Wa=!0,Pi=!0,rs=!0),K.id!==Q&&(Q=K.id,Pi=!0),Wa||se!==I){_e.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),yt.setValue(z,"projectionMatrix",I.projectionMatrix),yt.setValue(z,"viewMatrix",I.matrixWorldInverse);let qt=yt.map.cameraPosition;qt!==void 0&&qt.setValue(z,Je.setFromMatrixPosition(I.matrixWorld)),at.logarithmicDepthBuffer&&yt.setValue(z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&yt.setValue(z,"isOrthographic",I.isOrthographicCamera===!0),se!==I&&(se=I,Pi=!0,rs=!0)}if(qe.needsLights&&(hn.state.sunShadowMap.length>0&&yt.setValue(z,"sunShadowMap",hn.state.sunShadowMap,F),hn.state.directionalShadowMap.length>0&&yt.setValue(z,"directionalShadowMap",hn.state.directionalShadowMap,F),hn.state.spotShadowMap.length>0&&yt.setValue(z,"spotShadowMap",hn.state.spotShadowMap,F),hn.state.pointShadowMap.length>0&&yt.setValue(z,"pointShadowMap",hn.state.pointShadowMap,F)),te.isSkinnedMesh){yt.setOptional(z,te,"bindMatrix"),yt.setOptional(z,te,"bindMatrixInverse");let Dt=te.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),yt.setValue(z,"boneTexture",Dt.boneTexture,F))}te.isBatchedMesh&&(yt.setOptional(z,te,"batchingTexture"),yt.setValue(z,"batchingTexture",te._matricesTexture,F),yt.setOptional(z,te,"batchingIdTexture"),yt.setValue(z,"batchingIdTexture",te._indirectTexture,F),yt.setOptional(z,te,"batchingColorTexture"),te._colorsTexture!==null&&yt.setValue(z,"batchingColorTexture",te._colorsTexture,F));let Gn=ae.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&G.update(te,ae,rn),(Pi||qe.receiveShadow!==te.receiveShadow)&&(qe.receiveShadow=te.receiveShadow,yt.setValue(z,"receiveShadow",te.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&j.environment!==null&&(Qt.envMapIntensity.value=j.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=iM()),Pi){if(yt.setValue(z,"toneMappingExposure",N.toneMappingExposure),qe.needsLights&&Mg(Qt,rs),Re&&K.fog===!0&&U.refreshFogUniforms(Qt,Re),U.refreshMaterialUniforms(Qt,K,me,Fe,P.state.transmissionRenderTarget[I.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Dt=E,qt=0;for(let fi of P.state.lightProbeGridArray)fi.texture!==null&&(Dt.textures[qt]=fi.texture,Dt.min[qt]=fi.boundingBox.min,Dt.max[qt]=fi.boundingBox.max,Dt.resolution[qt]=fi.resolution,qt++);for(let fi in Dt)Dt[fi].length=qt;Qt.probesSH.value=Dt.textures,Qt.probesMin.value=Dt.min,Qt.probesMax.value=Dt.max,Qt.probesResolution.value=Dt.resolution}vr.upload(z,ld(qe),Qt,F)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(vr.upload(z,ld(qe),Qt,F),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&yt.setValue(z,"center",te.center),yt.setValue(z,"modelViewMatrix",te.modelViewMatrix),yt.setValue(z,"normalMatrix",te.normalMatrix),yt.setValue(z,"modelMatrix",te.matrixWorld),K.uniformsGroups!==void 0){let Dt=K.uniformsGroups;for(let qt=0,fi=Dt.length;qt<fi;qt++){let ud=Dt[qt];xe.update(ud,rn),xe.bind(ud,rn)}}return rn}function Mg(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.sunLights.needsUpdate=j,I.sunLightShadows.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function Sg(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(I,j,ae){let K=Le.get(I);K.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Le.get(I.texture).__webglTexture=j,Le.get(I.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ae,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){let ae=Le.get(I);ae.__webglFramebuffer=j,ae.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,ae=0){ue=I,X=j,Y=ae;let K=null,te=!1,Re=!1;if(I){let Ce=Le.get(I);if(Ce.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(z.FRAMEBUFFER,Ce.__webglFramebuffer),ce.copy(I.viewport),Ie.copy(I.scissor),De=I.scissorTest,_e.viewport(ce),_e.scissor(Ie),_e.setScissorTest(De),Q=-1;return}else if(Ce.__webglFramebuffer===void 0)F.setupRenderTarget(I);else if(Ce.__hasExternalTextures)F.rebindTextures(I,Le.get(I.texture).__webglTexture,Le.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let lt=I.depthTexture;if(Ce.__boundDepthTexture!==lt){if(lt!==null&&Le.has(lt)&&(I.width!==lt.image.width||I.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(I)}}let Oe=I.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Re=!0);let Xe=Le.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Xe[j])?K=Xe[j][ae]:K=Xe[j],te=!0):I.samples>0&&F.useMultisampledRTT(I)===!1?K=Le.get(I).__webglMultisampledFramebuffer:Array.isArray(Xe)?K=Xe[ae]:K=Xe,ce.copy(I.viewport),Ie.copy(I.scissor),De=I.scissorTest}else ce.copy(Be).multiplyScalar(me).floor(),Ie.copy(Ve).multiplyScalar(me).floor(),De=Ze;if(ae!==0&&(K=Z),_e.bindFramebuffer(z.FRAMEBUFFER,K)&&_e.drawBuffers(I,K),_e.viewport(ce),_e.scissor(Ie),_e.setScissorTest(De),te){let Ce=Le.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce.__webglTexture,ae)}else if(Re){let Ce=j;for(let Oe=0;Oe<I.textures.length;Oe++){let Xe=Le.get(I.textures[Oe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Oe,Xe.__webglTexture,ae,Ce)}}else if(I!==null&&ae!==0){let Ce=Le.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ce.__webglTexture,ae)}Q=-1};function hd(I){let j=Le.get(I);return(j.__readFormat!==I.format||j.__readType!==I.type)&&(j.__readFormat=I.format,j.__readType=I.type,j.__formatReadable=at.textureFormatReadable(I.format),j.__typeReadable=at.textureTypeReadable(I.type)),j}this.readRenderTargetPixels=function(I,j,ae,K,te,Re,We,Ce=0){if(!(I&&I.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Le.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&We!==void 0&&(Oe=Oe[We],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){_e.bindFramebuffer(z.FRAMEBUFFER,Oe);try{let Xe=I.textures[Ce],lt=Xe.format,gt=Xe.type;I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ce);let je=hd(Xe);if(je.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-K&&ae>=0&&ae<=I.height-te&&z.readPixels(j,ae,K,te,ne.convert(lt),ne.convert(gt),Re)}finally{let Xe=ue!==null?Le.get(ue).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(I,j,ae,K,te,Re,We,Ce=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Le.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&We!==void 0&&(Oe=Oe[We],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(j>=0&&j<=I.width-K&&ae>=0&&ae<=I.height-te){_e.bindFramebuffer(z.FRAMEBUFFER,Oe);let Xe=I.textures[Ce],lt=Xe.format,gt=Xe.type;I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ce);let je=hd(Xe);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,xt),z.bufferData(z.PIXEL_PACK_BUFFER,Re.byteLength,z.STREAM_READ),z.readPixels(j,ae,K,te,ne.convert(lt),ne.convert(gt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let zt=ue!==null?Le.get(ue).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,zt);let Ct=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await op(z,Ct,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,xt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Re),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(xt),z.deleteSync(Ct),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,ae=0){let K=Math.pow(2,-ae),te=Math.floor(I.image.width*K),Re=Math.floor(I.image.height*K),We=j!==null?j.x:0,Ce=j!==null?j.y:0;F.setTexture2D(I,0),z.copyTexSubImage2D(z.TEXTURE_2D,ae,0,0,We,Ce,te,Re),_e.unbindTexture()},this.copyTextureToTexture=function(I,j,ae=null,K=null,te=0,Re=0){let We,Ce,Oe,Xe,lt,gt,je,xt,zt,Ct=I.isCompressedTexture?I.mipmaps[Re]:I.image;if(ae!==null)We=ae.max.x-ae.min.x,Ce=ae.max.y-ae.min.y,Oe=ae.isBox3?ae.max.z-ae.min.z:1,Xe=ae.min.x,lt=ae.min.y,gt=ae.isBox3?ae.min.z:0;else{let yt=Math.pow(2,-te);We=Math.floor(Ct.width*yt),Ce=Math.floor(Ct.height*yt),I.isDataArrayTexture?Oe=Ct.depth:I.isData3DTexture?Oe=Math.floor(Ct.depth*yt):Oe=1,Xe=0,lt=0,gt=0}K!==null?(je=K.x,xt=K.y,zt=K.z):(je=0,xt=0,zt=0);let Tt=ne.convert(j.format),sn=ne.convert(j.type),qe;j.isData3DTexture?(F.setTexture3D(j,0),qe=z.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(F.setTexture2DArray(j,0),qe=z.TEXTURE_2D_ARRAY):(F.setTexture2D(j,0),qe=z.TEXTURE_2D),_e.activeTexture(z.TEXTURE0),_e.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,j.flipY),_e.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),_e.pixelStorei(z.UNPACK_ALIGNMENT,j.unpackAlignment);let hn=_e.getParameter(z.UNPACK_ROW_LENGTH),bt=_e.getParameter(z.UNPACK_IMAGE_HEIGHT),ss=_e.getParameter(z.UNPACK_SKIP_PIXELS),rn=_e.getParameter(z.UNPACK_SKIP_ROWS),Wa=_e.getParameter(z.UNPACK_SKIP_IMAGES);_e.pixelStorei(z.UNPACK_ROW_LENGTH,Ct.width),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ct.height),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,Xe),_e.pixelStorei(z.UNPACK_SKIP_ROWS,lt),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,gt);let Pi=I.isDataArrayTexture||I.isData3DTexture,rs=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){let yt=Le.get(I),Qt=Le.get(j),Gn=Le.get(yt.__renderTarget),Dt=Le.get(Qt.__renderTarget);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Gn.__webglFramebuffer),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let qt=0;qt<Oe;qt++)Pi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Le.get(I).__webglTexture,te,gt+qt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Le.get(j).__webglTexture,Re,zt+qt)),z.blitFramebuffer(Xe,lt,Xe+We,lt+Ce,je,xt,je+We,xt+Ce,z.DEPTH_BUFFER_BIT,z.NEAREST);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(te!==0||I.isRenderTargetTexture||Le.has(I)){let yt=Le.get(I),Qt=Le.get(j);_e.bindFramebuffer(z.READ_FRAMEBUFFER,k),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,J);for(let Gn=0;Gn<Oe;Gn++)Pi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,yt.__webglTexture,te,gt+Gn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,yt.__webglTexture,te),rs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qt.__webglTexture,Re,zt+Gn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Qt.__webglTexture,Re),te!==0?z.blitFramebuffer(Xe,lt,Xe+We,lt+Ce,je,xt,je+We,xt+Ce,z.COLOR_BUFFER_BIT,z.NEAREST):rs?z.copyTexSubImage3D(qe,Re,je,xt,zt+Gn,Xe,lt,We,Ce):z.copyTexSubImage2D(qe,Re,je,xt,Xe,lt,We,Ce);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else rs?I.isDataTexture||I.isData3DTexture?z.texSubImage3D(qe,Re,je,xt,zt,We,Ce,Oe,Tt,sn,Ct.data):j.isCompressedArrayTexture?z.compressedTexSubImage3D(qe,Re,je,xt,zt,We,Ce,Oe,Tt,Ct.data):z.texSubImage3D(qe,Re,je,xt,zt,We,Ce,Oe,Tt,sn,Ct):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Re,je,xt,We,Ce,Tt,sn,Ct.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Re,je,xt,Ct.width,Ct.height,Tt,Ct.data):z.texSubImage2D(z.TEXTURE_2D,Re,je,xt,We,Ce,Tt,sn,Ct);_e.pixelStorei(z.UNPACK_ROW_LENGTH,hn),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,bt),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,ss),_e.pixelStorei(z.UNPACK_SKIP_ROWS,rn),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,Wa),Re===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&z.generateMipmap(qe),_e.unbindTexture()},this.initRenderTarget=function(I){Le.get(I).__webglFramebuffer===void 0&&F.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?F.setTextureCube(I,0):I.isData3DTexture?F.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?F.setTexture2DArray(I,0):F.setTexture2D(I,0),_e.unbindTexture()},this.resetState=function(){X=0,Y=0,ue=null,_e.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var Jp={type:"change"},Nu={type:"start"},Qp={type:"end"},fc=new $i,Kp=new dn,sM=Math.cos(70*wa.DEG2RAD),jt=new q,Sn=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Lu=1e-6,pc=class extends _a{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qi.ROTATE,MIDDLE:qi.DOLLY,RIGHT:qi.PAN},this.touches={ONE:Xi.ROTATE,TWO:Xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new In,this._lastTargetPosition=new q,this._quat=new In().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mr,this._sphericalDelta=new mr,this._scale=1,this._panOffset=new q,this._rotateStart=new Me,this._rotateEnd=new Me,this._rotateDelta=new Me,this._panStart=new Me,this._panEnd=new Me,this._panDelta=new Me,this._dollyStart=new Me,this._dollyEnd=new Me,this._dollyDelta=new Me,this._dollyDirection=new q,this._mouse=new Me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=aM.bind(this),this._onPointerDown=rM.bind(this),this._onPointerUp=oM.bind(this),this._onContextMenu=pM.bind(this),this._onMouseWheel=hM.bind(this),this._onKeyDown=uM.bind(this),this._onTouchStart=dM.bind(this),this._onTouchMove=fM.bind(this),this._onMouseDown=lM.bind(this),this._onMouseMove=cM.bind(this),this._interceptControlDown=mM.bind(this),this._interceptControlUp=gM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=St.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Jp),this.update(),this.state=St.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Sn:i>Math.PI&&(i-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=jt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new q(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(fc.origin.copy(this.object.position),fc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fc.direction))<sM?this.object.lookAt(this.target):(Kp.setFromNormalAndCoplanarPoint(this.object.up,this.target),fc.intersectPlane(Kp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Lu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Lu||this._lastTargetPosition.distanceToSquared(this.target)>Lu?(this.dispatchEvent(Jp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Sn/60*this.autoRotateSpeed*e:Sn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;jt.copy(s).sub(this.target);let r=jt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function rM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function aM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function oM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qp),this.state=St.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function lM(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=St.DOLLY;break;case qi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=St.ROTATE}break;case qi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Nu)}function cM(n){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function hM(n){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(n.preventDefault(),this.dispatchEvent(Nu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Qp))}function uM(n){this.enabled!==!1&&this._handleKeyDown(n)}function dM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Xi.ROTATE:if(this.enableRotate===!1){this.state=St.NONE;break}this._handleTouchStartRotate(n),this.state=St.TOUCH_ROTATE;break;case Xi.PAN:if(this.enablePan===!1){this.state=St.NONE;break}this._handleTouchStartPan(n),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case Xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=St.TOUCH_DOLLY_PAN;break;case Xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Nu)}function fM(n){switch(this._trackPointer(n),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=St.NONE}}function pM(n){this.enabled!==!1&&n.preventDefault()}function mM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var mc=class extends Gt{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new Me(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this.rotation2D=e.rotation2D,this}},Mr=new q,em=new At,tm=new At,nm=new q,im=new q,gc=class{constructor(e={}){let t=this,i,s,r,a,o={objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.sortObjects=!0,this.getSize=function(){return{width:i,height:s}},this.render=function(_,v){_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),em.copy(v.matrixWorldInverse),tm.multiplyMatrices(v.projectionMatrix,em),d(_,_,v),this.sortObjects&&x(_)},this.setSize=function(_,v){i=_,s=v,r=i/2,a=s/2,l.style.width=_+"px",l.style.height=v+"px"};function c(_){_.isCSS2DObject&&(_.element.style.display="none");for(let v=0,g=_.children.length;v<g;v++)c(_.children[v])}function d(_,v,g){if(_.visible===!1){c(_);return}if(_.isCSS2DObject){Mr.setFromMatrixPosition(_.matrixWorld),Mr.applyMatrix4(tm);let m=Mr.z>=-1&&Mr.z<=1&&_.layers.test(g.layers)===!0,M=_.element;if(M.style.display=m===!0?"":"none",m===!0){_.onBeforeRender(t,v,g);let E=100*_.center.x,T=100*_.center.y;M.style.transformOrigin=`${E}% ${T}%`;let P=-_.rotation2D,y=Mr.x*r+r,S=-Mr.y*a+a;M.style.transform=`translate(${-E}%, ${-T}%) translate(${y}px, ${S}px) rotate(${P}rad)`,M.parentNode!==l&&l.appendChild(M),_.onAfterRender(t,v,g)}let C={distanceToCameraSquared:p(g,_)};o.objects.set(_,C)}for(let m=0,M=_.children.length;m<M;m++)d(_.children[m],v,g)}function p(_,v){return nm.setFromMatrixPosition(_.matrixWorld),im.setFromMatrixPosition(v.matrixWorld),nm.distanceToSquared(im)}function f(_){let v=[];return _.traverseVisible(function(g){g.isCSS2DObject&&v.push(g)}),v}function x(_){let v=f(_).sort(function(m,M){if(m.renderOrder!==M.renderOrder)return M.renderOrder-m.renderOrder;let C=o.objects.get(m).distanceToCameraSquared,E=o.objects.get(M).distanceToCameraSquared;return C-E}),g=v.length;for(let m=0,M=v.length;m<M;m++)v[m].element.style.zIndex=g-m}}};var Du={on:!1,zona:"C",entorno:"IV",altura:10,sistema:"CONF-39-A",eje:60},Ii={alto:[300,4e3],altura:[1,200]},rm={I:"I \xB7 borde del mar o de un lago",II:"II \xB7 terreno rural llano sin obst\xE1culos",III:"III \xB7 zona rural con algunos obst\xE1culos",IV:"IV \xB7 zona urbana, industrial o forestal",V:"V \xB7 centro de ciudad con edificios en altura"};function ws(){let n=globalThis.AISLANTECH_VIENTO;if(!n||!n.SISTEMAS)throw new Error("Falta datos/persianas-viento.js");return n}function am(n,e,t=ws()){let i=t.CTE_PARAMS[e];if(!i)return 1;let s=i.k*Math.log(Math.max(n,i.Z)/i.L);return Math.max(s*(s+7*i.k),1)}var xM=(n,e,t,i=ws())=>.5*1.25*n*n*am(e,t,i)*i.CP_PERSIANA;function _M(n,e=ws()){for(let[t,i]of e.CLASES)if(n>=i)return t;return null}function yM(n,e,t){let i=n.viento,s=Object.keys(i).map(Number).sort((d,p)=>d-p),r=d=>i[d][t]||0;if(s.length===1)return{ancho:r(s[0]),fuera:e>s[0]};let a=s[0],o=s[s.length-1],l=r(a),c=r(o);return e<=a?{ancho:l,fuera:!1}:e>o?{ancho:null,fuera:!0}:{ancho:l+(c-l)*(e-a)/(o-a),fuera:!1}}var xc=(n,e,t)=>Math.sqrt(t*t+e*n);function om(n,e=ws()){let t=e.SISTEMAS[n];return t?{nombre:n,alto:t.cobertura,espesor:t.k*Math.PI/4,k:t.k}:null}var Cs=n=>Number.isFinite(n)&&n>=Ii.alto[0]&&n<=Ii.alto[1];function sm(n,e,t,i,s,r,a,o){let l=xc(s,n.k,t),c={sistema:e,eje:t,ancho:i,alto:s,D:l,camara:r,cabe:l<=r};if(a.on){let d=o.VB_ZONA[a.zona],p=xM(d,a.altura,a.entorno,o),f=_M(p,o),x=f||"V2",{ancho:_,fuera:v}=yM(n,s,x);c.viento={zona:a.zona,vb:d,entorno:a.entorno,altura:a.altura,ce:am(a.altura,a.entorno,o),pa:p,clase:f,claseCalc:x,anchoMax:_,fuera:v,panos:v?null:Math.ceil(i/_)}}return c.estado=c.cabe?c.viento?c.viento.fuera?"consultar":c.viento.panos>1?"panos":"ok":"ok":"no-cabe",c}function lm({ancho:n,alto:e},t,i,s=ws()){let r=s.SISTEMAS[i.sistema];if(!r||!Cs(e)||!(n>0)||!(t>0))return null;let a=sm(r,i.sistema,i.eje,n,e,t,i,s);if(a.estado!=="ok")for(let o of[i.eje,...s.EJES.filter(l=>l!==i.eje)]){let l=Object.entries(s.SISTEMAS).map(([c,d])=>sm(d,c,o,n,e,t,i,s)).filter(c=>c.estado==="ok");if(l.length){l.sort((c,d)=>c.D-d.D||c.sistema.localeCompare(d.sistema)),a.alternativa={sistema:l[0].sistema,eje:o,D:l[0].D};break}}return a}var cm={on:!0,alto:1200,cierre:.5};function _c(n){let e=om(n.sistema)||{nombre:"lama",alto:39,espesor:10*Math.PI/4,k:10},t=n.eje||60;return{D:xc(n.alto*(1-n.cierre),e.k,t),Dmax:xc(n.alto,e.k,t),lama:e}}var vM="#1976d2",bM="#eb6834",MM="#d32f2f",Ou="#333",yc="#666",SM="#e6e8eb",li=(n,e=1)=>n.toLocaleString("es-ES",{minimumFractionDigits:e,maximumFractionDigits:e}),Rs=[[.87,.93,.99],[.62,.78,.97],[.32,.61,.93],[.14,.44,.8],[.06,.29,.59],[.04,.2,.43]];function Fu(n){let e=Math.min(1,Math.max(0,n))*(Rs.length-1),t=Math.min(Rs.length-2,Math.floor(e)),i=e-t;return Rs[t].map((s,r)=>s+(Rs[t+1][r]-s)*i)}var Uu=n=>`rgb(${n.map(e=>Math.round(e*255)).join(",")})`,hm=`linear-gradient(90deg,${Rs.map(Uu).join(",")})`;function La(n,e,t){let i=n.u[e],s=n.X.length,r=[];for(let a=0;a<=n.nz;a++){let o=0;for(let l=0;l<s;l++)o=Math.max(o,-i[2*(a*s+l)+t]);r.push(o)}return r}var EM=n=>{let e=10**Math.floor(Math.log10(n)),t=n/e;return(t<=1?1:t<=2?2:t<=2.5?2.5:t<=5?5:10)*e};function Bu(n,e){let t=Math.max(280,n.clientWidth||520),i=232,s=40,r=14,a=16,o=46,l=[e.sin&&{n:e.nombreSin,v:e.sin,c:bM},{n:e.nombreCon,v:e.con,c:vM}].filter(Boolean),c=Math.max(e.lim,...l.flatMap(T=>T.v))*1.12,d=EM(c/4),p=Math.ceil(c/d)*d,f=d<1?d<.1?2:1:d%1?1:0,x=T=>s+(t-s-r)*T/e.luz,_=T=>a+(i-a-o)*T/p,v=T=>e.luz*T/(e.con.length-1),g="";for(let T=0;T<=p+1e-9;T+=d)g+=`<line x1="${s}" x2="${t-r}" y1="${_(T)}" y2="${_(T)}" stroke="${SM}"/><text x="${s-6}" y="${_(T)+4}" text-anchor="end">${li(T,f)}</text>`;let m=e.luz>2200?1e3:500;for(let T=0;T<=e.luz;T+=m)g+=`<text x="${x(T)}" y="${i-o+16}" text-anchor="middle">${li(T,0)}</text>`;for(let T of e.marcas)g+=T.tipo==="cartela"?`<rect x="${x(T.z)-5}" y="${a-9}" width="10" height="9" fill="${Ou}"/>`:`<path d="M${x(T.z)} ${a-9}v9" stroke="${Ou}" stroke-width="3"/>`;for(let T of l){let P=T.v.map((y,S)=>`${x(v(S)).toFixed(1)},${_(y).toFixed(1)}`);g+=`<polygon points="${s},${_(0)} ${P.join(" ")} ${t-r},${_(0)}" fill="${T.c}" opacity=".1"/><polyline points="${P.join(" ")}" fill="none" stroke="${T.c}" stroke-width="2" stroke-linejoin="round"/>`}g+=`<line x1="${s}" x2="${t-r}" y1="${_(e.lim)}" y2="${_(e.lim)}" stroke="${yc}" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${t-r}" y="${_(e.lim)+14}" text-anchor="end" class="gl-lim">Admisible ${li(e.lim)} mm</text>`,g+=`<text x="${(s+t-r)/2}" y="${i-o+34}" text-anchor="middle">Posici\xF3n a lo largo del caj\xF3n (mm)</text><g class="gl-cruz" visibility="hidden"><line y1="${a}" y2="${i-o}" stroke="${yc}"/>${l.map(T=>`<circle r="4.5" fill="${T.c}" stroke="#fff" stroke-width="2"/>`).join("")}</g>`,n.innerHTML=`<h3>${e.titulo}</h3><div class="gl-ley">${l.map(T=>`<span><i style="background:${T.c}"></i>${T.n}: <b>${li(Math.max(...T.v))} mm</b></span>`).join("")}${e.leyenda||""}</div><svg viewBox="0 0 ${t} ${i}" width="100%" role="img" aria-label="${e.titulo}">${g}</svg>`;let M=n.querySelector("svg"),C=M.querySelector(".gl-cruz"),E=e.tip;M.addEventListener("pointermove",T=>{let P=M.getBoundingClientRect(),y=Math.min(e.con.length-1,Math.max(0,Math.round(((T.clientX-P.left)*t/P.width-s)/(t-s-r)*(e.con.length-1))));C.setAttribute("visibility","visible"),C.querySelector("line").setAttribute("x1",x(v(y))),C.querySelector("line").setAttribute("x2",x(v(y))),C.querySelectorAll("circle").forEach((S,L)=>{S.setAttribute("cx",x(v(y))),S.setAttribute("cy",_(l[L].v[y]))}),E.textContent=`A ${li(v(y),0)} mm \xB7 `+l.map(S=>`${S.n}: ${li(S.v[y],2)} mm`).join(" \xB7 "),E.style.display="block",E.style.left=Math.min(T.clientX+14,innerWidth-260)+"px",E.style.top=T.clientY+14+"px"}),M.addEventListener("pointerleave",()=>{C.setAttribute("visibility","hidden"),E.style.display="none"})}function um(n,e){n.innerHTML="<h3>Cu\xE1nto se aprovecha cada l\xEDmite</h3>"+e.map(t=>{let i=t.valor/t.max*100,s=i>100.05;return`<div class="uso" title="${li(t.valor,t.d)} de ${li(t.max,t.d)} ${t.unidad}"><span>${t.nombre}</span><div class="uso-p"><i style="width:${Math.min(100,Math.max(i,.6))}%;${s?`background:${MM}`:""}"></i></div><b>${s?"\u2718 ":""}${li(i,0)} %</b></div>`}).join("")}function zu(n,e,t,i){let s=n.clientWidth;if(!s)return;let r=Math.round(s*.92),a=window.devicePixelRatio||1,o=T=>Math.hypot(t[3*T],t[3*T+1]),l=0;for(let T of e.celdas)for(let P of T.n)l=Math.max(l,o(P));let c=[1,2,5,10,20,50,100,200].filter(T=>T*l<=34).pop()||1;n.style.height=r+"px",n.width=s*a,n.height=r*a;let d=n.getContext("2d");d.scale(a,a);let p=e.x0||0,f=Math.min((s-24)/(p+e.P+e.e+50),(r-92)/(e.H+44)),x=(s-f*(p+e.P+e.e+40))/2+f*(40+p),_=T=>x+f*T,v=T=>34+f*(e.H+6-T),g=(T,P)=>{d.beginPath(),T.forEach((y,S)=>d[S?"lineTo":"moveTo"](_(e.X[y]+P*t[3*y]),v(e.Y[y]+P*t[3*y+1]))),d.closePath(),d.fill(),d.stroke()};d.lineWidth=.7,d.fillStyle=d.strokeStyle="#e3e5e8";for(let T of e.celdas)g(T.n,0);for(let T of e.celdas)d.fillStyle=d.strokeStyle=T.c===1?"#b07a2a":T.c===2?"#1d1d1d":Uu(Fu(l?T.n.reduce((P,y)=>P+o(y),0)/4/l:0)),g(T.n,c);d.fillStyle=Ou,d.font='600 13px "Open Sans",sans-serif',d.fillText(i,10,19),d.textAlign="right",d.font='12px "Open Sans",sans-serif',d.fillStyle=yc,d.fillText(`dibujada \xD7${c}`,s-10,19);let m=Math.min(160,s-150),M=(s-m)/2,C=r-30,E=d.createLinearGradient(M,0,M+m,0);Rs.forEach((T,P)=>E.addColorStop(P/(Rs.length-1),Uu(T))),d.fillStyle=E,d.fillRect(M,C,m,8),d.fillStyle=yc,d.fillText("0",M-6,C+9),d.textAlign="left",d.fillText(`${li(l,l<1?2:1)} mm`,M+m+6,C+9),d.textAlign="left",d.fillText("\u2190 vivienda",10,r-8),d.textAlign="right",d.fillText("calle \u2192",s-10,r-8)}var Ue={WebGLRenderer:hc,Scene:Hr,PerspectiveCamera:fn,HemisphereLight:fa,DirectionalLight:ga,Group:bi,MeshStandardMaterial:ha,MeshBasicMaterial:cr,LineBasicMaterial:hr,DoubleSide:zn,Raycaster:xa,Vector2:Me,Vector3:q,Shape:ys,Path:_s,ExtrudeGeometry:oa,ShapeGeometry:ca,Mesh:Bn,LineSegments:qr,EdgesGeometry:Qr,BoxGeometry:Gi,BufferGeometry:mn,Line:xs,LineLoop:Xr,Box3:ii,MathUtils:wa,Plane:dn,Color:ft,CylinderGeometry:ur,ConeGeometry:Kr,BufferAttribute:Fn},ku={EPS:{color:15001578,roughness:.92,metalness:0},OSB:{color:13214247,roughness:.8,metalness:0},ACERO:{color:11121597,roughness:.35,metalness:.6},ACUSTICA:{color:6111287,roughness:.7,metalness:0},NEOPOR:{color:10988980,roughness:.95,metalness:0},PYL:{color:16777215,roughness:.95,metalness:0,transparent:!0,opacity:.55},MURO:{color:11902854,roughness:1,metalness:0,transparent:!0,opacity:.3,depthWrite:!1},FORJADO:{color:10133670,roughness:1,metalness:0,transparent:!0,opacity:.28,depthWrite:!1},MARCO:{color:5988712,roughness:.5,metalness:.2},VIDRIO:{color:10474479,roughness:.05,metalness:0,transparent:!0,opacity:.28,depthWrite:!1},LAMA:{color:14014941,roughness:.5,metalness:.25},LAMA_KO:{color:15037299,roughness:.5,metalness:.1},CARTELA:{color:14246443,roughness:.45,metalness:.35},CINTA:{color:1668818,roughness:.4,metalness:.4},TACO:{color:8226189,roughness:.95,metalness:0,transparent:!0,opacity:.22,depthWrite:!1},GUIA:{color:9080983,roughness:.4,metalness:.5}},AM={EPS:"EPS",OSB:"Tablero OSB",ACERO:"Acero galvanizado 0,5 mm",ACUSTICA:"L\xE1mina ac\xFAstica de alta densidad",NEOPOR:"EPS grafitado (recrecido)",PYL:"Placa de yeso laminado (obra, solo c\xE1lculo)",MURO:"Muro (referencia, solo 3D)",FORJADO:"Forjado (referencia, solo 3D)",MARCO:"Carpinter\xEDa",VIDRIO:"Vidrio",LAMA:"Persiana",LAMA_KO:"Persiana",GUIA:"Gu\xEDa"},vc={e:15,canto:40};function dm(n,e){let{cx:t,cy:i,r:s}=n.rollo,{P:r,L:a,H:o}=n,l=o+(n.rec&&n.rec.sup||0),c=Math.min(o-vc.canto,i+s-2),d=Math.asin(Math.max(0,Math.min(1,(c-i)/s))),p=[[e,0],[a,0]];for(let f=0;f<=40;f++){let x=Math.PI+(d-Math.PI)*f/40;p.push([t+s*Math.cos(x),i+s*Math.sin(x)])}return{yb:c,pts:[...p,[r-1,c],...l>o?[[r-1,l],[e,l]]:[[r-1,o-1],[r-26,o-1],[r-26,o],[e,o]]]}}var TM=(n,e)=>fm(n.map(([t,i])=>[-i,t]),-e).map(([t,i])=>[i,-t]);function fm(n,e){let t=[];return n.forEach((i,s)=>{let r=n[(s+1)%n.length],a=i[0]>=e,o=r[0]>=e;a&&t.push(i),a!==o&&t.push([e,i[1]+(r[1]-i[1])*(e-i[0])/(r[0]-i[0])])}),t}var bc=class{constructor(e,t){this.el=e,this.tip=t,this.renderer=new Ue.WebGLRenderer({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setClearColor(16251130),this.renderer.localClippingEnabled=!0,this.plano=new Ue.Plane(new Ue.Vector3(0,0,1),0),e.appendChild(this.renderer.domElement),this.etq=new gc,this.etq.domElement.className="etiquetas3d",e.appendChild(this.etq.domElement),this.scene=new Ue.Scene,this.camera=new Ue.PerspectiveCamera(32,1,1,1e5),this.controls=new pc(this.camera,this.etq.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.scene.add(new Ue.HemisphereLight(16777215,9080726,1.6));let i=new Ue.DirectionalLight(16777215,1.6);i.position.set(-1500,2500,1800),this.scene.add(i);let s=new Ue.DirectionalLight(16777215,.5);s.position.set(1500,800,-2e3),this.scene.add(s),this.grupo=new Ue.Group,this.scene.add(this.grupo),this.mats=Object.fromEntries(Object.entries(ku).map(([a,o])=>[a,new Ue.MeshStandardMaterial({...o,side:Ue.DoubleSide,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})])),this.matArista=new Ue.LineBasicMaterial({color:4079166,transparent:!0,opacity:.55}),this.matCorteBorde=new Ue.LineBasicMaterial({color:1118481}),this.matsCorte=Object.fromEntries(Object.entries(ku).map(([a,o])=>[a,new Ue.MeshBasicMaterial({color:new Ue.Color(o.color).multiplyScalar(a==="EPS"||a==="NEOPOR"?.86:.9),side:Ue.DoubleSide,transparent:!!o.transparent,opacity:o.opacity??1})])),this.matCota=new Ue.LineBasicMaterial({color:1668818}),this.ray=new Ue.Raycaster,this.ptr=new Ue.Vector2,this.etq.domElement.addEventListener("pointermove",a=>this.hover(a)),this.etq.domElement.addEventListener("pointerleave",()=>{this.tip&&(this.tip.style.display="none")}),new ResizeObserver(()=>this.redimensionar()).observe(e),this.redimensionar();let r=a=>{this.animar(a),this.controls.update(),this.renderer.render(this.scene,this.camera),this.etq.render(this.scene,this.camera),this._raf=requestAnimationFrame(r)};r(0)}redimensionar(){let e=this.el.clientWidth,t=this.el.clientHeight||400;this.renderer.setSize(e,t),this.etq.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}limpiar(){this.sim=null,this.grupo.traverse(e=>{e.geometry&&e.geometry.dispose(),e.element&&e.element.remove()}),this.grupo.clear()}extruir(e,t,i,s,r,a){let o=a?e:tn(e,.6),l=new Ue.Shape(o.map(([p,f])=>new Ue.Vector2(p,f))),c=new Ue.ExtrudeGeometry(l,{depth:i-t,bevelEnabled:!1,curveSegments:1});c.translate(0,0,t);let d=new Ue.Mesh(c,this.mats[s]);if(d.userData={info:r,mat:s,cajon:!0},this.grupo.add(d),!["MURO","FORJADO","PYL","TACO"].includes(s)){let p=new Ue.LineSegments(new Ue.EdgesGeometry(c,25),this.matArista);p.userData={arista:d},this.grupo.add(p)}return d}caraCorte(e,t,i,s,r=[],a){let o=(a?e:tn(e,.4)).map(([f,x])=>new Ue.Vector2(f,x)),l=new Ue.Shape(o),c=new Ue.ShapeGeometry(l);c.translate(0,0,t);let d=new Ue.Mesh(c,this.matsCorte[i]);d.userData={info:"Secci\xF3n \xB7 "+s,mat:i},this.grupo.add(d);let p=new Ue.BufferGeometry().setFromPoints(o.map(f=>new Ue.Vector3(f.x,f.y,t-.2)));this.grupo.add(new Ue.LineLoop(p,this.matCorteBorde));for(let f of r){let x=new Ue.BufferGeometry().setFromPoints(tn(f,.4).map(([_,v])=>new Ue.Vector3(_,v,t-.2)));this.grupo.add(new Ue.LineLoop(x,this.matCorteBorde))}}caja(e,t,i,s,r,a,o,l){let c=new Ue.BoxGeometry(s-e,r-t,a-i);c.translate((e+s)/2,(t+r)/2,(i+a)/2);let d=new Ue.Mesh(c,this.mats[o]);return d.userData={info:l,mat:o,cajon:o==="PYL"},this.grupo.add(d),d}etiqueta(e,t,i,s,r=""){let a=document.createElement("div");a.className="etq3d "+r,a.textContent=e;let o=new mc(a);return o.position.set(t,i,s),this.grupo.add(o),o}cota(e,t,i,s=[0,0,0]){let r=new Ue.BufferGeometry().setFromPoints([new Ue.Vector3(...e),new Ue.Vector3(...t)]);this.grupo.add(new Ue.Line(r,this.matCota));for(let o of[e,t]){let l=new Ue.BufferGeometry().setFromPoints([new Ue.Vector3(o[0]-12,o[1],o[2]),new Ue.Vector3(o[0]+12,o[1],o[2])]);this.grupo.add(new Ue.Line(l,this.matCota))}let a=e.map((o,l)=>(o+t[l])/2+s[l]);this.etiqueta(i,...a,"cota")}construir(e,t,i){this.limpiar();let s=t.ancho+t.apoyoIzq+t.apoyoDer,r=t.testero,a=-s/2,o=s/2,l=!!i.corte,c=l?Math.min(o-r-1,Math.max(a+r+1,a+s*i.posCorte)):a-1;this.plano.constant=-c,this.zc=l?c:-1/0;let d=l?[this.plano]:[];for(let X of[...Object.values(this.mats),this.matArista])X.clippingPlanes=d,X.needsUpdate=!0;this.mats.PYL.opacity=i.fijaciones?.2:ku.PYL.opacity,this.mats.NEOPOR.transparent=!!i.fijaciones,this.mats.NEOPOR.opacity=i.fijaciones?.3:1,this.mats.NEOPOR.depthWrite=!i.fijaciones;let p=i.fijaciones,f=X=>a+r/2+X,x=p?p.cartelas.map(X=>[f(X)-70,f(X)+70]):[],_=p?dm(e,p.tapa):null;for(let X of e.piezas){let Y=Ja.includes(X.id),ue=Y?a+r:a,Q=Y?o-r:o,se=`${X.nombre} \xB7 ${AM[X.material]}`,ce=tn(X.contorno,.6),Ie=ce.map(Ve=>Ve[0]),De=ce.map(Ve=>Ve[1]),oe=Math.min(...Ie),Ee=Math.max(...Ie),we=Math.min(...De),Fe=Math.max(...De),me=X.recrecido&&X.recrecido!=="sup",Pe=x.length&&!me&&oe<e.L-1,ut=x.length&&!me&&Ee>e.L+15&&Fe>_.yb&&X.material!=="ACERO",Be=(Ve,Ze,le,ve)=>{this.extruir(Ve,Ze,le,X.material,se,ve).userData.sim=!0};if(!Pe&&!ut)Be(X.contorno,ue,Q);else{let Ve=Pe?Ee>e.L+15?fm(ce,e.L):null:ce,Ze=ut&&!Pe&&we<_.yb-1?TM(ce,_.yb):Pe||ut?null:ce,le=vc.e,ve=[],ge=ue;for(let[ye,ie]of x)ve.push([X.contorno,ge,ye,!1],[Ze,ye,ye+le,!0],[Ve,ye+le,ie-le,!0],[Ze,ie-le,ie,!0]),ge=ie;ve.push([X.contorno,ge,Q,!1]);for(let[ye,ie,Je,ze]of ve)!ye||Je<=ie||(Be(ye,ie,Je,ze),l&&c>=ie&&c<Je&&this.caraCorte(ye,c,X.material,X.nombre,ze?[]:X.islas,ze));continue}l&&this.caraCorte(X.contorno,c,X.material,X.nombre,X.islas)}let{lado:v,e:g}=en,m=e.P,M=`\xC1ngulo de refuerzo ${v} \xD7 ${v} \xB7 Acero galvanizado ${g} mm (arista vertical)`;this.caja(m,0,a,m+g,e.H,a+v,"ACERO",M),this.caja(m-v,0,a-g,m+g,e.H,a,"ACERO",M),this.caja(m,0,o-v,m+g,e.H,o,"ACERO",M),this.caja(m-v,0,o,m+g,e.H,o+g,"ACERO",M),this.extruir(e.testero,a,a+r,"OSB",`Testero izquierdo \xB7 OSB ${r} mm`),this.extruir(e.testero,o-r,o,"OSB",`Testero derecho \xB7 OSB ${r} mm`);let C=e.envolvente||{x0:0,x1:e.P,y1:e.H},E=C.y1,T=i.placa,P=T?T.espesorTotal:0;if(T)for(let X=0;X<T.capas;X++)this.caja(C.x0-(X+1)*T.espesor,0,a,C.x0-X*T.espesor,E,o,"PYL",`Placa de yeso ${X+1}/${T.capas}: ${T.espesor} mm ${T.tipo==="acustica"?"ac\xFAstica alta densidad":"est\xE1ndar"} (obra, solo c\xE1lculo)`);this.tPyl=P-C.x0;let y=i.obra||{},S=!!i.muro,L=y.muro>0?y.muro:300,N=y.holgura>=0?y.holgura:20,V=y.canto>0?y.canto:250,W=E+N;if(S){let X=i.ventana,Y=X&&X.on?X.alto:320,ue=220,Q=-this.tPyl||0,se=Q+L,ce=`Muro ${L} mm`;this.caja(Q,-Y,a-ue,se,0,a+t.apoyoIzq,"MURO",`Jamba izquierda \xB7 ${ce}`),this.caja(Q,-Y,o-t.apoyoDer,se,0,o+ue,"MURO",`Jamba derecha \xB7 ${ce}`),this.caja(Q,0,a-ue,se,W,a,"MURO",`${ce} \xB7 lateral izquierdo`),this.caja(Q,0,o,se,W,o+ue,"MURO",`${ce} \xB7 lateral derecho`),this.caja(Q-350,W,a-ue,se,W+V,o+ue,"FORJADO",`Forjado \xB7 canto ${V} mm, a ${N} mm sobre el caj\xF3n`),X&&X.on&&this.caja(Q,-Y-150,a-ue,se,-Y,o+ue,"MURO",`Antepecho \xB7 ${ce}`)}p&&this.fijaciones(e,p,f,W,l?c:null,L-this.tPyl),this.infoVentana=i.ventana&&i.ventana.on?this.ventana(e,t,i.ventana,a,o,r):null;let Z=C.x0-30,k=(S?W+V:E)+45;this.cota([Z,k,a+t.apoyoIzq],[Z,k,o-t.apoyoDer],`Hueco ${t.ancho}`),this.cota([Z,k+70,a],[Z,k+70,o],`Longitud ${s}`),t.apoyoIzq>0&&this.cota([Z,k,a],[Z,k,a+t.apoyoIzq],`Apoyo izq. ${t.apoyoIzq}`,[0,28,0]),t.apoyoDer>0&&this.cota([Z,k,o-t.apoyoDer],[Z,k,o],`Apoyo der. ${t.apoyoDer}`,[0,28,0]);let J=l?(c+o)/2:0;this.etiqueta("INTERIOR",C.x0-40,E/2,J,"lado int"),this.etiqueta("EXTERIOR",C.x1+40,E/2,J,"lado ext"),l&&this.etiqueta(`Secci\xF3n \xB7 \xD8 c\xE1mara ${e.rollo.D} mm`,e.rollo.cx,e.rollo.cy,c-1,"diam"),this.lt=s,this.sec=e,(!this._encuadrado||i.reencuadrar)&&(this.encuadrar(),this._encuadrado=!0)}fijaciones(e,t,i,s,r,a){let o=e.L,l=e.H+(e.rec&&e.rec.sup||0),c=t.espesor,d=55-c,p=t.tapa,f=Math.max(0,s-l-20),x=s,_=`Cartela \xB7 acero ${c} mm con doble pliegue`,v=(...E)=>{let T=this.caja(...E);return T.userData.fija=!0,T};for(let E of t.cartelas){let T=i(E),P=[[o-c,f,T-55,o,x,T+55,"CARTELA",_],[p,f,T-55,o-c,x,T-d,"CARTELA",_],[p,f,T+d,o-c,x,T+55,"CARTELA",_],[p,x-2*c,T-d,o-c,x,T+d,"CARTELA",`${_} \xB7 contra el forjado`],[p,f,T-d,o-c,f+2*c,T+d,"CARTELA",`${_} \xB7 a la carpinter\xEDa`],[p,f+2*c,T-d,o-c,x-2*c,T+d,"TACO","Taco en T de EPS grafitado \xB7 relleno"],[0,0,T-70,p,l,T+70,"TACO",`Taco en T de EPS grafitado \xB7 cabeza de ${p} mm`]];for(let L of P)v(...L),r!==null&&r>L[2]&&r<L[5]&&this.caraCorte([[L[0],L[1]],[L[3],L[1]],[L[3],L[4]],[L[0],L[4]]],r,L[6],L[7],[],!0);let y="Escuadra de OSB 15 mm, atornillada a la cartela \xB7 su brazo va calzado contra el forjado",S=dm(e,p).pts;for(let L of[T-70,T+55])this.extruir(S,L,L+vc.e,"OSB",y,!0).userData.fija=!0,r!==null&&r>L&&r<L+vc.e&&this.caraCorte(S,r,"OSB",y,[],!0);for(let L of[-1,1]){let N=new Ue.CylinderGeometry(5,5,125,16),V=new Ue.CylinderGeometry(9.5,9.5,8,6),W=(o+c+p)/2-c,Z=T+L*35;N.translate(W,x+41,Z),V.translate(W,x-2*c-5,Z);for(let k of[N,V]){let J=new Ue.Mesh(k,this.mats.ACERO);J.userData={info:"Anclaje M10 al forjado",mat:"ACERO",fija:!0},this.grupo.add(J)}}}let g="Cinta met\xE1lica de la T al forjado \xB7 sujeta el peso",m=e.P,M=a-m>=30,C=(E,T,P,y)=>{let S=new Ue.CylinderGeometry(6,6,4,6);y&&S.rotateZ(Math.PI/2),S.translate(E,T,P);let L=new Ue.Mesh(S,this.mats.ACERO);L.userData={info:"Fijaci\xF3n de la cinta al forjado",mat:"ACERO",fija:!0},this.grupo.add(L)};for(let E of t.cintas){let T=i(E),P=T-12,y=T+12;v(-1.5,-1.5,P,24,0,y,"CINTA",g),v(-1.5,0,P,0,s,y,"CINTA",g),v(-55,s-1.5,P,0,s,y,"CINTA",g),C(-32,s-3.5,T)}for(let E of t.cintasExt||[]){let T=i(E),P=T-12,y=T+12,S=Math.min(55,a-m);v(m-24,-1.5,P,m+1.5,0,y,"CINTA",g),v(m,0,P,m+1.5,s,y,"CINTA",g),M?(v(m,s-1.5,P,m+S,s,y,"CINTA",g),C(m+S-15,s-3.5,T)):(v(Math.min(m,a),s-1.5,P,Math.max(m,a)+1.5,s,y,"CINTA",g),v(a,s,P,a+1.5,s+70,y,"CINTA",g),C(a+3.5,s+45,T,!0))}}simular(e){if(this.sim){for(let P of this.sim.propios)this.grupo.remove(P),P.geometry.dispose();this.sim=null}for(let P of this.grupo.children){let y=P.userData.arista?P.userData.arista.userData:P.userData;y.oculto&&(P.visible=!0,P.userData.arista||(y.quitar=!0))}for(let P of this.grupo.children)P.userData.quitar&&(delete P.userData.quitar,delete P.userData.oculto);if(!e)return null;for(let P of this.grupo.children){let y=P.userData.arista?P.userData.arista.userData:P.userData;(y.sim||["PYL","MARCO","VIDRIO","LAMA","LAMA_KO","GUIA","TACO"].includes(y.mat)||y.mat==="ACERO"&&!y.fija||e.sin&&y.fija&&/cinta/i.test(y.info)===(e.caso==="peso"))&&(P.visible=!1,P.userData.arista||(y.oculto=!0))}let t=e.campo,i=t.X.length,s=t.u[e.sin?e.caso+"Sin":e.caso],r=new Float32Array(3*i*(t.nz+1)),a=new Float32Array(r.length),o=[],l=-this.lt/2+e.testero/2,c=0;for(let P=0;P<i*(t.nz+1);P++)c=Math.max(c,Math.hypot(s[2*P],s[2*P+1]));for(let P=0;P<=t.nz;P++)for(let y=0;y<i;y++){let S=P*i+y,L=new Ue.Color().setRGB(...Fu(c?Math.hypot(s[2*S],s[2*S+1])/c:0),"srgb");r.set([t.X[y],t.Y[y],l+t.luz*P/t.nz],3*S),a.set([L.r,L.g,L.b],3*S)}for(let P=0;P<t.nz;P++)for(let[y,S]of t.seg){let L=P*i+y,N=P*i+S;o.push(L,N,N+i,L,N+i,L+i)}let d=new Ue.BufferGeometry;d.setAttribute("position",new Ue.BufferAttribute(r.slice(),3)),d.setAttribute("color",new Ue.BufferAttribute(a,3)),d.setIndex(o),this.matSim||(this.matSim=new Ue.MeshStandardMaterial({vertexColors:!0,roughness:.75,metalness:0,side:Ue.DoubleSide,flatShading:!0}));let p=new Ue.Mesh(d,this.matSim);p.userData={info:"Caj\xF3n deformado",mat:"EPS"},p.frustumCulled=!1;let f=[],x=new Ue.CylinderGeometry(3.5,3.5,60,10),_=new Ue.ConeGeometry(10,24,14);x.translate(0,54,0),_.translate(0,12,0);let v=this.matFlecha||(this.matFlecha=new Ue.MeshStandardMaterial({color:4079166,roughness:.6})),g=this.sec.envolvente,m=g?g.x1:this.sec.P,M=g?g.y1:this.sec.H,C=Math.max(3,Math.round(t.luz/450));for(let P=0;P<C;P++)for(let y of e.caso==="viento"?[.25,.75]:[0])for(let S of[x,_]){let L=new Ue.Mesh(S.clone(),v);L.userData={info:e.caso==="viento"?"Viento":"Peso",mat:"EPS"};let N=l+t.luz*(P+.5)/C;e.caso==="viento"?(L.rotation.z=-Math.PI/2,L.position.set(m+45,M*y,N)):L.position.set(m/2,-115,N),L.userData.x=L.position.x,L.userData.y=L.position.y,f.push(L)}let E=[p,...f];for(let P of E)this.grupo.add(P);let T=[1,2,5,10,20,50,100,200,500].filter(P=>P*c<=60).pop()||1;return this.sim={propios:E,flechas:f,malla:p,base:r,u:s,escala:T,caso:e.caso,quieto:window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,pintado:!1},{max:c,escala:T}}animar(e){let t=this.sim;if(!t||t.quieto&&t.pintado)return;let i=t.quieto?1:.5-.5*Math.cos((e||0)/1e3*(t.caso==="viento"?2.4:1.6)),s=t.malla.geometry.attributes.position,r=i*t.escala;for(let a=0;a<s.count;a++)s.array[3*a]=t.base[3*a]+r*t.u[2*a],s.array[3*a+1]=t.base[3*a+1]+r*t.u[2*a+1];s.needsUpdate=!0,t.pintado=!0;for(let a of t.flechas)t.caso==="viento"?a.position.x=a.userData.x+30*(1-i):a.position.y=a.userData.y+30*(1-i)}ventana(e,t,i,s,r,a){let o=i.alto,l=s+t.apoyoIzq,c=r-t.apoyoDer,d=60,p=e.a,f=e.a-Math.min(70,e.a+(this.tPyl||0)),x=(f+p)/2,_=[[f,-d,l,p,0,c,"Carpinter\xEDa \xB7 travesa\xF1o superior"],[f,-o,l,p,-o+d,c,"Carpinter\xEDa \xB7 travesa\xF1o inferior"],[f,-o+d,l,p,-d,l+d,"Carpinter\xEDa \xB7 montante"],[f,-o+d,c-d,p,-d,c,"Carpinter\xEDa \xB7 montante"]],v=c-l>1300,g=(l+c)/2;v&&_.push([f,-o+d,g-40,p,-d,g+40,"Carpinter\xEDa \xB7 montante central"]);for(let[me,Pe,ut,Be,Ve,Ze,le]of _)this.caja(me,Pe,ut,Be,Ve,Ze,"MARCO",`${le} (referencia, solo 3D)`).userData.cajon=!0;let m=v?[[l+d,g-40],[g+40,c-d]]:[[l+d,c-d]];for(let[me,Pe]of m)this.caja(x-12,-o+d,me,x+12,-d,Pe,"VIDRIO","Acristalamiento (referencia, solo 3D)");let{D:M,lama:C}=_c(i),E=C.espesor,T=e.b-4-11;this.caja(T-11,-o,l,T+11,0,l+30,"GUIA","Gu\xEDa de persiana (referencia)"),this.caja(T-11,-o,c-30,T+11,0,c,"GUIA","Gu\xEDa de persiana (referencia)");let P=o*i.cierre,y=l+12,S=c-12;for(let me=0;me>-P+.5;me-=C.alto){let Pe=Math.max(-P,me-C.alto+1.5);this.caja(T-E/2,Pe,y,T+E/2,me,S,"LAMA",`Persiana \xB7 lama ${C.nombre} (referencia)`)}let{cx:L,cy:N,r:V}=e.rollo,W=M/2,Z=W<=V,k=r-s-2*a-10,J=new Ue.CylinderGeometry(Math.min(W,V+15),Math.min(W,V+15),k,48);J.rotateX(Math.PI/2),J.translate(L,N,(s+r)/2);let X=new Ue.Mesh(J,this.mats[Z?"LAMA":"LAMA_KO"]);X.userData={info:`Persiana enrollada \xB7 \xD8 estimado ${Math.round(M)} mm${Z?"":" \xB7 NO CABE en la c\xE1mara \xD8 "+Math.round(2*V)}`,mat:"LAMA"},this.grupo.add(X);let Y=Math.min(W,V),ue=T-L,Q=-N,se=Math.hypot(ue,Q),ce=Math.atan2(Q,ue),Ie=Math.acos(Math.min(1,Y/se)),De=[ce+Ie,ce-Ie].map(me=>[L+Y*Math.cos(me),N+Y*Math.sin(me)]).sort((me,Pe)=>Pe[0]-me[0])[0],oe=Math.hypot(De[0]-T,De[1]),Ee=Math.atan2(De[1],De[0]-T),we=new Ue.BoxGeometry(oe,E,S-y);we.rotateZ(Ee),we.translate((T+De[0])/2,De[1]/2,(y+S)/2);let Fe=new Ue.Mesh(we,this.mats.LAMA);return Fe.userData={info:"Persiana \xB7 pa\xF1o hasta el rollo (referencia)",mat:"LAMA"},this.grupo.add(Fe),{D:M,cabe:Z}}encuadrar(){let e=new Ue.Box3;this.grupo.children.forEach(a=>{a.isMesh&&a.userData.cajon&&e.expandByObject(a)});let t=e.getCenter(new Ue.Vector3),s=e.getSize(new Ue.Vector3).length()/2/Math.sin(Ue.MathUtils.degToRad(this.camera.fov/2))*.78,r=new Ue.Vector3(-.9,.62,-1.05).normalize();this.camera.position.copy(t).addScaledVector(r,s),this.camera.near=s/100,this.camera.far=s*20,this.camera.updateProjectionMatrix(),this.controls.target.copy(t),this.controls.update()}encuadrarCorte(){if(!this.sec||!Number.isFinite(this.zc))return this.encuadrar();let e=this.sec.envolvente||{x0:0,x1:this.sec.P,y1:this.sec.H},t=new Ue.Vector3((e.x0+e.x1)/2,e.y1/2,this.zc),i=Math.max(e.x1-e.x0,e.y1)*5.2;this.camera.position.copy(t).addScaledVector(new Ue.Vector3(-.42,.32,-1).normalize(),i),this.camera.near=i/100,this.camera.far=i*40,this.camera.updateProjectionMatrix(),this.controls.target.copy(t),this.controls.update()}hover(e){if(!this.tip)return;let t=this.etq.domElement.getBoundingClientRect();this.ptr.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.ray.setFromCamera(this.ptr,this.camera);let i=this.ray.intersectObjects(this.grupo.children.filter(s=>s.isMesh),!1).find(s=>s.object.visible&&s.point.z>=this.zc-.5);i&&i.object.userData.info?(this.tip.textContent=i.object.userData.info,this.tip.style.display="block",this.tip.style.left=e.clientX+14+"px",this.tip.style.top=e.clientY+12+"px"):this.tip.style.display="none"}captura(){return this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png")}};var pm=`// Motor de c\xE1lculo de la flecha del caj\xF3n t\xFAnel (unidades internas: N, mm, MPa).
// Motor de c\xE1lculo de la flecha del caj\xF3n t\xFAnel (unidades internas: N, mm, MPa).
// Secci\xF3n 2D en elementos finitos \xD7 serie de senos a lo largo del caj\xF3n (m\xE9todo semianal\xEDtico).
// Los testeros sujetan la secci\xF3n en su plano en los dos extremos; todas las piezas trabajan pegadas.
// x = 0 es la cara de la vivienda, x = P la de la calle; y = 0 es la cara inferior.
(function (g) {
  const FORMATOS = {
    estandar: { ext: 15, sup: 22, tapa: 40, P: [180, 280], L: [20, 100], H: [200, 280] },
    grande: { ext: 27, sup: 33, tapa: 60, P: [280, 380], L: [20, 100], H: [280, 380] },
  };
  const VACIO = 0, EPS = 1, OSB = 2, ANGULO = 3, PERFIL_T = 4, REVOCO = 5, PIE = 6;
  const NU_REV = 0.2, E_ACERO = 210000, E_OSB = 3500;
  const RHO = { EPS: 32, OSB: 600, ACERO: 7850, REVOCO: 1800 };
  // El dibujo reserva 1 mm para el perfil T; la chapa real es de 0,5 mm.
  const CHAPA_T = 0.5;

  function geometria({ P, L, H, grande, revoco, lamina = 0, rec = {} }) {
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
    return { P, L, H, rs, ri, re, eRev: revoco ? revoco.e : 0, r, S, cy, a, b, M, mat, D: 2 * r };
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
    const nx = xs.length - 1, ny = ys.length - 1, celdas = [], id = new Int32Array((nx + 1) * (ny + 1)).fill(-1);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const hx = xs[i + 1] - xs[i], hy = ys[j + 1] - ys[j], mx = Math.ceil(hx / 0.25), my = Math.ceil(hy / 0.25), f = [0, 0, 0, 0, 0, 0, 0];
      for (let q = 0; q < my; q++) for (let p = 0; p < mx; p++) f[geo.mat(xs[i] + hx * (p + .5) / mx, ys[j] + hy * (q + .5) / my)]++;
      for (let k = 0; k < 7; k++) f[k] /= mx * my;
      f[PERFIL_T] *= CHAPA_T; f[ANGULO] += f[PIE] * (geo.pie || 0);   // pie: acero equivalente de un perfil hueco
      if (f[EPS] + f[OSB] + f[ANGULO] + f[PERFIL_T] + f[REVOCO] < 0.02) continue;
      const n = [j * (nx + 1) + i, j * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i];
      n.forEach(k => { id[k] = 1; });
      celdas.push({ n, hx, hy, eps: f[EPS], osb: f[OSB], acero: f[ANGULO] + f[PERFIL_T], revoco: f[REVOCO] });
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
    return { X, Y, celdas, barras, nn: X.length, Erev: 0 };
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
      if (c.revoco) { const K3 = Ke(c.hx, c.hy, NU_REV); for (let p = 0; p < 12; p++) for (let q = 0; q < 12; q++) sumar(M, 3 * c.n[p / 3 | 0] + p % 3, 3 * c.n[q / 3 | 0] + q % 3, m.Erev * K3[12 * p + q]); continue; }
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
  // Tracci\xF3n principal m\xE1xima en las dos caras del revoco, en una secci\xF3n (tensi\xF3n plana). us: campos que se suman.
  function traccionRevoco(m, us) {
    let max = 0;
    for (const c of m.celdas) if (c.revoco) for (const [p, q] of [[0, 3], [1, 2]]) {
      let ey = 0, ez = 0;
      for (const u of us) { ey += (u[3 * c.n[q] + 1] - u[3 * c.n[p] + 1]) / c.hy; ez += (u.ez[c.n[p]] + u.ez[c.n[q]]) / 2; }
      const f = m.Erev / (1 - NU_REV ** 2); max = Math.max(max, f * (ey + NU_REV * ez), f * (ez + NU_REV * ey));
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
    for (const c of m.celdas) if (c.eps + c.osb + c.acero + c.revoco > 0.4) c.n.forEach((a, i) => { const b = c.n[(i + 1) % 4], q = Math.min(a, b) + '|' + Math.max(a, b); ar.has(q) ? ar.set(q, null) : ar.set(q, [a, b, c.revoco ? 3 : c.acero > 0.2 ? 2 : c.osb > 0.5 ? 1 : 0]); });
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
   *  revoco: { e (mm), E (MPa) }, capa adherida a la cara exterior, sujeta solo en los testeros */
  function calcular(o) {
    const memo = o.memo || new Map(), geo = { ...(o.geo || geometria(o)), ...(o.estribos ? { estribos: o.estribos } : {}) }, m = malla(geo, o.h || 3), g0 = 9.81, Ht = o.H + (geo.rs || 0), ri = geo.ri || 0, ancho = o.P + ri + (geo.re || 0), cara = o.P + (geo.re || 0) + geo.eRev;
    m.Erev = o.revoco ? o.revoco.E : 0;
    const peso = new Float64Array(3 * m.nn), vExt = new Float64Array(3 * m.nn), vInt = new Float64Array(3 * m.nn);
    let pp = 0, pr = 0;
    for (const c of m.celdas) {
      const w = (RHO.EPS * c.eps + RHO.OSB * c.osb + RHO.ACERO * c.acero + RHO.REVOCO * c.revoco) * 1e-9 * g0 * c.hx * c.hy;
      if (c.revoco) pr += w; else pp += w; for (const n of c.n) peso[3 * n + 1] -= w / 4;
    }
    const kgm = { propio: pp * 1000 / g0, exterior: pr * 1000 / g0 + o.revExt * Ht / 1000, interior: o.revInt * Ht / 1000, extra: o.extra };
    const tubo = o.tubo ? propiedadesTubo(o.tubo) : { EIh: 0, EIv: 0, kg: 0 };
    enCara(m, peso, cara, Ht, -o.revExt * Ht / 1000 * g0 / 1000, 1);
    enCara(m, peso, -ri, Ht, -kgm.interior * g0 / 1000, 1);
    enTapa(m, peso, Ht, ancho, kgm.extra * g0 / 1000);
    const q = o.viento * 1e-6 * Ht;   // N/mm de caj\xF3n
    enCara(m, vExt, cara, Ht, -q, 0);
    enCara(m, vInt, -ri, Ht, -q, 0);     // la presi\xF3n de la c\xE1mara empuja la pared interior hacia la vivienda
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
      const sol = armonicos(memo, 'p' + tag, m, o.luz, E, [peso, unidad(nv, 1), unidad(nx, 1)], vigasV, ci ? NMAX : 5);
      const { amp, apoyos } = conApoyos(m, o.luz, con ? sol : sol.slice(0, 3), [[0, uniforme, 1]], { nudos: con ? nc : [], desde: con && ci.donde === 'exterior' ? 2 : 1, zs: con ? ci.zs : [], d: 1, k: ci && ci.k, ancho: ci && ci.ancho, soloHacia: -1 });
      return { ...peorSeccion(m, o.luz, amp, 1, -1), amp, apoyos };
    };
    const Elarga = o.Eeps / (1 + o.fluencia), ini = caida(o.Eeps, 'i', !!ci), fin1 = o.fluencia > 0 ? caida(Elarga, 'l', !!ci) : ini, sin1 = ci ? caida(Elarga, o.fluencia > 0 ? 'l' : 'i', false) : fin1;
    const ab = { inicial: ini, final: fin1, sinCintas: sin1, u: fin1.u, cintas: fin1.apoyos.map((p, i) => ({ z: p.z, cara: p.nudo === nv ? 'interior' : 'exterior', R: Math.max(p.R, ini.apoyos[i].R) })) };
    const rige = o.reparto === 'peor' ? (ex.valor >= inn.valor ? 'exterior' : 'interior') : o.reparto, fin = { exterior: ex, interior: inn, repartido: mix }[rige];
    const traccionMax = casos => { let t = 0; for (let i = 1; i <= ESTACIONES; i++) { const z = o.luz * i / (2 * ESTACIONES), g1 = enSeccion(m, o.luz, ini.amp, z); for (const c of casos) t = Math.max(t, traccionRevoco(m, [g1, enSeccion(m, o.luz, c.amp, z)])); } return t; };
    const usados = o.reparto === 'peor' || o.reparto === 'repartido' ? [ex, inn] : [fin];   // cartelas y revoco: siempre con los extremos
    return { geo, malla: m, kgm, total: kgm.propio + kgm.exterior + kgm.interior + kgm.extra + tubo.kg, abajo: ab,
      dentro: { linea, bordeInterior: fin.borde, reaccion: Math.max(0, ...usados.flatMap(c => c.R).map(Math.abs)), exterior: ex, interior: inn, repartido: mix, rige, final: fin, u: fin.u },
      revoco: { traccion: geo.eRev ? traccionMax(usados) : 0 },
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
`;var CM={cp:.8,parteExt:50,limite:500,limiteViento:200,cartela_ud:null,revocoE:5e3,revocoResistencia:.4,marcos:{alu60:{nombre:"Aluminio, serie de 60 mm",EI:9},alu70:{nombre:"Aluminio, serie de 70 mm",EI:12},alu85:{nombre:"Aluminio, serie de 85 mm",EI:18},pvc:{nombre:"PVC con refuerzo de acero",EI:5},nd:{nombre:"No lo s\xE9 (no se cuenta)",EI:0}}},Vu=n=>({...CM,...n.flecha||{}}),ci={revoco:[0,40],inercia:[1,500],cartelasMax:6},Ji={aluminio:{nombre:"Aluminio",E:70},acero:{nombre:"Acero (refuerzo del PVC)",E:210},madera:{nombre:"Madera",E:11}},Na=n=>n.inercia>=ci.inercia[0]&&n.inercia<=ci.inercia[1];function Da(n,e){return n.marco==="propio"?Na(n)?(Ji[n.inerciaMat]||Ji.madera).E*n.inercia/100:0:(e[n.marco]||e.nd).EI}var Ki={ancho:110,espesor:4,tapa:5,saliente:20,sep:70,k:500,anclaje:5.6,empuje:950,altoMax:300,fondoMin:30,m10:{hef:100,c:100,Nrkp:15.6},ref:{d:40,h:250,k:1652.04,tension:.11106,anclaje:5.3599},espuma:{E:.1,e:20}},Gu={paso:800,donde:"ambas",k:500,ancho:30},Mc=n=>(n.cintas||[]).length*(n.carasCinta||1),Sc=110;function Qi(n){return n.premarco?"no se calcula sobre premarco met\xE1lico":n.material!=="eps_g"?"solo se calcula con EPS grafitado de 32 kg/m\xB3":n.alto>=300&&n.alto<=4e3?n.revoco>=ci.revoco[0]&&n.revoco<=ci.revoco[1]?"":`revoco: entre ${ci.revoco[0]} y ${ci.revoco[1]} mm`:"indica el alto del hueco"}function gm(n,e,t){let i=Vu(t),s=Hn(n,t.placasYeso||{}),r=n.lamina?(t.laminaAcustica||{}).densidad||1600:0,a={sup:n.recSup||0,int:n.recInt||0,ext:n.recExt||0};return{ancho:n.ancho,viento:{zona:e.zona,entorno:e.entorno,altura:e.altura,cp:i.cp},limite:i.limite,limiteViento:i.limiteViento,resistencia:i.revocoResistencia,cartelas:n.cartelas==="auto"?"auto":Number(n.cartelas)||0,cartela:Ki,cintas:{...Gu,...i.cintas||{}},maxCartelas:ci.cartelasMax,modelo:{P:n.P,L:n.L,H:n.H,grande:!!n.grande,luz:n.ancho+n.apoyoIzq+n.apoyoDer-n.testero,Eeps:8.4,fluencia:7,revExt:0,revInt:(s?s.masa:0)+r*(n.lamina||0)/1e3,...n.lamina?{lamina:n.lamina}:{},...a.sup||a.int||a.ext?{rec:a}:{},extra:0,h:4,reparto:"repartido",parteExt:i.parteExt,altoVentana:n.alto,EImarco:Da(n,i.marcos),revoco:n.revoco>0?{e:n.revoco,E:i.revocoE}:null}}}function xm(n,e,t){let i=n.ancho/n.limite,s=n.ancho/n.limiteViento,r=n.cartela,a=n.modelo.L-r.tapa,o=n.modelo.rec||{},l=n.modelo.H+(o.sup||0)+r.saliente,c=e.presionViento(n.viento.zona,n.viento.entorno,n.viento.altura,n.viento.cp).presion,d=a>=Math.max(r.fondoMin,t.fondoMinimo(r.espesor)),p=d?Math.min(n.maxCartelas,Math.floor(n.ancho*.8/r.ancho)):0,f=null,x=null,_=new Map,v=n.cintas.paso>0?e.posicionesCintas(n.modelo.luz,n.cintas.paso):[],g=(y,S)=>{if(y&&!f){let Z=t.calcular({b:r.ancho,d:a,t:r.espesor,h:l,sep:r.sep}),k=r.ref;f={k:r.k*Z.k/k.k,anclaje:r.anclaje*Z.anclaje/k.anclaje,empuje:r.empuje*Math.min(1,r.altoMax/l)},x=t.anclaje({...r.m10,s:r.sep})}let L=e.calcular({...n.modelo,viento:c,memo:_,campo:S,nmax:11,cintas:{...n.cintas,zs:v},espuma:y?r.espuma:null,cartelas:y?{N:y,donde:"interior",ancho:r.ancho,k:f.k,nmax:11}:null}),N=1.5*L.dentro.reaccion,V=y?N*f.anclaje/1e3:0,W={N:y,lim:i,limViento:s,presion:c,dentro:L.dentro.final.valor,exterior:L.dentro.exterior.valor,interior:L.dentro.interior.valor,abajo:L.abajo.final.valor,inicial:L.abajo.inicial.valor,abajoSin:L.abajo.sinCintas.valor,cintas:v,carasCinta:n.cintas.donde==="ambas"?2:1,tiroCinta:Math.max(0,...L.abajo.cintas.map(Z=>Z.R)),luz:n.modelo.luz,zCartelas:e.posiciones(n.modelo.luz,y),revoco:L.revoco.traccion,empuje:y?N:0,empujeMax:y?f.empuje:0,traccion:V,Nrd:y?x.Nrd:0,fondo:a,alto:l};return W.motivos=[],W.dentro>s&&W.motivos.push("viento"),W.abajo>i&&W.motivos.push("peso"),y&&(N>W.empujeMax||V>x.Nrd)&&W.motivos.push("cartela"),n.modelo.revoco&&W.revoco>n.resistencia&&W.motivos.push("revoco"),{x:W,r:L}},m;if(n.cartelas==="auto"){let y=n.modelo.rec?Math.min(p,xm({...n,modelo:{...n.modelo,rec:void 0}},e,t).resumen.N):0;for(let S=y;S<=p;S++){let L=g(S);if(m&&!m.x.motivos.includes("cartela")&&m.x.dentro-L.x.dentro<.02*L.x.dentro||(m=L,!L.x.motivos.some(N=>N!=="peso")))break}}else m=g(Math.min(n.cartelas,p)),n.cartelas>p&&m.x.motivos.push("caben");!d&&m.x.motivos.length&&m.x.motivos.push("pared"),m.x.cumple=!m.x.motivos.length;let M=g(m.x.N,!0).r.campo,C=m.r.malla,E=m.r.geo,T=C.celdas.filter(y=>y.eps+y.osb+y.acero+y.revoco>.4),P={X:Array.from(C.X),Y:Array.from(C.Y),u:Array.from(m.r.dentro.u),uPeso:Array.from(m.r.abajo.u),campo:M,P:E.P+E.re,H:E.H+E.rs,x0:E.ri,e:E.eRev,celdas:T.map(y=>({n:Array.from(y.n),c:y.revoco?3:y.acero>.2?2:y.osb>.5?1:0}))};return{resumen:m.x,dibujo:P}}var $u=null,mm=Promise.resolve();function _m(n){let e=()=>new Promise((i,s)=>{$u||($u=URL.createObjectURL(new Blob([`${pm}
const resolver=${xm.toString()};
onmessage=e=>{try{postMessage({r:resolver(e.data,FlechaCajon,CartelaForjado)})}catch(er){postMessage({mensaje:er.message})}};`],{type:"text/javascript"})));let r=new Worker($u);r.onmessage=a=>{r.terminate(),a.data.r?i(a.data.r):s(new Error(a.data.mensaje))},r.onerror=a=>{r.terminate(),s(new Error(a.message||"error en el c\xE1lculo"))},r.postMessage(n)}),t=mm.then(e,e);return mm=t.catch(()=>{}),t}function ym(n,e){let t={viento:"la flecha por viento supera el l\xEDmite",peso:"la flecha hacia abajo supera el l\xEDmite aun con las cintas fijadas",cartela:(n.dentro<=n.limViento?"la flecha por viento cumple, pero ":"")+[n.empuje>n.empujeMax&&`cada cartela recibir\xEDa ${Math.round(n.empuje)} N y se admiten ${Math.round(n.empujeMax)}`,n.traccion>n.Nrd&&`cada anclaje tirar\xEDa ${n.traccion.toFixed(1).replace(".",",")} kN y se admiten ${n.Nrd.toFixed(1).replace(".",",")}`].filter(Boolean).join("; ")+". Pon m\xE1s cartelas",revoco:"el revoco se fisurar\xEDa",caben:"no caben tantas cartelas",pared:`en la pared de ${e} mm la cartela no es viable (m\xEDnimo ${Ki.fondoMin+Ki.tapa} mm)`};return n.motivos.map(i=>t[i]).join("; ")}var es=n=>n?`${n} cartela${n>1?"s":""}`:"sin cartelas";var RM=[35,45,60,80],IM=[0,.05,.1],PM=[[.0208,.0199,.0186],[.0242,.0234,.0219],[.0279,.0272,.0257],[.0312,.0305,.0291]],LM=[[.536,.713,.76],[.539,.721,.768],[.543,.727,.777],[.55,.734,.784]];function vm(n,e){let t=Math.min(n[n.length-1],Math.max(n[0],e)),i=0;for(;i<n.length-2&&t>n[i+1];)i++;return[i,(t-n[i])/(n[i+1]-n[i])]}function bm(n,e,t){let[i,s]=vm(RM,e),[r,a]=vm(IM,t);return(n[i][r]*(1-a)+n[i][r+1]*a)*(1-s)+(n[i+1][r]*(1-a)+n[i+1][r+1]*a)*s}function Mm(n,{L:e,H:t,ancho:i,N:s,pl:r,rec:a={},lambdaRec:o=.031}){if(!n||!(s>0))return null;let l=(r?r.espesorTotal/1e3/r.lambda:0)+(a.int||0)/1e3/o,c=t+(a.sup||0),d=bm(PM,e,l)*(c+8.75)/238.75,p=Math.min(n.fRsi,bm(LM,e,l));return{N:s,chi:d,U:n.U+s*d/(i*c*1e-6),fRsi:p,cumple:p>=n.fRsiMin-1e-12,fRsiMin:n.fRsiMin}}var Hu=`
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

`;var DM=12.5,Ec={OSB:.13,ACERO:50,PYL:.25},OM=25,ju={cav_vent:"Bien ventilada (= exterior, Rs 0,13)",cav_slight:"Ligeramente ventilada (2\xB7\u03BBeq)",cav_unvent:"No ventilada (\u03BBeq)"},UM=.25;function Em(n,{mat:e,pyl:t,placa:i,camara:s="cav_vent",lamina:r={},recrecido:a=null}){let o=i||(t?{espesorTotal:DM,lambda:Ec.PYL,texto:"12,5 mm est\xE1ndar"}:null),l=M=>tn(M,.5).map(([C,E])=>({x:C,y:E})),c=[];for(let M of n.piezas){let C=M.material==="EPS"?"eps":M.alojamiento?"acero_t":M.material.toLowerCase();c.push({pts:l(M.contorno),comp:C,nombre:M.nombre,sinBorde:M.sinBorde});for(let E of M.islas||[])c.push({pts:l(E),comp:M.alojamiento||M.islasAire?"holgura":C,nombre:M.nombre,sinBorde:M.sinBorde})}c.push({pts:l(n.aire.camara),comp:"camara",nombre:"C\xE1mara del rollo"}),n.aire.holguras.forEach(M=>c.push({pts:l(M),comp:"holgura",nombre:"Holgura de junta"}));let d=n.envolvente||{x0:0,y1:n.H},p=d.x0,f=d.y1;if(o){let M=o.espesorTotal,C=[...new Set(c.flatMap(E=>E.pts).filter(E=>Math.abs(E.x-p)<1e-9&&E.y>1e-9&&E.y<f-1e-9).map(E=>E.y))].sort((E,T)=>E-T);c.push({pts:[{x:p-M,y:0},{x:p,y:0},...C.map(E=>({x:p,y:E})),{x:p,y:f},{x:p-M,y:f}],comp:"pyl",nombre:`Placa de yeso laminado ${o.texto}`})}let x=a||e,_={eps:{nombre:e.nombre,k:e.lambda,kind:"solid",color:"#e4e7ea"},osb:{nombre:"Tablero OSB",k:Ec.OSB,kind:"solid",color:"#c9a227"},acero:{nombre:"Acero galvanizado \xB7 \xE1ngulo 0,5 mm",k:Ec.ACERO,kind:"solid",color:"#7f8c8d"},acero_t:{nombre:"Perfil T acero galvanizado 0,5 mm (\u03BB equivalente en alojamiento de 1 mm)",k:OM,kind:"solid",color:"#566573"},acustica:{nombre:`${r.nombre||"L\xE1mina ac\xFAstica de alta densidad"}`,k:r.lambda??UM,kind:"solid",color:"#5d4037"},neopor:{nombre:`${x.nombre} \xB7 recrecidos`,k:x.lambda,kind:"solid",color:"#b0b6bd"},pyl:{nombre:`Placa de yeso laminado${o?" "+o.texto:""}`,k:o?o.lambda:Ec.PYL,kind:"solid",color:"#eceff1"},camara:{nombre:"C\xE1mara del rollo \xB7 "+ju[s],k:0,kind:s,color:"#b3e5fc"},holgura:{nombre:"Holguras de junta \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#ecf0f1"}};n.piezas.some(M=>M.material==="ACUSTICA")||delete _.acustica,n.piezas.some(M=>M.material==="NEOPOR")||delete _.neopor;let v=o?o.espesorTotal:0,g=n.envolvente||{ancho:n.P,alto:n.H},m=Math.max(g.ancho+v,g.alto)/Math.min(Math.max(n.P+v,n.H),300);return{polys:c,materiales:_,bordes:FM(c),lp:f,escalaMalla:m}}function FM(n){let e=new Map,t=r=>Math.round(r*1e3);for(let r of n)r.sinBorde||r.pts.forEach((a,o)=>{let l=r.pts[(o+1)%r.pts.length],c=`${t(a.x)},${t(a.y)}|${t(l.x)},${t(l.y)}`,d=`${t(l.x)},${t(l.y)}|${t(a.x)},${t(a.y)}`;e.has(d)?e.get(d).n++:e.has(c)?e.get(c).n++:e.set(c,{p1:a,p2:l,n:1})});let i=1/0,s=-1/0;return n.forEach(r=>r.pts.forEach(a=>{i=Math.min(i,a.x),s=Math.max(s,a.x)})),[...e.values()].filter(r=>r.n===1).map(r=>{let a=3;return Math.abs(r.p1.x-i)<.001&&Math.abs(r.p2.x-i)<.001?a=2:Math.abs(r.p1.x-s)<.001&&Math.abs(r.p2.x-s)<.001&&(a=1),{p1:r.p1,p2:r.p2,type:a}})}function Am(n,{res:e=600,ti:t=20,te:i=0,mallado:s=!0}={}){let r=Object.keys(n.materiales),a=1/0,o=-1/0,l=1/0,c=-1/0;n.polys.forEach(f=>f.pts.forEach(x=>{a=Math.min(a,x.x),o=Math.max(o,x.x),l=Math.min(l,x.y),c=Math.max(c,x.y)}));let d=(o-a)*.05,p=(c-l)*.05;return{polygons:n.polys.map(f=>({pts:f.pts,matIdx:r.indexOf(f.comp)})),materials:r.map(f=>({k:n.materiales[f].k,kind:n.materiales[f].kind})),boundaryEdges:n.bordes,bounds:{minX:a-d,maxX:o+d,minY:l-p,maxY:c+p},res:Math.round(e*(n.escalaMalla||1)),te:i,ti:t,emiss:.9,flowDir:"h",dTcav:10,lp:n.lp/1e3,meshCheck:s,RsU:{vent:.13},RsF:{vent:.13}}}var Wu=null;function BM(){return Wu||(Wu=URL.createObjectURL(new Blob([Hu+`
self.onmessage = function (e) { const m = e.data; try {
  if (m.modo === 'analizar') { const r = AT_analyze(m.params, pr => self.postMessage({ tipo: 'progreso', valor: pr }));
    self.postMessage({ tipo: 'ok', id: m.id, r }, [r.T.buffer, r.TF.buffer, r.kGrid.buffer]); }
  else if (m.modo === 'verificar') { self.postMessage({ tipo: 'ok', id: m.id, r: AT_runVerification() }); }
} catch (err) { self.postMessage({ tipo: 'error', id: m.id, mensaje: (err && err.message) || String(err) }); } };`],{type:"application/javascript"}))),new Worker(Wu)}var Sm=Promise.resolve();function Tm(n,e){let t=()=>new Promise((s,r)=>{let a=BM();a.onmessage=o=>{let l=o.data;if(l.tipo==="progreso"){e&&e(l.valor);return}a.terminate(),l.tipo==="ok"?s(l.r):r(new Error(l.mensaje))},a.onerror=o=>{a.terminate(),r(new Error(o.message||"Error en el c\xE1lculo"))},a.postMessage({modo:"analizar",params:n,id:1})}),i=Sm.then(t,t);return Sm=i.catch(()=>{}),i}var Ac=(Hu.match(/AT_VERSION\s*=\s*'([^']+)'/)||[])[1]||"?";function wm(n,{ti:e,te:t,fRsiMin:i=.7}){return{U:n.U,L2D:n.L2D,fRsi:n.fRsi,tsiMin:n.tsiMin,tsiMinX:n.tsiMinX,tsiMinY:n.tsiMinY,ti:e,te:t,fRsiMin:i,cumpleFRsi:n.fRsi>=i-1e-12,convergido:n.conv.U.ok&&n.conv.F.ok,malla:n.mesh?n.mesh.change:null,res:n.grid?Math.round(Math.max(n.grid.nx,n.grid.ny)):null,version:n.version,fecha:new Date().toISOString()}}function qu(n,e,t,{ti:i,te:s}){let r=n.getContext("2d"),a=n.width,o=n.height,l=1/0,c=-1/0,d=1/0,p=-1/0;t.polys.forEach(S=>S.pts.forEach(L=>{l=Math.min(l,L.x),c=Math.max(c,L.x),d=Math.min(d,L.y),p=Math.max(p,L.y)}));let f=Math.min((a-60)/(c-l),(o-70)/(p-d)),x=(a-(c-l)*f)/2-l*f,_=(o+(p-d)*f)/2+d*f-10,v=S=>x+S*f,g=S=>_-S*f;r.fillStyle="#fff",r.fillRect(0,0,a,o);let m=e.grid,M=e.TF,C=e.kGrid,E=m.h*f;for(let S=0;S<m.ny;S++)for(let L=0;L<m.nx;L++){let N=S*m.nx+L;if(!(C[N]>0))continue;let V=Math.max(0,Math.min(1,(M[N]-s)/(i-s)));r.fillStyle=`hsl(${(1-V)*240},75%,50%)`,r.fillRect(v(m.x0+L*m.h),g(m.y0+(S+1)*m.h),E+.6,E+.6)}r.fillStyle="rgba(160,0,0,0.95)";for(let S=0;S<m.ny;S++)for(let L=0;L<m.nx;L++){let N=S*m.nx+L;C[N]>0&&(L<m.nx-1&&C[N+1]>0&&(M[N]-13)*(M[N+1]-13)<0&&r.fillRect(v(m.x0+(L+1)*m.h)-1,g(m.y0+(S+.5)*m.h)-1,2,2),S<m.ny-1&&C[N+m.nx]>0&&(M[N]-13)*(M[N+m.nx]-13)<0&&r.fillRect(v(m.x0+(L+.5)*m.h)-1,g(m.y0+(S+1)*m.h)-1,2,2))}for(let S of t.polys)r.beginPath(),S.pts.forEach((L,N)=>N?r.lineTo(v(L.x),g(L.y)):r.moveTo(v(L.x),g(L.y))),r.closePath(),S.comp==="camara"&&t.materiales.camara.kind==="cav_vent"&&(r.fillStyle="rgba(179,229,252,0.55)",r.fill()),r.strokeStyle="rgba(0,0,0,0.5)",r.lineWidth=.7,r.stroke();r.lineWidth=4;for(let S of t.bordes)S.type!==3&&(r.strokeStyle=S.type===2?"#d32f2f":"#1976d2",r.beginPath(),r.moveTo(v(S.p1.x),g(S.p1.y)),r.lineTo(v(S.p2.x),g(S.p2.y)),r.stroke());if(r.font="bold 13px Montserrat, sans-serif",r.fillStyle="#d32f2f",r.textAlign="left",r.fillText("INTERIOR",v(l),g(d)+22),r.fillStyle="#1976d2",r.textAlign="right",r.fillText("EXTERIOR",v(c),g(d)+22),r.textAlign="left",e.tsiMinX!==null&&e.tsiMinX!==void 0){let S=v(e.tsiMinX),L=g(e.tsiMinY);r.beginPath(),r.arc(S,L,8,0,7),r.strokeStyle="#fff",r.lineWidth=4,r.stroke(),r.strokeStyle="#d32f2f",r.lineWidth=2,r.stroke();let N=`\u03B8si,min ${e.tsiMin.toFixed(1).replace(".",",")} \xB0C`;r.font="bold 12px Montserrat, sans-serif";let V=r.measureText(N).width;r.fillStyle="rgba(255,255,255,.88)",r.fillRect(S+10,L-20,V+8,17),r.fillStyle="#d32f2f",r.fillText(N,S+14,L-7)}let T=o-16,P=30,y=a-60;for(let S=0;S<y;S++)r.fillStyle=`hsl(${(1-S/y)*240},75%,50%)`,r.fillRect(P+S,T,1,8);r.fillStyle="#555",r.font="11px Open Sans, sans-serif",r.fillText(`${s} \xB0C`,P,T-3),r.textAlign="right",r.fillText(`${i} \xB0C`,P+y,T-3),r.textAlign="center",r.fillText("campo de temperaturas (Rsi 0,25) \xB7 l\xEDnea roja: isoterma 13 \xB0C",a/2,T-3),r.textAlign="left"}var zM=[["\u2014 Sin asignar \u2014",0,"#e0e0e0","unassigned"],["Cavidad aire NO ventilada (\u03BBeq ISO 10077-2)",0,"#ecf0f1","cav_unvent"],["Cavidad aire ligeramente ventilada (2\xB7\u03BBeq)",0,"#d5dbdb","cav_slight"],["Cavidad aire BIEN ventilada (= exterior)",0,"#b3e5fc","cav_vent"],["Aluminio",160,"#95a5a6","solid"],["Acero (Carbono)",50,"#546e7a","solid"],["Acero Inoxidable",17,"#b0bec5","solid"],["Poliamida 25% FV",.3,"#d35400","solid"],["PVC R\xEDgido",.17,"#9b59b6","solid"],["EPDM / Juntas",.25,"#2c3e50","solid"],["Silicona",.35,"#00bcd4","solid"],["Madera Blanda",.13,"#d3a36a","solid"],["Madera Dura",.18,"#8d6e63","solid"],["Tablero OSB",.13,"#c9a227","solid"],["Vidrio S\xF3dico",1,"#81d4fa","solid"],["Ladrillo Macizo (CTE)",.87,"#d84315","solid"],["Aislante XPS (CTE)",.034,"#f1c40f","solid"],["Aislante EPS (CTE)",.039,"#ffee58","solid"],["Poliuretano PUR (CTE)",.028,"#f39c12","solid"],["Lana Mineral MW (CTE)",.035,"#a1887f","solid"]].map(([n,e,t,i])=>({name:n,k:e,color:t,kind:i}));function Cm(n){let e=zM.map(s=>({...s})),t=(s,r,a,o)=>{let l=e.findIndex(c=>c.kind===a&&(a!=="solid"||Math.abs(c.k-r)<1e-9&&c.name===s));return l<0&&(e.push({name:s,k:r,color:o,kind:a}),l=e.length-1),l},i=n.map(({nombre:s,modelo:r,ti:a=20,te:o=0})=>{let l={};for(let[g,m]of Object.entries(r.materiales))l[g]=m.kind==="solid"?t(`${m.nombre} (\u03BB ${m.k})`,m.k,"solid",m.color):t(null,0,m.kind);let c=r.polys.map(g=>{let m=0;return g.pts.forEach((M,C)=>{let E=g.pts[(C+1)%g.pts.length];m+=M.x*E.y-E.x*M.y}),{pts:g.pts,signedArea:m/2,area:Math.abs(m/2),matIdx:l[g.comp]}}),d=r.bordes.map(g=>({p1:g.p1,p2:g.p2,type:g.type})),p=d.map(()=>[]);for(let g=0;g<d.length;g++)for(let m=g+1;m<d.length;m++){let M=d[g],C=d[m],E=(T,P)=>Math.hypot(T.x-P.x,T.y-P.y);Math.min(E(M.p1,C.p1),E(M.p1,C.p2),E(M.p2,C.p1),E(M.p2,C.p2))<.2&&(p[g].push(m),p[m].push(g))}let f=1/0,x=-1/0,_=1/0,v=-1/0;return c.forEach(g=>g.pts.forEach(m=>{f=Math.min(f,m.x),x=Math.max(x,m.x),_=Math.min(_,m.y),v=Math.max(v,m.y)})),{name:s,polygons:c,boundaryEdges:d,boundaryAdj:p,minX:f,maxX:x,minY:_,maxY:v,cropRect:null,calcBounds:null,zoomLevel:1,offsetX:0,offsetY:0,baseScale:1,T:null,kGrid:null,TF:null,showThermalMap:!1,showIsotherms:!1,lastU:0,lastFlux:0,lastL2D:0,lastFRsi:0,lastTsiMin:0,lastTsiMinX:null,lastTsiMinY:null,lastAlgo:"FDM \xB7 gradiente conjugado (v2)",results:null,settings:{tol:.1,Lp:r.lp,tExt:o,tInt:a,res:Math.round(600*(r.escalaMalla||1)),emiss:.9,flowDir:"h",dTcav:10,rsVent:.13,fRsiMin:.7,meshCheck:!0,psi:[]}}});return{format:"aislantherm",version:Ac,origen:"Presupuestador caj\xF3n t\xFAnel \xB7 AISLANTECH",materials:e,workspaces:i}}var Ke=window.AISLANTECH_TARIFAS;if(!Ke)throw new Error("Falta config/tarifas.js");var Vt=Object.assign({ti:20,te:0,fRsiMin:.7,resolucion:600},Ke.termico||{}),$=n=>document.getElementById(n),Nt=n=>n.toLocaleString("es-ES",{style:"currency",currency:Ke.moneda||"EUR"}),he=(n,e=0)=>n.toLocaleString("es-ES",{minimumFractionDigits:e,maximumFractionDigits:e}),Zt=(n,e)=>n==null||!isFinite(n)?"\u2014":he(n,e),ct=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),kM=new URLSearchParams(location.search).get("modo")==="interno",Nm="aislantech.presupuestador.cajon.v2",$M="aislantech.aislantherm.importar",VM="../Aislantherm%20v2.html?importar=presupuestador",Dm=()=>new Date().toLocaleDateString("es-ES"),Om=["ancho","alto","apoyoIzq","apoyoDer","personalizada","grande","P","L","H","testero","material","camara","cantidad","pyl","pylCapas","pylEspesor","pylTipo","lamina","premarco","recSup","recInt","recExt","marco","inercia","inerciaMat","revoco","cartelas","referencia"],GM=["personalizada","grande","pyl"],HM=["referencia","material","camara","pylTipo","premarco","marco","inerciaMat","cartelas"],Ds=()=>({alto:1200,lamina:0,premarco:"",recSup:0,recInt:0,recExt:0,pylCapas:1,pylEspesor:12.5,pylTipo:"estandar",marco:"alu60",inercia:0,inerciaMat:"aluminio",revoco:15,cartelas:"auto",...Ke.porDefecto,H:Ke.porDefecto.H||pi,referencia:""}),Fa=Ke.laminaAcustica={nombre:"L\xE1mina ac\xFAstica de alta densidad",lambda:.25,precio_m2:{},...Ke.laminaAcustica||{}},Te=jM()||Ds(),et=[],An=null,Qe=null,Qn=new Map;try{let n=JSON.parse(localStorage.getItem(Nm));n&&Array.isArray(n.lineas)&&(et=n.lineas)}catch{}var Ls=()=>{try{localStorage.setItem(Nm,JSON.stringify({lineas:et}))}catch{}},Um="aislantech.presupuestador.cajon.obra",Oa={muro:300,holgura:20,canto:250,...Ke.obra||{}};try{Object.assign(Oa,JSON.parse(localStorage.getItem(Um))||{})}catch{}var Fm="aislantech.presupuestador.cajon.ventana",ui={...cm,...Ke.ventana||{}};try{Object.assign(ui,JSON.parse(localStorage.getItem(Fm))||{})}catch{}var WM=()=>{try{localStorage.setItem(Fm,JSON.stringify(ui))}catch{}},Jt=ws(),Bm="aislantech.presupuestador.cajon.persiana";function Cc(n){let e={...Du,...Ke.persiana||{}},t={...e,...n};return t.on=!!t.on,Jt.SISTEMAS[t.sistema]||(t.sistema=e.sistema),t.eje=Number(t.eje),Jt.EJES.includes(t.eje)||(t.eje=e.eje),Jt.VB_ZONA[t.zona]||(t.zona=e.zona),Jt.CTE_PARAMS[t.entorno]||(t.entorno=e.entorno),t.altura=Number(t.altura),t.altura>=Ii.altura[0]&&t.altura<=Ii.altura[1]||(t.altura=e.altura),t}var mt={...Du};try{mt=Cc(JSON.parse(localStorage.getItem(Bm))||{})}catch{mt=Cc({})}var zm=()=>{try{localStorage.setItem(Bm,JSON.stringify(mt))}catch{}},Ic=(n,e)=>lm({ancho:n.ancho,alto:n.alto},e.rollo.D,mt,Jt),km=n=>({...ui,alto:Cs(n.alto)?n.alto:ui.alto,sistema:mt.sistema,eje:mt.eje});function jM(){if(!location.hash.slice(1))return null;let n=new URLSearchParams(location.hash.slice(1)),e=Ds();for(let t of Om)n.has(t)&&(e[t]=GM.includes(t)?n.get(t)==="1":HM.includes(t)?n.get(t):Number(n.get(t)));return e}function qM(){let n=new URLSearchParams;for(let e of Om)n.set(e,typeof Te[e]=="boolean"?Te[e]?"1":"0":Te[e]);history.replaceState(null,"","#"+n.toString())}function Yu(n,e,t,i){$(n).innerHTML=t.map(s=>`<label class="opt"><input type="radio" name="${e}" value="${s}"><span>${i(s)}</span></label>`).join("")}Yu("optP","P",os.P,n=>`<b>${n} mm</b><small>profundidad</small>`);Yu("optL","L",os.L,n=>`<b>${n} mm</b><small class="diam"></small>`);Yu("optT","testero",os.testero,n=>`<b>OSB ${n} mm</b><small>${n===15?"est\xE1ndar":"reducido"}</small>`);$("material").innerHTML=(Ke.materiales||[]).map(n=>`<option value="${ct(n.id)}">${ct(n.nombre)} \xB7 \u03BB ${he(n.lambda,3)}</option>`).join("");var XM=n=>(ja.find(e=>e.id===n)||Pc()[n]||{nombre:n}).nombre,YM="aislantech.presupuestador.premarco.perfiles",Pc=()=>{try{return JSON.parse(localStorage.getItem(YM)||"{}")||{}}catch{return{}}};bd(n=>Pc()[n]||null);function $m(){let n=Object.values(Pc());$("premarco").innerHTML=`<option value="">Sin premarco (perfil T interior)</option><optgroup label="Cat\xE1logo">${ja.map(e=>`<option value="${e.id}">${ct(e.nombre)}</option>`).join("")}</optgroup>`+(n.length?`<optgroup label="Subidos en el presupuestador de fundas">${n.map(e=>`<option value="${ct(e.id)}">${ct(e.nombre)}</option>`).join("")}</optgroup>`:"")}$m();$("lamina").innerHTML='<option value="0">Sin l\xE1mina</option>'+$c.map(n=>`<option value="${n}">${n} mm</option>`).join("");var ts=Ke.placasYeso||{},xn=n=>Hn(n,ts);$("pylCapas").innerHTML=Gc.map(n=>`<option value="${n}">${n===1?"1 placa":"2 placas"}</option>`).join("");$("pylEspesor").innerHTML=Vc.map(n=>`<option value="${n}">${String(n).replace(".",",")} mm</option>`).join("");$("pylTipo").innerHTML=Object.keys({...Qa,...ts}).map(n=>{let e=Hn({pyl:!0,pylTipo:n},ts),t=(ts[n]||Qa[n]||{}).corto||e.nombre;return`<option value="${n}" title="${ct(e.nombre)}">${ct(t.charAt(0).toUpperCase()+t.slice(1))} \xB7 \u03BB ${he(e.lambda,2)}</option>`}).join("");$("camara").innerHTML=Object.entries(ju).map(([n,e])=>`<option value="${n}">${e}</option>`).join("");function ZM(n){let e=n?Za:zc,t=Cr(n),i=s=>he(s,Number.isInteger(s)?0:1);return`Profundidad ${e.P[0]}\u2013${e.P[1]} mm \xB7 pared interior ${e.L[0]}\u2013${e.L[1]} mm \xB7 altura ${e.H[0]}\u2013${e.H[1]} mm. C\xE1mara del rollo \xD8 = profundidad \u2212 pared interior \u2212 ${i(t.ext)} mm (m\xEDnimo 100 mm).`+(n?` Gran formato: tapa de ${t.tapa} mm (${t.sup} mm como m\xEDnimo sobre el rollo) y pared exterior de ${i(t.ext)} mm como m\xEDnimo frente al rollo, 1,5 veces las del est\xE1ndar.`:" Para m\xE1s profundidad o altura, usa los recrecidos o el gran formato.")}var Zu=n=>n.grande?"Gran formato":"Personalizada",Rm=[Ke.limites.recrecidoMin??Ni.min,Ke.limites.recrecidoMax??Ni.max],Dn=hs(Ke),Os=n=>!!(n.recSup||n.recInt||n.recExt),Ju=n=>[n.recSup&&`sup. ${he(n.recSup)}`,n.recInt&&`int. ${he(n.recInt)}`,n.recExt&&`ext. ${he(n.recExt)}`].filter(Boolean).join(" \xB7 "),En=Vu(Ke);$("marco").innerHTML=Object.entries(En.marcos).map(([n,e])=>`<option value="${ct(n)}">${ct(e.nombre)}</option>`).join("")+'<option value="propio">Introducir su inercia</option>';$("inerciaMat").innerHTML=Object.entries(Ji).map(([n,e])=>`<option value="${n}">${e.nombre}</option>`).join("");$("cartelas").innerHTML='<option value="auto">Las necesarias</option><option value="0">Ninguna</option>'+Array.from({length:ci.cartelasMax},(n,e)=>`<option>${e+1}</option>`).join("");function Lc(){for(let n of["ancho","apoyoIzq","apoyoDer","cantidad","referencia","material","camara"])$(n).value=Te[n]??"";$("alto").value=Number.isFinite(Te.alto)&&Te.alto>0?Te.alto:"",$("pyl").checked=!!Te.pyl,$("pylCapas").value=String(Te.pylCapas||1),$("pylEspesor").value=String(Te.pylEspesor||12.5),$("pylTipo").value=Te.pylTipo||"estandar",gg(),$("lamina").value=String(Te.lamina||0),$("marco").value=En.marcos[Te.marco]||Te.marco==="propio"?Te.marco:"nd",$("inercia").value=Te.inercia>0?Te.inercia:"",$("inerciaMat").value=Ji[Te.inerciaMat]?Te.inerciaMat:"aluminio",$("revoco").value=Number.isFinite(Te.revoco)?Te.revoco:"",$("cartelas").value=String(Te.cartelas??"auto"),$m(),$("premarco").value=Te.premarco||"";for(let n of Ni.claves)$(n).value=Te[n]>0?Te[n]:"";document.querySelector(`input[name="tipoSec"][value="${Te.grande?"gran":Te.personalizada?"per":"cat"}"]`).checked=!0,$("Pp").value=Te.P,$("Lp").value=Te.L,$("Hp").value=Te.H;for(let n of["P","L","testero"])document.querySelectorAll(`input[name="${n}"]`).forEach(e=>{e.checked=Number(e.value)===Te[n]});Vm()}function Vm(){let n=document.querySelector('input[name="tipoSec"]:checked').value,e=n!=="cat";$("secCatalogo").hidden=e,$("secPersonal").hidden=!e,$("limitesPer").textContent=ZM(n==="gran")}function JM(){let n=s=>{let r=$(s).value.trim();return r===""?NaN:Number(r)},e=document.querySelector('input[name="tipoSec"]:checked').value,t=e!=="cat",i=s=>Number(document.querySelector(`input[name="${s}"]:checked`)?.value);Te={ancho:n("ancho"),alto:n("alto"),apoyoIzq:n("apoyoIzq"),apoyoDer:n("apoyoDer"),cantidad:n("cantidad"),referencia:$("referencia").value.trim(),pyl:$("pyl").checked,pylCapas:Number($("pylCapas").value)||1,pylEspesor:Number($("pylEspesor").value)||12.5,pylTipo:$("pylTipo").value||"estandar",lamina:Number($("lamina").value)||0,premarco:$("premarco").value||"",material:$("material").value,camara:$("camara").value,marco:$("marco").value,inercia:n("inercia")||0,inerciaMat:$("inerciaMat").value,revoco:n("revoco"),cartelas:$("cartelas").value,personalizada:t,grande:e==="gran",testero:i("testero"),P:t?n("Pp"):i("P"),L:t?n("Lp"):i("L"),H:t?n("Hp"):pi};for(let s of Ni.claves){let r=n(s);Te[s]=Number.isNaN(r)?0:r}}var Gm=n=>vn(Ke,n.material).lambda,Ns=n=>[n.P,n.L,n.H,...n.grande?["G"]:[],...Os(n)?[`r${n.recSup||0}/${n.recInt||0}/${n.recExt||0}/${Dn.lambda}`]:[],Gm(n),xn(n)?xn(n).clave:0,n.lamina||0,n.lamina?Fa.lambda:"",n.premarco||"",n.camara,Vt.ti,Vt.te,Vt.resolucion].join("|");function Hm(n){let e=vn(Ke,n.material);return Em(Di(n),{mat:{nombre:e.nombre,lambda:e.lambda},pyl:n.pyl,placa:xn(n),camara:n.camara,lamina:Fa,recrecido:{nombre:Dn.nombre,lambda:Dn.lambda}})}async function ka(n,e){let t=Ns(n);if(Qn.has(t)&&Qn.get(t).r)return Qn.get(t);let i=Hm(n),s=await Tm(Am(i,{res:Vt.resolucion,ti:Vt.ti,te:Vt.te,mallado:!0}),e),r={r:s,modelo:i,resumen:wm(s,{ti:Vt.ti,te:Vt.te,fRsiMin:Vt.fRsiMin})};for(Qn.set(t,r);Qn.size>8;)Qn.delete(Qn.keys().next().value);let a=!1;for(let o of et)Ns(o.cfg)===t&&(o.termico={...r.resumen,clave:t},a=!0);return a&&(Ls(),$n()),r}function Sr(n){let e=Ns(n);if(Qn.has(e))return Qn.get(e).resumen;let t=et.find(i=>i.termico&&Ns(i.cfg)===e);return t?t.termico:null}var KM=n=>n&&n.stage?`${n.stage==="U"?"C\xE1lculo de U":n.stage==="fRsi"?"C\xE1lculo de fRsi":"Comprobaci\xF3n de malla"} \xB7 iteraci\xF3n ${n.iter??""}`:"Calculando\u2026";async function QM(){if(!Qe)return;let n={...Qe.cfg};$("btnTermico").disabled=!0,$("termEstado").textContent="Calculando con Aislantherm v2\u2026";try{await ka(n,e=>{$("termEstado").textContent=KM(e)})}catch(e){$("termEstado").innerHTML=`<span class="ko">Error en el c\xE1lculo: ${ct(e.message)}</span>`}finally{$("btnTermico").disabled=!1,Ba()}}var Wm=(n,e)=>{let t=e&&Er(n);return t?Mm(e,{L:n.L,H:n.H,ancho:n.ancho,N:t.N,pl:xn(n),rec:{sup:n.recSup,int:n.recInt},lambdaRec:Dn.lambda}):null},jm=(n,e)=>{let t=Wm(n,e);return t?`<br><small class="${t.cumple?"":"ko"}">con cartelas: U ${Zt(t.U,3)}, f<sub>Rsi</sub> ${Zt(t.fRsi,2)}</small>`:""};function eS(n){return n?`
    <div class="kpi"><div class="kpi-l">U con ${es(n.N)}</div><div class="kpi-v">${Zt(n.U,3)} <small>W/(m\xB2K)</small></div><div class="kpi-s">\u03C7 ${Zt(n.chi,3)} W/K cada una</div></div>
    <div class="kpi ${n.cumple?"ok":"bad"}"><div class="kpi-l">f<sub>Rsi</sub> en la cartela</div><div class="kpi-v">${Zt(n.fRsi,2)}</div><div class="kpi-s">${n.cumple?"\u2714 cumple":"\u2718 riesgo de condensaci\xF3n:"} \u2265 ${Zt(n.fRsiMin,2)}</div></div>`:""}function qm(n){if(!n)return"";let e=[];return n.convergido||e.push('<div class="errbox">C\xE1lculo no convergido: no uses estos valores.</div>'),n.malla!==null&&n.malla>=.01&&e.push(`<div class="warn">Malla: L2D var\xEDa ${Zt(n.malla*100,2)} % (criterio &lt; 1 %).</div>`),`${e.join("")}
    <div class="kpi"><div class="kpi-l">U<sub>sb</sub></div><div class="kpi-v">${Zt(n.U,3)} <small>W/(m\xB2K)</small></div></div>
    <div class="kpi ${n.cumpleFRsi?"ok":"bad"}"><div class="kpi-l">f<sub>Rsi</sub></div><div class="kpi-v">${Zt(n.fRsi,3)}</div><div class="kpi-s">${n.cumpleFRsi?"\u2714 cumple":"\u2718 no cumple"} \u2265 ${Zt(n.fRsiMin,2)}</div></div>
    <div class="kpi"><div class="kpi-l">\u03B8<sub>si,min</sub></div><div class="kpi-v">${Zt(n.tsiMin,1)} <small>\xB0C</small></div><div class="kpi-s">${n.ti} / ${n.te} \xB0C</div></div>`}function Ba(){let n=!!Qe;if($("btnTermico").disabled=!n,!n){$("termKpis").innerHTML="",$("campo").hidden=!0,["btnInforme","btnAislantherm","btnProyecto"].forEach(s=>{$(s).disabled=!0});return}let e=Qe.cfg,t=Qn.get(Ns(e)),i=Sr(e);$("termKpis").innerHTML=qm(i)+eS(Wm(e,i)),$("btnInforme").disabled=!i,$("btnAislantherm").disabled=$("btnProyecto").disabled=!1,t&&t.r?($("campo").hidden=!1,qu($("campo"),t.r,t.modelo,Vt)):$("campo").hidden=!0,$("btnTermico").disabled||($("termEstado").innerHTML=i?`Calculado con el n\xFAcleo Aislantherm ${ct(i.version)} \xB7 malla ${i.malla!==null?Zt(i.malla*100,2)+" %":"\u2014"} \xB7 \u03BB ${he(Gm(e),3)} (${ct(vn(Ke,e.material).nombre)})`:"Sin calcular para esta configuraci\xF3n. Tarda unos segundos.")}var di=new bc($("visor"),$("tip"));function Kt({reencuadrar:n=!1}={}){if(JM(),mS(),!Te.personalizada&&Number.isFinite(Te.P)&&Number.isFinite(Te.L)&&!ls(Te.P,Te.L)){let l=os.L.find(c=>ls(Te.P,c));document.querySelectorAll('input[name="L"]').forEach(c=>{c.checked=Number(c.value)===l}),nn(`Con profundidad ${Te.P} mm solo est\xE1 disponible la pared interior de ${l} mm`),Te.L=l}document.querySelectorAll('input[name="L"]').forEach(l=>{let c=Number(l.value),d=ls(Te.P,c);l.disabled=!d,l.closest(".opt").classList.toggle("off",!d),l.closest(".opt").querySelector(".diam").textContent=d?`\xD8 c\xE1mara ${Te.P-c-15} mm`:"no disponible"});let e=Jc(Te,Ke.limites),t=Te.ancho+Te.apoyoIzq+Te.apoyoDer;$("longitudTotal").innerHTML=Number.isFinite(t)?`Longitud total del caj\xF3n: <b>${he(t)} mm</b> (hueco + apoyos)`:"",$("diamCamara").textContent=Number.isFinite(Te.P-Te.L)?`\xD8 c\xE1mara del rollo: ${he(Te.P-Te.L-Cr(Te.grande).ext,1)} mm \xB7 altura ${he(Te.H)} mm`:"";let i=Te.P+(Te.recInt||0)+(Te.recExt||0),s=Te.H+(Te.recSup||0);if($("recNota").textContent=`Primero el superior (ancho = profundidad del caj\xF3n); despu\xE9s interior y exterior, de la base a la coronaci\xF3n del superior. Espesor de ${Rm[0]} a ${Rm[1]} mm, en ${Dn.nombre} (\u03BB ${he(Dn.lambda,3)}).`+(Os(Te)&&Number.isFinite(i+s)?` Secci\xF3n total: ${he(i)} \xD7 ${he(s)} mm.`:""),$("premarcoNota").textContent=Te.premarco?`El caj\xF3n apoya en el dintel del premarco, que queda alojado en la base de la pared interior (holgura ${he(as.holgura,1)} mm). Sustituye al perfil T interior. Las jambas del premarco llevan la funda de EPS (presupuestador de fundas, remate superior \xABcaj\xF3n t\xFAnel\xBB).`:"",$("errores").hidden=!e.length,$("errores").innerHTML=e.length?"<b>Revisa:</b><ul>"+e.map(l=>`<li>${ct(l)}</li>`).join("")+"</ul>":"",document.body.classList.toggle("invalido",e.length>0),$("btnDxf").disabled=$("btnIfc").disabled=$("btnCO2").disabled=$("btnAnadir").disabled=e.length>0,e.length){Qe=null,$("precioLinea").textContent="",$("acustica").innerHTML="",$("persianaRes").innerHTML="",Ba(),Pm();return}let r=Di(Te),a=to(r,Ku(Te),Ke);Qe={sec:r,pre:a,cfg:{...Te}};let o=`${a.medidas.longitud}|${r.envolvente.ancho}|${r.envolvente.alto}`;o!==Kt.clave&&(n=!0,Kt.clave=o),di.construir(r,Te,{placa:xn(Te),muro:$("muro").checked,fijaciones:nS(Te),obra:Oa,ventana:km(Te),reencuadrar:n,corte:$("corte").checked,posCorte:$("posCorte").value/100}),Qu(),n&&$("corte").checked&&di.encuadrarCorte(),_S(r),vS(r),$("seccion").innerHTML=ro(r,Te,ts),$("precioLinea").innerHTML=`${r.catalogo?"":`<span class="badge">${Zu(Te)}</span> `}Precio de esta l\xEDnea: <b>${Nt(a.unidad)}</b> /ud \xD7 ${a.cantidad}${oS(a)} = <b>${Nt(a.base)}</b> + IVA${aS(a)}`,bS(r,a),Ba(),Pm(),iS(),qM()}var kn=new Map,Tc=new Map,tS=()=>({zona:mt.zona,entorno:mt.entorno,altura:mt.altura}),ns=n=>({...Ds(),...n}),hi=n=>JSON.stringify(gm(ns(n),tS(),Ke));function $a(n){let e=hi(n),t=kn.get(e);if(t)return t.error?t:t.resumen;let i=et.find(s=>s.flecha&&s.flecha.clave===e);return i?i.flecha:null}var Er=n=>{let e=Qi(ns(n))?null:$a(n);return e&&!e.error?{...e,clave:hi(n)}:null},nS=n=>{let e=$("fijaciones").checked?Er(n):null;return e&&e.zCartelas?{cartelas:e.zCartelas,cintas:ng(e),cintasExt:e.carasCinta===2?e.cintas:[],fondo:e.fondo,tapa:Ki.tapa,espesor:Ki.espesor}:null},Xm=n=>!Qi(ns(n))&&!$a(n),Ku=n=>{let e=Er(n);return{...n,nCartelas:e?e.N:0}};async function Ym(n){let e=hi(n);if(!kn.has(e))for(Tc.has(e)||Tc.set(e,_m(JSON.parse(e)).then(t=>{kn.set(e,t)},t=>{kn.set(e,{error:t.message})}).finally(()=>Tc.delete(e))),await Tc.get(e);kn.size>25;)kn.delete(kn.keys().next().value)}var Im;function iS(){clearTimeout(Im),!(!Qe||Qi(ns(Qe.cfg))||kn.has(hi(Qe.cfg)))&&(Im=setTimeout(async()=>{if(!Qe)return;let n=hi(Qe.cfg);await Ym(Qe.cfg),Qe&&hi(Qe.cfg)===n&&Kt()},500))}var wc=!1;async function sS(){if(wc)return;wc=!0;let n=!1;try{for(let t;t=et.find(i=>Xm(i.cfg));){let i=hi(t.cfg);await Ym(t.cfg);let s=kn.get(i);s&&s.resumen&&(t.flecha={...s.resumen,clave:i}),n=!0}let e=n;for(let t of et){let i=Er(t.cfg);JSON.stringify(i)!==JSON.stringify(t.flecha||null)&&(t.flecha=i,e=!0)}wc=!1,e&&(Ls(),$n())}finally{wc=!1}}function Zm(n){let e=Qi(ns(n));if(e)return`no calculada: ${ct(e)}`;let t=$a(n);return t?t.error?`no calculada: ${ct(t.error)}`:`hacia la vivienda ${he(t.dentro,1)} mm de ${he(t.limViento??t.lim,1)} \xB7 hacia abajo ${he(t.abajo,1)} mm de ${he(t.lim,1)} \xB7 ${es(t.N)}${t.cintas&&t.cintas.length?` \xB7 ${eg(Mc(t))}`:""} \xB7 ${t.cumple?"cumple":'<b class="ko">pendiente de revisi\xF3n t\xE9cnica</b>'}`:"calculando\u2026"}function rS(n){let e=Qi(ns(n))?null:$a(n);return`<div class="fle-chip ${!e||e.error?"":e.cumple?"ok":"ko"}">Flecha: ${Zm(n)}</div>`}var aS=n=>n.cartelas.porCajon&&n.cartelas.pendiente?`<br>${es(n.cartelas.total)} al forjado: <b>precio aparte, a consultar</b>`:"",Jm=n=>es(n.total)+(n.alta?n.total>1?" altas":" alta":""),oS=n=>n.cartelas.porCajon&&!n.cartelas.pendiente?` + ${Jm(n.cartelas)} \xD7 ${Nt(n.cartelas.unidad)}`:"",Km=n=>n.cartelas.porCajon?`<br><small>${n.cartelas.pendiente?`+ ${es(n.cartelas.total)}, a consultar`:`+ ${Jm(n.cartelas)} \xD7 ${Nt(n.cartelas.unidad)}`}</small>`:"";function lS(n){let e=n.reduce((i,s)=>i+(s.pre&&s.pre.cartelas.pendiente?s.pre.cartelas.total:0),0),t=et.map((i,s)=>{let r=Er(i.cfg);return r&&!r.cumple?s+1:0}).filter(Boolean);return[e&&`El importe no incluye ${es(e)} al forjado: te enviamos su precio aparte.`,t.length&&`Pendiente de revisi\xF3n t\xE9cnica por flecha: l\xEDnea${t.length>1?"s":""} ${t.join(", ")}.`].filter(Boolean).join(" ")}var Qm=()=>`Flecha del caj\xF3n: estimaci\xF3n por c\xE1lculo, sin contrastar con ensayo; no es una garant\xEDa. Viento sobre el caj\xF3n con C<sub>p</sub> ${he(En.cp,2)}, ${he(En.parteExt)} % en la pared exterior y ${he(100-En.parteExt)} % en la interior. Es distinto del C<sub>p</sub> ${he(Jt.CP_PERSIANA,2)} de la persiana, que sirve para elegir su clase seg\xFAn UNE-EN 13659. Admisible: ancho / ${he(En.limiteViento)} por viento y ancho / ${he(En.limite)} hacia abajo. Supone el revoco sin fisurar y adherido, la rigidez del marco estimada, o la que resulta de la inercia que indiques, y forjado de hormig\xF3n macizo. Hacia abajo cuenta con todas las cintas de las dos T fijadas al forjado y tensas. Con cartelas, cuenta con el hueco superior relleno de espuma y las escuadras calzadas. Hay que confirmarlo antes de ejecutar la obra.`,eg=n=>`${n} cinta${n>1?"s":""}`,cS=n=>`<div class="note mt-s"><b>Fija las ${eg(n)} al forjado</b>, tensas, antes de la espuma y del revoco. Van atornilladas a las dos T, ${n/2} en la interior y ${n/2} en la exterior, cada ${he(Gu.paso)} mm. Si en la interior coinciden con una cartela, despl\xE1zalas ${he(Sc)} mm. Una cinta floja no sujeta: la flecha crece lo que mida la holgura.</div>`,hS=n=>`<div class="note mt-s"><b>Montaje obligatorio de las cartelas</b><ol>
  <li>Calza el extremo de cada escuadra de OSB contra el forjado con un taco r\xEDgido.</li>
  <li>Rellena de espuma de poliuretano r\xEDgida (compresi\xF3n de 20 kPa o m\xE1s) todo el hueco entre el caj\xF3n y el forjado, sin zonas vac\xEDas. Deja libre solo el sitio de la cartela.</li>
  <li>Sube la cartela por los colisos hasta pegarla al forjado, fija los dos M10, separados 70 mm y con 100 mm de empotramiento, y aprieta los tornillos a las escuadras.</li>
  <li>Si el pliegue inferior no toca la carpinter\xEDa, pon un suplemento r\xEDgido antes de atornillar. La espuma no sirve ah\xED.</li>
  <li>Pega al final el taco en T de EPS grafitado. Su cabeza de 5 mm debe tapar todo el acero y el OSB, a ras de la pared, sin huecos; despu\xE9s va la placa de yeso.</li>${n.recSup?`
  <li>Recrecido superior: d\xE9jale un paso de 140 mm en cada cartela. La cartela y las escuadras suben por \xE9l hasta el forjado.</li>`:""}${n.recInt?`
  <li>Recrecido interior: deja sin pegar un tramo de 140 mm delante de cada cartela y col\xF3calo al final. Fija tambi\xE9n antes las cintas interiores.</li>`:""}${n.recExt?`
  <li>Recrecido exterior: fija las cintas exteriores antes de pegarlo.</li>`:""}${n.lamina?`
  <li>L\xE1mina ac\xFAstica: se interrumpe 140 mm en cada cartela. Sella las juntas con masilla ac\xFAstica.</li>`:""}</ol></div>`,uS=n=>Na(n)?`marco con inercia de ${he(n.inercia,1)} cm\u2074 (${(Ji[n.inerciaMat]||Ji.madera).nombre.toLowerCase()})`:"marco sin inercia v\xE1lida: no se cuenta";function dS(n){if($("marcoPropio").hidden=n.marco!=="propio",n.marco!=="propio")return;let[e,t]=ci.inercia,i=["alu60","alu70","alu85"].map(s=>En.marcos[s]&&he(En.marcos[s].EI/Ji.aluminio.E*100)).filter(Boolean);$("inerciaNota").classList.toggle("ko",!Na(n)),$("inerciaNota").textContent=Na(n)?`Rigidez que se usa: ${he(Da(n,En.marcos),1)} kN\xB7m\xB2. Como referencia, las series de 60, 70 y 85 mm de la lista equivalen a ${i.join(", ")} cm\u2074 de aluminio.`:`Escribe un valor entre ${e} y ${t} cm\u2074. Mientras tanto, se calcula sin contar el marco.`}function Pm(){Qe&&dS(Qe.cfg),$("flechaNota").innerHTML=Qm();let n=$("flecha"),e=Qe&&Qi(ns(Qe.cfg)),t=Qe&&!e?$a(Qe.cfg):null;if($("flechaDetalle").hidden=!t||!!t.error,!Qe){n.innerHTML="";return}if(e||!t||t.error){n.innerHTML=`<p class="note">${e?`Flecha no calculada: ${ct(e)}.`:t?`Flecha no calculada: ${ct(t.error)}.`:"Calculando la flecha\u2026"}</p>`;return}let i=(o,l,c,d)=>`<div class="kpi ${d}"><div class="kpi-l">${o}</div><div class="kpi-v">${l}</div><div class="kpi-s">${c}</div></div>`,s=o=>`admisible ${he(o,1)} mm`,r=ym(t,he(Qe.cfg.L));n.innerHTML=`<div class="kpis">${i("Hacia la vivienda, por viento",`${he(t.dentro,1)} <small>mm</small>`,s(t.limViento),t.dentro<=t.limViento?"ok":"bad")}${i("Hacia abajo, a largo plazo",`${he(t.abajo,1)} <small>mm</small>`,s(t.lim),t.abajo<=t.lim?"ok":"bad")}${i("Cartelas al forjado",t.N,t.N?`${Ki.espesor} mm, dos M10 cada una`:"ninguna","")}${i("Cintas al forjado",Mc(t),t.cintas.length?`${t.cintas.length} en cada T, tiro hasta ${he(t.tiroCinta)} N`:"no hacen falta","")}</div>
    <div class="per-res mt-s ${t.cumple?"":"ko"}"><b>${t.cumple?`Cumple ${t.N?"con ":""}${es(t.N)}${t.N?" al forjado":""}`:"Pendiente de revisi\xF3n t\xE9cnica"}</b>${t.cumple?"":`<br>${ct(r.charAt(0).toUpperCase()+r.slice(1))}.`}</div>${t.cintas.length?cS(Mc(t)):""}${t.N?hS(Qe.cfg):""}`,$("flechaDatos").innerHTML=[["Rigidez del marco de la ventana",Da(Qe.cfg,En.marcos)?`${he(Da(Qe.cfg,En.marcos),1)} kN\xB7m\xB2${Qe.cfg.marco==="propio"?", con la inercia indicada":", estimada"}`:"no se cuenta"],["Presi\xF3n de viento sobre el caj\xF3n",`${he(t.presion)} Pa`],["Si todo el viento fuera a la pared exterior",`${he(t.exterior,1)} mm`],["Si todo el viento fuera a la pared interior",`${he(t.interior,1)} mm`],["Hacia abajo, inicial",`${he(t.inicial,2)} mm`],["Hacia abajo, si no se fijan las cintas",`${he(t.abajoSin,1)} mm`],...Qe.cfg.revoco>0?[["Tracci\xF3n en el revoco",`${he(t.revoco,2)} de ${he(En.revocoResistencia,1)} MPa`]]:[],...t.N?[["Cartela",`${Ki.ancho} \xD7 ${he(t.fondo,1)} \xD7 ${he(t.alto)} mm, acero S235`],["Empuje por cartela",`${he(t.empuje)} de ${he(t.empujeMax)} N`],["Tracci\xF3n por anclaje M10",`${he(t.traccion,1)} de ${he(t.Nrd,1)} kN`]]:[]].map(([o,l])=>`<tr><th>${o}</th><td>${l}</td></tr>`).join("");let a=kn.get(hi(Qe.cfg));$("mecanica").hidden=!a,a&&tg(a.dibujo,t)}function tg(n,e){let t=n.campo,i=e.zCartelas.map(a=>({z:a,tipo:"cartela"})),s=ng(e).map(a=>({z:a,tipo:"cinta"})),r=(a,o,l)=>a?`<span><i class="${l}"></i>${o}</span>`:"";Bu($("gViento"),{titulo:"Hacia la vivienda, por viento",con:La(t,"viento",0),sin:e.N?La(t,"vientoSin",0):null,nombreCon:e.N?"Con cartelas":"Sin cartelas",nombreSin:"Sin cartelas",lim:e.limViento,luz:t.luz,marcas:i,leyenda:r(e.N,"cartela","m-car"),tip:$("tip")}),Bu($("gPeso"),{titulo:"Hacia abajo, a largo plazo",con:La(t,"peso",1),sin:s.length?La(t,"pesoSin",1):null,nombreCon:s.length?"Con cintas":"Sin cintas",nombreSin:"Sin cintas",lim:e.lim,luz:t.luz,marcas:s,leyenda:r(s.length,"cinta","m-cin"),tip:$("tip")}),um($("gUso"),[{nombre:"Flecha por viento",valor:e.dentro,max:e.limViento,unidad:"mm",d:1},{nombre:"Flecha hacia abajo",valor:e.abajo,max:e.lim,unidad:"mm",d:1},...Qe.cfg.revoco>0?[{nombre:"Tracci\xF3n en el revoco",valor:e.revoco,max:En.revocoResistencia,unidad:"MPa",d:2}]:[],...e.N?[{nombre:"Empuje en la cartela",valor:e.empuje,max:e.empujeMax,unidad:"N",d:0},{nombre:"Tiro del anclaje M10",valor:e.traccion,max:e.Nrd,unidad:"kN",d:1}]:[]]),zu($("secViento"),n,n.u,"Viento"),zu($("secPeso"),n,n.uPeso,"Peso, a largo plazo")}var ng=n=>(n.cintas||[]).map(e=>{let t=n.zCartelas.find(i=>Math.abs(i-e)<Sc);return t===void 0?e:t+(t>n.luz/2?1:-1)*Sc}),Lm;window.addEventListener("resize",()=>{clearTimeout(Lm),Lm=setTimeout(()=>{let n=Qe&&kn.get(hi(Qe.cfg));n&&n.dibujo&&tg(n.dibujo,n.resumen)},150)});function Qu(){let n=Qe&&!Qi(ns(Qe.cfg))?kn.get(hi(Qe.cfg)):null,e=!!(n&&n.dibujo),t=document.querySelector("input[name=sim]:checked").value;document.querySelectorAll("input[name=sim]").forEach(a=>{a.value&&(a.disabled=!e)});let i=t==="viento"?e&&n.resumen.N>0:e&&n.resumen.cintas.length>0,s=$("simSin").checked&&i;if($("simSin").disabled=!i,$("simSinTxt").textContent=t==="peso"?"Ver sin fijar las cintas":"Ver sin cartelas",$("simFila").hidden=!t||!e,!t||!e){di.simular(null);return}let r=di.simular({campo:n.dibujo.campo,caso:t,sin:s,testero:Qe.cfg.testero});$("simMax").textContent=`${he(r.max,r.max<1?2:1)} mm`,$("simEsc").textContent=`Movimiento dibujado \xD7${he(r.escala)}`}var fS="../An%C3%A1lisis%20viento%20persianas.html",pS=Object.keys(Jt.SISTEMAS).sort((n,e)=>Jt.SISTEMAS[e].tipo.localeCompare(Jt.SISTEMAS[n].tipo)||n.localeCompare(e));$("perSistema").innerHTML=["PUR","EX"].map(n=>`<optgroup label="${n==="PUR"?"Conformadas (CONF)":"Extrusionadas (EXTR)"}">${pS.filter(e=>Jt.SISTEMAS[e].tipo===n).map(e=>{let t=Jt.SISTEMAS[e];return`<option value="${e}">${e} \xB7 cobertura ${t.cobertura} mm${t.densidad==="AD"?" \xB7 alta densidad":""}</option>`}).join("")}</optgroup>`).join("");$("perEje").innerHTML=Jt.EJES.map(n=>`<option value="${n}">\xD8 ${n} mm</option>`).join("");$("vientoZona").innerHTML=Object.entries(Jt.VB_ZONA).map(([n,e])=>`<option value="${n}">${n} \xB7 vb ${e} m/s</option>`).join("");$("vientoEntorno").innerHTML=Object.entries(rm).map(([n,e])=>`<option value="${n}">${ct(e)}</option>`).join("");function ig(){$("perSistema").value=mt.sistema,$("perEje").value=String(mt.eje),$("vientoOn").checked=mt.on,$("vientoZona").value=mt.zona,$("vientoEntorno").value=mt.entorno,$("vientoAltura").value=mt.altura,ed()}function ed(){$("vientoOpciones").classList.remove("off")}function mS(){let n=JSON.stringify(mt),e=Number($("vientoAltura").value);mt=Cc({...mt,sistema:$("perSistema").value,eje:$("perEje").value,on:$("vientoOn").checked,zona:$("vientoZona").value,entorno:$("vientoEntorno").value,altura:$("vientoAltura").value.trim()!==""&&e>=Ii.altura[0]&&e<=Ii.altura[1]?e:mt.altura}),ed(),JSON.stringify(mt)!==n&&(zm(),et.length&&$n())}var sg={ok:"ok",panos:"aviso",consultar:"aviso","no-cabe":"ko"};function rg(n){if(!n)return"";let e=n.clase?`clase ${n.clase}`:"por debajo de V2 (se comprueba con V2)";return n.fuera?`${e} \xB7 alto fuera de la tabla ensayada: consultar`:`${e} \xB7 ancho m\xE1x. por pa\xF1o ${he(n.anchoMax)} mm \u2192 ${n.panos===1?"1 pa\xF1o":`${n.panos} pa\xF1os (gu\xEDa intermedia)`}`}var td=n=>n?`${n.sistema} con eje \xD8 ${n.eje} (rollo \xD8 ${he(n.D)} mm)`:"ning\xFAn sistema de la tabla cumple: consultar";function gS(n){if(!n)return'<div class="per-chip">Persiana: sin alto del hueco</div>';let e=n.viento,t=`${ct(n.sistema)} \xD8${n.eje} \xB7 rollo \xD8 ${he(n.D)}/${he(n.camara)} mm${n.cabe?"":" NO CABE"}${e?` \xB7 viento ${e.clase||"< V2"}${e.fuera?": consultar":e.panos>1?`: ${e.panos} pa\xF1os`:""}`:""}`;return`<div class="per-chip ${sg[n.estado]}">Persiana: ${t}${n.estado!=="ok"?` \xB7 alternativa: ${ct(td(n.alternativa))}`:""}</div>`}function xS(n,e){let t=[["Persiana (referencia)",`${ct(mt.sistema)} \xB7 eje \xD8 ${mt.eje} mm${Cs(e.alto)?` \xB7 alto ${he(e.alto)} mm`:" \xB7 sin alto del hueco"}`]];if(!n)return t;t.push(["Rollo de la persiana subida",`\xD8 \u2248 ${he(n.D)} mm = \u221A(eje\xB2 + k \xB7 alto) en c\xE1mara \xD8 ${he(n.camara,1)} mm \xB7 ${n.cabe?"cabe":'<b class="ko">NO CABE</b>'}`]);let i=n.viento;return t.push(["Viento (UNE-EN 13659 \xB7 CTE DB-SE-AE)",i?`zona ${i.zona} (vb ${i.vb} m/s), entorno ${i.entorno}, z ${he(i.altura,1)} m \u2192 p \u2248 ${he(Math.round(i.pa))} Pa \xB7 ${rg(i)}`:"sin comprobar"]),n.estado!=="ok"&&t.push(["Alternativa que cumple",ct(td(n.alternativa))]),t}function _S(n){let e=km(Te),{D:t,Dmax:i}=_c(e),s=i<=n.rollo.D;$("ventanaFila").classList.toggle("off",!ui.on),$("ventanaCierreTxt").textContent=`${Math.round(ui.cierre*100)} %`,$("rolloInfo").className="obra-info"+(s?"":" ko"),$("rolloInfo").textContent=`${mt.sistema} \xB7 eje \xD8 ${mt.eje} \xB7 alto ${he(e.alto)} mm${Cs(Te.alto)?"":" (sin alto del hueco: valor de simulaci\xF3n)"}: rollo subido \xD8 \u2248 ${he(i)} mm en c\xE1mara \xD8 ${he(n.rollo.D,1)} mm${s?" \xB7 cabe":" \xB7 NO CABE"} (ahora \xD8 \u2248 ${he(t)} mm).`;let r=Ic(Te,n),a;if(!r)a=`<p class="note">Indica el alto del hueco (${he(Ii.alto[0])} a ${he(Ii.alto[1])} mm) para comprobar el rollo${mt.on?" y el viento":""} de esta l\xEDnea.</p>`;else{let o=r.viento,l=sg[r.estado],c={ok:"Cumple",panos:`Necesita ${o&&o.panos} pa\xF1os`,consultar:"Consultar al fabricante","no-cabe":"El rollo no cabe en la c\xE1mara"}[r.estado];a=`<div class="per-res ${l}"><b>${c}</b> <small>\xB7 l\xEDnea en edici\xF3n, hueco ${he(r.ancho)} \xD7 ${he(r.alto)} mm</small>
      <ul><li>Rollo subido: \xD8 \u2248 ${he(r.D)} mm (${ct(r.sistema)}, eje \xD8 ${r.eje}) en c\xE1mara \xD8 ${he(r.camara,1)} mm \xB7 ${r.cabe?"cabe":"<b>no cabe</b>"}</li>
      ${o?`<li>Viento: p \u2248 ${he(Math.round(o.pa))} Pa (vb ${o.vb} m/s \xB7 c<sub>e</sub> ${he(o.ce,2)} \xB7 C<sub>p</sub> ${he(Jt.CP_PERSIANA,2)} \xB7 z ${he(o.altura,1)} m) \u2192 ${rg(o)}</li>`:""}
      ${r.estado!=="ok"?`<li>Alternativa: ${ct(td(r.alternativa))}</li>`:""}</ul></div>`}$("persianaRes").innerHTML=a,$("vientoNota").textContent=mt.on?"Zona seg\xFAn el mapa de la Figura D.1 del CTE (por ejemplo, Bilbao, A Coru\xF1a y Barcelona: C; Zaragoza, Murcia y Vigo: B; Madrid, Sevilla y Val\xE8ncia: A). Ancho m\xE1ximo por pa\xF1o seg\xFAn las tablas del sistema.":"Sin marcar la casilla, de la persiana solo se comprueba que el rollo cabe. La zona, el entorno y la altura se usan siempre para la flecha del caj\xF3n."}function yS(){let n=mt;return`<p class="note"><b>Persiana:</b> ${ct(n.sistema)}, eje \xD8 ${n.eje} mm; rollo \xD8 = \u221A(eje\xB2 + k \xB7 alto). ${n.on?`<b>Viento</b> (orientativo, no cambia el precio): zona ${n.zona} (vb ${Jt.VB_ZONA[n.zona]} m/s), entorno ${n.entorno}, altura del hueco m\xE1s alto ${he(n.altura,1)} m, C<sub>p</sub> ${he(Jt.CP_PERSIANA,2)}; clase seg\xFAn UNE-EN 13659 y ancho m\xE1ximo por pa\xF1o seg\xFAn las tablas del sistema. El fabricante de la persiana debe confirmar el sistema.`:"Resistencia al viento no comprobada."}</p>`}document.addEventListener("click",n=>{let e=n.target.closest("#lnkViento");if(!e)return;let i=(et.length?et.map((r,a)=>({c:r.cfg,ref:r.cfg.referencia||`L\xEDnea ${a+1}`})):[{c:Te,ref:Te.referencia||"Hueco"}]).filter(r=>Cs(r.c.alto)&&r.c.ancho>0).map(r=>({ref:r.ref,planta:+(mt.altura/Jt.ALTURA_PLANTA).toFixed(3),ancho:r.c.ancho,alto:r.c.alto})),s={zona:mt.on?mt.zona:null,aspereza:mt.entorno,altura:mt.altura,sistema:mt.sistema,eje:mt.eje,huecos:i};e.href=`${fS}#presupuestador=${encodeURIComponent(JSON.stringify(s))}`});$("vientoOn").addEventListener("change",ed);var Xu=(n=Te)=>Kc(n,Ke),Is=n=>he(Math.round(n));function vS(n){let e=ks(n,Te,Xu()),t;if(!e.fiable)t=`<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">no estimable</div></div>
    <p class="note">La pared interior sola pesa \u2248 ${he(e.mInf,1)} kg/m\xB2: por debajo de ${he(5)} kg/m\xB2 la ley de masa no es aplicable. Marca la placa de yeso o a\xF1ade la l\xE1mina ac\xFAstica para obtener una referencia.</p>`;else{let i="";if(!e.lamina)try{let s=Di({...Te,lamina:5}),r=ks(s,Te,Xu());i=` \xB7 con l\xE1mina ac\xFAstica de 5 mm \u2248 ${Is(r.Dne)} dB`}catch{}t=`<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">\u2248 ${Is(e.Dne)} <small>dB</small></div><div class="kpi-s">solo referencia</div></div>
    <p class="note">Pared interior: R<sub>A</sub> \u2248 ${Is(e.RA)} dBA (franja inferior ${he(e.mInf,1)} kg/m\xB2 \u2192 ${Is(e.rInf)} dBA; franja superior sin l\xE1mina ${he(e.mSup,1)} kg/m\xB2 \u2192 ${Is(e.rSup)} dBA) \xB7 cara interior ${he(e.S,2)} m\xB2${i}.</p>`}return $("acustica").innerHTML=t+`<div class="warn aviso-ac"><b>Solo como referencia.</b> ${ct($d)}${e.pyl?"":" Sin la placa de yeso el valor es todav\xEDa menos fiable."}</div>`,e}function ag(n,e){let t=Vd(n,e,Ke);return{Dne:t.acustica&&t.acustica.fiable?t.acustica.Dne:null,co2:t.co2?t.co2.co2:NaN}}var og=n=>`<span title="Dn,e,A estimado por ley de masa: solo referencia">${n.Dne===null?"D<sub>n,e,A</sub> no estimable":`D<sub>n,e,A</sub> \u2248 ${Is(n.Dne)} dB`}</span><br>${Number.isFinite(n.co2)?`${he(n.co2,1)} kg CO\u2082e/ud`:"CO\u2082 \u2014"}`,lg=(n,e)=>n>0?`<p class="note">Huella de producci\xF3n del presupuesto (A1-A3, cuna a puerta): <b>\u2248 ${he(n,0)} kg CO\u2082e</b>${e?"":" (sin las l\xEDneas con error)"}. Factores gen\xE9ricos (EPS 3,50 \xB7 OSB 0,418 \xB7 acero galvanizado 2,70 \xB7 l\xE1mina ac\xFAstica 1,51 kg CO\u2082e/kg); no incluye placa de yeso, cola, tornillos, embalaje ni transporte. Atenuaci\xF3n D<sub>n,e,A</sub>: estimaci\xF3n por ley de masa, solo referencia; no sustituye a un ensayo.</p>`:"";function bS(n,e){let t=e.medidas,i=Te,s=vn(Ke,i.material),r=[["Tipo",n.catalogo?"Cat\xE1logo":`${Zu(i)} \xB7 requiere revisi\xF3n t\xE9cnica`],["Dimensiones (P \xD7 H \xD7 L)",`${he(n.P,1)} \xD7 ${he(n.H,1)} \xD7 ${he(t.longitud)} mm`],["Recrecidos",Os(i)?`${ct(Dn.nombre)} \u03BB ${he(Dn.lambda,3)}: ${Ju(i)} mm \xB7 ${he(t.volRecrecido,4)} m\xB3 \xB7 secci\xF3n total ${he(n.envolvente.ancho,1)} \xD7 ${he(n.envolvente.alto,1)} mm`:"sin recrecidos"],["Hueco / apoyos",`${i.ancho} mm \xB7 izq. ${i.apoyoIzq} mm \xB7 der. ${i.apoyoDer} mm`],["Pared interior (m\xEDnimo frente al rollo)",`${he(n.L,1)} mm`],["Pared exterior (m\xEDnimo frente al rollo)",`${he(n.ext,1)} mm`],["Tapa superior",`${he(n.formato.tapa)} mm \xB7 ${he(n.formato.sup)} mm como m\xEDnimo sobre el rollo`],["\xD8 c\xE1mara del rollo",`${he(n.rollo.D,1)} mm`],["Abertura inferior entre paredes",`${he(n.b-n.a,1)} mm`],["Material",`${s.nombre} \xB7 \u03BB ${he(s.lambda,3)} W/(m\xB7K)`],["Testeros",`2 \xD7 OSB ${i.testero} mm`],["Volumen de EPS",`${he(t.volEPS,4)} m\xB3`],["Premarco",n.premarco?`${ct(n.premarco.nombre)} \xB7 ${he(n.premarco.D,1)} \xD7 ${he(n.premarco.H,1)} mm \xB7 alojamiento ${he(n.premarco.xP,1)} \xD7 ${he(n.premarco.yP,1)} mm en la base de la pared interior \xB7 sustituye al perfil T interior \xB7 de obra, no se suministra`:"sin premarco"],["L\xE1mina ac\xFAstica (cara del rollo, pared interior)",i.lamina?`${ct(Fa.nombre)} ${i.lamina} mm \xB7 ${he(t.m2Lamina,3)} m\xB2 \xB7 \u03BB ${he(Fa.lambda,3)}`:"sin l\xE1mina"],["Atenuaci\xF3n ac\xFAstica (referencia, no ensayada)",(()=>{let a=ks(n,i,Xu(i));return a.fiable?`D<sub>n,e,A</sub> \u2248 ${Is(a.Dne)} dB (estimaci\xF3n por ley de masa)`:"no estimable sin placa de yeso ni l\xE1mina"})()],["Huella de CO\u2082 (A1-A3, por caj\xF3n)",(()=>{try{let a=so(n,i,Ke);return`\u2248 ${he(a.co2,1)} kg CO\u2082e \xB7 ${he(a.kg,2)} kg de material (${a.filas.map(o=>`${ct(o.nombre.split(" (")[0])} ${he(o.kg,2)} kg`).join(" \xB7 ")}). Factores gen\xE9ricos; detalle y fuentes en la Calculadora de CO\u2082`}catch{return"\u2014"}})()],...xS(Ic(i,n),i),["Flecha del caj\xF3n (estimaci\xF3n, sin ensayo)",Zm(i)],["Cara interior",xn(i)?`placa de yeso ${xn(i).texto} \xB7 ${he(xn(i).masa,1)} kg/m\xB2 \xB7 \u03BB ${he(xn(i).lambda,2)} (obra; solo para el c\xE1lculo, no se suministra)`:"sin placa"]];$("datos").innerHTML=r.map(([a,o])=>`<tr><th>${a}</th><td>${o}</td></tr>`).join("")}function cg(n,e){let t=vn(Ke,n.material);return`${n.personalizada?`<span class="badge">${Zu(n)}</span> `:""}P ${he(n.P,1)} \xB7 H ${he(n.H,1)} \xB7 pared int. ${he(n.L,1)} mm<br>
    <small>L ${he(n.ancho+n.apoyoIzq+n.apoyoDer)} mm (hueco ${n.ancho}${Cs(n.alto)?` \xD7 ${n.alto}`:""} + ${n.apoyoIzq}/${n.apoyoDer}) \xB7 ${ct(t.nombre)} \xB7 testeros ${n.testero} mm${Os(n)?` \xB7 recrecidos ${Ju(n)} mm`:""}${n.lamina?` \xB7 l\xE1mina ac\xFAstica ${n.lamina} mm`:""}${n.premarco?` \xB7 sobre premarco ${ct(XM(n.premarco))}`:""}${xn(n)?` \xB7 PYL ${xn(n).texto} (c\xE1lculo)`:""}${n.marco==="propio"?` \xB7 ${uS(n)}`:""}</small>${e===void 0?"":gS(e)}${rS(n)}`}function nd(n){try{let e=Di(n.cfg);return{sec:e,pre:to(e,Ku(n.cfg),Ke),err:Jc(n.cfg,Ke.limites),per:Ic(n.cfg,e)}}catch(e){return{err:[e.message]}}}function $n(){if($("nLineas").textContent=et.length?`${et.length} l\xEDnea${et.length>1?"s":""}`:"",["btnTermTodas","btnDxfTodas","btnIfcTodas","btnAislanthermTodas","btnImprimir","btnExportar","btnVaciar"].forEach(r=>{$(r).disabled=!et.length}),!et.length){$("lineas").innerHTML='<p class="note">Todav\xEDa no hay l\xEDneas. Configura un caj\xF3n y pulsa \xABA\xF1adir al presupuesto\xBB. Puedes a\xF1adir tantas como ventanas tenga la obra.</p>',za();return}let n=[],e='<div class="tabla-scroll"><table class="t lineas"><tr><th>#</th><th>Referencia</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th title="Atenuaci\xF3n ac\xFAstica estimada (ley de masa, solo referencia) y huella de producci\xF3n A1-A3 por caj\xF3n">Ac\xFAstica \xB7 CO\u2082</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th><th></th></tr>',t=0,i=!0;et.forEach((r,a)=>{let{sec:o,pre:l,err:c,per:d}=nd(r);l&&!c.length&&n.push(l.base);let p=o&&!c.length?ag(o,r.cfg):null;p&&Number.isFinite(p.co2)?t+=p.co2*r.cfg.cantidad:i=!1;let f=r.termico&&Ns(r.cfg)===r.termico.clave?r.termico:Sr(r.cfg)||null,x=f?`<span class="${f.cumpleFRsi?"":"ko"}">U ${Zt(f.U,3)}<br>f<sub>Rsi</sub> ${Zt(f.fRsi,3)}</span>${jm(r.cfg,f)}`:`<button class="btn btn-out btn-xs" data-acc="term" data-i="${a}" type="button">Calcular</button>`;e+=`<tr class="${An===a?"editando":""}"><td>${a+1}</td><td>${ct(r.cfg.referencia)||"\u2014"}</td><td>${cg(r.cfg,d)}${c.length?`<div class="ko">${ct(c.join(" \xB7 "))}</div>`:""}</td>
      <td class="term">${x}</td><td class="term">${p?og(p):"\u2014"}</td><td class="r">${r.cfg.cantidad}</td><td class="r">${l?Nt(l.unidad)+Km(l):"\u2014"}</td><td class="r"><b>${l?Nt(l.base):"\u2014"}</b></td>
      <td class="acc"><button class="btn btn-out btn-xs" data-acc="editar" data-i="${a}" type="button">Editar</button><button class="btn btn-out btn-xs" data-acc="dup" data-i="${a}" type="button">Duplicar</button><button class="btn btn-out btn-xs" data-acc="dxf" data-i="${a}" type="button">DXF</button><button class="btn btn-out btn-xs" data-acc="ifc" data-i="${a}" type="button">BIM</button><button class="btn btn-out btn-xs" data-acc="informe" data-i="${a}" type="button">Informe</button><button class="btn btn-out btn-xs del" data-acc="borrar" data-i="${a}" type="button" aria-label="Eliminar l\xEDnea ${a+1}">\u2715</button></td></tr>`});let s=no(n,Ke);e+=`<tr class="subt"><td colspan="7">Base imponible</td><td class="r">${Nt(s.base)}</td><td></td></tr>
        <tr class="subt"><td colspan="7">IVA ${he(Ke.iva*100)} %</td><td class="r">${Nt(s.iva)}</td><td></td></tr>
        <tr class="total"><td colspan="7">TOTAL</td><td class="r">${Nt(s.total)}</td><td></td></tr></table></div>
        ${lg(t,i)}`,$("lineas").innerHTML=e,za(),sS()}function MS(){if(!Qe)return;let n=Sr(Qe.cfg),e={cfg:{...Qe.cfg},termico:n?{...n,clave:Ns(Qe.cfg)}:null,flecha:Er(Qe.cfg)};An!==null?(et[An]={...et[An],...e},nn(`L\xEDnea ${An+1} actualizada`),Ar()):(et.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),...e}),nn(`L\xEDnea ${et.length} a\xF1adida al presupuesto`),$("referencia").value=""),Ls(),$n(),Kt()}function SS(n){An=n,Te={...Ds(),...et[n].cfg},Lc(),$("modoEdicion").hidden=!1,$("modoEdicion").innerHTML=`Editando la <b>l\xEDnea ${n+1}</b>${et[n].cfg.referencia?" \xB7 "+ct(et[n].cfg.referencia):""}`,$("btnAnadir").textContent=`Guardar cambios en la l\xEDnea ${n+1}`,$("btnCancelar").hidden=!1,Kt({reencuadrar:!0}),$n(),window.scrollTo({top:0,behavior:"smooth"})}function Ar(){An=null,$("modoEdicion").hidden=!0,$("btnAnadir").textContent="A\xF1adir al presupuesto",$("btnCancelar").hidden=!0,$n()}$("lineas").addEventListener("click",async n=>{let e=n.target.closest("button[data-acc]");if(!e)return;let t=Number(e.dataset.i),i=et[t];if(e.dataset.acc==="editar")SS(t);else if(e.dataset.acc==="dup")et.splice(t+1,0,{...JSON.parse(JSON.stringify(i)),id:Date.now().toString(36)}),Ls(),$n(),nn(`L\xEDnea ${t+1} duplicada`);else if(e.dataset.acc==="borrar"){if(!confirm(`\xBFEliminar la l\xEDnea ${t+1}${i.cfg.referencia?" ("+i.cfg.referencia+")":""}?`))return;et.splice(t,1),An===t?Ar():An!==null&&An>t&&An--,Ls(),$n()}else if(e.dataset.acc==="dxf")id([{cfg:i.cfg,titulo:`L\xEDnea ${t+1}`}]);else if(e.dataset.acc==="ifc")sd([{cfg:i.cfg,titulo:`L\xEDnea ${t+1}`}]);else if(e.dataset.acc==="term"){e.disabled=!0,e.textContent="\u2026";try{await ka(i.cfg)}catch(s){nn("Error: "+s.message)}$n(),Ba()}else e.dataset.acc==="informe"&&pg(i.cfg,`L\xEDnea ${t+1}`)});async function ES(){let n=$("btnTermTodas");n.disabled=!0;try{for(let e=0;e<et.length;e++)if(!Sr(et[e].cfg)){n.textContent=`Calculando ${e+1}/${et.length}\u2026`;try{await ka(et[e].cfg)}catch(t){nn(`L\xEDnea ${e+1}: ${t.message}`)}}}finally{n.textContent="Calcular t\xE9rmica de todas",n.disabled=!1,$n(),Ba()}}function Va(n,e,t){let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e],{type:t})),i.download=n,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1e3)}var Rc=n=>(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w-]+/g,"_").slice(0,30);function id(n){let e=n.map(({cfg:s,titulo:r})=>({sec:Di(s),cfg:{...s,fecha:Dm(),catalogoPlacas:ts},titulo:r})),t,i;if(e.length===1){let{sec:s,cfg:r,titulo:a}=e[0];i=e[0].titulo?Hc(e):Rd(s,r),t=`cajon_tunel_${s.grande?"GF_":""}P${s.P}_L${s.L}_H${s.H}${Os(r)?`_R${r.recSup||0}-${r.recInt||0}-${r.recExt||0}`:""}_${r.ancho+r.apoyoIzq+r.apoyoDer}mm${r.referencia?"_"+Rc(r.referencia):""}${a?"_"+Rc(a):""}.dxf`}else i=Hc(e),t=`presupuesto_cajon_tunel_${e.length}_lineas.dxf`;Va(t,Cd(i),"application/dxf"),nn(`DXF descargado: ${t}`)}function sd(n){let e=n.map(({cfg:a,titulo:o})=>{let l=Di(a),c=vn(Ke,a.material);return{sec:l,cfg:a,pre:to(l,a,Ke),termico:Sr(a),titulo:o,matEPS:{nombre:c.nombre,lambda:c.lambda,densidad:c.densidad},matRec:{nombre:Dn.nombre,lambda:Dn.lambda,densidad:Dn.densidad},lamina:Fa,placa:xn(a),persiana:Ic(a,l),cp:Jt.CP_PERSIANA}}),t=e.filter(a=>!a.termico).length,i=e[0].cfg,s=e[0].sec,r=e.length===1?`cajon_tunel_${s.grande?"GF_":""}P${s.P}_L${s.L}_H${s.H}_${i.ancho+i.apoyoIzq+i.apoyoDer}mm${i.referencia?"_"+Rc(i.referencia):""}${e[0].titulo?"_"+Rc(e[0].titulo):""}.ifc`:`presupuesto_cajon_tunel_${e.length}_lineas.ifc`;Va(r,Pd(e,{nombreArchivo:r,condiciones:Vt,nucleo:Ac}),"application/x-step"),nn(`BIM descargado: ${r}${t?` \xB7 ${t===1&&e.length===1?"sin":t+" sin"} resultados t\xE9rmicos (calcula antes para incluirlos)`:""}`)}function hg(n){return Cm(n.map(({cfg:e,titulo:t})=>({nombre:`${t?t+" \xB7 ":""}${e.referencia?e.referencia+" \xB7 ":""}P${e.P} L${e.L} H${e.H}${Os(e)?` \xB7 rec. ${e.recSup||0}/${e.recInt||0}/${e.recExt||0}`:""}`,modelo:Hm(e),ti:Vt.ti,te:Vt.te})))}function ug(n){let e=JSON.stringify(hg(n));try{localStorage.setItem($M,e)}catch{Va("Aislantherm_v2_cajon.json",e,"application/json"),nn("No se pudo pasar directamente: abre el .json descargado en Aislantherm v2");return}window.open(VM,"_blank")}function dg(n,e){$("impresion").className="impresion "+e,$("impresion").innerHTML=n,setTimeout(()=>window.print(),60)}var fg=n=>`<div class="f-cab"><span class="logo">AISLAN<b>TECH</b></span><div><b>${n}</b><br>${Dm()}</div></div>`;async function pg(n,e=""){nn("Preparando el informe t\xE9rmico\u2026");let t;try{t=await ka(n)}catch(d){nn("Error en el c\xE1lculo: "+d.message);return}let i=t.resumen,s=Di(n),r=vn(Ke,n.material),a=document.createElement("canvas");a.width=1100,a.height=900,qu(a,t.r,t.modelo,Vt);let o=t.r,l=Object.values(t.modelo.materiales),c=`${fg("Informe t\xE9rmico \xB7 caj\xF3n t\xFAnel a medida")}
  <h3>${ct(e)}${n.referencia?" \xB7 "+ct(n.referencia):""}</h3>
  <p>${s.catalogo?"Secci\xF3n de cat\xE1logo":`<b>${s.grande?"Secci\xF3n de gran formato (pared exterior \xD7 1,8 y tapa \xD7 1,5)":"Secci\xF3n personalizada"} (pendiente de revisi\xF3n t\xE9cnica)</b>`}: profundidad ${he(s.P,1)} mm, altura ${he(s.H,1)} mm, pared interior ${he(s.L,1)} mm, \xD8 c\xE1mara del rollo ${he(s.rollo.D,1)} mm. Longitud ${he(n.ancho+n.apoyoIzq+n.apoyoDer)} mm.${Os(n)?` Recrecidos de ${ct(Dn.nombre)} (\u03BB ${he(Dn.lambda,3)}): ${Ju(n)} mm; secci\xF3n total ${he(s.envolvente.ancho,1)} \xD7 ${he(s.envolvente.alto,1)} mm.`:""}</p>
  <div class="kpis imp">${qm(i)}<div class="kpi"><div class="kpi-l">L<sup>2D</sup></div><div class="kpi-v">${Zt(i.L2D,4)} <small>W/(m\xB7K)</small></div></div></div>
  <div class="f-g"><img src="${a.toDataURL("image/png")}" alt="Campo de temperaturas"><div>${ro(s,n,ts)}</div></div>
  <h3>Materiales</h3>
  <table class="t">${l.map(d=>`<tr><th>${ct(d.nombre)}</th><td>${d.kind==="solid"?"\u03BB = "+he(d.k,3)+" W/(m\xB7K)":d.kind==="cav_vent"?"ambiente exterior, Rs = 0,13 m\xB2K/W":d.kind==="cav_slight"?"2 \xB7 \u03BBeq (ISO 10077-2)":"\u03BBeq seg\xFAn ISO 10077-2 (cavidad no ventilada)"}</td></tr>`).join("")}</table>
  <h3>Condiciones y m\xE9todo</h3>
  <table class="t">
    <tr><th>Temperaturas</th><td>\u03B8i = ${Vt.ti} \xB0C \xB7 \u03B8e = ${Vt.te} \xB0C</td></tr>
    <tr><th>U (ISO 10077-2)</th><td>Rsi = 0,13 \xB7 Rse = 0,04 m\xB2K/W \xB7 U = L2D / altura de la cara interior (${he(s.envolvente.alto,1)} mm)</td></tr>
    <tr><th>fRsi (ISO 13788)</th><td>Rsi = 0,25 m\xB2K/W \xB7 criterio fRsi \u2265 ${he(Vt.fRsiMin,2)}</td></tr>
    <tr><th>Contornos</th><td>Cara interior: ${xn(n)?`placa de yeso ${ct(xn(n).texto)}, \u03BB ${he(xn(n).lambda,2)}`:"EPS sin placa"} (Rsi) \xB7 cara exterior (Rse) \xB7 base y coronaci\xF3n adiab\xE1ticas (caj\xF3n aislado)</td></tr>
    <tr><th>C\xE1lculo</th><td>Diferencias finitas 2D, gradiente conjugado \xB7 resoluci\xF3n ${i.res||Vt.resolucion} \xB7 convergencia ${i.convergido?"OK":"NO"} (balance U ${o.conv.U.balance.toExponential(1)}) \xB7 independencia de malla \u0394L2D ${i.malla!==null?Zt(i.malla*100,2)+" %":"\u2014"} (criterio &lt; 1 %)</td></tr>
    <tr><th>Software</th><td>N\xFAcleo Aislantherm ${ct(Ac)}. Bater\xEDa de verificaci\xF3n con soluciones exactas (muro multicapa, Laplace 2D, \u03BBeq de cavidades, regiones anidadas): 9/9 casos OK.</td></tr>
  </table>
  <p class="note"><b>Alcance.</b> C\xE1lculo del caj\xF3n aislado, con base y coronaci\xF3n adiab\xE1ticas. No incluye el puente t\xE9rmico de su instalaci\xF3n en obra (muro, dintel, carpinter\xEDa, gu\xEDa). Para \u03A8 y el fRsi en obra hay que modelar el encuentro completo en Aislantherm v2. Los \u03BB son ${Ke.ejemplo?"orientativos":"los de la tarifa"}: para documentaci\xF3n oficial usa el \u03BBD declarado (DoP) del material.${s.catalogo?"":" La geometr\xEDa personalizada se genera con las reglas del modelo CAD de cat\xE1logo y debe revisarse antes de fabricar."}</p>`;dg(c,"informe")}function AS(){let n=[],e=0,t=!0,i="";et.forEach((r,a)=>{let{sec:o,pre:l,per:c,err:d}=nd(r);if(!l)return;n.push(l.base);let p=Sr(r.cfg),f=d.length?null:ag(o,r.cfg);f&&Number.isFinite(f.co2)?e+=f.co2*r.cfg.cantidad:t=!1,i+=`<tr><td>${a+1}</td><td class="mini">${ro(o,r.cfg,ts)}</td><td><b>${ct(r.cfg.referencia)||"\u2014"}</b><br>${cg(r.cfg,c)}</td>
      <td>${p?`U ${Zt(p.U,3)}<br>fRsi ${Zt(p.fRsi,3)}${jm(r.cfg,p)}`:"\u2014"}</td><td>${f?og(f):"\u2014"}</td><td class="r">${r.cfg.cantidad}</td><td class="r">${Nt(l.unidad)}${Km(l)}</td><td class="r">${Nt(l.base)}</td></tr>`});let s=no(n,Ke);dg(`${fg("Presupuesto \xB7 caj\xF3n t\xFAnel a medida")}
    <table class="t lineas"><tr><th>#</th><th>Secci\xF3n</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th>Ac\xFAstica \xB7 CO\u2082</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th></tr>${i}
    <tr class="subt"><td colspan="7">Base imponible</td><td class="r">${Nt(s.base)}</td></tr><tr class="subt"><td colspan="7">IVA ${he(Ke.iva*100)} %</td><td class="r">${Nt(s.iva)}</td></tr>
    <tr class="total"><td colspan="7">TOTAL</td><td class="r">${Nt(s.total)}</td></tr></table>
    ${lg(e,t)}
    <p class="note">${Ke.ejemplo?"<b>TARIFA DE EJEMPLO, sin validez comercial.</b> ":""}Precio orientativo sujeto a revisi\xF3n t\xE9cnica. U y fRsi: caj\xF3n aislado, c\xE1lculo Aislantherm v2 (Rsi 0,13 / 0,25; \u03B8i ${Vt.ti} \xB0C, \u03B8e ${Vt.te} \xB0C). Las l\xEDneas personalizadas requieren revisi\xF3n t\xE9cnica antes de fabricar.</p><p class="note">${Qm()}</p>${yS()}`,"presupuesto")}function TS(){Va(`presupuesto_cajon_tunel_${new Date().toISOString().slice(0,10)}.json`,JSON.stringify({formato:"aislantech-presupuesto-cajon",version:2,fecha:new Date().toISOString(),persiana:mt,lineas:et},null,1),"application/json")}function wS(n){let e=new FileReader;e.onload=()=>{try{let t=JSON.parse(e.result);if(t.formato!=="aislantech-presupuesto-cajon"||!Array.isArray(t.lineas))throw new Error("no es un presupuesto de caj\xF3n t\xFAnel");let i=t.lineas.filter(s=>s&&s.cfg).map(s=>({id:s.id||Date.now().toString(36),cfg:{...Ds(),...s.cfg},termico:s.termico||null,flecha:s.flecha||null}));if(et.length&&!confirm(`\xBFSustituir las ${et.length} l\xEDneas actuales por las ${i.length} del archivo?`))return;et=i,t.persiana&&(mt=Cc(t.persiana),zm(),ig()),Ar(),Ls(),Kt(),nn(`${i.length} l\xEDneas cargadas${t.persiana?" (con su persiana y viento)":""}`)}catch(t){nn("Archivo no v\xE1lido: "+t.message)}},e.readAsText(n)}function nn(n){let e=$("toast");e.textContent=n,e.classList.add("on"),clearTimeout(nn._t),nn._t=setTimeout(()=>e.classList.remove("on"),2800)}$("form").addEventListener("input",n=>{n.target.name!=="tipoSec"&&Kt()});$("form").addEventListener("change",n=>{if(n.target.name==="tipoSec"){if(n.target.value==="per")$("Pp").value=Te.P,$("Lp").value=Te.L,$("Hp").value=Te.H||pi;else if(n.target.value==="gran"){let e=Za,t=(i,s,r)=>i>=e[s][0]&&i<=e[s][1]?i:r;$("Pp").value=t(Te.P,"P",320),$("Lp").value=Te.L,$("Hp").value=t(Te.H,"H",320)}Vm()}Kt()});$("form").addEventListener("submit",n=>n.preventDefault());$("btnAnadir").addEventListener("click",MS);$("btnCancelar").addEventListener("click",()=>{Ar(),Te=Ds(),Lc(),Kt({reencuadrar:!0})});$("btnDxf").addEventListener("click",()=>Qe&&id([{cfg:Qe.cfg}]));$("btnIfc").addEventListener("click",()=>Qe&&sd([{cfg:Qe.cfg}]));$("btnCO2").addEventListener("click",()=>Qe&&zd(Bd(Qe.sec,Qe.cfg,Ke),"../Calculadora%20de%20CO2.html"));$("btnIfcTodas").addEventListener("click",()=>sd(et.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));$("btnTermico").addEventListener("click",QM);$("btnInforme").addEventListener("click",()=>Qe&&pg(Qe.cfg,An!==null?`L\xEDnea ${An+1}`:"Configuraci\xF3n en edici\xF3n"));$("btnAislantherm").addEventListener("click",()=>Qe&&ug([{cfg:Qe.cfg}]));$("btnProyecto").addEventListener("click",()=>Qe&&Va("Aislantherm_v2_cajon.json",JSON.stringify(hg([{cfg:Qe.cfg}])),"application/json"));$("btnTermTodas").addEventListener("click",ES);$("btnDxfTodas").addEventListener("click",()=>id(et.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));$("btnAislanthermTodas").addEventListener("click",()=>ug(et.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));$("btnImprimir").addEventListener("click",AS);$("btnExportar").addEventListener("click",TS);$("fichImportar").addEventListener("change",n=>{n.target.files[0]&&wS(n.target.files[0]),n.target.value=""});$("btnVaciar").addEventListener("click",()=>{confirm("\xBFVaciar el presupuesto? Se eliminan todas las l\xEDneas.")&&(et=[],Ar(),Ls(),$n())});$("muro").addEventListener("change",()=>Kt());$("corte").addEventListener("change",()=>{$("posCorte").disabled=!$("corte").checked,Kt(),$("corte").checked?di.encuadrarCorte():di.encuadrar()});$("posCorte").addEventListener("input",()=>Kt());$("fijaciones").addEventListener("change",()=>Kt());$("simRampa").style.background=hm;document.querySelectorAll("input[name=sim]").forEach(n=>n.addEventListener("change",()=>{n.value&&$("corte").checked&&$("corte").click(),Qu()}));$("simSin").addEventListener("change",Qu);$("btnEncuadrar").addEventListener("click",()=>$("corte").checked?di.encuadrarCorte():di.encuadrar());$("btnReiniciar").addEventListener("click",()=>{Ar(),Te=Ds(),Lc(),Kt({reencuadrar:!0})});$("btnEnlace").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.href),nn("Enlace copiado: abre esta misma configuraci\xF3n")}catch{nn("No se pudo copiar; copia la direcci\xF3n de la barra del navegador")}});var CS={obraMuro:["muro",100,1e3],obraHolgura:["holgura",0,300],obraCanto:["canto",100,600]};for(let[n,[e,t,i]]of Object.entries(CS))$(n).value=Oa[e],$(n).addEventListener("input",()=>{let s=Number($(n).value);if(!(!Number.isFinite(s)||s<t||s>i)){Oa[e]=s;try{localStorage.setItem(Um,JSON.stringify(Oa))}catch{}Kt()}});$("ventana").checked=ui.on;$("ventanaCierre").value=Math.round(ui.cierre*100);function mg(){ui.on=$("ventana").checked,ui.cierre=Number($("ventanaCierre").value)/100,WM(),Kt()}$("ventanaCierre").addEventListener("input",mg);$("ventana").addEventListener("change",()=>{mg(),$("corte").checked||di.encuadrar()});function gg(){$("pylOpciones").classList.toggle("off",!$("pyl").checked);for(let n of["pylCapas","pylEspesor","pylTipo"])$(n).disabled=!$("pyl").checked}$("pyl").addEventListener("change",gg);var xg=()=>$("obraFila").classList.toggle("off",!$("muro").checked);$("muro").addEventListener("change",xg);var RS=(Ke.servidorPrecios||"").replace(/\/api\/precios-cajon$/,"/api/order-cajon"),IS="2026-12d",rd="aislantech.presupuestador.cajon.cliente",_g=["nombre","email","telefono","direccion","cp","facturacion"],Ps=(()=>{try{return JSON.parse(localStorage.getItem(rd))||{}}catch{return{}}})();for(let n of _g)$("c_"+n).value=Ps[n]||"",$("c_"+n).addEventListener("input",()=>{Ps[n]=$("c_"+n).value;try{localStorage.setItem(rd,JSON.stringify(Ps))}catch{}za()});$("entrega").value=qc[Ps.entrega]?Ps.entrega:"barcelona";$("acepto").addEventListener("change",()=>za());$("entrega").addEventListener("change",()=>{Ps.entrega=$("entrega").value;try{localStorage.setItem(rd,JSON.stringify(Ps))}catch{}za()});function yg(){let n=et.map(nd),e=n.every(i=>i.pre&&!i.err.length),t=Nd(n.filter(i=>i.pre).map(i=>i.pre.base),Ke,$("entrega").value);return{calc:n,validas:e,t}}function za(){let{calc:n,validas:e,t}=yg(),i=$("entrega").value,s=i==="taller",r=i==="consultar",a=Xc(Ke),o=Math.max(0,a-t.subtotal),l=Nt(a).replace(/,00(?=\s*€)/,"");document.querySelectorAll(".pedido .envio").forEach(f=>f.classList.toggle("off",s)),$("entregaNota").textContent=i==="barcelona"?`Env\xEDo gratuito a la provincia de Barcelona (CP 08xxx) en pedidos desde ${l} sin IVA.`+(o>0&&et.length?` Te faltan ${Nt(o)}.`:""):s?"Sin portes. Taller: Riera, 3 \xB7 08393 Caldes d'Estrac (Barcelona). Te avisamos cuando est\xE9 listo.":`Fuera de la provincia de Barcelona, o en pedidos por debajo de ${l}: te enviamos el precio del transporte y el pedido se paga cuando lo confirmes.`,$("totalesPedido").innerHTML=`<tr><td>Cajones (${et.length} l\xEDnea${et.length===1?"":"s"})</td><td class="r">${Nt(t.subtotal)}</td></tr>
    <tr><td>${s?"Portes (recogida en taller)":r?"Transporte":"Portes (provincia de Barcelona)"}</td><td class="r">${r?"a consultar":Nt(t.portes)}</td></tr>
    <tr><td>Base imponible${r?" (sin transporte)":""}</td><td class="r">${Nt(t.base)}</td></tr><tr><td>IVA ${he(Ke.iva*100)} %</td><td class="r">${Nt(t.iva)}</td></tr>
    <tr class="total"><td>Total${r?" sin transporte":""}</td><td class="r">${Nt(t.total)}</td></tr>`;let c=et.length&&e?Zc(i,t.subtotal,void 0,Ke):"",d=lS(n),p=et.length?e?et.some(f=>Xm(f.cfg))?"Calculando la flecha de las l\xEDneas\u2026":c?c+" Elige recogida en taller o consulta el transporte.":!r&&!Ke.preciosServidor?"No se han podido cargar los precios vigentes: recarga la p\xE1gina.":"":"Corrige las l\xEDneas marcadas en rojo.":"A\xF1ade al menos un caj\xF3n al presupuesto.";$("btnPedido").textContent=r?"Consultar transporte por email":"Pagar con tarjeta",$("btnPedido").disabled=!!p||Ua,Ua||($("msgPedido").className="note"+(p&&et.length?" ko":""),$("msgPedido").textContent=p||(r?"Se abre tu correo con el resumen del pedido para info@aislantech.es. Te respondemos con el precio del transporte. Plazo de entrega: 2 semanas desde el pago.":"Pago seguro con tarjeta a trav\xE9s de Redsys. Plazo de entrega: 2 semanas desde la confirmaci\xF3n del pago. Te enviamos la confirmaci\xF3n por email."),d&&et.length&&($("msgPedido").textContent+=" "+d))}function PS(n,e,t){let i=a=>he(a,Number.isInteger(a)?0:1),r=["Hola, quiero el precio del transporte para este pedido de cajones t\xFAnel:","",...et.map((a,o)=>{let l=a.cfg,c=l.ancho+l.apoyoIzq+l.apoyoDer;return`${o+1}. ${l.referencia?`\xAB${l.referencia}\xBB `:""}${l.grande?"Gran formato \xB7 ":l.personalizada?"Personalizada \xB7 ":""}P ${i(l.P)} \xD7 H ${i(l.H)} \xB7 pared int. ${i(l.L)} mm \xB7 longitud ${c} mm \xB7 ${l.cantidad} ud \xB7 ${Nt(e[o].pre.base)} sin IVA`}),"",`Cajones: ${Nt(t.subtotal)} sin IVA (${Nt(t.total)} con IVA, sin transporte)`,"",`Entrega en: ${n.direccion}, ${n.cp}`,`Nombre o empresa: ${n.nombre}`,`Tel\xE9fono: ${n.telefono}`,`Email: ${n.email}`,n.facturacion?`Facturaci\xF3n: ${n.facturacion}`:"","","Configuraci\xF3n completa: adjunto el presupuesto guardado (.json) si lo necesit\xE1is."].filter((a,o,l)=>a!==""||l[o-1]!=="");return`mailto:info@aislantech.es?subject=${encodeURIComponent(`Consulta de transporte \xB7 caj\xF3n t\xFAnel \xB7 CP ${n.cp}`)}&body=${encodeURIComponent(r.join(`
`))}`}var Ua=!1;$("btnPedido").addEventListener("click",async()=>{if(Ua)return;let n=(p,f=!0)=>{$("msgPedido").className="note"+(f?" ko":""),$("msgPedido").textContent=p};if(An!==null)return n("Guarda o cancela la l\xEDnea que est\xE1s editando antes de pagar.");let e=Object.fromEntries(_g.map(p=>[p,String($("c_"+p).value||"").trim()])),t=$("entrega").value,i=t==="taller";if(!e.nombre||!e.telefono||!i&&!e.direccion)return n(i?"Completa nombre, email y tel\xE9fono.":"Completa nombre, email, tel\xE9fono y direcci\xF3n de entrega.");if(!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e.email))return n("El email no es v\xE1lido.");if(!i&&!/^\d{5}$/.test(e.cp))return n("Revisa el c\xF3digo postal (5 cifras).");let{calc:s,validas:r,t:a}=yg();if(!et.length||!r)return n("Revisa las l\xEDneas del presupuesto.");if(t==="consultar"){let p=PS(e,s,a);$("msgPedido").className="note",$("msgPedido").innerHTML=`Se abre tu correo con la consulta. Si no se abre, <a id="enlaceConsulta" href="${ct(p)}">pulsa aqu\xED</a> o escr\xEDbenos a info@aislantech.es.`,location.href=p;return}if(t==="barcelona"&&!Yc(e.cp))return n("El env\xEDo gratuito es solo para la provincia de Barcelona (c\xF3digos postales 08xxx). Para otras provincias, elige \xABconsultar transporte\xBB.");let o=Zc(t,a.subtotal,e.cp,Ke);if(o)return n(o);if(!$("acepto").checked)return n("Debes aceptar las condiciones de contrataci\xF3n.");let l=Pc(),c={};for(let p of et)p.cfg.premarco&&l[p.cfg.premarco]&&(c[p.cfg.premarco]=l[p.cfg.premarco]);let d=new FormData;d.append("items",JSON.stringify(et.map((p,f)=>({cfg:Ku(p.cfg),base:s[f].pre.base})))),d.append("premarcos",JSON.stringify(c)),d.append("cliente",JSON.stringify({nombre:e.nombre,email:e.email,telefono:e.telefono,direccion:i?"":`${e.direccion}, ${e.cp}`,codigoPostal:i?"":e.cp,facturacion:e.facturacion,aceptaCondiciones:!0,versionCondiciones:IS,fechaAceptacion:new Date().toISOString()})),d.append("entrega",t),d.append("total",a.total.toFixed(2)),Ua=!0,$("btnPedido").disabled=!0,n("Preparando el pago seguro\u2026",!1);try{let p=await fetch(RS,{method:"POST",body:d}),f=await p.text();if(!p.ok)throw new Error(f||`Error del servidor (${p.status})`);let x=document.createElement("div");x.hidden=!0,x.innerHTML=f,document.body.appendChild(x);let _=x.querySelector("form");if(!_)throw x.remove(),new Error("respuesta sin formulario de pago");n("Redirigiendo a la pasarela de pago\u2026",!1),_.submit()}catch(p){Ua=!1,n("No se ha podido iniciar el pago: "+p.message+" Si el problema contin\xFAa, escr\xEDbenos a info@aislantech.es."),$("btnPedido").disabled=!1}});async function LS(){if(!Ke.servidorPrecios)return;let n=new AbortController,e=setTimeout(()=>n.abort(),4e3);try{let t=await fetch(Ke.servidorPrecios,{cache:"no-store",signal:n.signal});if(!t.ok)throw new Error("HTTP "+t.status);let i=await t.json();if(Ld(Ke,i),Ke.preciosServidor=!0,i.origen!=="panel")return;Ke.ejemplo=!1,Ke.origenPrecios="Tarifa vigente"+(i.actualizado?` (actualizada el ${new Date(i.actualizado).toLocaleDateString("es-ES")}).`:".")}catch(t){console.warn("Precios del servidor no disponibles; se usa config/tarifas.js:",t.message)}finally{clearTimeout(e)}}kM&&document.body.classList.add("interno");$("muro").checked=Ke.porDefecto.muro!==!1;xg();var NS=(async()=>{await LS(),$("avisoTarifa").hidden=!Ke.ejemplo,$("origenPrecios").textContent=Ke.origenPrecios||"",Lc(),ig(),Kt({reencuadrar:!0}),$n()})();window.PRESUPUESTADOR={estado:()=>Qe,lineas:()=>et,persiana:()=>mt,actualizar:Kt,termica:ka,cache:Qn,listo:NS,tarifa:Ke,visor:di};})();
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
