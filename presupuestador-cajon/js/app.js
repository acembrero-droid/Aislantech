(()=>{var L0=Object.create;var yd=Object.defineProperty;var N0=Object.getOwnPropertyDescriptor;var D0=Object.getOwnPropertyNames;var O0=Object.getPrototypeOf,U0=Object.prototype.hasOwnProperty;var F0=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var B0=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of D0(e))!U0.call(n,s)&&s!==t&&yd(n,s,{get:()=>e[s],enumerable:!(i=N0(e,s))||i.enumerable});return n};var z0=(n,e,t)=>(t=n!=null?L0(O0(n)):{},B0(e||!n||!n.__esModule?yd(t,"default",{value:n,enumerable:!0}):t,n));var Md=F0((Gc,Hc)=>{(function(n,e){typeof Gc=="object"&&typeof Hc<"u"?Hc.exports=e():typeof define=="function"&&define.amd?define(e):(n=typeof globalThis<"u"?globalThis:n||self,n.polygonClipping=e())})(Gc,(function(){"use strict";function n(z,u){var h={label:0,sent:function(){if(A[0]&1)throw A[1];return A[1]},trys:[],ops:[]},b,P,A,U;return U={next:B(0),throw:B(1),return:B(2)},typeof Symbol=="function"&&(U[Symbol.iterator]=function(){return this}),U;function B(O){return function(ee){return F([O,ee])}}function F(O){if(b)throw new TypeError("Generator is already executing.");for(;h;)try{if(b=1,P&&(A=O[0]&2?P.return:O[0]?P.throw||((A=P.return)&&A.call(P),0):P.next)&&!(A=A.call(P,O[1])).done)return A;switch(P=0,A&&(O=[O[0]&2,A.value]),O[0]){case 0:case 1:A=O;break;case 4:return h.label++,{value:O[1],done:!1};case 5:h.label++,P=O[1],O=[0];continue;case 7:O=h.ops.pop(),h.trys.pop();continue;default:if(A=h.trys,!(A=A.length>0&&A[A.length-1])&&(O[0]===6||O[0]===2)){h=0;continue}if(O[0]===3&&(!A||O[1]>A[0]&&O[1]<A[3])){h.label=O[1];break}if(O[0]===6&&h.label<A[1]){h.label=A[1],A=O;break}if(A&&h.label<A[2]){h.label=A[2],h.ops.push(O);break}A[2]&&h.ops.pop(),h.trys.pop();continue}O=u.call(z,h)}catch(ee){O=[6,ee],P=0}finally{b=A=0}if(O[0]&5)throw O[1];return{value:O[0]?O[1]:void 0,done:!0}}}var e=(function(){function z(u,h){this.next=null,this.key=u,this.data=h,this.left=null,this.right=null}return z})();function t(z,u){return z>u?1:z<u?-1:0}function i(z,u,h){for(var b=new e(null,null),P=b,A=b;;){var U=h(z,u.key);if(U<0){if(u.left===null)break;if(h(z,u.left.key)<0){var B=u.left;if(u.left=B.right,B.right=u,u=B,u.left===null)break}A.left=u,A=u,u=u.left}else if(U>0){if(u.right===null)break;if(h(z,u.right.key)>0){var B=u.right;if(u.right=B.left,B.left=u,u=B,u.right===null)break}P.right=u,P=u,u=u.right}else break}return P.right=u.left,A.left=u.right,u.left=b.right,u.right=b.left,u}function s(z,u,h,b){var P=new e(z,u);if(h===null)return P.left=P.right=null,P;h=i(z,h,b);var A=b(z,h.key);return A<0?(P.left=h.left,P.right=h,h.left=null):A>=0&&(P.right=h.right,P.left=h,h.right=null),P}function r(z,u,h){var b=null,P=null;if(u){u=i(z,u,h);var A=h(u.key,z);A===0?(b=u.left,P=u.right):A<0?(P=u.right,u.right=null,b=u):(b=u.left,u.left=null,P=u)}return{left:b,right:P}}function a(z,u,h){return u===null?z:(z===null||(u=i(z.key,u,h),u.left=z),u)}function o(z,u,h,b,P){if(z){b(""+u+(h?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+P(z)+`
`);var A=u+(h?"    ":"\u2502   ");z.left&&o(z.left,A,!1,b,P),z.right&&o(z.right,A,!0,b,P)}}var l=(function(){function z(u){u===void 0&&(u=t),this._root=null,this._size=0,this._comparator=u}return z.prototype.insert=function(u,h){return this._size++,this._root=s(u,h,this._root,this._comparator)},z.prototype.add=function(u,h){var b=new e(u,h);this._root===null&&(b.left=b.right=null,this._size++,this._root=b);var P=this._comparator,A=i(u,this._root,P),U=P(u,A.key);return U===0?this._root=A:(U<0?(b.left=A.left,b.right=A,A.left=null):U>0&&(b.right=A.right,b.left=A,A.right=null),this._size++,this._root=b),this._root},z.prototype.remove=function(u){this._root=this._remove(u,this._root,this._comparator)},z.prototype._remove=function(u,h,b){var P;if(h===null)return null;h=i(u,h,b);var A=b(u,h.key);return A===0?(h.left===null?P=h.right:(P=i(u,h.left,b),P.right=h.right),this._size--,P):h},z.prototype.pop=function(){var u=this._root;if(u){for(;u.left;)u=u.left;return this._root=i(u.key,this._root,this._comparator),this._root=this._remove(u.key,this._root,this._comparator),{key:u.key,data:u.data}}return null},z.prototype.findStatic=function(u){for(var h=this._root,b=this._comparator;h;){var P=b(u,h.key);if(P===0)return h;P<0?h=h.left:h=h.right}return null},z.prototype.find=function(u){return this._root&&(this._root=i(u,this._root,this._comparator),this._comparator(u,this._root.key)!==0)?null:this._root},z.prototype.contains=function(u){for(var h=this._root,b=this._comparator;h;){var P=b(u,h.key);if(P===0)return!0;P<0?h=h.left:h=h.right}return!1},z.prototype.forEach=function(u,h){for(var b=this._root,P=[],A=!1;!A;)b!==null?(P.push(b),b=b.left):P.length!==0?(b=P.pop(),u.call(h,b),b=b.right):A=!0;return this},z.prototype.range=function(u,h,b,P){for(var A=[],U=this._comparator,B=this._root,F;A.length!==0||B;)if(B)A.push(B),B=B.left;else{if(B=A.pop(),F=U(B.key,h),F>0)break;if(U(B.key,u)>=0&&b.call(P,B))return this;B=B.right}return this},z.prototype.keys=function(){var u=[];return this.forEach(function(h){var b=h.key;return u.push(b)}),u},z.prototype.values=function(){var u=[];return this.forEach(function(h){var b=h.data;return u.push(b)}),u},z.prototype.min=function(){return this._root?this.minNode(this._root).key:null},z.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},z.prototype.minNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.left;)u=u.left;return u},z.prototype.maxNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.right;)u=u.right;return u},z.prototype.at=function(u){for(var h=this._root,b=!1,P=0,A=[];!b;)if(h)A.push(h),h=h.left;else if(A.length>0){if(h=A.pop(),P===u)return h;P++,h=h.right}else b=!0;return null},z.prototype.next=function(u){var h=this._root,b=null;if(u.right){for(b=u.right;b.left;)b=b.left;return b}for(var P=this._comparator;h;){var A=P(u.key,h.key);if(A===0)break;A<0?(b=h,h=h.left):h=h.right}return b},z.prototype.prev=function(u){var h=this._root,b=null;if(u.left!==null){for(b=u.left;b.right;)b=b.right;return b}for(var P=this._comparator;h;){var A=P(u.key,h.key);if(A===0)break;A<0?h=h.left:(b=h,h=h.right)}return b},z.prototype.clear=function(){return this._root=null,this._size=0,this},z.prototype.toList=function(){return p(this._root)},z.prototype.load=function(u,h,b){h===void 0&&(h=[]),b===void 0&&(b=!1);var P=u.length,A=this._comparator;if(b&&_(u,h,0,P-1,A),this._root===null)this._root=c(u,h,0,P),this._size=P;else{var U=g(this.toList(),d(u,h),A);P=this._size+P,this._root=f({head:U},0,P)}return this},z.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(z.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(z.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),z.prototype.toString=function(u){u===void 0&&(u=function(b){return String(b.key)});var h=[];return o(this._root,"",!0,function(b){return h.push(b)},u),h.join("")},z.prototype.update=function(u,h,b){var P=this._comparator,A=r(u,this._root,P),U=A.left,B=A.right;P(u,h)<0?B=s(h,b,B,P):U=s(h,b,U,P),this._root=a(U,B,P)},z.prototype.split=function(u){return r(u,this._root,this._comparator)},z.prototype[Symbol.iterator]=function(){var u,h,b;return n(this,function(P){switch(P.label){case 0:u=this._root,h=[],b=!1,P.label=1;case 1:return b?[3,6]:u===null?[3,2]:(h.push(u),u=u.left,[3,5]);case 2:return h.length===0?[3,4]:(u=h.pop(),[4,u]);case 3:return P.sent(),u=u.right,[3,5];case 4:b=!0,P.label=5;case 5:return[3,1];case 6:return[2]}})},z})();function c(z,u,h,b){var P=b-h;if(P>0){var A=h+Math.floor(P/2),U=z[A],B=u[A],F=new e(U,B);return F.left=c(z,u,h,A),F.right=c(z,u,A+1,b),F}return null}function d(z,u){for(var h=new e(null,null),b=h,P=0;P<z.length;P++)b=b.next=new e(z[P],u[P]);return b.next=null,h.next}function p(z){for(var u=z,h=[],b=!1,P=new e(null,null),A=P;!b;)u?(h.push(u),u=u.left):h.length>0?(u=A=A.next=h.pop(),u=u.right):b=!0;return A.next=null,P.next}function f(z,u,h){var b=h-u;if(b>0){var P=u+Math.floor(b/2),A=f(z,u,P),U=z.head;return U.left=A,z.head=z.head.next,U.right=f(z,P+1,h),U}return null}function g(z,u,h){for(var b=new e(null,null),P=b,A=z,U=u;A!==null&&U!==null;)h(A.key,U.key)<0?(P.next=A,A=A.next):(P.next=U,U=U.next),P=P.next;return A!==null?P.next=A:U!==null&&(P.next=U),b.next}function _(z,u,h,b,P){if(!(h>=b)){for(var A=z[h+b>>1],U=h-1,B=b+1;;){do U++;while(P(z[U],A)<0);do B--;while(P(z[B],A)>0);if(U>=B)break;var F=z[U];z[U]=z[B],z[B]=F,F=u[U],u[U]=u[B],u[B]=F}_(z,u,h,B,P),_(z,u,B+1,b,P)}}let v=(z,u)=>z.ll.x<=u.x&&u.x<=z.ur.x&&z.ll.y<=u.y&&u.y<=z.ur.y,x=(z,u)=>{if(u.ur.x<z.ll.x||z.ur.x<u.ll.x||u.ur.y<z.ll.y||z.ur.y<u.ll.y)return null;let h=z.ll.x<u.ll.x?u.ll.x:z.ll.x,b=z.ur.x<u.ur.x?z.ur.x:u.ur.x,P=z.ll.y<u.ll.y?u.ll.y:z.ll.y,A=z.ur.y<u.ur.y?z.ur.y:u.ur.y;return{ll:{x:h,y:P},ur:{x:b,y:A}}},m=Number.EPSILON;m===void 0&&(m=Math.pow(2,-52));let M=m*m,w=(z,u)=>{if(-m<z&&z<m&&-m<u&&u<m)return 0;let h=z-u;return h*h<M*z*u?0:z<u?-1:1};class E{constructor(){this.reset()}reset(){this.xRounder=new T,this.yRounder=new T}round(u,h){return{x:this.xRounder.round(u),y:this.yRounder.round(h)}}}class T{constructor(){this.tree=new l,this.round(0)}round(u){let h=this.tree.add(u),b=this.tree.prev(h);if(b!==null&&w(h.key,b.key)===0)return this.tree.remove(u),b.key;let P=this.tree.next(h);return P!==null&&w(h.key,P.key)===0?(this.tree.remove(u),P.key):u}}let R=new E,y=11102230246251565e-32,S=134217729,L=(3+8*y)*y;function N(z,u,h,b,P){let A,U,B,F,O=u[0],ee=b[0],C=0,V=0;ee>O==ee>-O?(A=O,O=u[++C]):(A=ee,ee=b[++V]);let H=0;if(C<z&&V<h)for(ee>O==ee>-O?(U=O+A,B=A-(U-O),O=u[++C]):(U=ee+A,B=A-(U-ee),ee=b[++V]),A=U,B!==0&&(P[H++]=B);C<z&&V<h;)ee>O==ee>-O?(U=A+O,F=U-A,B=A-(U-F)+(O-F),O=u[++C]):(U=A+ee,F=U-A,B=A-(U-F)+(ee-F),ee=b[++V]),A=U,B!==0&&(P[H++]=B);for(;C<z;)U=A+O,F=U-A,B=A-(U-F)+(O-F),O=u[++C],A=U,B!==0&&(P[H++]=B);for(;V<h;)U=A+ee,F=U-A,B=A-(U-F)+(ee-F),ee=b[++V],A=U,B!==0&&(P[H++]=B);return(A!==0||H===0)&&(P[H++]=A),H}function G(z,u){let h=u[0];for(let b=1;b<z;b++)h+=u[b];return h}function W(z){return new Float64Array(z)}let Z=(3+16*y)*y,$=(2+12*y)*y,J=(9+64*y)*y*y,X=W(4),Y=W(8),ue=W(12),Q=W(16),ne=W(4);function ce(z,u,h,b,P,A,U){let B,F,O,ee,C,V,H,he,re,oe,de,Ve,fe,Le,Ye,xe,nt,Ge,ot=z-P,It=h-P,Tt=u-A,wt=b-A;Le=ot*wt,V=S*ot,H=V-(V-ot),he=ot-H,V=S*wt,re=V-(V-wt),oe=wt-re,Ye=he*oe-(Le-H*re-he*re-H*oe),xe=Tt*It,V=S*Tt,H=V-(V-Tt),he=Tt-H,V=S*It,re=V-(V-It),oe=It-re,nt=he*oe-(xe-H*re-he*re-H*oe),de=Ye-nt,C=Ye-de,X[0]=Ye-(de+C)+(C-nt),Ve=Le+de,C=Ve-Le,fe=Le-(Ve-C)+(de-C),de=fe-xe,C=fe-de,X[1]=fe-(de+C)+(C-xe),Ge=Ve+de,C=Ge-Ve,X[2]=Ve-(Ge-C)+(de-C),X[3]=Ge;let Ot=G(4,X),Ut=$*U;if(Ot>=Ut||-Ot>=Ut||(C=z-ot,B=z-(ot+C)+(C-P),C=h-It,O=h-(It+C)+(C-P),C=u-Tt,F=u-(Tt+C)+(C-A),C=b-wt,ee=b-(wt+C)+(C-A),B===0&&F===0&&O===0&&ee===0)||(Ut=J*U+L*Math.abs(Ot),Ot+=ot*ee+wt*B-(Tt*O+It*F),Ot>=Ut||-Ot>=Ut))return Ot;Le=B*wt,V=S*B,H=V-(V-B),he=B-H,V=S*wt,re=V-(V-wt),oe=wt-re,Ye=he*oe-(Le-H*re-he*re-H*oe),xe=F*It,V=S*F,H=V-(V-F),he=F-H,V=S*It,re=V-(V-It),oe=It-re,nt=he*oe-(xe-H*re-he*re-H*oe),de=Ye-nt,C=Ye-de,ne[0]=Ye-(de+C)+(C-nt),Ve=Le+de,C=Ve-Le,fe=Le-(Ve-C)+(de-C),de=fe-xe,C=fe-de,ne[1]=fe-(de+C)+(C-xe),Ge=Ve+de,C=Ge-Ve,ne[2]=Ve-(Ge-C)+(de-C),ne[3]=Ge;let Hn=N(4,X,4,ne,Y);Le=ot*ee,V=S*ot,H=V-(V-ot),he=ot-H,V=S*ee,re=V-(V-ee),oe=ee-re,Ye=he*oe-(Le-H*re-he*re-H*oe),xe=Tt*O,V=S*Tt,H=V-(V-Tt),he=Tt-H,V=S*O,re=V-(V-O),oe=O-re,nt=he*oe-(xe-H*re-he*re-H*oe),de=Ye-nt,C=Ye-de,ne[0]=Ye-(de+C)+(C-nt),Ve=Le+de,C=Ve-Le,fe=Le-(Ve-C)+(de-C),de=fe-xe,C=fe-de,ne[1]=fe-(de+C)+(C-xe),Ge=Ve+de,C=Ge-Ve,ne[2]=Ve-(Ge-C)+(de-C),ne[3]=Ge;let ii=N(Hn,Y,4,ne,ue);Le=B*ee,V=S*B,H=V-(V-B),he=B-H,V=S*ee,re=V-(V-ee),oe=ee-re,Ye=he*oe-(Le-H*re-he*re-H*oe),xe=F*O,V=S*F,H=V-(V-F),he=F-H,V=S*O,re=V-(V-O),oe=O-re,nt=he*oe-(xe-H*re-he*re-H*oe),de=Ye-nt,C=Ye-de,ne[0]=Ye-(de+C)+(C-nt),Ve=Le+de,C=Ve-Le,fe=Le-(Ve-C)+(de-C),de=fe-xe,C=fe-de,ne[1]=fe-(de+C)+(C-xe),Ge=Ve+de,C=Ge-Ve,ne[2]=Ve-(Ge-C)+(de-C),ne[3]=Ge;let ks=N(ii,ue,4,ne,Q);return Q[ks-1]}function Pe(z,u,h,b,P,A){let U=(u-A)*(h-P),B=(z-P)*(b-A),F=U-B,O=Math.abs(U+B);return Math.abs(F)>=Z*O?F:-ce(z,u,h,b,P,A,O)}let $e=(z,u)=>z.x*u.y-z.y*u.x,se=(z,u)=>z.x*u.x+z.y*u.y,Ee=(z,u,h)=>{let b=Pe(z.x,z.y,u.x,u.y,h.x,h.y);return b>0?-1:b<0?1:0},we=z=>Math.sqrt(se(z,z)),Ne=(z,u,h)=>{let b={x:u.x-z.x,y:u.y-z.y},P={x:h.x-z.x,y:h.y-z.y};return $e(P,b)/we(P)/we(b)},Se=(z,u,h)=>{let b={x:u.x-z.x,y:u.y-z.y},P={x:h.x-z.x,y:h.y-z.y};return se(P,b)/we(P)/we(b)},ke=(z,u,h)=>u.y===0?null:{x:z.x+u.x/u.y*(h-z.y),y:h},ht=(z,u,h)=>u.x===0?null:{x:h,y:z.y+u.y/u.x*(h-z.x)},Fe=(z,u,h,b)=>{if(u.x===0)return ht(h,b,z.x);if(b.x===0)return ht(z,u,h.x);if(u.y===0)return ke(h,b,z.y);if(b.y===0)return ke(z,u,h.y);let P=$e(u,b);if(P==0)return null;let A={x:h.x-z.x,y:h.y-z.y},U=$e(A,u)/P,B=$e(A,b)/P,F=z.x+B*u.x,O=h.x+U*b.x,ee=z.y+B*u.y,C=h.y+U*b.y,V=(F+O)/2,H=(ee+C)/2;return{x:V,y:H}};class Ie{static compare(u,h){let b=Ie.comparePoints(u.point,h.point);return b!==0?b:(u.point!==h.point&&u.link(h),u.isLeft!==h.isLeft?u.isLeft?1:-1:ae.compare(u.segment,h.segment))}static comparePoints(u,h){return u.x<h.x?-1:u.x>h.x?1:u.y<h.y?-1:u.y>h.y?1:0}constructor(u,h){u.events===void 0?u.events=[this]:u.events.push(this),this.point=u,this.isLeft=h}link(u){if(u.point===this.point)throw new Error("Tried to link already linked events");let h=u.point.events;for(let b=0,P=h.length;b<P;b++){let A=h[b];this.point.events.push(A),A.point=this.point}this.checkForConsuming()}checkForConsuming(){let u=this.point.events.length;for(let h=0;h<u;h++){let b=this.point.events[h];if(b.segment.consumedBy===void 0)for(let P=h+1;P<u;P++){let A=this.point.events[P];A.consumedBy===void 0&&b.otherSE.point.events===A.otherSE.point.events&&b.segment.consume(A.segment)}}}getAvailableLinkedEvents(){let u=[];for(let h=0,b=this.point.events.length;h<b;h++){let P=this.point.events[h];P!==this&&!P.segment.ringOut&&P.segment.isInResult()&&u.push(P)}return u}getLeftmostComparator(u){let h=new Map,b=P=>{let A=P.otherSE;h.set(P,{sine:Ne(this.point,u.point,A.point),cosine:Se(this.point,u.point,A.point)})};return(P,A)=>{h.has(P)||b(P),h.has(A)||b(A);let{sine:U,cosine:B}=h.get(P),{sine:F,cosine:O}=h.get(A);return U>=0&&F>=0?B<O?1:B>O?-1:0:U<0&&F<0?B<O?-1:B>O?1:0:F<U?-1:F>U?1:0}}}let We=0;class ae{static compare(u,h){let b=u.leftSE.point.x,P=h.leftSE.point.x,A=u.rightSE.point.x,U=h.rightSE.point.x;if(U<b)return 1;if(A<P)return-1;let B=u.leftSE.point.y,F=h.leftSE.point.y,O=u.rightSE.point.y,ee=h.rightSE.point.y;if(b<P){if(F<B&&F<O)return 1;if(F>B&&F>O)return-1;let C=u.comparePoint(h.leftSE.point);if(C<0)return 1;if(C>0)return-1;let V=h.comparePoint(u.rightSE.point);return V!==0?V:-1}if(b>P){if(B<F&&B<ee)return-1;if(B>F&&B>ee)return 1;let C=h.comparePoint(u.leftSE.point);if(C!==0)return C;let V=u.comparePoint(h.rightSE.point);return V<0?1:V>0?-1:1}if(B<F)return-1;if(B>F)return 1;if(A<U){let C=h.comparePoint(u.rightSE.point);if(C!==0)return C}if(A>U){let C=u.comparePoint(h.rightSE.point);if(C<0)return 1;if(C>0)return-1}if(A!==U){let C=O-B,V=A-b,H=ee-F,he=U-P;if(C>V&&H<he)return 1;if(C<V&&H>he)return-1}return A>U?1:A<U||O<ee?-1:O>ee?1:u.id<h.id?-1:u.id>h.id?1:0}constructor(u,h,b,P){this.id=++We,this.leftSE=u,u.segment=this,u.otherSE=h,this.rightSE=h,h.segment=this,h.otherSE=u,this.rings=b,this.windings=P}static fromRing(u,h,b){let P,A,U,B=Ie.comparePoints(u,h);if(B<0)P=u,A=h,U=1;else if(B>0)P=h,A=u,U=-1;else throw new Error(`Tried to create degenerate segment at [${u.x}, ${u.y}]`);let F=new Ie(P,!0),O=new Ie(A,!1);return new ae(F,O,[b],[U])}replaceRightSE(u){this.rightSE=u,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let u=this.leftSE.point.y,h=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:u<h?u:h},ur:{x:this.rightSE.point.x,y:u>h?u:h}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(u){return u.x===this.leftSE.point.x&&u.y===this.leftSE.point.y||u.x===this.rightSE.point.x&&u.y===this.rightSE.point.y}comparePoint(u){if(this.isAnEndpoint(u))return 0;let h=this.leftSE.point,b=this.rightSE.point,P=this.vector();if(h.x===b.x)return u.x===h.x?0:u.x<h.x?1:-1;let A=(u.y-h.y)/P.y,U=h.x+A*P.x;if(u.x===U)return 0;let B=(u.x-h.x)/P.x,F=h.y+B*P.y;return u.y===F?0:u.y<F?-1:1}getIntersection(u){let h=this.bbox(),b=u.bbox(),P=x(h,b);if(P===null)return null;let A=this.leftSE.point,U=this.rightSE.point,B=u.leftSE.point,F=u.rightSE.point,O=v(h,B)&&this.comparePoint(B)===0,ee=v(b,A)&&u.comparePoint(A)===0,C=v(h,F)&&this.comparePoint(F)===0,V=v(b,U)&&u.comparePoint(U)===0;if(ee&&O)return V&&!C?U:!V&&C?F:null;if(ee)return C&&A.x===F.x&&A.y===F.y?null:A;if(O)return V&&U.x===B.x&&U.y===B.y?null:B;if(V&&C)return null;if(V)return U;if(C)return F;let H=Fe(A,this.vector(),B,u.vector());return H===null||!v(P,H)?null:R.round(H.x,H.y)}split(u){let h=[],b=u.events!==void 0,P=new Ie(u,!0),A=new Ie(u,!1),U=this.rightSE;this.replaceRightSE(A),h.push(A),h.push(P);let B=new ae(P,U,this.rings.slice(),this.windings.slice());return Ie.comparePoints(B.leftSE.point,B.rightSE.point)>0&&B.swapEvents(),Ie.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),b&&(P.checkForConsuming(),A.checkForConsuming()),h}swapEvents(){let u=this.rightSE;this.rightSE=this.leftSE,this.leftSE=u,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let h=0,b=this.windings.length;h<b;h++)this.windings[h]*=-1}consume(u){let h=this,b=u;for(;h.consumedBy;)h=h.consumedBy;for(;b.consumedBy;)b=b.consumedBy;let P=ae.compare(h,b);if(P!==0){if(P>0){let A=h;h=b,b=A}if(h.prev===b){let A=h;h=b,b=A}for(let A=0,U=b.rings.length;A<U;A++){let B=b.rings[A],F=b.windings[A],O=h.rings.indexOf(B);O===-1?(h.rings.push(B),h.windings.push(F)):h.windings[O]+=F}b.rings=null,b.windings=null,b.consumedBy=h,b.leftSE.consumedBy=h.leftSE,b.rightSE.consumedBy=h.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let u=this.prev.consumedBy||this.prev;this._beforeState=u.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let u=this.beforeState();this._afterState={rings:u.rings.slice(0),windings:u.windings.slice(0),multiPolys:[]};let h=this._afterState.rings,b=this._afterState.windings,P=this._afterState.multiPolys;for(let B=0,F=this.rings.length;B<F;B++){let O=this.rings[B],ee=this.windings[B],C=h.indexOf(O);C===-1?(h.push(O),b.push(ee)):b[C]+=ee}let A=[],U=[];for(let B=0,F=h.length;B<F;B++){if(b[B]===0)continue;let O=h[B],ee=O.poly;if(U.indexOf(ee)===-1)if(O.isExterior)A.push(ee);else{U.indexOf(ee)===-1&&U.push(ee);let C=A.indexOf(O.poly);C!==-1&&A.splice(C,1)}}for(let B=0,F=A.length;B<F;B++){let O=A[B].multiPoly;P.indexOf(O)===-1&&P.push(O)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let u=this.beforeState().multiPolys,h=this.afterState().multiPolys;switch(ze.type){case"union":{let b=u.length===0,P=h.length===0;this._isInResult=b!==P;break}case"intersection":{let b,P;u.length<h.length?(b=u.length,P=h.length):(b=h.length,P=u.length),this._isInResult=P===ze.numMultiPolys&&b<P;break}case"xor":{let b=Math.abs(u.length-h.length);this._isInResult=b%2===1;break}case"difference":{let b=P=>P.length===1&&P[0].isSubject;this._isInResult=b(u)!==b(h);break}default:throw new Error(`Unrecognized operation type found ${ze.type}`)}return this._isInResult}}class ve{constructor(u,h,b){if(!Array.isArray(u)||u.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=h,this.isExterior=b,this.segments=[],typeof u[0][0]!="number"||typeof u[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let P=R.round(u[0][0],u[0][1]);this.bbox={ll:{x:P.x,y:P.y},ur:{x:P.x,y:P.y}};let A=P;for(let U=1,B=u.length;U<B;U++){if(typeof u[U][0]!="number"||typeof u[U][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let F=R.round(u[U][0],u[U][1]);F.x===A.x&&F.y===A.y||(this.segments.push(ae.fromRing(A,F,this)),F.x<this.bbox.ll.x&&(this.bbox.ll.x=F.x),F.y<this.bbox.ll.y&&(this.bbox.ll.y=F.y),F.x>this.bbox.ur.x&&(this.bbox.ur.x=F.x),F.y>this.bbox.ur.y&&(this.bbox.ur.y=F.y),A=F)}(P.x!==A.x||P.y!==A.y)&&this.segments.push(ae.fromRing(A,P,this))}getSweepEvents(){let u=[];for(let h=0,b=this.segments.length;h<b;h++){let P=this.segments[h];u.push(P.leftSE),u.push(P.rightSE)}return u}}class pe{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new ve(u[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let b=1,P=u.length;b<P;b++){let A=new ve(u[b],this,!1);A.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=A.bbox.ll.x),A.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=A.bbox.ll.y),A.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=A.bbox.ur.x),A.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=A.bbox.ur.y),this.interiorRings.push(A)}this.multiPoly=h}getSweepEvents(){let u=this.exteriorRing.getSweepEvents();for(let h=0,b=this.interiorRings.length;h<b;h++){let P=this.interiorRings[h].getSweepEvents();for(let A=0,U=P.length;A<U;A++)u.push(P[A])}return u}}class ye{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof u[0][0][0]=="number"&&(u=[u])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let b=0,P=u.length;b<P;b++){let A=new pe(u[b],this);A.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=A.bbox.ll.x),A.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=A.bbox.ll.y),A.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=A.bbox.ur.x),A.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=A.bbox.ur.y),this.polys.push(A)}this.isSubject=h}getSweepEvents(){let u=[];for(let h=0,b=this.polys.length;h<b;h++){let P=this.polys[h].getSweepEvents();for(let A=0,U=P.length;A<U;A++)u.push(P[A])}return u}}class me{static factory(u){let h=[];for(let b=0,P=u.length;b<P;b++){let A=u[b];if(!A.isInResult()||A.ringOut)continue;let U=null,B=A.leftSE,F=A.rightSE,O=[B],ee=B.point,C=[];for(;U=B,B=F,O.push(B),B.point!==ee;)for(;;){let V=B.getAvailableLinkedEvents();if(V.length===0){let re=O[0].point,oe=O[O.length-1].point;throw new Error(`Unable to complete output ring starting at [${re.x}, ${re.y}]. Last matching segment found ends at [${oe.x}, ${oe.y}].`)}if(V.length===1){F=V[0].otherSE;break}let H=null;for(let re=0,oe=C.length;re<oe;re++)if(C[re].point===B.point){H=re;break}if(H!==null){let re=C.splice(H)[0],oe=O.splice(re.index);oe.unshift(oe[0].otherSE),h.push(new me(oe.reverse()));continue}C.push({index:O.length,point:B.point});let he=B.getLeftmostComparator(U);F=V.sort(he)[0].otherSE;break}h.push(new me(O))}return h}constructor(u){this.events=u;for(let h=0,b=u.length;h<b;h++)u[h].segment.ringOut=this;this.poly=null}getGeom(){let u=this.events[0].point,h=[u];for(let O=1,ee=this.events.length-1;O<ee;O++){let C=this.events[O].point,V=this.events[O+1].point;Ee(C,u,V)!==0&&(h.push(C),u=C)}if(h.length===1)return null;let b=h[0],P=h[1];Ee(b,u,P)===0&&h.shift(),h.push(h[0]);let A=this.isExteriorRing()?1:-1,U=this.isExteriorRing()?0:h.length-1,B=this.isExteriorRing()?h.length:-1,F=[];for(let O=U;O!=B;O+=A)F.push([h[O].x,h[O].y]);return F}isExteriorRing(){if(this._isExteriorRing===void 0){let u=this.enclosingRing();this._isExteriorRing=u?!u.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let u=this.events[0];for(let P=1,A=this.events.length;P<A;P++){let U=this.events[P];Ie.compare(u,U)>0&&(u=U)}let h=u.segment.prevInResult(),b=h?h.prevInResult():null;for(;;){if(!h)return null;if(!b)return h.ringOut;if(b.ringOut!==h.ringOut)return b.ringOut.enclosingRing()!==h.ringOut?h.ringOut:h.ringOut.enclosingRing();h=b.prevInResult(),b=h?h.prevInResult():null}}}class ge{constructor(u){this.exteriorRing=u,u.poly=this,this.interiorRings=[]}addInterior(u){this.interiorRings.push(u),u.poly=this}getGeom(){let u=[this.exteriorRing.getGeom()];if(u[0]===null)return null;for(let h=0,b=this.interiorRings.length;h<b;h++){let P=this.interiorRings[h].getGeom();P!==null&&u.push(P)}return u}}class Be{constructor(u){this.rings=u,this.polys=this._composePolys(u)}getGeom(){let u=[];for(let h=0,b=this.polys.length;h<b;h++){let P=this.polys[h].getGeom();P!==null&&u.push(P)}return u}_composePolys(u){let h=[];for(let b=0,P=u.length;b<P;b++){let A=u[b];if(!A.poly)if(A.isExteriorRing())h.push(new ge(A));else{let U=A.enclosingRing();U.poly||h.push(new ge(U)),U.poly.addInterior(A)}}return h}}class at{constructor(u){let h=arguments.length>1&&arguments[1]!==void 0?arguments[1]:ae.compare;this.queue=u,this.tree=new l(h),this.segments=[]}process(u){let h=u.segment,b=[];if(u.consumedBy)return u.isLeft?this.queue.remove(u.otherSE):this.tree.remove(h),b;let P=u.isLeft?this.tree.add(h):this.tree.find(h);if(!P)throw new Error(`Unable to find segment #${h.id} [${h.leftSE.point.x}, ${h.leftSE.point.y}] -> [${h.rightSE.point.x}, ${h.rightSE.point.y}] in SweepLine tree.`);let A=P,U=P,B,F;for(;B===void 0;)A=this.tree.prev(A),A===null?B=null:A.key.consumedBy===void 0&&(B=A.key);for(;F===void 0;)U=this.tree.next(U),U===null?F=null:U.key.consumedBy===void 0&&(F=U.key);if(u.isLeft){let O=null;if(B){let C=B.getIntersection(h);if(C!==null&&(h.isAnEndpoint(C)||(O=C),!B.isAnEndpoint(C))){let V=this._splitSafely(B,C);for(let H=0,he=V.length;H<he;H++)b.push(V[H])}}let ee=null;if(F){let C=F.getIntersection(h);if(C!==null&&(h.isAnEndpoint(C)||(ee=C),!F.isAnEndpoint(C))){let V=this._splitSafely(F,C);for(let H=0,he=V.length;H<he;H++)b.push(V[H])}}if(O!==null||ee!==null){let C=null;O===null?C=ee:ee===null?C=O:C=Ie.comparePoints(O,ee)<=0?O:ee,this.queue.remove(h.rightSE),b.push(h.rightSE);let V=h.split(C);for(let H=0,he=V.length;H<he;H++)b.push(V[H])}b.length>0?(this.tree.remove(h),b.push(u)):(this.segments.push(h),h.prev=B)}else{if(B&&F){let O=B.getIntersection(F);if(O!==null){if(!B.isAnEndpoint(O)){let ee=this._splitSafely(B,O);for(let C=0,V=ee.length;C<V;C++)b.push(ee[C])}if(!F.isAnEndpoint(O)){let ee=this._splitSafely(F,O);for(let C=0,V=ee.length;C<V;C++)b.push(ee[C])}}}this.tree.remove(h)}return b}_splitSafely(u,h){this.tree.remove(u);let b=u.rightSE;this.queue.remove(b);let P=u.split(h);return P.push(b),u.consumedBy===void 0&&this.tree.add(u),P}}let st=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,mt=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class D{run(u,h,b){ze.type=u,R.reset();let P=[new ye(h,!0)];for(let C=0,V=b.length;C<V;C++)P.push(new ye(b[C],!1));if(ze.numMultiPolys=P.length,ze.type==="difference"){let C=P[0],V=1;for(;V<P.length;)x(P[V].bbox,C.bbox)!==null?V++:P.splice(V,1)}if(ze.type==="intersection")for(let C=0,V=P.length;C<V;C++){let H=P[C];for(let he=C+1,re=P.length;he<re;he++)if(x(H.bbox,P[he].bbox)===null)return[]}let A=new l(Ie.compare);for(let C=0,V=P.length;C<V;C++){let H=P[C].getSweepEvents();for(let he=0,re=H.length;he<re;he++)if(A.insert(H[he]),A.size>st)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let U=new at(A),B=A.size,F=A.pop();for(;F;){let C=F.key;if(A.size===B){let H=C.segment;throw new Error(`Unable to pop() ${C.isLeft?"left":"right"} SweepEvent [${C.point.x}, ${C.point.y}] from segment #${H.id} [${H.leftSE.point.x}, ${H.leftSE.point.y}] -> [${H.rightSE.point.x}, ${H.rightSE.point.y}] from queue.`)}if(A.size>st)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(U.segments.length>mt)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let V=U.process(C);for(let H=0,he=V.length;H<he;H++){let re=V[H];re.consumedBy===void 0&&A.insert(re)}B=A.size,F=A.pop()}R.reset();let O=me.factory(U.segments);return new Be(O).getGeom()}}let ze=new D;var Oe={union:function(z){for(var u=arguments.length,h=new Array(u>1?u-1:0),b=1;b<u;b++)h[b-1]=arguments[b];return ze.run("union",z,h)},intersection:function(z){for(var u=arguments.length,h=new Array(u>1?u-1:0),b=1;b<u;b++)h[b-1]=arguments[b];return ze.run("intersection",z,h)},xor:function(z){for(var u=arguments.length,h=new Array(u>1?u-1:0),b=1;b<u;b++)h[b-1]=arguments[b];return ze.run("xor",z,h)},difference:function(z){for(var u=arguments.length,h=new Array(u>1?u-1:0),b=1;b<u;b++)h[b-1]=arguments[b];return ze.run("difference",z,h)}};return Oe}))});var Qa=[{id:"cor1710",nombre:"COR-1710 \xB7 35,7 \xD7 18,4 mm",origen:"catalogo",insunits:4,materialPremarco:"acero",orientacion:{ladoInt:"L",ladoCarp:"B"},loops:[{pts:[[34.7,1,0],[34.7,17.4,0],[10.4,17.4,0],[10.4,1,0]],closed:!0},{pts:[[9.4,9.6536,0],[9.4,.5,.414214],[9.9,0,0],[35.2,0,.414214],[35.7,.5,0],[35.7,17.9,.414214],[35.2,18.4,0],[.5,18.4,.414214],[0,17.9,0],[0,15.9,.414214],[.5,15.4,.414214],[1,15.9,0],[1,17.4,0],[9.4,17.4,0],[9.4,10.3464,.57735]],closed:!0}]}],vd=n=>Qa.find(e=>e.id===n)||null,Vc={1:25.4,2:304.8,4:1,5:10,6:1e3};function k0(n,e,t){let i=4*Math.atan(t),s=e[0]-n[0],r=e[1]-n[1],a=Math.hypot(s,r);if(a<1e-12||Math.abs(t)<1e-9)return[[e[0],e[1]]];let o=a/(2*Math.sin(i/2)),l=o*Math.cos(i/2),c=(n[0]+e[0])/2-r/a*l,d=(n[1]+e[1])/2+s/a*l,p=Math.atan2(n[1]-d,n[0]-c),f=Math.max(2,Math.ceil(Math.abs(i)/(Math.PI/24))),g=Math.abs(o),_=[];for(let v=1;v<=f;v++){let x=p+i*v/f;_.push([c+g*Math.cos(x),d+g*Math.sin(x)])}return _[_.length-1]=[e[0],e[1]],_}function bd(n){let e=n.pts,t=[[e[0][0],e[0][1]]];for(let r=0;r<e.length&&!(r+1>=e.length&&!n.closed);r++)t.push(...k0(e[r],e[(r+1)%e.length],e[r][2]||0));let i=t[0],s=t[t.length-1];return Math.hypot(i[0]-s[0],i[1]-s[1])<1e-9&&t.pop(),t}var $0=z0(Md(),1);var Vs={L:[-1,0],R:[1,0],T:[0,1],B:[0,-1]},Wc=n=>{let e=0;for(let t=0;t<n.length;t++){let i=n[t],s=n[(t+1)%n.length];e+=i[0]*s[1]-s[0]*i[1]}return e/2},Nr=n=>Math.abs(Wc(n));function Sd(n,e){let t=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){let r=e[i],a=e[s];r[1]>n[1]!=a[1]>n[1]&&n[0]<(a[0]-r[0])*(n[1]-r[1])/(a[1]-r[1])+r[0]&&(t=!t)}return t}function V0(n){let e=1/0,t=1/0,i=-1/0,s=-1/0;for(let r of n)for(let a of r)e=Math.min(e,a[0]),t=Math.min(t,a[1]),i=Math.max(i,a[0]),s=Math.max(s,a[1]);return{x0:e,y0:t,x1:i,y1:s}}var eo=n=>Math.round(n*1e4)/1e4;var Gs=new Map;function Ed(n,{ladoInt:e="L",ladoCarp:t="B",unidades:i="auto"}={}){let s=`${n.id}|${e}|${t}|${i}`;if(Gs.has(s))return Gs.get(s);let r=[],a=i==="auto"?Vc[n.insunits]||1:Number(i)||1;i==="auto"&&n.origen==="dxf"&&!Vc[n.insunits]&&r.push("El DXF no declara unidades: se toma mil\xEDmetros.");let o=n.loops.map(y=>bd(y).map(S=>[S[0]*a,S[1]*a])).filter(y=>y.length>2&&Nr(y)>1e-6).sort((y,S)=>Nr(S)-Nr(y));if(!o.length)throw new Error("el perfil no tiene contornos cerrados con \xE1rea");let l=o[0],c=o.slice(1).filter(y=>Sd(G0(y),l)&&Sd(y[0],l)),d=o.length-1-c.length;d>0&&r.push(`Se ignoran ${d} contorno(s) fuera del perfil principal (cotas, textos o piezas sueltas).`);let p=Vs[e]||Vs.L,f=Vs[t]||Vs.B;p[0]*f[0]+p[1]*f[1]!==0&&(r.push("La cara interior y la de la carpinter\xEDa deben ser perpendiculares: se toma la carpinter\xEDa abajo (o a la izquierda)."),f=p[0]!==0?Vs.B:Vs.L);let g=[-p[0],-p[1]],_=[-f[0],-f[1]],v=y=>y.map(S=>[S[0]*g[0]+S[1]*g[1],S[0]*_[0]+S[1]*_[1]]),x=v(l),m=c.map(v),M=V0([x]),w=y=>y.map(S=>[eo(S[0]-M.x0),eo(S[1]-M.y0)]);x=w(x),m=m.map(w),Wc(x)<0&&x.reverse(),m.forEach(y=>{Wc(y)>0&&y.reverse()});let E=eo(M.x1-M.x0),T=eo(M.y1-M.y0);(E>200||T>200)&&r.push(`El perfil mide ${E.toFixed(1)} \xD7 ${T.toFixed(1)} mm: revisa las unidades del DXF.`),(E<5||T<5)&&r.push(`El perfil mide ${E.toFixed(1)} \xD7 ${T.toFixed(1)} mm: revisa las unidades del DXF (\xBFest\xE1 en metros o pulgadas?).`);let R={exterior:x,huecos:m,D:E,H:T,avisos:r,areaAcero:Nr(x)-m.reduce((y,S)=>y+Nr(S),0)};for(Gs.set(s,R);Gs.size>20;)Gs.delete(Gs.keys().next().value);return R}function G0(n){let e=0,t=0;for(let i of n)e+=i[0],t+=i[1];return[e/n.length,t/n.length]}var _i=230,us={P:[210,250,270],L:[25,35,45],testero:[15,9]},H0=[{P:210,L:35},{P:210,L:45}],hs={holgura:.5,ligamento:6},wd=()=>null;function Cd(n){wd=n}function Rd(n){if(!n)return null;let e=vd(n)||wd(n);if(!e)return null;let t=Ed(e,e.orientacion||{});return{id:n,nombre:e.nombre,po:t,xP:t.D+hs.holgura,yP:t.H+hs.holgura}}var W0=n=>(Math.round(n*10)/10).toString().replace(".",",");function qc({premarco:n,L:e,lamina:t=0}){if(!n)return[];let i;try{i=Rd(n)}catch(a){return["Premarco no v\xE1lido: "+a.message]}if(!i)return["El premarco de esta l\xEDnea no est\xE1 en este navegador: s\xFAbelo en el presupuestador de fundas de premarco o elige otro."];let s=Number(t)||0;return e+9-s-i.xP>=hs.ligamento?[]:[`Premarco ${i.nombre} (${W0(i.po.D)} mm de fondo): no cabe bajo la pared interior. Hacen falta \u2265 ${hs.ligamento} mm de EPS entre el alojamiento y la c\xE1mara del rollo; usa una pared interior \u2265 ${Math.ceil(i.xP+hs.ligamento+s-9)} mm${s?" o una l\xE1mina m\xE1s fina":""}.`]}var bn=Math.PI/180,sn={lado:25,e:.5,pliegue:5},ut={y1:11.9226,y2:10.7679,prof:10,rLabio:3,rFondo:1,holgura:.5},Gt=class{constructor(e,t){this.segs=[],this.x=e,this.y=t,this.x0=e,this.y0=t}L(e,t){return Math.hypot(e-this.x,t-this.y)>1e-9&&this.segs.push({t:"L",x0:this.x,y0:this.y,x1:e,y1:t}),this.x=e,this.y=t,this}A(e,t,i,s,r){let a=Math.atan2(this.y-t,this.x-e);if(Math.abs(Math.hypot(this.x-e,this.y-t)-i)>1e-6)throw new Error("Arco: el punto inicial no est\xE1 sobre la circunferencia");return this.segs.push({t:"A",cx:e,cy:t,r:i,a0:a,a1:s,ccw:r}),this.x=e+i*Math.cos(s),this.y=t+i*Math.sin(s),this}S(e){for(let t of e){let i=Id(t);Math.hypot(i[0]-this.x,i[1]-this.y)>1e-6&&this.L(i[0],i[1]),this.segs.push(t);let s=Pd(t);this.x=s[0],this.y=s[1]}return this}cerrar(){return this.L(this.x0,this.y0),this.segs}};function Id(n){return n.t==="L"?[n.x0,n.y0]:[n.cx+n.r*Math.cos(n.a0),n.cy+n.r*Math.sin(n.a0)]}function Pd(n){return n.t==="L"?[n.x1,n.y1]:[n.cx+n.r*Math.cos(n.a1),n.cy+n.r*Math.sin(n.a1)]}function no(n){let e=2*Math.PI;if(n.ccw){let i=(n.a1-n.a0)%e;return i<=1e-12&&(i+=e),i}let t=(n.a0-n.a1)%e;return t<=1e-12&&(t+=e),-t}function to(n,e,t){let i=a=>a.t==="L"?{t:"L",x0:2*e-a.x0,y0:a.y0,x1:2*e-a.x1,y1:a.y1}:{t:"A",cx:2*e-a.cx,cy:a.cy,r:a.r,a0:Math.PI-a.a0,a1:Math.PI-a.a1,ccw:!a.ccw},s=a=>a.t==="L"?{t:"L",x0:a.x1,y0:a.y1,x1:a.x0,y1:a.y0}:{...a,a0:a.a1,a1:a.a0,ccw:!a.ccw},r=n.map(i);return t?r.reverse().map(s):r}function Ui(n,e,t,i){return new Gt(n,e).L(t,e).L(t,i).L(n,i).cerrar()}var Ad={estandar:{nombre:"Est\xE1ndar",ext:15,sup:22,tapa:40},grande:{nombre:"Gran formato",ext:27,sup:33,tapa:60}},Dr=n=>n?Ad.grande:Ad.estandar;function ds(n,e){return!H0.some(t=>t.P===n&&t.L===e)}function Ld({P:n,L:e,H:t=_i}){return us.P.includes(n)&&us.L.includes(e)&&t===_i&&ds(n,e)}var io={P:[180,280],L:[20,100],H:[200,280]},Or={P:[280,380],L:[20,100],H:[280,380]},Td=2;function Xc({P:n,L:e,H:t=_i,lamina:i=0,grande:s=!1}){let r=[],a=s?Or:io,o=Dr(s);for(let[g,_,v]of[["P",n,"Profundidad"],["L",e,"Pared interior"],["H",t,"Altura"]])(!Number.isFinite(_)||_<a[g][0]||_>a[g][1])&&r.push(`${v}: entre ${a[g][0]} y ${a[g][1]} mm`);if(r.length)return r;let l=(n-e-o.ext)/2,c=e+9,d=e+l,p=t-o.sup-l;if(l<50)r.push(`C\xE1mara del rollo demasiado peque\xF1a: \xD8 ${2*l} mm (m\xEDnimo 100 mm). Aumenta la profundidad o reduce la pared interior.`);else{let g=Math.hypot(c-d,20-p);if(g<=l+1)r.push("La c\xE1mara del rollo invade el arranque de las paredes: aumenta la altura o reduce el \xD8 de la c\xE1mara.");else{let _=Math.atan2(20-p,c-d)-Math.acos(l/g);p+l*Math.sin(_)<=21&&r.push("Geometr\xEDa no v\xE1lida: la cara de la pared no sube hacia la c\xE1mara. Aumenta la altura.")}}let f=Number(i)||0;return f>0&&c-f-24<Td&&r.push(`L\xE1mina ac\xFAstica de ${f} mm: con pared interior de ${e} mm no queda EPS junto al perfil T. Usa una pared interior \u2265 ${15+f+Td} mm o una l\xE1mina m\xE1s fina.`),r}var Yc=[3,4,5],j0=4,so=["paredInt","tapa","perfilTInt","laminaAcustica"],Fi={claves:["recSup","recInt","recExt"],min:10,max:200},jc=n=>Number.isFinite(Number(n))&&Number(n)>0?Number(n):0;function Bi({P:n,L:e,H:t=_i,lamina:i=0,recSup:s=0,recInt:r=0,recExt:a=0,premarco:o="",grande:l=!1}){l=!!l;let c=Dr(l),d=[...Xc({P:n,L:e,H:t,lamina:i,grande:l}),...qc({premarco:o,L:e,lamina:i})],p=Yc.includes(Number(i))?Number(i):0;if(d.length)throw new Error(d.join(" \xB7 "));let f=e+9,g=n-c.ext-9,_=(n-e-c.ext)/2,v=e+_,x=t-c.sup-_,m=t-c.tapa/2,M=t-c.tapa,w=o?Rd(o):null,E=w?w.xP:0,T=w?w.yP:0,R=f,y=20,S=R-v,L=y-x,N=Math.hypot(S,L),G=Math.atan2(L,S)-Math.acos(_/N),W=Math.acos((f-v)/_),Z=new Gt(f,20);Z.L(v+_*Math.cos(G),x+_*Math.sin(G)),Z.A(v,x,_,W,!1),Z.L(f,m-ut.y1);let $=Z.segs.length;Z.A(f-ut.rLabio,m-ut.y1,ut.rLabio,120*bn,!0),Z.L(f-9+ut.rFondo*Math.cos(-60*bn),m-ut.y2+ut.rFondo*Math.sin(-60*bn)),Z.A(f-9,m-ut.y2,ut.rFondo,-180*bn,!1),Z.L(f-ut.prof,m+ut.y2),Z.A(f-9,m+ut.y2,ut.rFondo,60*bn,!1),Z.L(f-ut.rLabio+ut.rLabio*Math.cos(240*bn),m+ut.y1+ut.rLabio*Math.sin(240*bn)),Z.A(f-ut.rLabio,m+ut.y1,ut.rLabio,0,!0);let J=Z.segs,X=J.slice($),Y=ut.holgura,ue=ut.rLabio+Y,Q=ut.rFondo-Y,ne=new Gt(f+Y,m+ut.y1);ne.A(f-ut.rLabio,m+ut.y1,ue,240*bn,!1),ne.L(f-9+Q*Math.cos(60*bn),m+ut.y2+Q*Math.sin(60*bn)),ne.A(f-9,m+ut.y2,Q,180*bn,!0),ne.L(f-9-Q,m-ut.y2),ne.A(f-9,m-ut.y2,Q,300*bn,!0),ne.L(f-ut.rLabio+ue*Math.cos(120*bn),m-ut.y1+ue*Math.sin(120*bn)),ne.A(f-ut.rLabio,m-ut.y1,ue,0,!1);let ce=ne.segs,Pe=u=>{let h=[[0,0],[24,0],[24,1],[13.3,1],[13.3,28.1],[15.65,28.1],[15.65,39.5],[8.35,39.5],[8.35,28.1],[10.7,28.1],[10.7,1],[0,1]].map(([P,A])=>[u(P),A]),b=new Gt(...h[0]);return h.slice(1).forEach(P=>b.L(...P)),b.cerrar()},$e=u=>[[10.7,1],[10.7,28.1],[8.35,28.1],[8.35,39.5],[15.65,39.5],[15.65,28.1],[13.3,28.1],[13.3,1]].map(([h,b])=>[u(h),b]),se=null,Ee=null,we=0,Ne=M+j0;if(p>0){let u=Math.cos(G-Math.PI/2),h=Math.sin(G-Math.PI/2),b=[v+(_+p)*Math.cos(G),x+(_+p)*Math.sin(G)],P=(f-p-b[0])/u,A=[f-p,b[1]+P*h],U=Math.acos((f-p-v)/(_+p)),B=x+(_+p)*Math.sin(U),F=x+_*Math.sin(W);if(!(A[1]>0&&A[1]<b[1]&&B<M&&F<M&&Ne<m-ut.y1-1))throw new Error("L\xE1mina ac\xFAstica: geometr\xEDa no v\xE1lida para esta secci\xF3n");se=new Gt(f-p,0).L(f,0).L(f,20).L(v+_*Math.cos(G),x+_*Math.sin(G)).A(v,x,_,W,!1).L(f,Ne).L(f-p,Ne).L(f-p,B).A(v,x,_+p,G,!0).L(...A).cerrar(),we=20+Math.hypot(v+_*Math.cos(G)-f,x+_*Math.sin(G)-20)+_*Math.abs(no({t:"A",a0:G,a1:W,ccw:!1}))+(Ne-F),Ee=new Gt(f-p,0).L(...A).L(...b).A(v,x,_+p,U,!1).L(f-p,Ne).L(f,Ne).L(f,m-ut.y1).segs}let Se=new Gt(0,t-40.5);w?Se.L(0,T).L(E,T).L(E,0):(Se.L(0,1),$e(u=>u).forEach(u=>Se.L(...u)),Se.L(24,1).L(24,0)),p>0?Se.S(Ee).S(X):Se.L(f,0).L(f,20).S(J),Se.L(f,t).L(9.5,t).L(9.5,t-40.5);let ke=Se.cerrar(),ht=to(J,v,!0),Fe=new Gt(n,1).L(n,t-30).L(n-1,t-30).L(n-1,t-1).L(g,t-1).L(g,m+ut.y1).S(ht);g<n-24-1e-9?Fe.L(g,0).L(n-24,0).L(n-24,1):Fe.L(g,1),$e(u=>n-u).reverse().forEach(u=>Fe.L(...u));let Ie=Fe.cerrar(),We=Math.sqrt(_*_-(M-x)**2),ae=new Gt(f+Y,M).L(v-We,M);ae.A(v,x,_,Math.atan2(M-x,We),!1),ae.L(g-Y,M).L(g-Y,m-ut.y1).S(to(ce,v,!0)).L(g-Y,t-1).L(g-6,t-1).L(g-6,t).L(f+Y,t).L(f+Y,m+ut.y1).S(ce);let ve=ae.cerrar(),{lado:pe,e:ye,pliegue:me}=sn,ge=new Gt(n-pe,t).L(n,t).L(n,t-pe).L(n-2*ye,t-pe).L(n-2*ye,t-pe+me).L(n-ye,t-pe+me).L(n-ye,t-ye).L(n-pe+me,t-ye).L(n-pe+me,t-2*ye).L(n-pe,t-2*ye).cerrar(),Be=new Gt(E,0).L(g,0).L(g,20).S(to(J,v,!1)).L(g,t).L(9.5,t).L(9.5,t-40.5).L(0,t-40.5);w&&Be.L(0,T).L(E,T);let at=Be.cerrar(),st=[{id:"paredInt",nombre:"Pared interior",material:"EPS",capa:"EPS_PARED_INTERIOR",contorno:ke},{id:"paredExt",nombre:"Pared exterior",material:"EPS",capa:"EPS_PARED_EXTERIOR",contorno:Ie},{id:"tapa",nombre:"Tapa superior",material:"EPS",capa:"EPS_TAPA",contorno:ve},{id:"inserto",nombre:"Inserto superior OSB 9 \xD7 40",material:"OSB",capa:"OSB_INSERTO",contorno:Ui(0,t-40,9,t)},...w?[]:[{id:"perfilTInt",nombre:"Perfil T acero galvanizado 0,5 mm \xB7 lado interior",material:"ACERO",capa:"ACERO_PERFIL_T",contorno:Pe(u=>u),islas:[Ui(9,28.75,15,38.85)],alojamiento:!0}],{id:"perfilTExt",nombre:"Perfil T acero galvanizado 0,5 mm \xB7 lado exterior",material:"ACERO",capa:"ACERO_PERFIL_T",contorno:Pe(u=>n-u),islas:[Ui(n-15,28.75,n-9,38.85)],alojamiento:!0},...se?[{id:"laminaAcustica",nombre:`L\xE1mina ac\xFAstica de alta densidad ${p} mm`,material:"ACUSTICA",capa:"LAMINA_ACUSTICA",contorno:se,espesor:p}]:[],{id:"angulo",nombre:`\xC1ngulo de refuerzo ${sn.lado} \xD7 ${sn.lado} acero galvanizado ${sn.e} mm`,material:"ACERO",capa:"ACERO_ANGULO",contorno:ge}],mt=u=>{let h=new Gt(...u[0]);return u.slice(1).forEach(b=>h.L(...b)),h.cerrar()};w&&st.push({id:"premarco",nombre:`Premarco ${w.nombre} (de obra, no se suministra)`,material:"ACERO",capa:"PREMARCO",deObra:!0,sinBorde:!0,islasAire:!0,contorno:mt(w.po.exterior),islas:w.po.huecos.map(mt)});let D=Math.atan2(M-x,We),_e=new Gt(f,0).L(g,0).L(g,20).L(2*v-(v+_*Math.cos(G)),x+_*Math.sin(G)).A(v,x,_,Math.PI-W,!0).L(g,M).L(v+We,M).A(v,x,_,Math.PI-D,!0).L(f,M).L(f,x+_*Math.sin(W)).A(v,x,_,G,!0).L(f,20).cerrar(),Je=u=>new Gt(f,M).L(f,m-ut.y1).S(X).L(f,u).L(f+Y,u).L(f+Y,m+ut.y1).S(ce).L(f+Y,M).cerrar(),be=[Je(t),to(Je(t-1),v,!0),Ui(g-6,t-1,n-pe,t),new Gt(n-pe+me,t-ye).L(n-ye,t-ye).L(n-ye,t-pe+me).L(n-2*ye,t-pe+me).L(n-2*ye,t-2*ye).L(n-pe+me,t-2*ye).cerrar(),Ui(n-1,t-30,n,t-pe),Ui(9,t-40.5,9.5,t),Ui(0,t-40.5,9,t-40),...w?[Ui(0,0,E,T)]:[]],je={sup:jc(s),int:jc(r),ext:jc(a)},Oe=t+je.sup;if(je.sup||je.int||je.ext){let u=[];for(let A of[...st.filter(U=>!U.sinBorde).flatMap(U=>[U.contorno,...U.islas||[]]),_e,...be])for(let U of A)u.push(Id(U),Pd(U));let h=(A,U,B,F)=>[...new Set(u.filter(O=>Math.abs(O[A]-U)<1e-9).map(O=>O[1-A]).filter(O=>O>B+1e-9&&O<F-1e-9))].sort((O,ee)=>O-ee),b=[];if(je.sup){let A=new Gt(0,t);h(1,t,0,n).forEach(U=>A.L(U,t)),b.push({id:"recSup",nombre:`Recrecido superior \xB7 taco EPS grafitado ${je.sup} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"sup",espesor:je.sup,contorno:A.L(n,t).L(n,Oe).L(0,Oe).cerrar()})}let P=A=>{let U=h(0,A,0,Oe);return je.sup&&!U.includes(t)&&U.push(t),U.sort((B,F)=>B-F)};if(je.int){let A=new Gt(-je.int,0).L(0,0);P(0).forEach(U=>A.L(0,U)),b.push({id:"recInt",nombre:`Recrecido interior \xB7 taco EPS grafitado ${je.int} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"int",espesor:je.int,contorno:A.L(0,Oe).L(-je.int,Oe).cerrar()})}if(je.ext){let A=new Gt(n,0).L(n+je.ext,0).L(n+je.ext,Oe).L(n,Oe);P(n).reverse().forEach(U=>A.L(n,U)),b.push({id:"recExt",nombre:`Recrecido exterior \xB7 taco EPS grafitado ${je.ext} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"ext",espesor:je.ext,contorno:A.cerrar()})}st.push(...b)}let z={x0:je.int?-je.int:0,x1:n+je.ext,y0:0,y1:Oe,ancho:n+je.int+je.ext,alto:Oe};return{P:n,L:e,H:t,a:f,b:g,rollo:{cx:v,cy:x,r:_,D:2*_},piezas:st,testero:at,abertura:{x0:f,x1:g},aire:{camara:_e,holguras:be},lamina:{espesor:p,desarrollo:we,yMax:p?Ne:0},rec:je,envolvente:z,grande:l,formato:c,ext:c.ext,yTapa:M,catalogo:!l&&Ld({P:n,L:e,H:t}),premarco:w?{id:w.id,nombre:w.nombre,D:w.po.D,H:w.po.H,xP:E,yP:T}:null}}function rn(n,e=.5){let t=[];for(let i of n){if(i.t==="L"){t.push([i.x0,i.y0]);continue}let s=no(i),r=Math.max(2,Math.ceil(Math.abs(s)*i.r/e));for(let a=0;a<r;a++){let o=i.a0+s*a/r;t.push([i.cx+i.r*Math.cos(o),i.cy+i.r*Math.sin(o)])}}return t}function Hs(n){let e=0;for(let t=0;t<n.length;t++){let[i,s]=n[t],[r,a]=n[(t+1)%n.length];e+=i*a-r*s}return e/2}function ro(n,e=.2){return Math.abs(Hs(rn(n.contorno,e)))}var Zc=[12.5,15],Jc=[1,2],ao={estandar:{nombre:"Placa de yeso laminado est\xE1ndar (tipo A)",corto:"est\xE1ndar",lambda:.25,masa:{12.5:8.6,15:10.5}},acustica:{nombre:"Placa de yeso ac\xFAstica de alta densidad",corto:"ac\xFAstica alta densidad",lambda:.27,masa:{12.5:12.8,15:15.5}}},q0=n=>String(n).replace(".",",");function jn(n,e={}){if(!n||!n.pyl)return null;let t={...ao};for(let[l,c]of Object.entries(e||{}))t[l]={...t[l]||{},...c,masa:{...(t[l]||{}).masa||{},...(c||{}).masa||{}}};let i=t[n.pylTipo]?n.pylTipo:"estandar",s=t[i],r=Zc.includes(Number(n.pylEspesor))?Number(n.pylEspesor):12.5,a=Jc.includes(Number(n.pylCapas))?Number(n.pylCapas):1,o=(s.masa||{})[r]??0;return{tipo:i,capas:a,espesor:r,lambda:s.lambda,nombre:s.nombre,masa:a*o,masaPlaca:o,espesorTotal:a*r,texto:`${a===2?"2 \xD7 ":""}${q0(r)} mm ${s.corto||s.nombre}`,clave:`${i}:${a}x${r}:${s.lambda}`}}var Rt={e:18,saliente:30,rebaje:35,centroMin:30,guia:15},Ws={ext:"Por fuera, alejada de la ventana",int:"Por dentro, junto a la ventana"},Cn=n=>n&&n.salida==="int"?"int":"ext";function qn(n,e){let{a:t,b:i}=n,s=Rt.rebaje,r=Rt.saliente,a=i-t-2*s,o=a>=Rt.centroMin;return{cabe:o,centro:o?a:0,ancho:i-t,largo:e+(o?r:0),x0:t+s,x1:i-s,pts:o?[[t,-e],[i,-e],[i,0],[i-s,0],[i-s,r],[t+s,r],[t+s,0],[t,0]]:[[t,-e],[i,-e],[i,0],[t,0]]}}function zi(n){let{cy:e,D:t}=n.rollo;return qn(n,0).cabe?Math.min(t,2*(e-Rt.e)):t}var oo=n=>zi(n)<n.rollo.D-1e-6,Kc=n=>oo(n)?Math.ceil(n.H+(n.rollo.D-zi(n))/2):null,Nd=(n,e)=>e==="int"?n.a+Rt.guia:n.b-Rt.guia;var Dd=[["EPS_PARED_INTERIOR",1,"CONTINUOUS"],["EPS_PARED_EXTERIOR",5,"CONTINUOUS"],["EPS_TAPA",3,"CONTINUOUS"],["OSB_INSERTO",30,"CONTINUOUS"],["ACERO_PERFIL_T",6,"CONTINUOUS"],["ACERO_ANGULO",6,"CONTINUOUS"],["PREMARCO",9,"CONTINUOUS"],["LAMINA_ACUSTICA",14,"CONTINUOUS"],["EPS_RECRECIDO",8,"CONTINUOUS"],["PYL_OBRA",8,"CONTINUOUS"],["EJE_ROLLO",4,"DASHED"],["COTAS",2,"CONTINUOUS"],["TEXTO",7,"CONTINUOUS"]],Bt=n=>(Math.abs(n)<1e-9?0:n).toFixed(4),Od=n=>{let e=n*180/Math.PI%360;return e<0&&(e+=360),e},lo=class{constructor(){this.e=[],this.min=[1/0,1/0],this.max=[-1/0,-1/0],this.ox=0}ext(e,t){this.min=[Math.min(this.min[0],e),Math.min(this.min[1],t)],this.max=[Math.max(this.max[0],e),Math.max(this.max[1],t)]}linea(e,t,i,s,r){t+=this.ox,s+=this.ox,this.ext(t,i),this.ext(s,r),this.e.push("0","LINE","8",e,"10",Bt(t),"20",Bt(i),"30","0.0","11",Bt(s),"21",Bt(r),"31","0.0")}arco(e,t,i,s,r,a){t+=this.ox,this.ext(t-s,i-s),this.ext(t+s,i+s),this.e.push("0","ARC","8",e,"10",Bt(t),"20",Bt(i),"30","0.0","40",Bt(s),"50",Od(r).toFixed(6),"51",Od(a).toFixed(6))}circulo(e,t,i,s){t+=this.ox,this.ext(t-s,i-s),this.ext(t+s,i+s),this.e.push("0","CIRCLE","8",e,"10",Bt(t),"20",Bt(i),"30","0.0","40",Bt(s))}texto(e,t,i,s,r,a=!1,o=0){t+=this.ox,this.ext(t,i);let l=["0","TEXT","8",e,"10",Bt(t),"20",Bt(i),"30","0.0","40",Bt(s),"1",r];o&&l.push("50",o.toFixed(3)),a&&l.push("72","1","11",Bt(t),"21",Bt(i),"31","0.0"),this.e.push(...l)}contorno(e,t){for(let i of t)i.t==="L"?this.linea(e,i.x0,i.y0,i.x1,i.y1):no(i)>0?this.arco(e,i.cx,i.cy,i.r,i.a0,i.a1):this.arco(e,i.cx,i.cy,i.r,i.a1,i.a0)}cota(e,t,i,s,r,a=3.5){let o="COTAS";if(r==="h"){let c=i,[d,p]=e,[f,g]=t;this.linea(o,d,p,d,c+Math.sign(c-p)*2),this.linea(o,f,g,f,c+Math.sign(c-g)*2),this.linea(o,d,c,f,c),this.linea(o,d-2/2,c-2/2,d+2/2,c+2/2),this.linea(o,f-2/2,c-2/2,f+2/2,c+2/2),this.texto(o,(d+f)/2,c+1.5,a,s,!0)}else{let c=i,[d,p]=e,[f,g]=t;this.linea(o,d,p,c+Math.sign(c-d)*2,p),this.linea(o,f,g,c+Math.sign(c-f)*2,g),this.linea(o,c,p,c,g),this.linea(o,c-2/2,p-2/2,c+2/2,p+2/2),this.linea(o,c-2/2,g-2/2,c+2/2,g+2/2),this.texto(o,c-1.5,(p+g)/2,a,s,!0,90)}}documento(){let t=this.min.map(a=>a-5),i=this.max.map(a=>a+5),s=["0","SECTION","2","HEADER","9","$ACADVER","1","AC1009","9","$DWGCODEPAGE","3","ANSI_1252","9","$INSBASE","10","0.0","20","0.0","30","0.0","9","$EXTMIN","10",Bt(t[0]),"20",Bt(t[1]),"30","0.0","9","$EXTMAX","10",Bt(i[0]),"20",Bt(i[1]),"30","0.0","9","$LIMMIN","10",Bt(t[0]),"20",Bt(t[1]),"9","$LIMMAX","10",Bt(i[0]),"20",Bt(i[1]),"9","$LTSCALE","40","5.0","0","ENDSEC"],r=["0","SECTION","2","TABLES","0","TABLE","2","LTYPE","70","2","0","LTYPE","2","CONTINUOUS","70","0","3","Solid line","72","65","73","0","40","0.0","0","LTYPE","2","DASHED","70","0","3","__ __ __","72","65","73","2","40","0.75","49","0.5","49","-0.25","0","ENDTAB","0","TABLE","2","LAYER","70",String(Dd.length+1),"0","LAYER","2","0","70","0","62","7","6","CONTINUOUS",...Dd.flatMap(([a,o,l])=>["0","LAYER","2",a,"70","0","62",String(o),"6",l]),"0","ENDTAB","0","TABLE","2","STYLE","70","1","0","STYLE","2","STANDARD","70","0","40","0.0","41","1.0","50","0.0","71","0","42","2.5","3","txt","4","","0","ENDTAB","0","ENDSEC"];return[...s,...r,"0","SECTION","2","ENTITIES",...this.e,"0","ENDSEC","0","EOF"].join(`\r
`)+`\r
`}};function Ud(n){let e=new Uint8Array(n.length);for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);e[t]=i<256?i:63}return e}function Fd(n,e,t={}){let i=new lo;return Bd(i,n,e,t),i.documento()}function Qc(n,e={}){let t=new lo,i=0;for(let{sec:s,cfg:r,titulo:a}of n){let o=s.envolvente||{x0:0,x1:s.P};t.ox=i+20-o.x0,Bd(t,s,r,{...e,titulo:a}),i+=o.x1-o.x0+20+330}return t.documento()}function Bd(n,e,t,{cotas:i=!0,pyl:s=!0,titulo:r=""}={}){for(let m of e.piezas){n.contorno(m.capa,m.contorno);for(let M of m.islas||[])n.contorno(m.capa,M)}let a=s?jn(t,t.catalogoPlacas):null,o=e.envolvente||{x0:0,x1:e.P,y1:e.H},l=e.rec||{},c=o.y1;if(a){for(let m=0;m<a.capas;m++){let M=o.x0-m*a.espesor,w=o.x0-(m+1)*a.espesor;n.linea("PYL_OBRA",M,0,w,0),n.linea("PYL_OBRA",w,0,w,c),n.linea("PYL_OBRA",w,c,M,c)}n.texto("TEXTO",o.x0-a.espesorTotal/2,c/2,3,`PYL ${a.texto} (obra, solo c\xE1lculo)`,!0,90)}let{cx:d,cy:p,r:f}=e.rollo;if(n.circulo("EJE_ROLLO",d,p,f),n.linea("EJE_ROLLO",d-6,p,d+6,p),n.linea("EJE_ROLLO",d,p-6,d,p+6),n.texto("TEXTO",d,p-14,4,`\xD8 c\xE1mara rollo ${an(2*f)}`,!0),i){let{P:m,H:M,L:w}=e;n.cota([0,0],[m,0],-22,`${an(m)}`,"h"),n.cota([o.x1,0],[o.x1,M],o.x1+22,`${an(M)}`,"v"),(l.sup||l.int||l.ext)&&(n.cota([o.x0,0],[o.x1,0],-34,`total ${an(o.x1-o.x0)}`,"h"),n.cota([o.x1,0],[o.x1,c],o.x1+36,`total ${an(c)}`,"v"),l.sup&&n.cota([o.x1,M],[o.x1,c],o.x1+22,`${an(l.sup)}`,"v",3)),n.cota([0,p],[w,p],p+16,`${an(w)}`,"h",3);let E=e.ext??15;n.cota([m-E,p],[m,p],p+16,an(E),"h",3),n.cota([e.a,0],[e.b,0],-10,`abertura ${an(e.b-e.a)}`,"h",3)}n.texto("TEXTO",o.x0+2,c+10,5,"INTERIOR"),n.texto("TEXTO",o.x1-28,c+10,5,"EXTERIOR");let g=t.ancho+t.apoyoIzq+t.apoyoDer,_=[`AISLANTECH - Caj\xF3n t\xFAnel a medida - SECCI\xD3N TRANSVERSAL${r?" - "+r:""}`,`Profundidad ${e.P} mm \xB7 Pared interior ${e.L} mm \xB7 Altura ${e.H} mm \xB7 \xD8 c\xE1mara ${an(2*f)} mm`,`Longitud ${g} mm (hueco ${t.ancho} + apoyos ${t.apoyoIzq} / ${t.apoyoDer}) \xB7 Testeros OSB ${t.testero} mm`,`${t.referencia?"Ref.: "+t.referencia+" \xB7 ":""}Unidades: mm \xB7 Escala 1:1 \xB7 ${t.fecha||""}`];(l.sup||l.int||l.ext)&&_.splice(3,0,`Recrecidos EPS grafitado: superior ${l.sup||0} \xB7 interior ${l.int||0} \xB7 exterior ${l.ext||0} mm \xB7 secci\xF3n total ${an(o.x1-o.x0)} \xD7 ${an(c)} mm`),e.lamina&&e.lamina.espesor&&_.splice(3,0,`L\xE1mina ac\xFAstica de alta densidad ${e.lamina.espesor} mm en la cara de la pared interior (lado del rollo)`),e.grande&&_.push(`GRAN FORMATO - tapa ${an(e.formato.tapa)} mm (m\xEDn. ${an(e.formato.sup)} sobre el rollo) y pared exterior m\xEDn. ${an(e.ext)} mm`);let v=qn(e,0);_.push(`Apoyos laterales: 2 x madera ${Rt.e} mm, ancho ${an(v.ancho)}${v.cabe?` \xB7 saliente central ${an(v.centro)} x ${Rt.saliente} \xB7 rebajes ${Rt.rebaje}`:" \xB7 SIN SALIENTE, no cabe"} \xB7 persiana ${Ws[Cn(t)].toLowerCase()}`),e.catalogo||_.push("CONFIGURACI\xD3N PERSONALIZADA - pendiente de revisi\xF3n t\xE9cnica");let x=l.sup||l.int||l.ext?-46:-40;_.forEach((m,M)=>n.texto("TEXTO",o.x0,x-M*7,4,m))}function an(n){return Number.isInteger(n)?String(n):n.toFixed(1).replace(".",",")}var X0="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";function hn(){let n=new Uint8Array(16);globalThis.crypto.getRandomValues(n),n[6]=n[6]&15|64,n[8]=n[8]&63|128;let e=0n;for(let i of n)e=e<<8n|BigInt(i);let t="";for(let i=0;i<22;i++)t=X0[Number(e&63n)]+t,e>>=6n;return t}function $t(n){if(n==null)return"$";let e="";for(let t of String(n)){let i=t.codePointAt(0);t==="'"?e+="''":t==="\\"?e+="\\\\":i>=32&&i<=126?e+=t:i<=65535?e+="\\X2\\"+i.toString(16).toUpperCase().padStart(4,"0")+"\\X0\\":e+="\\X4\\"+i.toString(16).toUpperCase().padStart(8,"0")+"\\X0\\"}return`'${e}'`}function bt(n){if(!Number.isFinite(n))throw new Error("IFC: n\xFAmero no v\xE1lido");let e=(Math.abs(n)<1e-9?0:n).toPrecision(12).replace(/0+$/,"").replace(/\.$/,".");return!e.includes(".")&&!e.includes("e")&&(e+="."),e.replace("e","E").replace(/\.E/,".E")}var eh=class{constructor(){this.l=[]}add(e){return this.l.push(e),`#${this.l.length}`}texto(e){return["ISO-10303-21;","HEADER;",...e,"ENDSEC;","DATA;",...this.l.map((t,i)=>`#${i+1}=${t};`),"ENDSEC;","END-ISO-10303-21;",""].join(`
`)}},Y0={EPS:[.894,.906,.918],OSB:[.788,.635,.153],ACERO:[.663,.702,.741],ACUSTICA:[.365,.251,.216],NEOPOR:[.655,.678,.706]},Z0={EPS:".INSULATION.",OSB:".USERDEFINED.",ACERO:".USERDEFINED.",ACUSTICA:".USERDEFINED.",NEOPOR:".INSULATION."},J0={EPS:"$",OSB:"'Tablero OSB'",ACERO:"'Pieza de acero galvanizado'",ACUSTICA:"'L\xE1mina ac\xFAstica'",NEOPOR:"'Recrecido'"};function zd(n,e={}){let t=new eh,i=e.lambdaFijos||{OSB:.13,ACERO:50},s=e.fecha||new Date,r=Math.floor(s.getTime()/1e3),a=(D,ze,_e)=>t.add(`IFCCARTESIANPOINT((${bt(D)},${bt(ze)},${bt(_e)}))`),o=(D,ze)=>t.add(`IFCCARTESIANPOINT((${bt(D)},${bt(ze)}))`),l=(D,ze,_e)=>t.add(`IFCDIRECTION((${bt(D)},${bt(ze)},${bt(_e)}))`),c=a(0,0,0),d=l(0,0,1),p=l(1,0,0),f=l(0,-1,0),g=(D=c,ze="$",_e="$")=>t.add(`IFCAXIS2PLACEMENT3D(${D},${ze},${_e})`),_=t.add("IFCORGANIZATION($,'AISLANTECH',$,$,$)"),v=t.add(`IFCPERSON($,${$t("Presupuestador web")},$,$,$,$,$,$)`),x=t.add(`IFCPERSONANDORGANIZATION(${v},${_},$)`),m=t.add(`IFCAPPLICATION(${_},'2',${$t("Presupuestador caj\xF3n t\xFAnel AISLANTECH")},'aislantech-cajon')`),M=t.add(`IFCOWNERHISTORY(${x},${m},$,.ADDED.,${r},$,$,${r})`),w=t.add("IFCSIUNIT(*,.LENGTHUNIT.,.MILLI.,.METRE.)"),E=t.add("IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.)"),T=t.add("IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.)"),R=t.add("IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.)"),y=t.add("IFCSIUNIT(*,.MASSUNIT.,.KILO.,.GRAM.)"),S=t.add("IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.DEGREE_CELSIUS.)"),L=t.add("IFCSIUNIT(*,.POWERUNIT.,$,.WATT.)"),N=t.add("IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)"),G=t.add("IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.KELVIN.)"),W=(D,ze)=>t.add(`IFCDERIVEDUNITELEMENT(${D},${ze})`),Z=t.add(`IFCDERIVEDUNIT((${W(L,1)},${W(N,-1)},${W(G,-1)}),.THERMALCONDUCTANCEUNIT.,$)`),$=t.add(`IFCDERIVEDUNIT((${W(L,1)},${W(N,-2)},${W(G,-1)}),.THERMALTRANSMITTANCEUNIT.,$)`),J=t.add("IFCSIUNIT(*,.PRESSUREUNIT.,$,.PASCAL.)"),X=t.add("IFCSIUNIT(*,.TIMEUNIT.,$,.SECOND.)"),Y=t.add(`IFCDERIVEDUNIT((${W(N,1)},${W(X,-1)}),.LINEARVELOCITYUNIT.,$)`),ue=t.add("IFCMONETARYUNIT('EUR')"),Q=t.add(`IFCUNITASSIGNMENT((${[w,E,T,R,y,S,Z,$,J,X,Y,ue].join(",")}))`),ne=t.add(`IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,${g()},$)`),ce=t.add(`IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,${ne},$,.MODEL_VIEW.,$)`),Pe=t.add(`IFCPROJECT('${hn()}',${M},${$t(e.nombreProyecto||"Presupuesto caj\xF3n t\xFAnel")},${$t("Generado por el presupuestador de caj\xF3n t\xFAnel a medida de AISLANTECH")},$,$,$,(${ne}),${Q})`),$e=t.add(`IFCLOCALPLACEMENT($,${g()})`),se=t.add(`IFCSITE('${hn()}',${M},'Emplazamiento',$,$,${$e},$,$,.ELEMENT.,$,$,$,$,$)`),Ee=t.add(`IFCLOCALPLACEMENT(${$e},${g()})`),we=t.add(`IFCBUILDING('${hn()}',${M},'Edificio',$,$,${Ee},$,$,.ELEMENT.,$,$,$)`),Ne=t.add(`IFCLOCALPLACEMENT(${Ee},${g()})`),Se=t.add(`IFCBUILDINGSTOREY('${hn()}',${M},'Planta',$,$,${Ne},$,$,.ELEMENT.,0.)`);t.add(`IFCRELAGGREGATES('${hn()}',${M},$,$,${Pe},(${se}))`),t.add(`IFCRELAGGREGATES('${hn()}',${M},$,$,${se},(${we}))`),t.add(`IFCRELAGGREGATES('${hn()}',${M},$,$,${we},(${Se}))`);let ke=new Map,ht=new Map,Fe=(D,ze,_e,Je,be)=>{let je=`${D}|${ze}|${_e}`;if(ke.has(je))return ke.get(je);let Oe=t.add(`IFCMATERIAL(${$t(ze)},$,${$t(Je)})`),z=[`IFCPROPERTYSINGLEVALUE('ThermalConductivity',$,IFCTHERMALCONDUCTIVITYMEASURE(${bt(_e)}),$)`].map(h=>t.add(h));t.add(`IFCMATERIALPROPERTIES('Pset_MaterialThermal',$,(${z.join(",")}),${Oe})`),be&&t.add(`IFCMATERIALPROPERTIES('Pset_MaterialCommon',$,(${t.add(`IFCPROPERTYSINGLEVALUE('MassDensity',$,IFCMASSDENSITYMEASURE(${bt(be)}),$)`)}),${Oe})`);let u={m:Oe,piezas:[],clave:D};return ke.set(je,u),u},Ie=D=>{if(ht.has(D))return ht.get(D);let[ze,_e,Je]=Y0[D]||[.7,.7,.7],be=t.add(`IFCSURFACESTYLE(${$t(D)},.BOTH.,(${t.add(`IFCSURFACESTYLESHADING(${t.add(`IFCCOLOURRGB($,${bt(ze)},${bt(_e)},${bt(Je)})`)},0.)`)}))`);return ht.set(D,be),be},We=D=>{let _e=rn(D,.5).map(([Je,be])=>o(Je,be));return _e.push(_e[0]),t.add(`IFCPOLYLINE((${_e.join(",")}))`)},ae=D=>t.add(`IFCPOLYLINE((${[...D,D[0]].map(([ze,_e])=>o(ze,_e)).join(",")}))`),ve=(D,ze,_e,Je)=>t.add(`IFCPOLYLINE((${[o(D,ze),o(_e,ze),o(_e,Je),o(D,Je),o(D,ze)].join(",")}))`),pe=(D,ze,_e)=>t.add(`IFCEXTRUDEDAREASOLID(${D},${g(a(0,_e,0),f,p)},${l(0,0,1)},${bt(_e-ze)})`),ye=(D,ze,_e)=>ze&&ze.length?t.add(`IFCARBITRARYPROFILEDEFWITHVOIDS(.AREA.,${$t(_e)},${We(D)},(${ze.map(We).join(",")}))`):t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,${$t(_e)},${We(D)})`),me=(D,ze)=>{for(let _e of D)t.add(`IFCSTYLEDITEM(${_e},(${Ie(ze)}),$)`);return t.add(`IFCPRODUCTDEFINITIONSHAPE($,$,(${t.add(`IFCSHAPEREPRESENTATION(${ce},'Body','SweptSolid',(${D.join(",")}))`)}))`)},ge=(D,ze,_e)=>t.add(`IFCPROPERTYSINGLEVALUE(${$t(D)},${_e?$t(_e):"$"},${ze},$)`),Be=(D,ze,_e)=>{let Je=t.add(`IFCPROPERTYSET('${hn()}',${M},${$t(D)},$,(${_e.join(",")}))`);t.add(`IFCRELDEFINESBYPROPERTIES('${hn()}',${M},$,$,(${ze.join(",")}),${Je})`)},at=[],st=0;n.forEach((D,ze)=>{let{sec:_e,cfg:Je,pre:be,termico:je}=D,Oe=Je.ancho+Je.apoyoIzq+Je.apoyoDer,z=Je.testero,u=0,h=Oe,b=["Caj\xF3n t\xFAnel",D.titulo,Je.referencia].filter(Boolean).join(" \xB7 "),P=t.add(`IFCLOCALPLACEMENT(${Ne},${g(a(st,0,0))})`),A=_e.envolvente||{x0:0,x1:_e.P,y1:_e.H},U=_e.rec||{},B=!!(U.sup||U.int||U.ext);st+=A.x1-A.x0+600;let F=`P ${_e.P} \xD7 H ${_e.H} \xD7 L ${Oe} mm \xB7 pared interior ${_e.L} mm \xB7 \xD8 c\xE1mara ${+_e.rollo.D.toFixed(1)} mm${B?` \xB7 recrecidos sup. ${U.sup||0} / int. ${U.int||0} / ext. ${U.ext||0} mm (total ${A.x1-A.x0} \xD7 ${A.y1})`:""}`,O=t.add(`IFCELEMENTASSEMBLY('${hn()}',${M},${$t(b)},${$t(F)},${$t("Caj\xF3n t\xFAnel de persiana")},${P},$,${$t(Je.referencia||null)},.FACTORY.,.USERDEFINED.)`);at.push(O);let ee=[],C=(Ge,ot,It,Tt,wt=null)=>{let Ot=t.add(`IFCLOCALPLACEMENT(${P},${g()})`),Ut=t.add(`IFCBUILDINGELEMENTPART('${hn()}',${M},${$t(Ge)},${$t(wt)},${J0[ot]},${Ot},${me(Tt,ot)},$,${Z0[ot]})`);return ee.push(Ut),It.piezas.push(Ut),Ut},V=D.lamina||{};for(let Ge of _e.piezas){let ot=so.includes(Ge.id),It=[pe(ye(Ge.contorno,Ge.islas,Ge.nombre),ot?u+z:u,ot?h-z:h)],Tt;if(Ge.material==="EPS")Tt=Fe("EPS",D.matEPS.nombre,D.matEPS.lambda,"Aislamiento",D.matEPS.densidad);else if(Ge.material==="NEOPOR"){let wt=D.matRec||D.matEPS;Tt=Fe("NEOPOR",wt.nombre,wt.lambda,"Aislamiento",wt.densidad)}else Ge.material==="OSB"?Tt=Fe("OSB","Tablero OSB",i.OSB,"Madera"):Ge.material==="ACUSTICA"?Tt=Fe("ACUSTICA",`${V.nombre||"L\xE1mina ac\xFAstica de alta densidad"} (\u03BB provisional)`,V.lambda??.25,"Ac\xFAstico"):Tt=Fe("ACERO","Acero galvanizado",i.ACERO,"Acero",7850);if(Ge.id==="angulo"){let{lado:wt,e:Ot}=sn,Ut=_e.P,Hn=_e.H,ii=(ks,Za,$s,Ja)=>t.add(`IFCEXTRUDEDAREASOLID(${t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,${ve(ks,Za,$s,Ja)})`)},${g()},${d},${bt(Hn)})`);It.push(ii(Ut,u,Ut+Ot,u+wt),ii(Ut-wt,u-Ot,Ut+Ot,u),ii(Ut,h-wt,Ut+Ot,h),ii(Ut-wt,h,Ut+Ot,h+Ot))}C(Ge.nombre,Ge.material,Tt,It,Ge.alojamiento?"Geometr\xEDa del alojamiento del perfil; la chapa de 0,5 mm va plegada dentro":null)}let H=Fe("OSB","Tablero OSB",i.OSB,"Madera"),he=()=>t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,'Testero',${We(_e.testero)})`);C(`Testero izquierdo OSB ${z} mm`,"OSB",H,[pe(he(),u,u+z)]),C(`Testero derecho OSB ${z} mm`,"OSB",H,[pe(he(),h-z,h)]);let re=Fe("MADERA","Madera (apoyos laterales)",i.OSB,"Madera");[["izquierdo",u+Je.apoyoIzq,1,Je.apoyoIzq-z],["derecho",h-Je.apoyoDer,-1,Je.apoyoDer-z]].forEach(([Ge,ot,It,Tt])=>{let wt=qn(_e,Tt).pts.map(([Ot,Ut])=>[Ot,ot+It*Ut]);It<0&&wt.reverse(),C(`Apoyo de madera ${Ge} ${Rt.e} mm`,"OSB",re,[t.add(`IFCEXTRUDEDAREASOLID(${t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,'Apoyo',${ae(wt)})`)},${g()},${d},${bt(Rt.e)})`)])}),t.add(`IFCRELAGGREGATES('${hn()}',${M},$,$,${O},(${ee.join(",")}))`);let oe=Ge=>`IFCPOSITIVELENGTHMEASURE(${bt(Ge)})`,de=Ge=>`IFCLABEL(${$t(Ge)})`,Ve=Ge=>`IFCTEXT(${$t(Ge)})`,fe=[ge("Fabricante",de("AISLANTECH")),ge("Producto",de("Caj\xF3n t\xFAnel a medida")),ge("Referencia",de(Je.referencia||"\u2014")),ge("TipoSeccion",de(_e.catalogo?"Cat\xE1logo":`${_e.grande?"Gran formato":"Personalizada"} (requiere revisi\xF3n t\xE9cnica)`)),ge("Profundidad",oe(_e.P)),ge("Altura",oe(_e.H)),ge("ParedInterior",oe(_e.L),"Espesor m\xEDnimo de la pared interior frente al rollo"),ge("ParedExterior",oe(_e.ext??15),"Espesor m\xEDnimo de la pared exterior frente al rollo"),ge("Serie",de(_e.grande?"Gran formato (pared exterior \xD7 1,8 y tapa \xD7 1,5)":"Est\xE1ndar")),ge("EspesorTapa",oe(_e.formato?_e.formato.tapa:40)),ge("Longitud",oe(Oe)),ge("AnchoHueco",oe(Je.ancho)),ge("ApoyoIzquierdo",oe(Je.apoyoIzq)),ge("ApoyoDerecho",oe(Je.apoyoDer)),ge("DiametroCamaraRollo",oe(_e.rollo.D)),ge("AberturaInferior",oe(_e.b-_e.a)),ge("Testeros",de(`2 \xD7 OSB ${z} mm`)),ge("MaterialAislante",de(D.matEPS.nombre)),ge("LambdaAislante",`IFCTHERMALCONDUCTIVITYMEASURE(${bt(D.matEPS.lambda)})`),ge("ApoyosLaterales",de(`2 \xD7 madera ${Rt.e} mm con saliente de ${Rt.saliente} mm`)),ge("SalidaPersiana",de(Ws[Cn(Je)])),ge("PerfilesT",de("2 \xD7 perfil T de acero galvanizado plegado 0,5 mm")),ge("AnguloRefuerzo",de(`${sn.lado} \xD7 ${sn.lado} mm acero galvanizado ${sn.e} mm con pliegues de ${sn.pliegue} mm`)),ge("LaminaAcustica",de(_e.lamina&&_e.lamina.espesor?`${V.nombre||"L\xE1mina ac\xFAstica de alta densidad"} ${_e.lamina.espesor} mm (cara del rollo, pared interior)`:"Sin l\xE1mina")),ge("Recrecidos",de(B?`${(D.matRec||D.matEPS).nombre}: superior ${U.sup||0} \xB7 interior ${U.int||0} \xB7 exterior ${U.ext||0} mm`:"Sin recrecidos"),"Tacos pegados al caj\xF3n en toda su longitud"),...B?[ge("AnchoTotalSeccion",oe(A.x1-A.x0),"Profundidad con recrecidos"),ge("AltoTotalSeccion",oe(A.y1),"Altura con recrecido superior")]:[],ge("PlacaYesoEnCalculo",`IFCBOOLEAN(${D.placa?".T.":".F."})`,"Placa de yeso de obra considerada solo en el c\xE1lculo; no se suministra"),...D.placa?[ge("PlacaYeso",de(`${D.placa.texto} \xB7 ${D.placa.masa} kg/m\xB2 \xB7 \u03BB ${D.placa.lambda}`),"Obra; no forma parte del suministro")]:[],ge("Cantidad",`IFCCOUNTMEASURE(${Math.max(1,Math.floor(Je.cantidad||1))})`)];be&&fe.push(ge("PrecioUnitarioSinIVA",`IFCMONETARYMEASURE(${bt(be.unidad)})`,"Orientativo, sujeto a revisi\xF3n t\xE9cnica")),Be("Pset_AislantechCajonTunel",[O],fe);let Le=e.condiciones||{},Ye=je?[ge("ThermalTransmittance",`IFCTHERMALTRANSMITTANCEMEASURE(${bt(+je.U.toFixed(3))})`,"Usb del caj\xF3n aislado (EN ISO 10077-2)"),ge("L2D",`IFCREAL(${bt(+je.L2D.toFixed(4))})`,"Coeficiente de acoplamiento t\xE9rmico 2D, W/(m\xB7K)"),ge("fRsi",`IFCPOSITIVERATIOMEASURE(${bt(+je.fRsi.toFixed(3))})`,`EN ISO 13788 \xB7 Rsi 0,25 \xB7 criterio \u2265 ${je.fRsiMin??Le.fRsiMin??.7}`),ge("CumpleFRsi",`IFCBOOLEAN(${je.cumpleFRsi?".T.":".F."})`),ge("TsiMin",`IFCTHERMODYNAMICTEMPERATUREMEASURE(${bt(+je.tsiMin.toFixed(2))})`,`\u03B8i ${je.ti} \xB0C / \u03B8e ${je.te} \xB0C`),ge("Metodo",Ve(`Diferencias finitas 2D, n\xFAcleo Aislantherm ${je.version||e.nucleo||""}; caj\xF3n aislado, base y coronaci\xF3n adiab\xE1ticas`))]:[ge("Estado",de("Sin calcular"),"Calcula la t\xE9rmica en el presupuestador antes de exportar")];Be("Pset_AislantechCajonTermico",[O],Ye);let xe=D.persiana;if(xe){let Ge=Tt=>`IFCBOOLEAN(${Tt?".T.":".F."})`,ot=xe.viento,It=[ge("AltoHueco",oe(xe.alto)),ge("SistemaLama",de(xe.sistema)),ge("DiametroEje",oe(xe.eje)),ge("DiametroRollo",oe(+xe.D.toFixed(1)),"Persiana subida, \u221A(eje\xB2 + k \xB7 alto); estimaci\xF3n"),ge("RolloCabeEnCamara",Ge(xe.cabe)),ge("Estado",de({ok:"Cumple",panos:`Necesita ${ot&&ot.panos} pa\xF1os`,consultar:"Fuera de la tabla ensayada: consultar","no-cabe":"El rollo no cabe en la c\xE1mara"}[xe.estado]))];ot&&It.push(ge("ZonaEolica",de(ot.zona),"CTE DB-SE-AE, Anejo D, Figura D.1"),ge("VelocidadBasica",`IFCLINEARVELOCITYMEASURE(${bt(ot.vb)})`),ge("GradoAspereza",de(ot.entorno)),ge("AlturaReferencia",oe(ot.altura*1e3),"Altura del hueco m\xE1s alto de la obra"),ge("PresionViento",`IFCPRESSUREMEASURE(${bt(Math.round(ot.pa))})`,`p = \xBD\xB71,25\xB7vb\xB2\xB7ce\xB7Cp, Cp ${D.cp??.18}`),ge("ClaseVientoRequerida",de(ot.clase||"< V2"),"UNE-EN 13659"),...ot.fuera?[]:[ge("AnchoMaximoPano",oe(Math.round(ot.anchoMax))),ge("NumeroPanos",`IFCCOUNTMEASURE(${ot.panos})`)]),xe.estado!=="ok"&&xe.alternativa&&It.push(ge("SistemaAlternativo",de(`${xe.alternativa.sistema} \xB7 eje \xD8 ${xe.alternativa.eje}`))),Be("Pset_AislantechPersiana",[O],It)}let nt=be&&be.medidas;if(nt){let Ge=[t.add(`IFCQUANTITYLENGTH('Longitud',$,$,${bt(Oe)},$)`),t.add(`IFCQUANTITYVOLUME('VolumenAislante',$,$,${bt(nt.volEPS)},$)`),t.add(`IFCQUANTITYAREA('SuperficieTesteros',$,$,${bt(nt.m2Testeros)},$)`),t.add(`IFCQUANTITYLENGTH('LongitudPerfilesT',$,$,${bt(nt.mlPerfiles*1e3)},$)`),t.add(`IFCQUANTITYLENGTH('LongitudAngulo',$,$,${bt(nt.mlAngulo*1e3)},$)`)];nt.m2Lamina>0&&Ge.push(t.add(`IFCQUANTITYAREA('SuperficieLaminaAcustica',$,$,${bt(nt.m2Lamina)},$)`)),nt.volRecrecido>0&&Ge.push(t.add(`IFCQUANTITYVOLUME('VolumenRecrecidos',$,$,${bt(nt.volRecrecido)},$)`));let ot=t.add(`IFCELEMENTQUANTITY('${hn()}',${M},'Qto_AislantechCajonTunel',$,$,(${Ge.join(",")}))`);t.add(`IFCRELDEFINESBYPROPERTIES('${hn()}',${M},$,$,(${O}),${ot})`)}}),t.add(`IFCRELCONTAINEDINSPATIALSTRUCTURE('${hn()}',${M},$,$,(${at.join(",")}),${Se})`);for(let{m:D,piezas:ze}of ke.values())ze.length&&t.add(`IFCRELASSOCIATESMATERIAL('${hn()}',${M},$,$,(${ze.join(",")}),${D})`);let mt=s.toISOString().slice(0,19);return t.texto(["FILE_DESCRIPTION(('ViewDefinition [ReferenceView_V1.2]'),'2;1');",`FILE_NAME(${$t(e.nombreArchivo||"cajon_tunel.ifc")},'${mt}',(''),('AISLANTECH'),'Presupuestador cajon tunel','Presupuestador cajon tunel AISLANTECH','');`,"FILE_SCHEMA(('IFC4'));"])}function Mn(n,e){return(n.materiales||[]).find(t=>t.id===e)||(n.materiales||[])[0]}function ps(n){return Mn(n,(n.recrecido||{}).material||"eps_g")}function th(n,e){let t=e.ancho+e.apoyoIzq+e.apoyoDer,i=e.testero,s={};for(let c of n.piezas)s[c.id]=ro(c);let r=n.piezas.filter(c=>c.recrecido),a=Math.abs(Hs(rn(n.testero,.2))),o=t-2*i,l=c=>c/1e9;return{longitud:t,volEPS:l(s.paredExt*t+(s.paredInt+s.tapa)*o),mlInserto:t/1e3,nPerfiles:n.piezas.some(c=>c.id==="perfilTInt")?2:1,mlPerfiles:(t+(n.piezas.some(c=>c.id==="perfilTInt")?o:0))/1e3,mlAngulo:(t+2*n.H)/1e3,m2Testeros:2*a/1e6,volRecrecido:l(r.reduce((c,d)=>c+s[d.id],0)*t),mlRecrecido:r.length*t/1e3,m2Lamina:n.lamina&&n.lamina.espesor?n.lamina.desarrollo*o/1e6:0,areaSeccion:{...s,testero:a}}}function co(n,e,t){let i=th(n,e),s=Mn(t,e.material),r=Math.max(1,Math.floor(e.cantidad||1)),a=[],o=(M,w,E,T)=>a.push({concepto:M,cant:w,ud:E,precio:T,importe:w*T});if(o(`${s.nombre} (paredes y tapa)`,i.volEPS,"m\xB3",s.precio_m3??t.eps_m3),o("Inserto OSB 9 \xD7 40 mm",i.mlInserto,"m",t.osbInserto_ml),o(`Perfiles T acero galvanizado 0,5 mm (${i.nPerfiles} ud${i.nPerfiles>1?"s":""}.)`,i.mlPerfiles,"m",t.perfilT_ml??t.pvcPerfil_ml),o(`\xC1ngulo de refuerzo ${sn.lado} \xD7 ${sn.lado} acero galvanizado`,i.mlAngulo,"m",t.angulo_ml??0),o(`Testeros OSB ${e.testero} mm (2 uds.)`,i.m2Testeros,"m\xB2",t.testero_m2[e.testero]),o("Corte CNC y montaje",i.longitud/1e3,"m",t.manoObra_ml),o("Preparaci\xF3n de pedido",1,"ud",t.fijoUnidad),i.m2Lamina>0){let M=t.laminaAcustica||{},w=n.lamina.espesor;o(`${M.nombre||"L\xE1mina ac\xFAstica de alta densidad"} ${w} mm`,i.m2Lamina,"m\xB2",(M.precio_m2||{})[w]??0)}if(i.volRecrecido>0){let M=ps(t),w=n.rec,E=[w.sup&&`sup. ${w.sup}`,w.int&&`int. ${w.int}`,w.ext&&`ext. ${w.ext}`].filter(Boolean).join(" \xB7 ");o(`Recrecidos ${M.nombre} (${E} mm)`,i.volRecrecido,"m\xB3",M.precio_m3??t.eps_m3),o("Corte y pegado de recrecidos",i.mlRecrecido,"m",t.recrecido_ml??0)}let l=a.reduce((M,w)=>M+w.importe,0),c=!n.catalogo&&t.recargoPersonalizada>0?t.recargoPersonalizada:0,d=fs(l*t.coeficienteVenta*(1+c)),p=Math.max(0,Math.min(6,Math.floor(Number(e.nCartelas)||0))),f=t.flecha||{},g=n.H+(n.rec&&n.rec.sup||0)+20>(f.cartelaAltaDesde??300),_=g&&typeof f.cartelaAlta_ud=="number"&&typeof f.cartela_ud=="number"?f.cartelaAlta_ud:f.cartela_ud,v=typeof _=="number"&&_>=0,x={alta:g,porCajon:p,total:p*r,unidad:v?_:null,importe:v?fs(p*r*_):0,pendiente:p>0&&!v},m=fs(d*r+x.importe);return{medidas:i,lineas:a,coste:l,recargo:c,unidad:d,cantidad:r,base:m,cartelas:x,moneda:t.moneda}}function kd(n,e){let t=a=>typeof a=="number"&&Number.isFinite(a)?a:void 0,i={eps_g:t(e.eps_g_m3),eps:t(e.eps_m3)};n.materiales=(n.materiales||[]).map(a=>i[a.id]!==void 0?{...a,precio_m3:i[a.id]}:a);for(let a of["osbInserto_ml","perfilT_ml","angulo_ml","manoObra_ml","fijoUnidad","recrecido_ml","coeficienteVenta","recargoPersonalizada","envioBarcelonaMinimo"])t(e[a])!==void 0&&(n[a]=e[a]);n.testero_m2={...n.testero_m2,...t(e.testero15_m2)!==void 0?{15:e.testero15_m2}:{},...t(e.testero9_m2)!==void 0?{9:e.testero9_m2}:{}};let s=n.laminaAcustica||(n.laminaAcustica={precio_m2:{}}),r={};for(let a of[3,4,5])t(e[`lamina${a}_m2`])!==void 0&&(r[a]=e[`lamina${a}_m2`]);return s.precio_m2={...s.precio_m2||{},...r},n}var nh={barcelona:"Env\xEDo gratuito a la provincia de Barcelona",taller:"Recogida en taller (Caldes d'Estrac)",consultar:"Transporte a consultar"};var K0=2e3,ih=n=>n.envioBarcelonaMinimo??K0,sh=n=>/^08\d{3}$/.test(String(n??"").trim());function rh(n,e,t,i){if(!nh[n])return"Modo de entrega no v\xE1lido.";if(n!=="barcelona")return"";let s=ih(i);return e<s?`El env\xEDo gratuito a la provincia de Barcelona es para pedidos desde ${s.toLocaleString("es-ES")} \u20AC sin IVA.`:t!==void 0&&!sh(t)?"El env\xEDo gratuito es solo para la provincia de Barcelona (c\xF3digos postales 08xxx).":""}function $d(n,e,t){let s=fs(n.reduce((r,a)=>r+a,0));return{subtotal:s,portes:0,...ho([s,0],e)}}function ho(n,e){let t=fs(n.reduce((s,r)=>s+r,0)),i=fs(t*e.iva);return{base:t,iva:i,total:fs(t+i)}}var fs=n=>Math.round(n*100)/100;function ah(n,e){let t=[],i=(o,l,c,d)=>{(!Number.isFinite(o)||o<c||o>d)&&t.push(`${l}: entre ${c} y ${d} mm`)};i(n.ancho,"Ancho del hueco",e.anchoMin,e.anchoMax),i(n.apoyoIzq,"Apoyo izquierdo",e.apoyoMin,e.apoyoMax),i(n.apoyoDer,"Apoyo derecho",e.apoyoMin,e.apoyoMax);let s=n.ancho+n.apoyoIzq+n.apoyoDer;Number.isFinite(s)&&s>e.longitudMax&&t.push(`Longitud total ${s} mm: supera el m\xE1ximo de fabricaci\xF3n (${e.longitudMax} mm)`);let r=e.recrecidoMin??Fi.min,a=e.recrecidoMax??Fi.max;for(let[o,l]of[["recSup","Recrecido superior"],["recInt","Recrecido interior"],["recExt","Recrecido exterior"]]){let c=n[o]??0;c===0||Number.isFinite(c)&&c>=r&&c<=a||t.push(`${l}: 0 (sin recrecido) o entre ${r} y ${a} mm`)}return n.personalizada?t.push(...Xc(n)):ds(n.P,n.L)||t.push(`Profundidad ${n.P} mm con pared interior ${n.L} mm: combinaci\xF3n no disponible en cat\xE1logo`),t.push(...qc(n)),n.cantidad>=1&&n.cantidad<=e.cantidadMax||t.push(`Cantidad: entre 1 y ${e.cantidadMax}`),t}var Q0="aislantech.co2.importar",uo=7850,ms={epsGrafitado:"eps_grafitado",epsBlanco:"eps_blanco",osb:"osb_panel",acero:"acero_galvanizado_chapa",lamina:"lamina_acustica_alta_densidad"},Vd=n=>/grafit/i.test(n.nombre||"")||n.id==="eps_g"?ms.epsGrafitado:ms.epsBlanco,Gd=n=>Math.round(n*1e4)/1e4,eg=1;function Hd(n){return n?(Math.abs(Hs(rn(n.contorno,.2)))-(n.islas||[]).reduce((t,i)=>t+Math.abs(Hs(rn(i,.2))),0))*sn.e/eg:0}function Wd(n,e,t){let i=th(n,e),s=i.areaSeccion,r=i.longitud/1e3,a=(i.longitud-2*e.testero)/1e3,o=n.H/1e3,l=t.acustica||{},c=m=>m&&m.densidad>0?m.densidad:l.densidadEPS||20,d=l.densidadOSB||600,p=(t.laminaAcustica||{}).densidad||1600,f=Mn(t,e.material),g=ps(t),_=m=>n.piezas.find(M=>M.id===m),v=[],x=(m,M,w,E,T)=>{(w>0||E>0)&&v.push({materialId:m,nombre:M,kgM:w,kgFijo:E,kg:w*r+E,densidad:T})};return x(Vd(f),`${f.nombre} (paredes y tapa)`,i.volEPS*c(f)/r,0,c(f)),x(Vd(g),`${g.nombre} (recrecidos)`,i.volRecrecido*c(g)/r,0,c(g)),x(ms.osb,"OSB (inserto y testeros)",(s.inserto||0)/1e6*d,i.m2Testeros*e.testero/1e3*d,d),x(ms.acero,"Acero galvanizado (perfiles T y \xE1ngulo)",(Hd(_("perfilTInt"))*a+Hd(_("perfilTExt"))*r+(s.angulo||0)*r)/1e6*uo/r,(s.angulo||0)*2*o/1e6*uo,uo),x(ms.lamina,`L\xE1mina ac\xFAstica ${e.lamina||0} mm`,i.m2Lamina*(e.lamina||0)/1e3*p/r,0,p),{longitud:i.longitud,filas:v,total:v.reduce((m,M)=>m+M.kg,0)}}function jd(n,e,t){let i=Wd(n,e,t),s=`P${n.P}_L${n.L}_H${n.H}_${i.longitud}mm`,r=String(e.referencia||"").trim(),a=`aislantech_cajon_${s}${e.lamina?`_lam${e.lamina}`:""}${r?"_"+r:""}`.replace(/[^A-Za-z0-9_-]+/g,"_").slice(0,80),o=`Caj\xF3n t\xFAnel ${n.P} \xD7 ${n.H} \xD7 ${i.longitud} mm${e.lamina?` \xB7 l\xE1mina ${e.lamina} mm`:""}${r?` \xB7 ${r}`:""}`,l=`Caj\xF3n t\xFAnel de Aislantech (pared interior ${n.L} mm, longitud ${i.longitud} mm con apoyos). Masas de la geometr\xEDa del presupuestador: EPS ${i.filas[0].densidad} kg/m\xB3, OSB ${i.filas.find(d=>d.materialId===ms.osb).densidad} kg/m\xB3, acero ${uo} kg/m\xB3${e.lamina?`, l\xE1mina ${i.filas.find(d=>d.materialId===ms.lamina).densidad} kg/m\xB3 (orientativa)`:""}. Sin placa de yeso (de obra), cola, tornillos ni embalaje.`;return{sistemas:[{id:a,nombre:o,descripcion:l.slice(0,400),imagenVertical:"",imagenHorizontal:"",materiales:i.filas.map(d=>({materialId:d.materialId,pesoML_Vertical:0,pesoML_Horizontal:Gd(d.kgM),pesoFijo:Gd(d.kgFijo)}))}],seleccionar:a,producto:{tipo:"cajon",anchoCajon:i.longitud/1e3},origen:"Aislantech \xB7 presupuestador de caj\xF3n t\xFAnel",fecha:new Date().toISOString()}}function qd(n,e){try{localStorage.setItem(Q0,JSON.stringify(n))}catch{alert("No se ha podido preparar el c\xE1lculo: el navegador no deja guardar datos (modo privado).");return}window.open(`${e}?importar=1`,"_blank","noopener")}var tg={eps_grafitado:3.5,eps_blanco:3.5,osb_panel:.418,acero_galvanizado_chapa:2.7,lamina_acustica_alta_densidad:1.51};function fo(n,e,t){let i=Wd(n,e,t),s=i.filas.map(r=>({...r,co2:r.kg*(tg[r.materialId]??NaN)}));return{kg:i.total,co2:s.reduce((r,a)=>r+a.co2,0),filas:s}}var ng={densidadEPS:20,densidadOSB:600,pyl_kg_m2:8.6,densidadLamina:1600,A0:10,masaMinimaFiable:5},Xd=n=>Math.max(0,n<=150?16.6*Math.log10(n)+5:36.5*Math.log10(n)-38.5);function js(n,e,t={}){let i={...ng,...t},s=n.H,r=n.yTapa??s-40,a=n.piezas.find(T=>T.id==="paredInt"),o=ro(a)/s,l=n.rec&&n.rec.int||0,c=(i.densidadRecrecido??i.densidadEPS)*l/1e3,d=i.densidadEPS*o/1e3+c,p=e.pyl?i.masaPlaca??i.pyl_kg_m2:0,f=n.lamina&&n.lamina.espesor||0,g=i.densidadLamina*f/1e3,_=d+g+p,v=d+i.densidadOSB*9/1e3+p,x=(f&&n.lamina.yMax?n.lamina.yMax:r)/s,m=Xd(_),M=Xd(v),w=-10*Math.log10(x*10**(-m/10)+(1-x)*10**(-M/10)),E=s*(e.ancho+e.apoyoIzq+e.apoyoDer)/1e6;return{RA:w,rInf:m,rSup:M,mInf:_,mSup:v,S:E,Dne:w+10*Math.log10(i.A0/E),fiable:_>=i.masaMinimaFiable,lamina:f,pyl:!!e.pyl,mPyl:p,mRec:c}}var Yd="Valor orientativo, calculado por inferencia: ley de masa emp\xEDrica del DB-HR (RA = 16,6\xB7log m + 5) sobre la pared interior del caj\xF3n y normalizaci\xF3n a 10 m\xB2 para elementos peque\xF1os. No es un ensayo: no sustituye al Dn,e,w (C; Ctr) medido seg\xFAn UNE-EN ISO 10140-2 y UNE-EN ISO 717-1, ni sirve para justificar el DB-HR, que pide el Dn,e,Atr de ensayo. No tiene en cuenta rendijas, juntas, testeros, transmisiones por la obra ni la rigidez del EPS. En la pr\xE1ctica, la estanqueidad de las juntas suele decidir el aislamiento real.";function oh(n,e){let t=Mn(e,n.material).densidad,i=jn(n,e.placasYeso||{}),s=e.laminaAcustica||{},r=ps(e);return{...e.acustica||{},...s.densidad?{densidadLamina:s.densidad}:{},...t>0?{densidadEPS:t}:{},...i?{masaPlaca:i.masa}:{},...r.densidad>0?{densidadRecrecido:r.densidad}:{}}}function Zd(n,e,t){let i=null,s=null;try{let r=js(n,e,oh(e,t));i={Dne:r.Dne,RA:r.RA,fiable:r.fiable,mInf:r.mInf,lamina:r.lamina,pyl:r.pyl}}catch{i=null}try{let r=fo(n,e,t);s=Number.isFinite(r.co2)?r:null}catch{s=null}return{acustica:i,co2:s}}var ig={EPS:"#e4e7ea",OSB:"#d8b43a",ACERO:"#6f7b86",ACUSTICA:"#5d4037",NEOPOR:"#b0b6bd"},ki=n=>(Number.isInteger(n)?n:+n.toFixed(1)).toString().replace(".",",");function po(n,e,t){let i=jn(e,t),s=i?i.espesorTotal:0,{P:r,H:a}=n,o=n.envolvente||{x0:0,x1:r,y1:a},l=n.rec||{},c=!!(l.sup||l.int||l.ext),d=42,p=i?s+2:0,f=c?22:0,g=o.y1,_=[o.x0-d-p,-d,o.x1-o.x0+2*d+p+f,g+2*d+8+f],v=y=>g-y,x=y=>"M"+rn(y,.4).map(([S,L])=>`${S.toFixed(2)},${v(L).toFixed(2)}`).join("L")+"Z",m=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${_.join(" ")}" class="svg-seccion" role="img" aria-label="Secci\xF3n transversal del caj\xF3n">`;if(m+='<defs><pattern id="tramaPyl" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="#bbb" stroke-width="1"/></pattern></defs>',i)for(let y=0;y<i.capas;y++)m+=`<rect x="${o.x0-(y+1)*i.espesor}" y="0" width="${i.espesor}" height="${g}" fill="url(#tramaPyl)" stroke="#999" stroke-width=".5"><title>Placa de yeso ${i.texto} (obra; solo c\xE1lculo, no se suministra)</title></rect>`;let{cx:M,cy:w,r:E}=n.rollo;for(let y of n.piezas){m+=`<path d="${x(y.contorno)}" fill="${ig[y.material]}" stroke="#333" stroke-width=".45"><title>${y.nombre} (${y.material})</title></path>`;for(let S of y.islas||[])m+=`<path d="${x(S)}" fill="none" stroke="#333" stroke-width=".3"/>`}m+=`<circle cx="${M}" cy="${v(w)}" r="${E}" fill="none" stroke="#1976d2" stroke-width=".5" stroke-dasharray="4 2"/>`,m+=`<text x="${M}" y="${v(w)+4}" class="t-diam" text-anchor="middle">\xD8 ${ki(2*E)}</text>`;let T=(y,S,L,N)=>`<g class="cota"><line x1="${y}" y1="${L}" x2="${S}" y2="${L}"/><line x1="${y}" y1="${L-4}" x2="${y}" y2="${L+4}"/><line x1="${S}" y1="${L-4}" x2="${S}" y2="${L+4}"/><text x="${(y+S)/2}" y="${L-3}" text-anchor="middle">${N}</text></g>`,R=(y,S,L,N)=>`<g class="cota"><line x1="${L}" y1="${y}" x2="${L}" y2="${S}"/><line x1="${L-4}" y1="${y}" x2="${L+4}" y2="${y}"/><line x1="${L-4}" y1="${S}" x2="${L+4}" y2="${S}"/><text x="${L+5}" y="${(y+S)/2}" transform="rotate(90 ${L+5} ${(y+S)/2})" text-anchor="middle">${N}</text></g>`;return m+=T(0,r,v(0)+26,ki(r)),m+=R(v(a),v(0),o.x1+18,ki(a)),c&&(m+=T(o.x0,o.x1,v(0)+46,"total "+ki(o.x1-o.x0)),m+=R(v(g),v(0),o.x1+40,"total "+ki(g)),l.sup&&(m+=R(v(g),v(a),o.x1+18,ki(l.sup)))),m+=T(0,n.L,v(w)-8,ki(n.L)),m+=T(n.a,n.b,v(0)+12,"abertura "+ki(n.b-n.a)),m+=`<text x="${o.x0}" y="${-d+16}" class="t-lado int">INTERIOR</text><text x="${o.x1}" y="${-d+16}" text-anchor="end" class="t-lado ext">EXTERIOR</text>`,m+"</svg>"}var Ki={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Df=0,Wh=1,Of=2;var Ta=1,Uf=2,Mr=3,es=0,yn=1,$n=2,As=0,Sr=1,jh=2,qh=3,Xh=4,Ff=5;var Ts=100,Bf=101,zf=102,kf=103,$f=104,Vf=200,Gf=201,Hf=202,Wf=203,Yh=204,Zh=205,jf=206,qf=207,Xf=208,Yf=209,Zf=210,Jf=211,Kf=212,Qf=213,ep=214,Ho=0,Wo=1,jo=2,lr=3,qo=4,Xo=5,Yo=6,Zo=7,Jh=0,tp=1,np=2,ci=0,Kh=1,Qh=2,eu=3,tu=4,nu=5,iu=6,su=7;var ru=300,ws=301,Er=302,Rl=303,Il=304,Jo=1e3,ri=1001,Ko=1002,Qt=1003,ip=1004;var wa=1005;var xn=1006,Pl=1007;var Pi=1008;var En=1009,au=1010,ou=1011,Ar=1012,Ll=1013,Kn=1014,Qn=1015,ei=1016,Nl=1017,Dl=1018,Cs=1020,lu=35902,cu=35899,hu=1021,uu=1022,ti=1023,wi=1026,Li=1027,du=1028,Ol=1029,ts=1030,Ul=1031;var Fl=1033,Ca=33776,Ra=33777,Ia=33778,Pa=33779,Bl=35840,zl=35841,kl=35842,$l=35843,Vl=36196,Gl=37492,Hl=37496,Wl=37488,jl=37489,La=37490,ql=37491,Xl=37808,Yl=37809,Zl=37810,Jl=37811,Kl=37812,Ql=37813,ec=37814,tc=37815,nc=37816,ic=37817,sc=37818,rc=37819,ac=37820,oc=37821,lc=36492,cc=36494,hc=36495,uc=36283,dc=36284,Na=36285,fc=36286;var jr=2300,Qo=2301,Vo=2302,Nh=2303,Dh=2400,Oh=2401,Uh=2402;var sp=3200;var pc=0,rp=1,Ni="",Pn="srgb",qr="srgb-linear",Xr="linear",Et="srgb";var Go=7680;var ap=519,op=512,lp=513,cp=514,fu=515,hp=516,up=517,pu=518,mu=519,dp=35044;var gu="300 es",Bn=2e3,cr=2001;function sg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function rg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Yr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fp(){let n=Yr("canvas");return n.style.display="block",n}var Jd={},hr=null;function xu(...n){let e="THREE."+n.shift();hr?hr("log",e,...n):console.log(e,...n)}function pp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=pp(n);let e="THREE."+n.shift();if(hr)hr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=pp(n);let e="THREE."+n.shift();if(hr)hr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Vr(...n){let e=n.join(" ");e in Jd||(Jd[e]=!0,tt(...n))}function mp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var gp={[Ho]:Ho,[jo]:Yo,[qo]:qo,[lr]:Xo,[Wo]:Wo,[Yo]:jo,[Zo]:Zo,[Xo]:lr},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kd=1234567,ar=Math.PI/180,ur=180/Math.PI;function Rs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function _u(n,e){return(n%e+e)%e}function ag(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function og(n,e,t){return n!==e?(t-n)/(e-n):0}function Gr(n,e,t){return(1-t)*n+t*e}function lg(n,e,t,i){return Gr(n,e,1-Math.exp(-t*i))}function cg(n,e=1){return e-Math.abs(_u(n,e*2)-e)}function hg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ug(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function dg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function fg(n,e){return n+Math.random()*(e-n)}function pg(n){return n*(.5-Math.random())}function mg(n){n!==void 0&&(Kd=n);let e=Kd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gg(n){return n*ar}function xg(n){return n*ur}function _g(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function yg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vg(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),d=a((e+i)/2),p=r((e-i)/2),f=a((e-i)/2),g=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*d,l*p,l*f,o*c);break;case"YZY":n.set(l*f,o*d,l*p,o*c);break;case"ZXZ":n.set(l*p,l*f,o*d,o*c);break;case"XZX":n.set(o*d,l*_,l*g,o*c);break;case"YXY":n.set(l*g,o*d,l*_,o*c);break;case"ZYZ":n.set(l*_,l*g,o*d,o*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xp(n,e){if(e.constructor===Float32Array)return n;let t=vu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function _p(n,e){if(e.constructor===Float32Array)return n;let t=vu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Da={DEG2RAD:ar,RAD2DEG:ur,generateUUID:Rs,clamp:dt,euclideanModulo:_u,mapLinear:ag,inverseLerp:og,lerp:Gr,damp:lg,pingpong:cg,smoothstep:hg,smootherstep:ug,randInt:dg,randFloat:fg,randFloatSpread:pg,seededRandom:mg,degToRad:gg,radToDeg:xg,isPowerOfTwo:_g,ceilPowerOfTwo:yg,floorPowerOfTwo:yu,setQuaternionFromProperEuler:vg,normalize:_p,denormalize:xp},Tu=class Tu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tu.prototype.isVector2=!0;var Me=Tu,Ln=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],p=i[s+3],f=r[a+0],g=r[a+1],_=r[a+2],v=r[a+3];if(p!==v||l!==f||c!==g||d!==_){let x=l*f+c*g+d*_+p*v;x<0&&(f=-f,g=-g,_=-_,v=-v,x=-x);let m=1-o;if(x<.9995){let M=Math.acos(x),w=Math.sin(M);m=Math.sin(m*M)/w,o=Math.sin(o*M)/w,l=l*m+f*o,c=c*m+g*o,d=d*m+_*o,p=p*m+v*o}else{l=l*m+f*o,c=c*m+g*o,d=d*m+_*o,p=p*m+v*o;let M=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=M,c*=M,d*=M,p*=M}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],p=r[a],f=r[a+1],g=r[a+2],_=r[a+3];return e[t]=o*_+d*p+l*g-c*f,e[t+1]=l*_+d*f+c*p-o*g,e[t+2]=c*_+d*g+o*f-l*p,e[t+3]=d*_-o*p-l*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),p=o(r/2),f=l(i/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*d*p+c*g*_,this._y=c*g*p-f*d*_,this._z=c*d*_+f*g*p,this._w=c*d*p-f*g*_;break;case"YXZ":this._x=f*d*p+c*g*_,this._y=c*g*p-f*d*_,this._z=c*d*_-f*g*p,this._w=c*d*p+f*g*_;break;case"ZXY":this._x=f*d*p-c*g*_,this._y=c*g*p+f*d*_,this._z=c*d*_+f*g*p,this._w=c*d*p-f*g*_;break;case"ZYX":this._x=f*d*p-c*g*_,this._y=c*g*p+f*d*_,this._z=c*d*_-f*g*p,this._w=c*d*p+f*g*_;break;case"YZX":this._x=f*d*p+c*g*_,this._y=c*g*p+f*d*_,this._z=c*d*_-f*g*p,this._w=c*d*p-f*g*_;break;case"XZY":this._x=f*d*p-c*g*_,this._y=c*g*p-f*d*_,this._z=c*d*_+f*g*p,this._w=c*d*p+f*g*_;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],p=t[10],f=i+o+p;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(d-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>p){let g=2*Math.sqrt(1+i-o-p);this._w=(d-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>p){let g=2*Math.sqrt(1+o-i-p);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+d)/g}else{let g=2*Math.sqrt(1+p-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wu=class wu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*d,this.y=i+l*d+o*c-r*p,this.z=s+l*p+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lh.copy(this).projectOnVector(e),this.sub(lh)}reflect(e){return this.sub(lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wu.prototype.isVector3=!0;var q=wu,lh=new q,Qd=new Ln,Cu=class Cu{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],p=i[7],f=i[2],g=i[5],_=i[8],v=s[0],x=s[3],m=s[6],M=s[1],w=s[4],E=s[7],T=s[2],R=s[5],y=s[8];return r[0]=a*v+o*M+l*T,r[3]=a*x+o*w+l*R,r[6]=a*m+o*E+l*y,r[1]=c*v+d*M+p*T,r[4]=c*x+d*w+p*R,r[7]=c*m+d*E+p*y,r[2]=f*v+g*M+_*T,r[5]=f*x+g*w+_*R,r[8]=f*m+g*E+_*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=d*a-o*c,f=o*l-d*r,g=c*r-a*l,_=t*p+i*f+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=p*v,e[1]=(s*c-d*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(d*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=g*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ch.makeScale(e,t)),this}rotate(e){return Vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ch.makeRotation(-e)),this}translate(e,t){return Vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ch.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Cu.prototype.isMatrix3=!0;var rt=Cu,ch=new rt,ef=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tf=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bg(){let n={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qr]:{primaries:e,whitePoint:i,transfer:Xr,toXYZ:ef,fromXYZ:tf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:ef,fromXYZ:tf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}var yt=bg();function Ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qs,el=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qs===void 0&&(qs=Yr("canvas")),qs.width=e.width,qs.height=e.height;let s=qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=qs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ti(t[i]/255)*255):t[i]=Ti(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mg=0,dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hh(s[a].image)):r.push(hh(s[a]))}else r=hh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function hh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?el.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var Sg=0,uh=new q,Sn=class n extends Jn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ri,s=ri,r=xn,a=Pi,o=ti,l=En,c=n.DEFAULT_ANISOTROPY,d=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Rs(),this.name="",this.source=new dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jo:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jo:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=ru;Sn.DEFAULT_ANISOTROPY=1;var Ru=class Ru{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],d=l[4],p=l[8],f=l[1],g=l[5],_=l[9],v=l[2],x=l[6],m=l[10];if(Math.abs(d-f)<.01&&Math.abs(p-v)<.01&&Math.abs(_-x)<.01){if(Math.abs(d+f)<.1&&Math.abs(p+v)<.1&&Math.abs(_+x)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,E=(g+1)/2,T=(m+1)/2,R=(d+f)/4,y=(p+v)/4,S=(_+x)/4;return w>E&&w>T?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=R/i,r=y/i):E>T?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=R/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=y/r,s=S/r),this.set(i,s,r,t),this}let M=Math.sqrt((x-_)*(x-_)+(p-v)*(p-v)+(f-d)*(f-d));return Math.abs(M)<.001&&(M=1),this.x=(x-_)/M,this.y=(p-v)/M,this.z=(f-d)/M,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ru.prototype.isVector4=!0;var Nt=Ru,tl=class extends Jn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new dr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends tl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zr=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Cl=class Cl{constructor(e,t,i,s,r,a,o,l,c,d,p,f,g,_,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,p,f,g,_,v,x)}set(e,t,i,s,r,a,o,l,c,d,p,f,g,_,v,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=p,m[14]=f,m[3]=g,m[7]=_,m[11]=v,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),r=1/Xs.setFromMatrixColumn(e,1).length(),a=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*d,g=a*p,_=o*d,v=o*p;t[0]=l*d,t[4]=-l*p,t[8]=c,t[1]=g+_*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=_+g*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*d,g=l*p,_=c*d,v=c*p;t[0]=f+v*o,t[4]=_*o-g,t[8]=a*c,t[1]=a*p,t[5]=a*d,t[9]=-o,t[2]=g*o-_,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*d,g=l*p,_=c*d,v=c*p;t[0]=f-v*o,t[4]=-a*p,t[8]=_+g*o,t[1]=g+_*o,t[5]=a*d,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*d,g=a*p,_=o*d,v=o*p;t[0]=l*d,t[4]=_*c-g,t[8]=f*c+v,t[1]=l*p,t[5]=v*c+f,t[9]=g*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,g=a*c,_=o*l,v=o*c;t[0]=l*d,t[4]=v-f*p,t[8]=_*p+g,t[1]=p,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=g*p+_,t[10]=f-v*p}else if(e.order==="XZY"){let f=a*l,g=a*c,_=o*l,v=o*c;t[0]=l*d,t[4]=-p,t[8]=c*d,t[1]=f*p+v,t[5]=a*d,t[9]=g*p-_,t[2]=_*p-g,t[6]=o*d,t[10]=v*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eg,e,Ag)}lookAt(e,t,i){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),$i.crossVectors(i,Rn),$i.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),$i.crossVectors(i,Rn)),$i.normalize(),mo.crossVectors(Rn,$i),s[0]=$i.x,s[4]=mo.x,s[8]=Rn.x,s[1]=$i.y,s[5]=mo.y,s[9]=Rn.y,s[2]=$i.z,s[6]=mo.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],p=i[5],f=i[9],g=i[13],_=i[2],v=i[6],x=i[10],m=i[14],M=i[3],w=i[7],E=i[11],T=i[15],R=s[0],y=s[4],S=s[8],L=s[12],N=s[1],G=s[5],W=s[9],Z=s[13],$=s[2],J=s[6],X=s[10],Y=s[14],ue=s[3],Q=s[7],ne=s[11],ce=s[15];return r[0]=a*R+o*N+l*$+c*ue,r[4]=a*y+o*G+l*J+c*Q,r[8]=a*S+o*W+l*X+c*ne,r[12]=a*L+o*Z+l*Y+c*ce,r[1]=d*R+p*N+f*$+g*ue,r[5]=d*y+p*G+f*J+g*Q,r[9]=d*S+p*W+f*X+g*ne,r[13]=d*L+p*Z+f*Y+g*ce,r[2]=_*R+v*N+x*$+m*ue,r[6]=_*y+v*G+x*J+m*Q,r[10]=_*S+v*W+x*X+m*ne,r[14]=_*L+v*Z+x*Y+m*ce,r[3]=M*R+w*N+E*$+T*ue,r[7]=M*y+w*G+E*J+T*Q,r[11]=M*S+w*W+E*X+T*ne,r[15]=M*L+w*Z+E*Y+T*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],p=e[6],f=e[10],g=e[14],_=e[3],v=e[7],x=e[11],m=e[15],M=l*g-c*f,w=o*g-c*p,E=o*f-l*p,T=a*g-c*d,R=a*f-l*d,y=a*p-o*d;return t*(v*M-x*w+m*E)-i*(_*M-x*T+m*R)+s*(_*w-v*T+m*y)-r*(_*E-v*R+x*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=e[9],f=e[10],g=e[11],_=e[12],v=e[13],x=e[14],m=e[15],M=t*o-i*a,w=t*l-s*a,E=t*c-r*a,T=i*l-s*o,R=i*c-r*o,y=s*c-r*l,S=d*v-p*_,L=d*x-f*_,N=d*m-g*_,G=p*x-f*v,W=p*m-g*v,Z=f*m-g*x,$=M*Z-w*W+E*G+T*N-R*L+y*S;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/$;return e[0]=(o*Z-l*W+c*G)*J,e[1]=(s*W-i*Z-r*G)*J,e[2]=(v*y-x*R+m*T)*J,e[3]=(f*R-p*y-g*T)*J,e[4]=(l*N-a*Z-c*L)*J,e[5]=(t*Z-s*N+r*L)*J,e[6]=(x*E-_*y-m*w)*J,e[7]=(d*y-f*E+g*w)*J,e[8]=(a*W-o*N+c*S)*J,e[9]=(i*N-t*W-r*S)*J,e[10]=(_*R-v*E+m*M)*J,e[11]=(p*E-d*R-g*M)*J,e[12]=(o*L-a*G-l*S)*J,e[13]=(t*G-i*L+s*S)*J,e[14]=(v*w-_*T-x*M)*J,e[15]=(d*T-p*w+f*M)*J,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,p=o+o,f=r*c,g=r*d,_=r*p,v=a*d,x=a*p,m=o*p,M=l*c,w=l*d,E=l*p,T=i.x,R=i.y,y=i.z;return s[0]=(1-(v+m))*T,s[1]=(g+E)*T,s[2]=(_-w)*T,s[3]=0,s[4]=(g-E)*R,s[5]=(1-(f+m))*R,s[6]=(x+M)*R,s[7]=0,s[8]=(_+w)*y,s[9]=(x-M)*y,s[10]=(1-(f+v))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xn.copy(this);let c=1/a,d=1/o,p=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=d,Xn.elements[5]*=d,Xn.elements[6]*=d,Xn.elements[8]*=p,Xn.elements[9]*=p,Xn.elements[10]*=p,t.setFromRotationMatrix(Xn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Bn,l=!1){let c=this.elements,d=2*r/(t-e),p=2*r/(i-s),f=(t+e)/(t-e),g=(i+s)/(i-s),_,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===Bn)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===cr)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Bn,l=!1){let c=this.elements,d=2/(t-e),p=2/(i-s),f=-(t+e)/(t-e),g=-(i+s)/(i-s),_,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===Bn)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===cr)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Cl.prototype.isMatrix4=!0;var At=Cl,Xs=new q,Xn=new At,Eg=new q(0,0,0),Ag=new q(1,1,1),$i=new q,mo=new q,Rn=new q,nf=new At,sf=new Ln,Ci=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],p=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sf.setFromEuler(this),this.setFromQuaternion(sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tg=0,rf=new q,Ys=new Ln,yi=new At,go=new q,Ur=new q,wg=new q,Cg=new Ln,af=new q(1,0,0),of=new q(0,1,0),lf=new q(0,0,1),cf={type:"added"},Rg={type:"removed"},Zs={type:"childadded",child:null},dh={type:"childremoved",child:null},jt=class n extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new Ci,i=new Ln,s=new q(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new rt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(af,e)}rotateY(e){return this.rotateOnAxis(of,e)}rotateZ(e){return this.rotateOnAxis(lf,e)}translateOnAxis(e,t){return rf.copy(e).applyQuaternion(this.quaternion),this.position.add(rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(af,e)}translateY(e){return this.translateOnAxis(of,e)}translateZ(e){return this.translateOnAxis(lf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?go.copy(e):go.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Ur,go,this.up):yi.lookAt(go,Ur,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(yi),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cf),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rg),dh.child=e,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cf),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,wg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Cg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),p=a(e.shapes),f=a(e.skeletons),g=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};jt.DEFAULT_UP=new q(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ig={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,i),m=this._getHandJoint(c,v);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=d.position.distanceTo(p.position),g=.02,_=.005;c.inputState.pinching&&f>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ig)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ai;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},xo={h:0,s:0,l:0};function fh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ft=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=_u(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=fh(a,r,e+1/3),this.g=fh(a,r,e),this.b=fh(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pn){function i(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){let i=yp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return yt.workingToColorSpace(dn.copy(this),e),Math.round(dt(dn.r*255,0,255))*65536+Math.round(dt(dn.g*255,0,255))*256+Math.round(dt(dn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(dn.copy(this),t);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=d<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Pn){yt.workingToColorSpace(dn.copy(this),e);let t=dn.r,i=dn.g,s=dn.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(xo);let i=Gr(Vi.h,xo.h,t),s=Gr(Vi.s,xo.s,t),r=Gr(Vi.l,xo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new ft;ft.NAMES=yp;var Jr=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new q,vi=new q,ph=new q,bi=new q,Js=new q,Ks=new q,hf=new q,mh=new q,gh=new q,xh=new q,_h=new Nt,yh=new Nt,vh=new Nt,Ei=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Yn.subVectors(s,t),vi.subVectors(i,t),ph.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(vi),l=Yn.dot(ph),c=vi.dot(vi),d=vi.dot(ph),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,g=(c*l-o*d)*f,_=(a*d-o*l)*f;return r.set(1-g-_,_,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return _h.setScalar(0),yh.setScalar(0),vh.setScalar(0),_h.fromBufferAttribute(e,t),yh.fromBufferAttribute(e,i),vh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_h,r.x),a.addScaledVector(yh,r.y),a.addScaledVector(vh,r.z),a}static isFrontFacing(e,t,i,s){return Yn.subVectors(i,t),vi.subVectors(e,t),Yn.cross(vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Yn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Js.subVectors(s,i),Ks.subVectors(r,i),mh.subVectors(e,i);let l=Js.dot(mh),c=Ks.dot(mh);if(l<=0&&c<=0)return t.copy(i);gh.subVectors(e,s);let d=Js.dot(gh),p=Ks.dot(gh);if(d>=0&&p<=d)return t.copy(s);let f=l*p-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(i).addScaledVector(Js,a);xh.subVectors(e,r);let g=Js.dot(xh),_=Ks.dot(xh);if(_>=0&&g<=_)return t.copy(r);let v=g*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Ks,o);let x=d*_-g*p;if(x<=0&&p-d>=0&&g-_>=0)return hf.subVectors(r,s),o=(p-d)/(p-d+(g-_)),t.copy(s).addScaledVector(hf,o);let m=1/(x+v+f);return a=v*m,o=f*m,t.copy(i).addScaledVector(Js,a).addScaledVector(Ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fr),yo.subVectors(this.max,Fr),Qs.subVectors(e.a,Fr),er.subVectors(e.b,Fr),tr.subVectors(e.c,Fr),Gi.subVectors(er,Qs),Hi.subVectors(tr,er),gs.subVectors(Qs,tr);let t=[0,-Gi.z,Gi.y,0,-Hi.z,Hi.y,0,-gs.z,gs.y,Gi.z,0,-Gi.x,Hi.z,0,-Hi.x,gs.z,0,-gs.x,-Gi.y,Gi.x,0,-Hi.y,Hi.x,0,-gs.y,gs.x,0];return!bh(t,Qs,er,tr,yo)||(t=[1,0,0,0,1,0,0,0,1],!bh(t,Qs,er,tr,yo))?!1:(vo.crossVectors(Gi,Hi),t=[vo.x,vo.y,vo.z],bh(t,Qs,er,tr,yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new q,new q,new q,new q,new q,new q,new q,new q],Zn=new q,_o=new oi,Qs=new q,er=new q,tr=new q,Gi=new q,Hi=new q,gs=new q,Fr=new q,yo=new q,vo=new q,xs=new q;function bh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xs.fromArray(n,r);let o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=e.dot(xs),c=t.dot(xs),d=i.dot(xs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Ht=new q,bo=new Me,Pg=0,zn=class extends Jn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dp,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?vu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_p(e,this.array)}};var Kr=class extends zn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qr=class extends zn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var kt=class extends zn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Lg=new oi,Br=new q,Mh=new q,vs=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Lg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Br,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(Mh)),this.expandByPoint(Br.copy(e.center).sub(Mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ng=0,Fn=new At,Sh=new jt,nr=new q,In=new oi,zr=new oi,Kt=new q,_n=class n extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sg(e)?Qr:Kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return Sh.lookAt(e),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(In.min,zr.min),In.expandByPoint(Kt),Kt.addVectors(In.max,zr.max),In.expandByPoint(Kt)):(In.expandByPoint(zr.min),In.expandByPoint(zr.max))}In.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Kt.fromBufferAttribute(o,c),l&&(nr.fromBufferAttribute(e,c),Kt.add(nr)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new zn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new q,l[L]=new q;let d=new q,p=new q,f=new q,g=new Me,_=new Me,v=new Me,x=new q,m=new q;function M(L,N,G){c[L]=c[N]=c[G]=1,d.fromBufferAttribute(i,L),p.fromBufferAttribute(i,N),f.fromBufferAttribute(i,G),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,N),v.fromBufferAttribute(r,G),p.sub(d),f.sub(d),_.sub(g),v.sub(g);let W=1/(_.x*v.y-v.x*_.y);isFinite(W)&&(x.copy(p).multiplyScalar(v.y).addScaledVector(f,-_.y).multiplyScalar(W),m.copy(f).multiplyScalar(_.x).addScaledVector(p,-v.x).multiplyScalar(W),o[L].add(x),o[N].add(x),o[G].add(x),l[L].add(m),l[N].add(m),l[G].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let L=0,N=w.length;L<N;++L){let G=w[L],W=G.start,Z=G.count;for(let $=W,J=W+Z;$<J;$+=3)M(e.getX($+0),e.getX($+1),e.getX($+2))}let E=new q,T=new q,R=new q,y=new q;function S(L){R.fromBufferAttribute(s,L),y.copy(R);let N=o[L];E.copy(N),E.sub(R.multiplyScalar(R.dot(N))).normalize(),T.crossVectors(y,N);let W=T.dot(l[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,W)}for(let L=0,N=i.count;L<N;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new zn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,d=new q,p=new q;if(e)for(let f=0,g=e.count;f<g;f+=3){let _=e.getX(f+0),v=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,x),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),o.add(d),l.add(d),c.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,p=o.normalized,f=new c.constructor(l.length*d),g=0,_=0;for(let v=0,x=l.length;v<x;v++){o.isInterleavedBufferAttribute?g=l[v]*o.data.stride+o.offset:g=l[v]*d;for(let m=0;m<d;m++)f[_++]=c[g++]}return new zn(f,d,p)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,p=c.length;d<p;d++){let f=c[d],g=e(f,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let p=0,f=c.length;p<f;p++){let g=c[p];d.push(g.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],p=r[c];for(let f=0,g=p.length;f<g;f++)d.push(p[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Eh=new q,Dg=new q,Og=new rt,mn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Eh.subVectors(i,t).cross(Dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Og.getNormalMatrix(e),s=this.coplanarPoint(Eh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ug=0,Ri=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=Sr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yh,this.blendDst=Zh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ap,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Si=new q,Ah=new q,Mo=new q,So=new q,ji=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ah.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),So.copy(this.origin).sub(Ah);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Mo),o=So.dot(this.direction),l=-So.dot(Mo),c=So.lengthSq(),d=Math.abs(1-a*a),p,f,g,_;if(d>0)if(p=a*l-o,f=a*o-l,_=r*d,p>=0)if(f>=-_)if(f<=_){let v=1/d;p*=v,f*=v,g=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),g=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),g=-p*p+f*(f+2*l)+c;else f<=-_?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+f*(f+2*l)+c):f<=_?(p=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),g=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ah).addScaledVector(Mo,f),g}intersectSphere(e,t){if(e.radius<0)return null;Si.subVectors(e.center,this.origin);let i=Si.dot(this.direction),s=Si.dot(Si)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,p=e.x-a.x,f=e.y-a.y,g=e.z-a.z,_=t.x-a.x,v=t.y-a.y,x=t.z-a.z,m=i.x-a.x,M=i.y-a.y,w=i.z-a.z,E=Math.abs(l),T=Math.abs(c),R=Math.abs(d),y,S,L,N,G,W,Z,$,J,X,Y,ue;if(E>=T&&E>=R?(L=l,W=p,J=_,ue=m,l>=0?(y=c,S=d,N=f,G=g,Z=v,$=x,X=M,Y=w):(y=d,S=c,N=g,G=f,Z=x,$=v,X=w,Y=M)):T>=R?(L=c,W=f,J=v,ue=M,c>=0?(y=d,S=l,N=g,G=p,Z=x,$=_,X=w,Y=m):(y=l,S=d,N=p,G=g,Z=_,$=x,X=m,Y=w)):(L=d,W=g,J=x,ue=w,d>=0?(y=l,S=c,N=p,G=f,Z=_,$=v,X=m,Y=M):(y=c,S=l,N=f,G=p,Z=v,$=_,X=M,Y=m)),L===0)return null;let Q=y/L,ne=S/L,ce=1/L,Pe=N-Q*W,$e=G-ne*W,se=Z-Q*J,Ee=$-ne*J,we=X-Q*ue,Ne=Y-ne*ue,Se=we*Ee-Ne*se,ke=Pe*Ne-$e*we,ht=se*$e-Ee*Pe;if(s){if(Se<0||ke<0||ht<0)return null}else if((Se<0||ke<0||ht<0)&&(Se>0||ke>0||ht>0))return null;let Fe=Se+ke+ht;if(Fe===0)return null;let Ie=ce*(Se*W+ke*J+ht*ue);return(Fe>0?Ie<0:Ie>0)?null:this.at(Ie/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mr=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uf=new At,_s=new ji,Eo=new vs,df=new q,Ao=new q,To=new q,wo=new q,Th=new q,Co=new q,ff=new q,Ro=new q,kn=class extends jt{constructor(e=new _n,t=new mr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],p=r[l];d!==0&&(Th.fromBufferAttribute(p,e),a?Co.addScaledVector(Th,d):Co.addScaledVector(Th.sub(t),d))}t.add(Co)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(r),_s.copy(e.ray).recast(e.near),!(Eo.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Eo,df)===null||_s.origin.distanceToSquared(df)>(e.far-e.near)**2))&&(uf.copy(r).invert(),_s.copy(e.ray).applyMatrix4(uf),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let x=f[_],m=a[x.materialIndex],M=Math.max(x.start,g.start),w=Math.min(o.count,Math.min(x.start+x.count,g.start+g.count));for(let E=M,T=w;E<T;E+=3){let R=o.getX(E),y=o.getX(E+1),S=o.getX(E+2);s=Io(this,m,e,i,c,d,p,R,y,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let x=_,m=v;x<m;x+=3){let M=o.getX(x),w=o.getX(x+1),E=o.getX(x+2);s=Io(this,a,e,i,c,d,p,M,w,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let x=f[_],m=a[x.materialIndex],M=Math.max(x.start,g.start),w=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let E=M,T=w;E<T;E+=3){let R=E,y=E+1,S=E+2;s=Io(this,m,e,i,c,d,p,R,y,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let x=_,m=v;x<m;x+=3){let M=x,w=x+1,E=x+2;s=Io(this,a,e,i,c,d,p,M,w,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Fg(n,e,t,i,s,r,a,o){let l;if(e.side===yn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===es,o),l===null)return null;Ro.copy(o),Ro.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ro);return c<t.near||c>t.far?null:{distance:c,point:Ro.clone(),object:n}}function Io(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ao),n.getVertexPosition(l,To),n.getVertexPosition(c,wo);let d=Fg(n,e,t,i,Ao,To,wo,ff);if(d){let p=new q;Ei.getBarycoord(ff,Ao,To,wo,p),s&&(d.uv=Ei.getInterpolatedAttribute(s,o,l,c,p,new Me)),r&&(d.uv1=Ei.getInterpolatedAttribute(r,o,l,c,p,new Me)),a&&(d.normal=Ei.getInterpolatedAttribute(a,o,l,c,p,new q),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new q,materialIndex:0};Ei.getNormal(Ao,To,wo,f.normal),d.face=f,d.barycoord=p}return d}var il=class extends Sn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Qt,d=Qt,p,f){super(null,a,o,l,c,d,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ys=new vs,Bg=new Me(.5,.5),Po=new q,qi=class{constructor(e=new mn,t=new mn,i=new mn,s=new mn,r=new mn,a=new mn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],p=r[5],f=r[6],g=r[7],_=r[8],v=r[9],x=r[10],m=r[11],M=r[12],w=r[13],E=r[14],T=r[15];if(s[0].setComponents(c-a,g-d,m-_,T-M).normalize(),s[1].setComponents(c+a,g+d,m+_,T+M).normalize(),s[2].setComponents(c+o,g+p,m+v,T+w).normalize(),s[3].setComponents(c-o,g-p,m-v,T-w).normalize(),i)s[4].setComponents(l,f,x,E).normalize(),s[5].setComponents(c-l,g-f,m-x,T-E).normalize();else if(s[4].setComponents(c-l,g-f,m-x,T-E).normalize(),t===Bn)s[5].setComponents(c+l,g+f,m+x,T+E).normalize();else if(t===cr)s[5].setComponents(l,f,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);let t=Bg.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Po.x=s.normal.x>0?e.max.x:e.min.x,Po.y=s.normal.y>0?e.max.y:e.min.y,Po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pf=new At,sl=class n{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new qi),i[s].setFromProjectionMatrix(pf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var gr=class extends Ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rl=new q,al=new q,mf=new At,kr=new ji,Lo=new vs,wh=new q,gf=new q,bs=class extends jt{constructor(e=new _n,t=new gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)rl.fromBufferAttribute(t,s-1),al.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=rl.distanceTo(al);e.setAttribute("lineDistance",new kt(i,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;mf.copy(s).invert(),kr.copy(e.ray).applyMatrix4(mf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){let g=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let v=g,x=_-1;v<x;v+=c){let m=d.getX(v),M=d.getX(v+1),w=No(this,e,kr,l,m,M,v);w&&t.push(w)}if(this.isLineLoop){let v=d.getX(_-1),x=d.getX(g),m=No(this,e,kr,l,v,x,_-1);m&&t.push(m)}}else{let g=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let v=g,x=_-1;v<x;v+=c){let m=No(this,e,kr,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=No(this,e,kr,l,_-1,g,_-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function No(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(rl.fromBufferAttribute(o,s),al.fromBufferAttribute(o,r),t.distanceSqToSegment(rl,al,wh,gf)>i)return;wh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(wh);if(!(c<e.near||c>e.far))return{distance:c,point:gf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var xf=new q,_f=new q,ea=class extends bs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)xf.fromBufferAttribute(t,s),_f.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+xf.distanceTo(_f);e.setAttribute("lineDistance",new kt(i,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ta=class extends bs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var na=class extends Sn{constructor(e=[],t=ws,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ii=class extends Sn{constructor(e,t,i=Kn,s,r,a,o=Qt,l=Qt,c,d=wi,p=1){if(d!==wi&&d!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ia=class extends Ii{constructor(e,t=Kn,i=ws,s,r,a=Qt,o=Qt,l,c=wi){let d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sa=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xi=class n extends _n{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],p=[],f=0,g=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(p,2));function _(v,x,m,M,w,E,T,R,y,S,L){let N=E/y,G=T/S,W=E/2,Z=T/2,$=R/2,J=y+1,X=S+1,Y=0,ue=0,Q=new q;for(let ne=0;ne<X;ne++){let ce=ne*G-Z;for(let Pe=0;Pe<J;Pe++){let $e=Pe*N-W;Q[v]=$e*M,Q[x]=ce*w,Q[m]=$,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[x]=0,Q[m]=R>0?1:-1,d.push(Q.x,Q.y,Q.z),p.push(Pe/y),p.push(1-ne/S),Y+=1}}for(let ne=0;ne<S;ne++)for(let ce=0;ce<y;ce++){let Pe=f+ce+J*ne,$e=f+ce+J*(ne+1),se=f+(ce+1)+J*(ne+1),Ee=f+(ce+1)+J*ne;l.push(Pe,$e,Ee),l.push($e,se,Ee),ue+=6}o.addGroup(g,ue,L),g+=ue,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var xr=class n extends _n{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],f=[],g=[],_=0,v=[],x=i/2,m=0;M(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(g,2));function M(){let E=new q,T=new q,R=0,y=(t-e)/i;for(let S=0;S<=r;S++){let L=[],N=S/r,G=N*(t-e)+e;for(let W=0;W<=s;W++){let Z=W/s,$=Z*l+o,J=Math.sin($),X=Math.cos($);T.x=G*J,T.y=-N*i+x,T.z=G*X,p.push(T.x,T.y,T.z),E.set(J,y,X).normalize(),f.push(E.x,E.y,E.z),g.push(Z,1-N),L.push(_++)}v.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let N=v[L][S],G=v[L+1][S],W=v[L+1][S+1],Z=v[L][S+1];(e>0||L!==0)&&(d.push(N,G,Z),R+=3),(t>0||L!==r-1)&&(d.push(G,W,Z),R+=3)}c.addGroup(m,R,0),m+=R}function w(E){let T=_,R=new Me,y=new q,S=0,L=E===!0?e:t,N=E===!0?1:-1;for(let W=1;W<=s;W++)p.push(0,x*N,0),f.push(0,N,0),g.push(.5,.5),_++;let G=_;for(let W=0;W<=s;W++){let $=W/s*l+o,J=Math.cos($),X=Math.sin($);y.x=L*X,y.y=x*N,y.z=L*J,p.push(y.x,y.y,y.z),f.push(0,N,0),R.x=J*.5+.5,R.y=X*.5*N+.5,g.push(R.x,R.y),_++}for(let W=0;W<s;W++){let Z=T+W,$=G+W;E===!0?d.push($,$+1,Z):d.push($+1,$,Z),S+=3}c.addGroup(m,S,E===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ra=class n extends xr{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Do=new q,Oo=new q,Ch=new q,Uo=new Ei,aa=class extends _n{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ar*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],d=["a","b","c"],p=new Array(3),f=new Map,g=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:v,b:x,c:m}=Uo;if(v.fromBufferAttribute(o,c[0]),x.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Uo.getNormal(Ch),p[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,p[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,p[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let M=0;M<3;M++){let w=(M+1)%3,E=p[M],T=p[w],R=Uo[d[M]],y=Uo[d[w]],S=`${E}_${T}`,L=`${T}_${E}`,N=f.get(L);N?(Ch.dot(N.normal)<=r&&(g.push(R.x,R.y,R.z),g.push(y.x,y.y,y.z)),f.set(L,null)):f.has(S)||f.set(S,{index0:c[M],index1:c[w],normal:Ch.clone()})}}for(let _ of f.values())if(_){let{index0:v,index1:x}=_;Do.fromBufferAttribute(o,v),Oo.fromBufferAttribute(o,x),g.push(Do.x,Do.y,Do.z),g.push(Oo.x,Oo.y,Oo.z)}this.setAttribute("position",new kt(g,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let d=i[s],f=i[s+1]-d,g=(a-d)/f;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new q,s=[],r=[],a=[],o=new q,l=new At;for(let g=0;g<=e;g++){let _=g/e;s[g]=this.getTangentAt(_,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(dt(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(o,_))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(dt(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(g=-g);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],g*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_r=class extends Dn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,g=c-this.aY;l=f*d-g*p+this.aX,c=f*p+g*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ol=class extends _r{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,p){let f=(a-r)/c-(o-r)/(c+d)+(o-a)/d,g=(o-a)/d-(l-a)/(d+p)+(l-o)/p;f*=d,g*=d,s(a,o,f,g)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var yf=new q,vf=new q,Rh=new bu,Ih=new bu,Ph=new bu,ll=class extends Dn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new q){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(vf.subVectors(s[0],s[1]).add(s[0]),c=vf);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(yf.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=yf),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),g),v=Math.pow(p.distanceToSquared(f),g),x=Math.pow(f.distanceToSquared(d),g);v<1e-4&&(v=1),_<1e-4&&(_=v),x<1e-4&&(x=v),Rh.initNonuniformCatmullRom(c.x,p.x,f.x,d.x,_,v,x),Ih.initNonuniformCatmullRom(c.y,p.y,f.y,d.y,_,v,x),Ph.initNonuniformCatmullRom(c.z,p.z,f.z,d.z,_,v,x)}else this.curveType==="catmullrom"&&(Rh.initCatmullRom(c.x,p.x,f.x,d.x,this.tension),Ih.initCatmullRom(c.y,p.y,f.y,d.y,this.tension),Ph.initCatmullRom(c.z,p.z,f.z,d.z,this.tension));return i.set(Rh.calc(l),Ih.calc(l),Ph.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function zg(n,e){let t=1-n;return t*t*e}function kg(n,e){return 2*(1-n)*n*e}function $g(n,e){return n*n*e}function Hr(n,e,t,i){return zg(n,e)+kg(n,t)+$g(n,i)}function Vg(n,e){let t=1-n;return t*t*t*e}function Gg(n,e){let t=1-n;return 3*t*t*n*e}function Hg(n,e){return 3*(1-n)*n*n*e}function Wg(n,e){return n*n*n*e}function Wr(n,e,t,i,s){return Vg(n,e)+Gg(n,t)+Hg(n,i)+Wg(n,s)}var oa=class extends Dn{constructor(e=new Me,t=new Me,i=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Wr(e,s.x,r.x,a.x,o.x),Wr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends Dn{constructor(e=new q,t=new q,i=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new q){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Wr(e,s.x,r.x,a.x,o.x),Wr(e,s.y,r.y,a.y,o.y),Wr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Dn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Dn{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Dn{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Hr(e,s.x,r.x,a.x),Hr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Dn{constructor(e=new q,t=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new q){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Hr(e,s.x,r.x,a.x),Hr(e,s.y,r.y,a.y),Hr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(bf(o,l.x,c.x,d.x,p.x),bf(o,l.y,c.y,d.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Fh=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:ll,CubicBezierCurve:oa,CubicBezierCurve3:cl,EllipseCurve:_r,LineCurve:la,LineCurve3:hl,QuadraticBezierCurve:ca,QuadraticBezierCurve3:ul,SplineCurve:ha}),dl=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Fh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ms=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new la(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ca(this.currentPoint.clone(),new Me(e,t),new Me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new oa(this.currentPoint.clone(),new Me(e,t),new Me(i,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ha(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new _r(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ss=class extends Ms{constructor(e){super(e),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ms().fromJSON(s))}return this}};function jg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=vp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Jg(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let d=o,p=l;for(let f=t;f<s;f+=t){let g=n[f],_=n[f+1];g<o&&(o=g),_<l&&(l=_),g>d&&(d=g),_>p&&(p=_)}c=Math.max(d-o,p-l),c=c!==0?32767/c:0}return ua(r,a,t,o,l,c,0),a}function vp(n,e,t,i,s){let r;if(s===lx(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Mf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Mf(a/i|0,n[a],n[a+1],r);return r&&yr(r,r.next)&&(fa(r),r=r.next),r}function Es(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(yr(t,t.next)||zt(t.prev,t,t.next)===0)){if(fa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ua(n,e,t,i,s,r,a){if(!n)return;!a&&r&&nx(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Xg(n,i,s,r):qg(n)){e.push(l.i,n.i,c.i),fa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Yg(Es(n),e),ua(n,e,t,i,s,r,2)):a===2&&Zg(n,e,t,i,s,r):ua(Es(n),e,t,i,s,r,1);break}}}function qg(n){let e=n.prev,t=n,i=n.next;if(zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,d=Math.min(s,r,a),p=Math.min(o,l,c),f=Math.max(s,r,a),g=Math.max(o,l,c),_=i.next;for(;_!==e;){if(_.x>=d&&_.x<=f&&_.y>=p&&_.y<=g&&$r(s,o,r,l,a,c,_.x,_.y)&&zt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Xg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,p=r.y,f=a.y,g=Math.min(o,l,c),_=Math.min(d,p,f),v=Math.max(o,l,c),x=Math.max(d,p,f),m=Bh(g,_,e,t,i),M=Bh(v,x,e,t,i),w=n.prevZ,E=n.nextZ;for(;w&&w.z>=m&&E&&E.z<=M;){if(w.x>=g&&w.x<=v&&w.y>=_&&w.y<=x&&w!==s&&w!==a&&$r(o,d,l,p,c,f,w.x,w.y)&&zt(w.prev,w,w.next)>=0||(w=w.prevZ,E.x>=g&&E.x<=v&&E.y>=_&&E.y<=x&&E!==s&&E!==a&&$r(o,d,l,p,c,f,E.x,E.y)&&zt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;w&&w.z>=m;){if(w.x>=g&&w.x<=v&&w.y>=_&&w.y<=x&&w!==s&&w!==a&&$r(o,d,l,p,c,f,w.x,w.y)&&zt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;E&&E.z<=M;){if(E.x>=g&&E.x<=v&&E.y>=_&&E.y<=x&&E!==s&&E!==a&&$r(o,d,l,p,c,f,E.x,E.y)&&zt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Yg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!yr(i,s)&&Mp(i,t,t.next,s)&&da(i,s)&&da(s,i)&&(e.push(i.i,t.i,s.i),fa(t),fa(t.next),t=n=s),t=t.next}while(t!==n);return Es(t)}function Zg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rx(a,o)){let l=Sp(a,o);a=Es(a,a.next),l=Es(l,l.next),ua(a,e,t,i,s,r,0),ua(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Jg(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=vp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(sx(c))}s.sort(Kg);for(let r=0;r<s.length;r++)t=Qg(s[r],t);return t}function Kg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Qg(n,e){let t=ex(n,e);if(!t)return e;let i=Sp(t,n);return Es(i,i.next),Es(t,t.next)}function ex(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(yr(n,t))return t;do{if(yr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&bp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);da(t,n)&&(p<d||p===d&&(t.x>a.x||t.x===a.x&&tx(a,t)))&&(a=t,d=p)}t=t.next}while(t!==o);return a}function tx(n,e){return zt(n.prev,n,e.prev)<0&&zt(e.next,n,n.next)<0}function nx(n,e,t,i){let s=n;do s.z===0&&(s.z=Bh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ix(s)}function ix(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Bh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function sx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function bp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function $r(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&bp(n,e,t,i,s,r,a,o)}function rx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!ax(n,e)&&(da(n,e)&&da(e,n)&&ox(n,e)&&(zt(n.prev,n,e.prev)||zt(n,e.prev,e))||yr(n,e)&&zt(n.prev,n,n.next)>0&&zt(e.prev,e,e.next)>0)}function zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function yr(n,e){return n.x===e.x&&n.y===e.y}function Mp(n,e,t,i){let s=Bo(zt(n,e,t)),r=Bo(zt(n,e,i)),a=Bo(zt(t,i,n)),o=Bo(zt(t,i,e));return!!(s!==r&&a!==o||s===0&&Fo(n,t,e)||r===0&&Fo(n,i,e)||a===0&&Fo(t,n,i)||o===0&&Fo(t,e,i))}function Fo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Bo(n){return n>0?1:n<0?-1:0}function ax(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Mp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function da(n,e){return zt(n.prev,n,n.next)<0?zt(n,e,n.next)>=0&&zt(n,n.prev,e)>=0:zt(n,e,n.prev)<0||zt(n,n.next,e)<0}function ox(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Sp(n,e){let t=zh(n.i,n.x,n.y),i=zh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Mf(n,e,t,i){let s=zh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lx(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var kh=class{static triangulate(e,t,i=2){return jg(e,t,i)}},ai=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Sf(e),Ef(i,e);let a=e.length;t.forEach(Sf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ef(i,t[l]);let o=kh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Sf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ef(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var pa=class n extends _n{constructor(e=new Ss([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new kt(s,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:g-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:cx,w,E=!1,T,R,y,S;if(m){w=m.getSpacedPoints(d),E=!0,f=!1;let ae=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(d,ae),R=new q,y=new q,S=new q}f||(x=0,g=0,_=0,v=0);let L=o.extractPoints(c),N=L.shape,G=L.holes;if(!ai.isClockWise(N)){N=N.reverse();for(let ae=0,ve=G.length;ae<ve;ae++){let pe=G[ae];ai.isClockWise(pe)&&(G[ae]=pe.reverse())}}function Z(ae){let pe=10000000000000001e-36,ye=ae[0];for(let me=1;me<=ae.length;me++){let ge=me%ae.length,Be=ae[ge],at=Be.x-ye.x,st=Be.y-ye.y,mt=at*at+st*st,D=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(ye.x),Math.abs(ye.y)),ze=pe*D*D;if(mt<=ze){ae.splice(ge,1),me--;continue}ye=Be}}Z(N),G.forEach(Z);let $=G.length,J=N;for(let ae=0;ae<$;ae++){let ve=G[ae];N=N.concat(ve)}function X(ae,ve,pe){return ve||it("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(ve,pe)}let Y=N.length;function ue(ae,ve,pe){let ye,me,ge,Be=ae.x-ve.x,at=ae.y-ve.y,st=pe.x-ae.x,mt=pe.y-ae.y,D=Be*Be+at*at,ze=Be*mt-at*st;if(Math.abs(ze)>Number.EPSILON){let _e=Math.sqrt(D),Je=Math.sqrt(st*st+mt*mt),be=ve.x-at/_e,je=ve.y+Be/_e,Oe=pe.x-mt/Je,z=pe.y+st/Je,u=((Oe-be)*mt-(z-je)*st)/(Be*mt-at*st);ye=be+Be*u-ae.x,me=je+at*u-ae.y;let h=ye*ye+me*me;if(h<=2)return new Me(ye,me);ge=Math.sqrt(h/2)}else{let _e=!1;Be>Number.EPSILON?st>Number.EPSILON&&(_e=!0):Be<-Number.EPSILON?st<-Number.EPSILON&&(_e=!0):Math.sign(at)===Math.sign(mt)&&(_e=!0),_e?(ye=-at,me=Be,ge=Math.sqrt(D)):(ye=Be,me=at,ge=Math.sqrt(D/2))}return new Me(ye/ge,me/ge)}let Q=[];for(let ae=0,ve=J.length,pe=ve-1,ye=ae+1;ae<ve;ae++,pe++,ye++)pe===ve&&(pe=0),ye===ve&&(ye=0),Q[ae]=ue(J[ae],J[pe],J[ye]);let ne=[],ce,Pe=Q.concat();for(let ae=0,ve=$;ae<ve;ae++){let pe=G[ae];ce=[];for(let ye=0,me=pe.length,ge=me-1,Be=ye+1;ye<me;ye++,ge++,Be++)ge===me&&(ge=0),Be===me&&(Be=0),ce[ye]=ue(pe[ye],pe[ge],pe[Be]);ne.push(ce),Pe=Pe.concat(ce)}let $e;if(x===0)$e=ai.triangulateShape(J,G);else{let ae=[],ve=[];for(let pe=0;pe<x;pe++){let ye=pe/x,me=g*Math.cos(ye*Math.PI/2),ge=_*Math.sin(ye*Math.PI/2)+v;for(let Be=0,at=J.length;Be<at;Be++){let st=X(J[Be],Q[Be],ge);ke(st.x,st.y,-me),ye===0&&ae.push(st)}for(let Be=0,at=$;Be<at;Be++){let st=G[Be];ce=ne[Be];let mt=[];for(let D=0,ze=st.length;D<ze;D++){let _e=X(st[D],ce[D],ge);ke(_e.x,_e.y,-me),ye===0&&mt.push(_e)}ye===0&&ve.push(mt)}}$e=ai.triangulateShape(ae,ve)}let se=$e.length,Ee=_+v;for(let ae=0;ae<Y;ae++){let ve=f?X(N[ae],Pe[ae],Ee):N[ae];E?(y.copy(T.normals[0]).multiplyScalar(ve.x),R.copy(T.binormals[0]).multiplyScalar(ve.y),S.copy(w[0]).add(y).add(R),ke(S.x,S.y,S.z)):ke(ve.x,ve.y,0)}for(let ae=1;ae<=d;ae++)for(let ve=0;ve<Y;ve++){let pe=f?X(N[ve],Pe[ve],Ee):N[ve];E?(y.copy(T.normals[ae]).multiplyScalar(pe.x),R.copy(T.binormals[ae]).multiplyScalar(pe.y),S.copy(w[ae]).add(y).add(R),ke(S.x,S.y,S.z)):ke(pe.x,pe.y,p/d*ae)}for(let ae=x-1;ae>=0;ae--){let ve=ae/x,pe=g*Math.cos(ve*Math.PI/2),ye=_*Math.sin(ve*Math.PI/2)+v;for(let me=0,ge=J.length;me<ge;me++){let Be=X(J[me],Q[me],ye);ke(Be.x,Be.y,p+pe)}for(let me=0,ge=G.length;me<ge;me++){let Be=G[me];ce=ne[me];for(let at=0,st=Be.length;at<st;at++){let mt=X(Be[at],ce[at],ye);E?ke(mt.x,mt.y+w[d-1].y,w[d-1].x+pe):ke(mt.x,mt.y,p+pe)}}}we(),Ne();function we(){let ae=s.length/3;if(f){let ve=0,pe=Y*ve;for(let ye=0;ye<se;ye++){let me=$e[ye];ht(me[2]+pe,me[1]+pe,me[0]+pe)}ve=d+x*2,pe=Y*ve;for(let ye=0;ye<se;ye++){let me=$e[ye];ht(me[0]+pe,me[1]+pe,me[2]+pe)}}else{for(let ve=0;ve<se;ve++){let pe=$e[ve];ht(pe[2],pe[1],pe[0])}for(let ve=0;ve<se;ve++){let pe=$e[ve];ht(pe[0]+Y*d,pe[1]+Y*d,pe[2]+Y*d)}}i.addGroup(ae,s.length/3-ae,0)}function Ne(){let ae=s.length/3,ve=0;Se(J,ve),ve+=J.length;for(let pe=0,ye=G.length;pe<ye;pe++){let me=G[pe];Se(me,ve),ve+=me.length}i.addGroup(ae,s.length/3-ae,1)}function Se(ae,ve){let pe=ae.length;for(;--pe>=0;){let ye=pe,me=pe-1;me<0&&(me=ae.length-1);for(let ge=0,Be=d+x*2;ge<Be;ge++){let at=Y*ge,st=Y*(ge+1),mt=ve+ye+at,D=ve+me+at,ze=ve+me+st,_e=ve+ye+st;Fe(mt,D,ze,_e)}}}function ke(ae,ve,pe){l.push(ae),l.push(ve),l.push(pe)}function ht(ae,ve,pe){Ie(ae),Ie(ve),Ie(pe);let ye=s.length/3,me=M.generateTopUV(i,s,ye-3,ye-2,ye-1);We(me[0]),We(me[1]),We(me[2])}function Fe(ae,ve,pe,ye){Ie(ae),Ie(ve),Ie(ye),Ie(ve),Ie(pe),Ie(ye);let me=s.length/3,ge=M.generateSideWallUV(i,s,me-6,me-3,me-2,me-1);We(ge[0]),We(ge[1]),We(ge[3]),We(ge[1]),We(ge[2]),We(ge[3])}function Ie(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function We(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return hx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fh[s.type]().fromJSON(s)),new n(i,e.options)}},cx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],d=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,d)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],d=e[i*3+1],p=e[i*3+2],f=e[s*3],g=e[s*3+1],_=e[s*3+2],v=e[r*3],x=e[r*3+1],m=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-p),new Me(f,1-_),new Me(v,1-m)]:[new Me(o,1-l),new Me(d,1-p),new Me(g,1-_),new Me(x,1-m)]}};function hx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ma=class n extends _n{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,p=e/o,f=t/l,g=[],_=[],v=[],x=[];for(let m=0;m<d;m++){let M=m*f-a;for(let w=0;w<c;w++){let E=w*p-r;_.push(E,-M,0),v.push(0,0,1),x.push(w/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let w=M+c*m,E=M+c*(m+1),T=M+1+c*(m+1),R=M+1+c*m;g.push(w,E,R),g.push(E,T,R)}this.setIndex(g),this.setAttribute("position",new kt(_,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ga=class n extends _n{constructor(e=new Ss([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let d=0;d<e.length;d++)c(e[d]),this.addGroup(o,l,d),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new kt(s,3)),this.setAttribute("normal",new kt(r,3)),this.setAttribute("uv",new kt(a,2));function c(d){let p=s.length/3,f=d.extractPoints(t),g=f.shape,_=f.holes;ai.isClockWise(g)===!1&&(g=g.reverse());for(let x=0,m=_.length;x<m;x++){let M=_[x];ai.isClockWise(M)===!0&&(_[x]=M.reverse())}let v=ai.triangulateShape(g,_);for(let x=0,m=_.length;x<m;x++){let M=_[x];g=g.concat(M)}for(let x=0,m=g.length;x<m;x++){let M=g[x];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let x=0,m=v.length;x<m;x++){let M=v[x],w=M[0]+p,E=M[1]+p,T=M[2]+p;i.push(w,E,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ux(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function ux(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function Is(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Af(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Af(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function fn(n){let e={};for(let t=0;t<n.length;t++){let i=Is(n[t]);for(let s in i)e[s]=i[s]}return e}function Af(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function dx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Mu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Ep={clone:Is,merge:fn},fx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fx,this.fragmentShader=px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=dx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new At().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fl=class extends li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xa=class extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var pl=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ml=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ir(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function zo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Yi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gl=class extends Yi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oh:r=e,o=2*t-i;break;case Uh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Oh:a=e,l=2*i-t;break;case Uh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,g=this._weightNext,_=(i-t)/(s-t),v=_*_,x=v*_,m=-f*x+2*f*v-f*_,M=(1+f)*x+(-1.5-2*f)*v+(-.5+f)*_+1,w=(-1-g)*x+(1.5+g)*v+.5*_,E=g*x-g*v;for(let T=0;T!==o;++T)r[T]=m*a[d+T]+M*a[c+T]+w*a[l+T]+E*a[p+T];return r}},xl=class extends Yi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(i-t)/(s-t),p=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*d;return r}},_l=class extends Yi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yl=class extends Yi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let _=(i-t)/(s-t),v=1-_;for(let x=0;x!==o;++x)r[x]=a[c+x]*v+a[l+x]*_;return r}let f=o*2,g=e-1;for(let _=0;_!==o;++_){let v=a[c+_],x=a[l+_],m=g*f+_*2,M=p[m],w=p[m+1],E=e*f+_*2,T=d[E],R=d[E+1],y=gx(i,t,M,T,s);r[_]=Ap(y,v,w,R,x)}return r}};function Ap(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function mx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function gx(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Ap(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=mx(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var On=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),zo(e.settings)&&(i.settings={inTangents:ir(e.settings.inTangents,Array),outTangents:ir(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case Qo:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth;break;case Nh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return tt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return Nh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;zo(this.settings)&&(Tf(this.settings.inTangents,e),Tf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;zo(this.settings)&&(wf(this.settings.inTangents,e),wf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){it("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&rg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,f=p-i,g=p+i;for(let _=0;_!==i;++_){let v=t[p+_];if(v!==t[f+_]||v!==t[g+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,f=a*i;for(let g=0;g!==i;++g)t[f+g]=t[p+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function wf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Qo;var Zi=class extends On{constructor(e,t,i){super(e,t,i)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=jr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};vl.prototype.ValueTypeName="color";var bl=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};bl.prototype.ValueTypeName="number";var Ml=class extends Yi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)Ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},_a=class extends On{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends On{constructor(e,t,i){super(e,t,i)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=jr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};Sl.prototype.ValueTypeName="vector";var El=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,f=c.length;p<f;p+=2){let g=c[p],_=c[p+1];if(g.global&&(g.lastIndex=0),g.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tp=new El,Al=class{constructor(e){this.manager=e!==void 0?e:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var ya=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},va=class extends ya{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Lh=new At,Cf=new q,Rf=new q,Tl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cf),Rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Lh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Lh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===cr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ko=new q,$o=new Ln,si=new q,ba=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ko,$o,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,$o,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ko,$o,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,$o,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new q,If=new Me,Pf=new Me,gn=class extends ba{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,If,Pf),t.subVectors(Pf,If)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ar*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ma=class extends ba{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$h=class extends Tl{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sa=class extends ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new $h}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var sr=-90,rr=1,vr=class extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(sr,rr,e,t);s.layers=this.layers,this.add(s);let r=new gn(sr,rr,e,t);r.layers=this.layers,this.add(r);let a=new gn(sr,rr,e,t);a.layers=this.layers,this.add(a);let o=new gn(sr,rr,e,t);o.layers=this.layers,this.add(o);let l=new gn(sr,rr,e,t);l.layers=this.layers,this.add(l);let c=new gn(sr,rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,f,g),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},wl=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Su="\\[\\]\\.:\\/",xx=new RegExp("["+Su+"]","g"),Eu="[^"+Su+"]",_x="[^"+Su.replace("\\.","")+"]",yx=/((?:WC+[\/:])*)/.source.replace("WC",Eu),vx=/(WCOD+)?/.source.replace("WCOD",_x),bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),Mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),Sx=new RegExp("^"+yx+vx+bx+Mx+"$"),Ex=["material","materials","bones","map"],Vh=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(e){let t=Sx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ex.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Vh;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b1=new Float32Array(1);var Lf=new At,Ea=class{constructor(e,t,i=0,s=1/0){this.ray=new ji(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lf),this}intersectObject(e,t=!0,i=[]){return Gh(e,this,i,t),i.sort(Nf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Gh(e[s],this,i,t);return i.sort(Nf),i}};function Nf(n,e){return n.distance-e.distance}function Gh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Gh(r[a],e,t,!0)}}var br=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Iu=class Iu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Iu.prototype.isMatrix2=!0;var Hh=Iu;var Aa=class extends Jn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Au(n,e,t,i){let s=Ax(i);switch(t){case hu:return n*e;case du:return n*e/s.components*s.byteLength;case Ol:return n*e/s.components*s.byteLength;case ts:return n*e*2/s.components*s.byteLength;case Ul:return n*e*2/s.components*s.byteLength;case uu:return n*e*3/s.components*s.byteLength;case ti:return n*e*4/s.components*s.byteLength;case Fl:return n*e*4/s.components*s.byteLength;case Ca:case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ia:case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zl:case $l:return Math.max(n,16)*Math.max(e,8)/4;case Bl:case kl:return Math.max(n,8)*Math.max(e,8)/2;case Vl:case Gl:case Wl:case jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hl:case La:case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ic:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lc:case cc:case hc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case uc:case dc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Na:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ax(n){switch(n){case En:case au:return{byteLength:1,components:1};case Ar:case ou:case ei:return{byteLength:2,components:1};case Nl:case Dl:return{byteLength:2,components:4};case Kn:case Ll:case Qn:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Xp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function wx(n){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,d),o.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let d=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,d);else{p.sort((g,_)=>g.start-_.start);let f=0;for(let g=1;g<p.length;g++){let _=p[f],v=p[g];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,p[f]=v)}p.length=f+1;for(let g=0,_=p.length;g<_;g++){let v=p[g];n.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Cx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rx=`#ifdef USE_ALPHAHASH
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
#endif`,Ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Px=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dx=`#ifdef USE_AOMAP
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
#endif`,Ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ux=`#ifdef USE_BATCHING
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
#endif`,Fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$x=`#ifdef USE_IRIDESCENCE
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
#endif`,Vx=`#ifdef USE_BUMPMAP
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jx=`#define PI 3.141592653589793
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
} // validated`,Kx=`vec3 transformedNormal = objectNormal;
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
#endif`,Qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i_="gl_FragColor = linearToOutputTexel( gl_FragColor );",s_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r_=`#ifdef USE_ENVMAP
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
#endif`,a_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p_=`#ifdef USE_GRADIENTMAP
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
}`,m_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,__=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,y_=`#ifdef USE_ENVMAP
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
#endif`,v_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E_=`PhysicalMaterial material;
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
#endif`,A_=`uniform sampler2D dfgLUT;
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
}`,T_=`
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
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
#endif`,C_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,I_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F_=`#if defined( USE_POINTS_UV )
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
#endif`,B_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$_=`#if defined( USE_MORPHCOLORS )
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
#endif`,V_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`#ifdef USE_MORPHTARGETS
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
#endif`,H_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z_=`#ifdef USE_NORMALMAP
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
#endif`,J_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ny=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ay=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dy=`float getShadowMask() {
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
}`,fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,py=`#ifdef USE_SKINNING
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
#endif`,my=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gy=`#ifdef USE_SKINNING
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
#endif`,xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,by=`#ifdef USE_TRANSMISSION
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
#endif`,My=`#ifdef USE_TRANSMISSION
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cy=`uniform sampler2D t2D;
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`uniform float backgroundBlurriness;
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`#include <common>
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
}`,Dy=`#if DEPTH_PACKING == 3200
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
}`,Oy=`#define DISTANCE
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
}`,Uy=`#define DISTANCE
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
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,By=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`uniform float scale;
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
}`,ky=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Gy=`#define LAMBERT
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
}`,Hy=`#define LAMBERT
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
}`,Wy=`#define MATCAP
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
}`,jy=`#define MATCAP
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
}`,qy=`#define NORMAL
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
}`,Xy=`#define NORMAL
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
}`,Yy=`#define PHONG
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
}`,Zy=`#define PHONG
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
}`,Jy=`#define STANDARD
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
}`,Ky=`#define STANDARD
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
}`,Qy=`#define TOON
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
}`,ev=`#define TOON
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
}`,tv=`uniform float size;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,sv=`uniform vec3 color;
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
}`,rv=`uniform float rotation;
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
}`,av=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Cx,alphahash_pars_fragment:Rx,alphamap_fragment:Ix,alphamap_pars_fragment:Px,alphatest_fragment:Lx,alphatest_pars_fragment:Nx,aomap_fragment:Dx,aomap_pars_fragment:Ox,batching_pars_vertex:Ux,batching_vertex:Fx,begin_vertex:Bx,beginnormal_vertex:zx,bsdfs:kx,iridescence_fragment:$x,bumpmap_pars_fragment:Vx,clipping_planes_fragment:Gx,clipping_planes_pars_fragment:Hx,clipping_planes_pars_vertex:Wx,clipping_planes_vertex:jx,color_fragment:qx,color_pars_fragment:Xx,color_pars_vertex:Yx,color_vertex:Zx,common:Jx,defaultnormal_vertex:Kx,displacementmap_pars_vertex:Qx,displacementmap_vertex:e_,emissivemap_fragment:t_,emissivemap_pars_fragment:n_,colorspace_fragment:i_,colorspace_pars_fragment:s_,envmap_fragment:r_,envmap_common_pars_fragment:a_,envmap_pars_fragment:o_,envmap_pars_vertex:l_,envmap_physical_pars_fragment:y_,envmap_vertex:c_,fog_vertex:h_,fog_pars_vertex:u_,fog_fragment:d_,fog_pars_fragment:f_,gradientmap_pars_fragment:p_,lightmap_pars_fragment:m_,lights_lambert_fragment:g_,lights_lambert_pars_fragment:x_,lights_pars_begin:__,lights_toon_fragment:v_,lights_toon_pars_fragment:b_,lights_phong_fragment:M_,lights_phong_pars_fragment:S_,lights_physical_fragment:E_,lights_physical_pars_fragment:A_,lights_fragment_begin:T_,lights_fragment_maps:w_,lights_fragment_end:C_,lightprobes_pars_fragment:R_,logdepthbuf_fragment:I_,logdepthbuf_pars_fragment:P_,logdepthbuf_pars_vertex:L_,logdepthbuf_vertex:N_,map_fragment:D_,map_pars_fragment:O_,map_particle_fragment:U_,map_particle_pars_fragment:F_,metalnessmap_fragment:B_,metalnessmap_pars_fragment:z_,morphinstance_vertex:k_,morphcolor_vertex:$_,morphnormal_vertex:V_,morphtarget_pars_vertex:G_,morphtarget_vertex:H_,normal_fragment_begin:W_,normal_fragment_maps:j_,normal_pars_fragment:q_,normal_pars_vertex:X_,normal_vertex:Y_,normalmap_pars_fragment:Z_,clearcoat_normal_fragment_begin:J_,clearcoat_normal_fragment_maps:K_,clearcoat_pars_fragment:Q_,iridescence_pars_fragment:ey,opaque_fragment:ty,packing:ny,premultiplied_alpha_fragment:iy,project_vertex:sy,dithering_fragment:ry,dithering_pars_fragment:ay,roughnessmap_fragment:oy,roughnessmap_pars_fragment:ly,shadowmap_pars_fragment:cy,shadowmap_pars_vertex:hy,shadowmap_vertex:uy,shadowmask_pars_fragment:dy,skinbase_vertex:fy,skinning_pars_vertex:py,skinning_vertex:my,skinnormal_vertex:gy,specularmap_fragment:xy,specularmap_pars_fragment:_y,tonemapping_fragment:yy,tonemapping_pars_fragment:vy,transmission_fragment:by,transmission_pars_fragment:My,uv_pars_fragment:Sy,uv_pars_vertex:Ey,uv_vertex:Ay,worldpos_vertex:Ty,background_vert:wy,background_frag:Cy,backgroundCube_vert:Ry,backgroundCube_frag:Iy,cube_vert:Py,cube_frag:Ly,depth_vert:Ny,depth_frag:Dy,distance_vert:Oy,distance_frag:Uy,equirect_vert:Fy,equirect_frag:By,linedashed_vert:zy,linedashed_frag:ky,meshbasic_vert:$y,meshbasic_frag:Vy,meshlambert_vert:Gy,meshlambert_frag:Hy,meshmatcap_vert:Wy,meshmatcap_frag:jy,meshnormal_vert:qy,meshnormal_frag:Xy,meshphong_vert:Yy,meshphong_frag:Zy,meshphysical_vert:Jy,meshphysical_frag:Ky,meshtoon_vert:Qy,meshtoon_frag:ev,points_vert:tv,points_frag:nv,shadow_vert:iv,shadow_frag:sv,sprite_vert:rv,sprite_frag:av},De={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},ui={basic:{uniforms:fn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:fn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:fn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:fn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:fn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new ft(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:fn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:fn([De.points,De.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:fn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:fn([De.common,De.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:fn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:fn([De.sprite,De.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:fn([De.common,De.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:fn([De.lights,De.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};ui.physical={uniforms:fn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var mc={r:0,b:0,g:0},ov=new At,Yp=new rt;Yp.set(-1,0,0,0,1,0,0,0,1);function lv(n,e,t,i,s,r){let a=new ft(0),o=s===!0?0:1,l,c,d=null,p=0,f=null;function g(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let E=M.backgroundBlurriness>0;w=e.get(w,E)}return w}function _(M){let w=!1,E=g(M);E===null?x(a,o):E&&E.isColor&&(x(E,1),w=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,w){let E=g(w);E&&E.isCubeTexture?(c===void 0&&(c=new kn(new Xi(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:Is(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,R,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ov.makeRotationFromEuler(w.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yp),c.material.toneMapped=yt.getTransfer(E.colorSpace)!==Et,(d!==E||p!==E.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=E,p=E.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new kn(new ma(2,2),new li({name:"BackgroundMaterial",uniforms:Is(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=yt.getTransfer(E.colorSpace)!==Et,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||p!==E.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=E,p=E.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function x(M,w){M.getRGB(mc,Mu(n)),t.buffers.color.setClear(mc.r,mc.g,mc.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,x(a,o)},render:_,addToRenderList:v,dispose:m}}function cv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(G,W,Z,$,J){let X=!1,Y=p(G,$,Z,W);r!==Y&&(r=Y,c(r.object)),X=g(G,$,Z,J),X&&_(G,$,Z,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,E(G,W,Z,$),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return n.createVertexArray()}function c(G){return n.bindVertexArray(G)}function d(G){return n.deleteVertexArray(G)}function p(G,W,Z,$){let J=$.wireframe===!0,X=i[W.id];X===void 0&&(X={},i[W.id]=X);let Y=G.isInstancedMesh===!0?G.id:0,ue=X[Y];ue===void 0&&(ue={},X[Y]=ue);let Q=ue[Z.id];Q===void 0&&(Q={},ue[Z.id]=Q);let ne=Q[J];return ne===void 0&&(ne=f(l()),Q[J]=ne),ne}function f(G){let W=[],Z=[],$=[];for(let J=0;J<t;J++)W[J]=0,Z[J]=0,$[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:Z,attributeDivisors:$,object:G,attributes:{},index:null}}function g(G,W,Z,$){let J=r.attributes,X=W.attributes,Y=0,ue=Z.getAttributes();for(let Q in ue)if(ue[Q].location>=0){let ce=J[Q],Pe=X[Q];if(Pe===void 0&&(Q==="instanceMatrix"&&G.instanceMatrix&&(Pe=G.instanceMatrix),Q==="instanceColor"&&G.instanceColor&&(Pe=G.instanceColor)),ce===void 0||ce.attribute!==Pe||Pe&&ce.data!==Pe.data)return!0;Y++}return r.attributesNum!==Y||r.index!==$}function _(G,W,Z,$){let J={},X=W.attributes,Y=0,ue=Z.getAttributes();for(let Q in ue)if(ue[Q].location>=0){let ce=X[Q];ce===void 0&&(Q==="instanceMatrix"&&G.instanceMatrix&&(ce=G.instanceMatrix),Q==="instanceColor"&&G.instanceColor&&(ce=G.instanceColor));let Pe={};Pe.attribute=ce,ce&&ce.data&&(Pe.data=ce.data),J[Q]=Pe,Y++}r.attributes=J,r.attributesNum=Y,r.index=$}function v(){let G=r.newAttributes;for(let W=0,Z=G.length;W<Z;W++)G[W]=0}function x(G){m(G,0)}function m(G,W){let Z=r.newAttributes,$=r.enabledAttributes,J=r.attributeDivisors;Z[G]=1,$[G]===0&&(n.enableVertexAttribArray(G),$[G]=1),J[G]!==W&&(n.vertexAttribDivisor(G,W),J[G]=W)}function M(){let G=r.newAttributes,W=r.enabledAttributes;for(let Z=0,$=W.length;Z<$;Z++)W[Z]!==G[Z]&&(n.disableVertexAttribArray(Z),W[Z]=0)}function w(G,W,Z,$,J,X,Y){Y===!0?n.vertexAttribIPointer(G,W,Z,J,X):n.vertexAttribPointer(G,W,Z,$,J,X)}function E(G,W,Z,$){v();let J=$.attributes,X=Z.getAttributes(),Y=W.defaultAttributeValues;for(let ue in X){let Q=X[ue];if(Q.location>=0){let ne=J[ue];if(ne===void 0&&(ue==="instanceMatrix"&&G.instanceMatrix&&(ne=G.instanceMatrix),ue==="instanceColor"&&G.instanceColor&&(ne=G.instanceColor)),ne!==void 0){let ce=ne.normalized,Pe=ne.itemSize,$e=e.get(ne);if($e===void 0)continue;let se=$e.buffer,Ee=$e.type,we=$e.bytesPerElement,Ne=Ee===n.INT||Ee===n.UNSIGNED_INT||ne.gpuType===Ll;if(ne.isInterleavedBufferAttribute){let Se=ne.data,ke=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,ht=ne.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Fe=0;Fe<Q.locationSize;Fe++)m(Q.location+Fe,Se.meshPerAttribute);G.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Fe=0;Fe<Q.locationSize;Fe++)x(Q.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,se);for(let Fe=0;Fe<Q.locationSize;Fe++)w(Q.location+Fe,Pe/Q.locationSize,Ee,ce,ke*we,(ht+Pe/Q.locationSize*Fe)*we,Ne)}else{if(ne.isInstancedBufferAttribute){for(let Se=0;Se<Q.locationSize;Se++)m(Q.location+Se,ne.meshPerAttribute);G.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Se=0;Se<Q.locationSize;Se++)x(Q.location+Se);n.bindBuffer(n.ARRAY_BUFFER,se);for(let Se=0;Se<Q.locationSize;Se++)w(Q.location+Se,Pe/Q.locationSize,Ee,ce,Pe*we,Pe/Q.locationSize*Se*we,Ne)}}else if(Y!==void 0){let ce=Y[ue];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(Q.location,ce);break;case 3:n.vertexAttrib3fv(Q.location,ce);break;case 4:n.vertexAttrib4fv(Q.location,ce);break;default:n.vertexAttrib1fv(Q.location,ce)}}}}M()}function T(){L();for(let G in i){let W=i[G];for(let Z in W){let $=W[Z];for(let J in $){let X=$[J];for(let Y in X)d(X[Y].object),delete X[Y];delete $[J]}}delete i[G]}}function R(G){if(i[G.id]===void 0)return;let W=i[G.id];for(let Z in W){let $=W[Z];for(let J in $){let X=$[J];for(let Y in X)d(X[Y].object),delete X[Y];delete $[J]}}delete i[G.id]}function y(G){for(let W in i){let Z=i[W];for(let $ in Z){let J=Z[$];if(J[G.id]===void 0)continue;let X=J[G.id];for(let Y in X)d(X[Y].object),delete X[Y];delete J[G.id]}}}function S(G){for(let W in i){let Z=i[W],$=G.isInstancedMesh===!0?G.id:0,J=Z[$];if(J!==void 0){for(let X in J){let Y=J[X];for(let ue in Y)d(Y[ue].object),delete Y[ue];delete J[X]}delete Z[$],Object.keys(Z).length===0&&delete i[W]}}}function L(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:N,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:x,disableUnusedAttributes:M}}function hv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let f=0;for(let g=0;g<d;g++)f+=c[g];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function uv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==ti&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==En&&y!==Qn&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(tt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:E,maxSamples:T,samples:R}}function dv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new mn,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let g=p.length!==0||f||i!==0||s;return s=f,i=p.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=d(p,f,0)},this.setState=function(p,f,g){let _=p.clippingPlanes,v=p.clipIntersection,x=p.clipShadows,m=n.get(p);if(!s||_===null||_.length===0||r&&!x)r?d(null):c();else{let M=r?0:i,w=M*4,E=m.clippingState||null;l.value=E,E=d(_,f,w,g);for(let T=0;T!==w;++T)E[T]=t[T];m.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,f,g,_){let v=p!==null?p.length:0,x=null;if(v!==0){if(x=l.value,_!==!0||x===null){let m=g+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<m)&&(x=new Float32Array(m));for(let w=0,E=g;w!==v;++w,E+=4)a.copy(p[w]).applyMatrix4(M,o),a.normal.toArray(x,E),x[E+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}var Fa=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new na(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:As});r.uniforms.tEquirect.value=t;let a=new kn(s,r),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=xn),new vr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},wp=256,fv=3,pv=20,Zp=256,Jp=16,mv=3,gv=new q,xv=new ft,xc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vr(1,10,null),this._boxMesh=new kn(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=gv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(xv));let x=new vr(i,s,d);return x.position.copy(o),x.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=_,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wp,yu(e))}_fromTexture(e,t){e.mapping===ws||e.mapping===Er?this._setSize(e.image.length===0?wp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Cp(e,!1,!1),i=Math.log2(e)-fv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Cp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ws||e.mapping===Er?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_v(),this._integrationMaterial=yv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-mv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Zp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Cp(n,e,t){return new Fa(n,{minFilter:Pi,generateMipmaps:e,type:ei,colorSpace:qr,depthBuffer:t})}function Ba(n,e,t){return new li({name:n,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:yn,blending:As,depthTest:!1,depthWrite:!1})}function _v(){return Ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zp}u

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
	`)}function yv(){return Ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jp}},`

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
	`)}function vv(){return Ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pv}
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
	`)}function Rp(){return Ba("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ip(){return Ba("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===Rl||g===Il)if(e.has(f)){let _=e.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let v=new Fa(_.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,_=g===Rl||g===Il,v=g===ws||g===Er;if(_||v){let x=t.get(f),m=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new xc(n)),x=_?i.fromEquirectangular(f,x):i.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let M=f.image;return _&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new xc(n)),x=_?i.fromEquirectangular(f):i.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",d),x.texture):null}}}return f}function o(f,g){return g===Rl?f.mapping=ws:g===Il&&(f.mapping=Er),f}function l(f){let g=0,_=6;for(let v=0;v<_;v++)f[v]!==void 0&&g++;return g===_}function c(f){let g=f.target;g.removeEventListener("dispose",c);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function d(f){let g=f.target;g.removeEventListener("dispose",d);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Mv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Vr("WebGLRenderer: "+i+" extension not supported."),s}}}function Sv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let x in _.attributes)e.remove(_.attributes[x]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let v=r.get(_);v&&(e.remove(v),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function d(_){let v=_.attributes;for(let x in v)e.update(v[x],n.ARRAY_BUFFER)}function p(_){let v=_.index,x=_.attributes.position,m=0;if(x===void 0)return;let M=v!==null?v.array.length:x.array.length/3-1,w=x.count>=65535?Qr:Kr,E=new w(Math.ceil(M/3)*6,1),T=E.array;if(v!==null){let y=v.array;m=v.version;for(let S=0,L=0;S<M;S+=3){let N=y[S+0],G=y[S+1],W=y[S+2];T[L++]=N,T[L++]=G,T[L++]=G,T[L++]=W,T[L++]=W,T[L++]=N}}else{m=x.version;for(let y=0,S=0;y<M;y+=3){let L=y+0,N=y+1,G=y+2;T[S++]=L,T[S++]=N,T[S++]=N,T[S++]=G,T[S++]=G,T[S++]=L}}E.version=m;let R=r.get(_);R&&e.remove(R),r.set(_,E)}function f(_){let v=r.get(_);if(v){let x=_.index;x!==null&&v.version<x.version&&p(_)}else p(_);return r.get(_)}function g(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:d,getWireframeAttribute:f,dispose:g}}function Ev(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*a),t.update(f,i,1)}function c(p,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,p*a,g),t.update(f,i,g))}function d(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,g);let v=0;for(let x=0;x<g;x++)v+=f[x];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Av(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Tv(n,e,t){let i=new WeakMap,s=new Nt;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,f=i.get(o);if(f===void 0||f.count!==p){let L=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;g===!0&&(w=1),_===!0&&(w=2),v===!0&&(w=3);let E=o.attributes.position.count*w,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let R=new Float32Array(E*T*4*p),y=new Zr(R,E,T,p);y.type=Qn,y.needsUpdate=!0;let S=w*4;for(let N=0;N<p;N++){let G=x[N],W=m[N],Z=M[N],$=E*T*4*N;for(let J=0;J<G.count;J++){let X=J*S;g===!0&&(s.fromBufferAttribute(G,J),R[$+X+0]=s.x,R[$+X+1]=s.y,R[$+X+2]=s.z,R[$+X+3]=0),_===!0&&(s.fromBufferAttribute(W,J),R[$+X+4]=s.x,R[$+X+5]=s.y,R[$+X+6]=s.z,R[$+X+7]=0),v===!0&&(s.fromBufferAttribute(Z,J),R[$+X+8]=s.x,R[$+X+9]=s.y,R[$+X+10]=s.z,R[$+X+11]=Z.itemSize===4?s.w:1)}}f={count:p,texture:y,size:new Me(E,T)},i.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function wv(n,e,t,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,p=c.geometry,f=e.get(c,p);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return f}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var Cv={[Kh]:"LINEAR_TONE_MAPPING",[Qh]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[tu]:"ACES_FILMIC_TONE_MAPPING",[iu]:"AGX_TONE_MAPPING",[su]:"NEUTRAL_TONE_MAPPING",[nu]:"CUSTOM_TONE_MAPPING"};function Rv(n,e,t,i,s,r){let a=new Nn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new _n;d.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new kt([0,2,0,0,2,0],2));let p=new fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new kn(d,p),g=new Ma(-1,1,1,-1,0,1),_=null,v=null,x=!1,m,M=null,w=[],E=!1;this.setSize=function(T,R){a.setSize(T,R),o!==null&&o.setSize(T,R),l!==null&&l.setSize(T,R);for(let y=0;y<w.length;y++){let S=w[y];S.setSize&&S.setSize(T,R)}},this.setEffects=function(T){w=T,E=w.length>0&&w[0].isRenderPass===!0;let R=a.width,y=a.height;w.length>0&&o===null&&(o=new Nn(R,y,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(R,y,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ii(R,y),r===!0&&(c.format=Li,c.type=Cs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<w.length;L++){let N=w[L];N.setSize&&N.setSize(R,y),S&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(T,R){if(x||T.toneMapping===ci&&w.length===0)return!1;if(M=R,R!==null){let y=R.width,S=R.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return E===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=ci,!0},this.hasRenderPass=function(){return E},this.end=function(T,R){T.toneMapping=m,x=!0;let y=a,S=o;for(let L=0;L<w.length;L++){let N=w[L];N.enabled!==!1&&(N.render(T,S,y,R),N.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(_!==T.outputColorSpace||v!==T.toneMapping){_=T.outputColorSpace,v=T.toneMapping,p.defines={},yt.getTransfer(_)===Et&&(p.defines.SRGB_TRANSFER="");let L=Cv[v];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(M),T.render(f,g),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),p.dispose()}}var Kp=new Sn,Qp=new Ii(1,1),em=new ia(1),tm=new Zr,nm=new nl,im=new na,Pp=[],Lp=[],Np=new Float32Array(16),Dp=new Float32Array(9),Op=new Float32Array(4);function wr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Pp[s];if(r===void 0&&(r=new Float32Array(s),Pp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yc(n,e){let t=Lp[e];t===void 0&&(t=new Int32Array(e),Lp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Iv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function Dv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,i))return;Op.set(i),n.uniformMatrix2fv(this.addr,!1,Op),Xt(t,i)}}function Ov(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,i))return;Dp.set(i),n.uniformMatrix3fv(this.addr,!1,Dp),Xt(t,i)}}function Uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,i))return;Np.set(i),n.uniformMatrix4fv(this.addr,!1,Np),Xt(t,i)}}function Fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function $v(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function Hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function vc(n){return n.version===0&&(n.compareFunction=mu,n.needsUpdate=!0),n}function Wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=vc(Qp):r=Kp,t.setTexture2D(e||r,s)}function jv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||nm,s)}function qv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=vc(em):r=im,t.setTextureCube(e||r,s)}function Xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||tm,s)}function Yv(n){switch(n){case 5126:return Iv;case 35664:return Pv;case 35665:return Lv;case 35666:return Nv;case 35674:return Dv;case 35675:return Ov;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return Bv;case 35668:case 35672:return zv;case 35669:case 35673:return kv;case 5125:return $v;case 36294:return Vv;case 36295:return Gv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Xv}}function Zv(n,e){n.uniform1fv(this.addr,e)}function Jv(n,e){let t=wr(e,this.size,2);n.uniform2fv(this.addr,t)}function Kv(n,e){let t=wr(e,this.size,3);n.uniform3fv(this.addr,t)}function Qv(n,e){let t=wr(e,this.size,4);n.uniform4fv(this.addr,t)}function eb(n,e){let t=wr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function tb(n,e){let t=wr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function nb(n,e){let t=wr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ib(n,e){n.uniform1iv(this.addr,e)}function sb(n,e){n.uniform2iv(this.addr,e)}function rb(n,e){n.uniform3iv(this.addr,e)}function ab(n,e){n.uniform4iv(this.addr,e)}function ob(n,e){n.uniform1uiv(this.addr,e)}function lb(n,e){n.uniform2uiv(this.addr,e)}function cb(n,e){n.uniform3uiv(this.addr,e)}function hb(n,e){n.uniform4uiv(this.addr,e)}function ub(n,e,t){let i=this.cache,s=e.length,r=yc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=vc(Qp):a=Kp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function db(n,e,t){let i=this.cache,s=e.length,r=yc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||nm,r[a])}function fb(n,e,t){let i=this.cache,s=e.length,r=yc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=vc(em):a=im;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function pb(n,e,t){let i=this.cache,s=e.length,r=yc(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||tm,r[a])}function mb(n){switch(n){case 5126:return Zv;case 35664:return Jv;case 35665:return Kv;case 35666:return Qv;case 35674:return eb;case 35675:return tb;case 35676:return nb;case 5124:case 35670:return ib;case 35667:case 35671:return sb;case 35668:case 35672:return rb;case 35669:case 35673:return ab;case 5125:return ob;case 36294:return lb;case 36295:return cb;case 36296:return hb;case 35678:case 36198:case 36298:case 36306:case 35682:return ub;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return fb;case 36289:case 36303:case 36311:case 36292:return pb}}var Nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Yv(t.type)}},Du=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mb(t.type)}},Ou=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Pu=/(\w+)(\])?(\[|\.)?/g;function Up(n,e){n.seq.push(e),n.map[e.id]=e}function gb(n,e,t){let i=n.name,s=i.length;for(Pu.lastIndex=0;;){let r=Pu.exec(i),a=Pu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Up(t,c===void 0?new Nu(o,n,e):new Du(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Ou(o),Up(t,p)),t=p}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);gb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Fp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var xb=37297,_b=0;function yb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Bp=new rt;function vb(n){yt._getMatrix(Bp,yt.workingColorSpace,n);let e=`mat3( ${Bp.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case Xr:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+yb(n.getShaderSource(e),o)}else return r}function bb(n,e){let t=vb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mb={[Kh]:"Linear",[Qh]:"Reinhard",[eu]:"Cineon",[tu]:"ACESFilmic",[iu]:"AgX",[su]:"Neutral",[nu]:"Custom"};function Sb(n,e){let t=Mb[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gc=new q;function Eb(){yt.getLuminanceCoefficients(gc);let n=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ab(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function Tb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function wb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ua(n){return n!==""}function kp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $p(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(n){return n.replace(Cb,Rb)}function Rb(n,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uu(t)}var Ib=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(n){return n.replace(Ib,Pb)}function Pb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Lb={[Ta]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function Nb(n){return Lb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Db={[Er]:"ENVMAP_MODE_REFRACTION"};function Ob(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Db[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ub={[Jh]:"ENVMAP_BLENDING_MULTIPLY",[tp]:"ENVMAP_BLENDING_MIX",[np]:"ENVMAP_BLENDING_ADD"};function Fb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ub[n.combine]||"ENVMAP_BLENDING_NONE"}function Bb(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Nb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Ob(t),p=Fb(t),f=Ab(t),g=Tb(r),_=s.createProgram(),v,x,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ua).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ua).join(`
`),x.length>0&&(x+=`
`)):(v=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),x=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?pt.tonemapping_pars_fragment:"",t.toneMapping!==ci?Sb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,bb("linearToOutputTexel",t.outputColorSpace),Eb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ua).join(`
`)),a=Uu(a),a=kp(a,t),a=$p(a,t),o=Uu(o),o=kp(o,t),o=$p(o,t),a=Vp(a),o=Vp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",t.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=m+v+a,w=m+x+o,E=Fp(s,s.VERTEX_SHADER,M),T=Fp(s,s.FRAGMENT_SHADER,w);s.attachShader(_,E),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(N){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(_)||"",W=s.getShaderInfoLog(E)||"",Z=s.getShaderInfoLog(T)||"",$=G.trim(),J=W.trim(),X=Z.trim(),Y=!0,ue=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,T);else{let Q=zp(s,E,"vertex"),ne=zp(s,T,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+$+`
`+Q+`
`+ne)}else $!==""?tt("WebGLProgram: Program Info Log:",$):(J===""||X==="")&&(ue=!1);ue&&(N.diagnostics={runnable:Y,programLog:$,vertexShader:{log:J,prefix:v},fragmentShader:{log:X,prefix:x}})}s.deleteShader(E),s.deleteShader(T),y=new Tr(s,_),S=wb(s,_)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,xb)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_b++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=T,this}var zb=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bu(e),t.set(e,i)),i}},Bu=class{constructor(e){this.id=zb++,this.code=e,this.usedTimes=0}};function kb(n){return n===ts||n===La||n===Na}function $b(n,e,t,i,s,r){let a=new fr,o=new Fu,l=new Set,c=[],d=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,S,L,N,G,W){let Z=N.fog,$=G.geometry,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Y=e.get(y.envMap||J,X),ue=f[y.type],Q=i.precision;y.precision!==null&&(Q=i.getMaxPrecision(y.precision),Q!==y.precision&&tt("WebGLProgram.getParameters:",y.precision,"not supported, using",Q,"instead."));let ne=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ce=ne!==void 0?ne.length:0,Pe=0;$.morphAttributes.position!==void 0&&(Pe=1),$.morphAttributes.normal!==void 0&&(Pe=2),$.morphAttributes.color!==void 0&&(Pe=3);let $e,se,Ee,we;if(ue){let xe=ui[ue];$e=xe.vertexShader,se=xe.fragmentShader}else{$e=y.vertexShader,se=y.fragmentShader;let xe=o.getVertexShaderStage(y),nt=o.getFragmentShaderStage(y);o.update(y,xe,nt),Ee=xe.id,we=nt.id}let Ne=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),ke=G.isInstancedMesh===!0,ht=G.isBatchedMesh===!0,Fe=!!y.map,Ie=!!y.matcap,We=!!Y,ae=We&&Y.isPMREMTexture===!0,ve=!!y.aoMap,pe=!!y.lightMap,ye=!!y.bumpMap&&y.wireframe===!1,me=!!y.normalMap,ge=!!y.displacementMap,Be=!!y.emissiveMap,at=!!y.metalnessMap,st=!!y.roughnessMap,mt=y.anisotropy>0,D=y.clearcoat>0,ze=y.diffuseRoughness>0,_e=y.dispersion>0,Je=y.retroreflectivity>0,be=y.iridescence>0,je=y.sheen>0,Oe=y.transmission>0,z=mt&&!!y.anisotropyMap,u=D&&!!y.clearcoatMap,h=D&&!!y.clearcoatNormalMap,b=D&&!!y.clearcoatRoughnessMap,P=ze&&!!y.diffuseRoughnessMap,A=be&&!!y.iridescenceMap,U=be&&!!y.iridescenceThicknessMap,B=je&&!!y.sheenColorMap,F=je&&!!y.sheenRoughnessMap,O=!!y.specularMap,ee=!!y.specularColorMap,C=!!y.specularIntensityMap,V=Oe&&!!y.transmissionMap,H=Oe&&!!y.thicknessMap,he=!!y.gradientMap,re=!!y.alphaMap,oe=y.alphaTest>0,de=!!y.alphaHash,Ve=!!y.extensions,fe=ci;y.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(fe=n.toneMapping);let Le=ae?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Ye={shaderID:ue,shaderType:y.type,shaderName:y.name,vertexShader:$e,fragmentShader:se,defines:y.defines,customVertexShaderID:Ee,customFragmentShaderID:we,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Q,batching:ht,batchingColor:ht&&G._colorsTexture!==null,instancing:ke,instancingColor:ke&&G.instanceColor!==null,instancingMorph:ke&&G.morphTexture!==null,outputColorSpace:Ne===null?n.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Fe,matcap:Ie,envMap:We,envMapMode:We&&Y.mapping,envMapPMREM:ae,envMapMaxLod:ae?Le.length-1:null,envMapSize:ae?Le[0].width:null,aoMap:ve,lightMap:pe,bumpMap:ye,normalMap:me,displacementMap:ge,emissiveMap:Be,normalMapObjectSpace:me&&y.normalMapType===rp,normalMapTangentSpace:me&&y.normalMapType===pc,packedNormalMap:me&&y.normalMapType===pc&&kb(y.normalMap.format),metalnessMap:at,roughnessMap:st,anisotropy:mt,anisotropyMap:z,clearcoat:D,clearcoatMap:u,clearcoatNormalMap:h,clearcoatRoughnessMap:b,diffuseRoughness:ze,diffuseRoughnessMap:P,dispersion:_e,retroreflection:Je,iridescence:be,iridescenceMap:A,iridescenceThicknessMap:U,sheen:je,sheenColorMap:B,sheenRoughnessMap:F,specularMap:O,specularColorMap:ee,specularIntensityMap:C,transmission:Oe,transmissionMap:V,thicknessMap:H,gradientMap:he,opaque:y.transparent===!1&&y.blending===Sr&&y.alphaToCoverage===!1,alphaMap:re,alphaTest:oe,alphaHash:de,combine:y.combine,mapUv:Fe&&g(y.map.channel),aoMapUv:ve&&g(y.aoMap.channel),lightMapUv:pe&&g(y.lightMap.channel),bumpMapUv:ye&&g(y.bumpMap.channel),normalMapUv:me&&g(y.normalMap.channel),displacementMapUv:ge&&g(y.displacementMap.channel),emissiveMapUv:Be&&g(y.emissiveMap.channel),metalnessMapUv:at&&g(y.metalnessMap.channel),roughnessMapUv:st&&g(y.roughnessMap.channel),anisotropyMapUv:z&&g(y.anisotropyMap.channel),clearcoatMapUv:u&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:h&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:b&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:A&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:U&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:B&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:F&&g(y.sheenRoughnessMap.channel),specularMapUv:O&&g(y.specularMap.channel),specularColorMapUv:ee&&g(y.specularColorMap.channel),specularIntensityMapUv:C&&g(y.specularIntensityMap.channel),transmissionMapUv:V&&g(y.transmissionMap.channel),thicknessMapUv:H&&g(y.thicknessMap.channel),alphaMapUv:re&&g(y.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(me||mt),vertexNormals:!!$.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!$.attributes.uv&&(Fe||re),fog:!!Z,useFog:y.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||$.attributes.normal===void 0&&me===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Se,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:W.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:Fe&&y.map.isVideoTexture===!0&&yt.getTransfer(y.map.colorSpace)===Et,decodeVideoTextureEmissive:Be&&y.emissiveMap.isVideoTexture===!0&&yt.getTransfer(y.emissiveMap.colorSpace)===Et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===$n,flipSided:y.side===yn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ve&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&y.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function v(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)S.push(L),S.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(x(S,y),m(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function m(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let S=f[y.type],L;if(S){let N=ui[S];L=Ep.clone(N.uniforms)}else L=y.uniforms;return L}function w(y,S){let L=d.get(S);return L!==void 0?++L.usedTimes:(L=new Bb(n,S,y,s),c.push(L),d.set(S,L)),L}function E(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),d.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function R(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:M,acquireProgram:w,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:R}}function Vb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Gb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Hp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,_,v,x,m){let M=n[e];return M===void 0?(M={id:f.id,object:f,geometry:g,material:_,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:x,group:m},n[e]=M):(M.id=f.id,M.object=f,M.geometry=g,M.material=_,M.materialVariant=a(f),M.groupOrder=v,M.renderOrder=f.renderOrder,M.z=x,M.group=m),e++,M}function l(f,g,_,v,x,m,M){M.reversedDepth===!0&&(x=-x);let w=o(f,g,_,v,x,m);_.transmission>0?i.push(w):_.transparent===!0?s.push(w):t.push(w)}function c(f,g,_,v,x,m){let M=o(f,g,_,v,x,m);_.transmission>0?i.unshift(M):_.transparent===!0?s.unshift(M):t.unshift(M)}function d(f,g){t.length>1&&t.sort(f||Gb),i.length>1&&i.sort(g||Hp),s.length>1&&s.sort(g||Hp)}function p(){for(let f=e,g=n.length;f<g;f++){let _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:d}}function Hb(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Wp,n.set(i,[a])):s>=r.length?(a=new Wp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Wb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new ft};break;case"SpotLight":t={position:new q,direction:new q,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function jb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var qb=0;function Xb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Yb(n){let e=new Wb,t=jb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);let s=new q,r=new At,a=new At;function o(c){let d=0,p=0,f=0;for(let W=0;W<9;W++)i.probe[W].set(0,0,0);let g=0,_=0,v=0,x=0,m=0,M=0,w=0,E=0,T=0,R=0,y=0,S=0,L=0,N=0;c.sort(Xb);for(let W=0,Z=c.length;W<Z;W++){let $=c[W],J=$.color,X=$.intensity,Y=$.distance,ue=null;if($.shadow&&$.shadow.map&&($.shadow.map.texture.format===ts?ue=$.shadow.map.texture:ue=$.shadow.map.depthTexture||$.shadow.map.texture),$.isAmbientLight)d+=J.r*X,p+=J.g*X,f+=J.b*X;else if($.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector($.sh.coefficients[Q],X);N++}else if($.isSunLight){let Q=e.get($);if(Q.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let ne=$.shadow,ce=t.get($);ce.shadowIntensity=ne.intensity,ce.shadowBias=ne.bias,ce.shadowNormalBias=ne.normalBias,ce.shadowRadius=ne.radius,ce.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[_]=ce,i.sunShadowMap[_]=ue;let Pe=ne.getViewportCount();for(let $e=0;$e<Pe;$e++)i.sunShadowMatrix[v+$e]=ne.getMatrix($e),i.sunShadowCascade[v+$e]=ne._cascadeData[$e];v+=Pe,_++}i.sun[g]=Q,g++}else if($.isDirectionalLight){let Q=e.get($);if(Q.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let ne=$.shadow,ce=t.get($);ce.shadowIntensity=ne.intensity,ce.shadowBias=ne.bias,ce.shadowNormalBias=ne.normalBias,ce.shadowRadius=ne.radius,ce.shadowMapSize=ne.mapSize,i.directionalShadow[x]=ce,i.directionalShadowMap[x]=ue,i.directionalShadowMatrix[x]=$.shadow.matrix,T++}i.directional[x]=Q,x++}else if($.isSpotLight){let Q=e.get($);Q.position.setFromMatrixPosition($.matrixWorld),Q.color.copy(J).multiplyScalar(X),Q.distance=Y,Q.coneCos=Math.cos($.angle),Q.penumbraCos=Math.cos($.angle*(1-$.penumbra)),Q.decay=$.decay,i.spot[M]=Q;let ne=$.shadow;if($.map&&(i.spotLightMap[S]=$.map,S++,ne.updateMatrices($),$.castShadow&&L++),i.spotLightMatrix[M]=ne.matrix,$.castShadow){let ce=t.get($);ce.shadowIntensity=ne.intensity,ce.shadowBias=ne.bias,ce.shadowNormalBias=ne.normalBias,ce.shadowRadius=ne.radius,ce.shadowMapSize=ne.mapSize,i.spotShadow[M]=ce,i.spotShadowMap[M]=ue,y++}M++}else if($.isRectAreaLight){let Q=e.get($);Q.color.copy(J).multiplyScalar(X),Q.halfWidth.set($.width*.5,0,0),Q.halfHeight.set(0,$.height*.5,0),i.rectArea[w]=Q,w++}else if($.isPointLight){let Q=e.get($);if(Q.color.copy($.color).multiplyScalar($.intensity),Q.distance=$.distance,Q.decay=$.decay,$.castShadow){let ne=$.shadow,ce=t.get($);ce.shadowIntensity=ne.intensity,ce.shadowBias=ne.bias,ce.shadowNormalBias=ne.normalBias,ce.shadowRadius=ne.radius,ce.shadowMapSize=ne.mapSize,ce.shadowCameraNear=ne.camera.near,ce.shadowCameraFar=ne.camera.far,i.pointShadow[m]=ce,i.pointShadowMap[m]=ue,i.pointShadowMatrix[m]=$.shadow.matrix,R++}i.point[m]=Q,m++}else if($.isHemisphereLight){let Q=e.get($);Q.skyColor.copy($.color).multiplyScalar(X),Q.groundColor.copy($.groundColor).multiplyScalar(X),i.hemi[E]=Q,E++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=f;let G=i.hash;(G.sunLength!==g||G.directionalLength!==x||G.pointLength!==m||G.spotLength!==M||G.rectAreaLength!==w||G.hemiLength!==E||G.numSunShadows!==_||G.numDirectionalShadows!==T||G.numPointShadows!==R||G.numSpotShadows!==y||G.numSpotMaps!==S||G.numLightProbes!==N)&&(i.sun.length=g,i.directional.length=x,i.spot.length=M,i.rectArea.length=w,i.point.length=m,i.hemi.length=E,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=N,G.sunLength=g,G.directionalLength=x,G.pointLength=m,G.spotLength=M,G.rectAreaLength=w,G.hemiLength=E,G.numSunShadows=_,G.numDirectionalShadows=T,G.numPointShadows=R,G.numSpotShadows=y,G.numSpotMaps=S,G.numLightProbes=N,i.version=qb++)}function l(c,d){let p=0,f=0,g=0,_=0,v=0,x=0,m=d.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let E=c[M];if(E.isSunLight){let T=i.sun[p];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(m),p++}else if(E.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(E.isSpotLight){let T=i.spot[_];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),_++}else if(E.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){let T=i.point[g];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),g++}else if(E.isHemisphereLight){let T=i.hemi[x];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function jp(n){let e=new Yb(n),t=[],i=[],s=[];function r(p){d.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){e.setupView(t,p)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zb(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new jp(n),e.set(s,[o])):r>=a.length?(o=new jp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kb=`uniform sampler2D shadow_pass;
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
}`,Qb=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],eM=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],qp=new At,Oa=new q,Lu=new q;function tM(n,e,t){let i=new qi,s=new Me,r=new Me,a=new Nt,o=new pl,l=new ml,c={},d=t.maxTextureSize,p={[es]:yn,[yn]:es,[$n]:$n},f=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Jb,fragmentShader:Kb}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let _=new _n;_.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new kn(_,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ta;let m=this.type;this.render=function(R,y,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;this.type===Uf&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ta);let L=n.getRenderTarget(),N=n.getActiveCubeFace(),G=n.getActiveMipmapLevel(),W=n.state;W.setBlending(As),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let Z=m!==this.type;Z&&y.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(J=>J.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,J=R.length;$<J;$++){let X=R[$],Y=X.shadow;if(Y===void 0){tt("WebGLShadowMap:",X,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ue=Y.getFrameExtents();s.multiply(ue),r.copy(Y.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ue.x),s.x=r.x*ue.x,Y.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ue.y),s.y=r.y*ue.y,Y.mapSize.y=r.y));let Q=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=Q,Y.map===null||Z===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Mr){if(X.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Nn(s.x,s.y,{format:ts,type:ei,minFilter:xn,magFilter:xn,generateMipmaps:!1}),Y.map.texture.name=X.name+".shadowMap",Y.map.depthTexture=new Ii(s.x,s.y,Qn),Y.map.depthTexture.name=X.name+".shadowMapDepth",Y.map.depthTexture.format=wi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Qt,Y.map.depthTexture.magFilter=Qt}else X.isPointLight?(Y.map=new Fa(s.x),Y.map.depthTexture=new ia(s.x,Kn)):(Y.map=new Nn(s.x,s.y),Y.map.depthTexture=new Ii(s.x,s.y,Kn)),Y.map.depthTexture.name=X.name+".shadowMap",Y.map.depthTexture.format=wi,this.type===Ta?(Y.map.depthTexture.compareFunction=Q?pu:fu,Y.map.depthTexture.minFilter=xn,Y.map.depthTexture.magFilter=xn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Qt,Y.map.depthTexture.magFilter=Qt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let ne=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();X.isPointLight!==!0&&Y.updateMatrices(X,S);let ce=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:S.layers;for(let Pe=0;Pe<ne;Pe++){let $e=Y.getCamera(Pe);if(X.isPointLight){let se=Y.camera,Ee=Y.matrix,we=X.distance||se.far;we!==se.far&&(se.far=we,se.updateProjectionMatrix()),Oa.setFromMatrixPosition(X.matrixWorld),se.position.copy(Oa),Lu.copy(se.position),Lu.add(Qb[Pe]),se.up.copy(eM[Pe]),se.lookAt(Lu),se.updateMatrixWorld(),Ee.makeTranslation(-Oa.x,-Oa.y,-Oa.z),qp.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(qp,se.coordinateSystem,se.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,Pe),n.clear();else{Pe===0&&(n.setRenderTarget(Y.map),n.clear());let se=Y.getViewport(Pe);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),W.viewport(a)}i=Y.getFrustum(Pe),E(y,S,$e,X,ce,this.type)}Y.isPointLightShadow!==!0&&this.type===Mr&&M(Y,S),Y.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(L,N,G)};function M(R,y){let S=e.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,g.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),R.mapPass===null?R.mapPass=new Nn(s.x,s.y,{format:ts,type:ei}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(y,null,S,f,v,null),g.uniforms.shadow_pass.value=R.mapPass.texture,g.uniforms.resolution.value.set(R.map.width,R.map.height),g.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(y,null,S,g,v,null)}function w(R,y,S,L){let N=null,G=S.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(G!==void 0)N=G;else if(N=S.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let W=N.uuid,Z=y.uuid,$=c[W];$===void 0&&($={},c[W]=$);let J=$[Z];J===void 0&&(J=N.clone(),$[Z]=J,y.addEventListener("dispose",T)),N=J}if(N.visible=y.visible,N.wireframe=y.wireframe,L===Mr?N.side=y.shadowSide!==null?y.shadowSide:y.side:N.side=y.shadowSide!==null?y.shadowSide:p[y.side],N.alphaMap=y.alphaMap,N.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,N.map=y.map,N.clipShadows=y.clipShadows,N.clippingPlanes=y.clippingPlanes,N.clipIntersection=y.clipIntersection,N.displacementMap=y.displacementMap,N.displacementScale=y.displacementScale,N.displacementBias=y.displacementBias,N.wireframeLinewidth=y.wireframeLinewidth,N.linewidth=y.linewidth,S.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let W=n.properties.get(N);W.light=S}return N}function E(R,y,S,L,N,G){if(R.visible===!1)return;if(R.layers.test(N)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&G===Mr)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,R.matrixWorld);let $=e.update(R),J=R.material;if(Array.isArray(J)){let X=$.groups;for(let Y=0,ue=X.length;Y<ue;Y++){let Q=X[Y],ne=J[Q.materialIndex];if(ne&&ne.visible){let ce=w(R,ne,L,G);R.onBeforeShadow(n,R,y,S,$,ce,Q),n.renderBufferDirect(S,null,$,ce,R,Q),R.onAfterShadow(n,R,y,S,$,ce,Q)}}}else if(J.visible){let X=w(R,J,L,G);R.onBeforeShadow(n,R,y,S,$,X,null),n.renderBufferDirect(S,null,$,X,R,null),R.onAfterShadow(n,R,y,S,$,X,null)}}let Z=R.children;for(let $=0,J=Z.length;$<J;$++)E(Z[$],y,S,L,N,G)}function T(R){R.target.removeEventListener("dispose",T);for(let S in c){let L=c[S],N=R.target.uuid;N in L&&(L[N].dispose(),delete L[N])}}}function nM(n,e){function t(){let C=!1,V=new Nt,H=null,he=new Nt(0,0,0,0);return{setMask:function(re){H!==re&&!C&&(n.colorMask(re,re,re,re),H=re)},setLocked:function(re){C=re},setClear:function(re,oe,de,Ve,fe){fe===!0&&(re*=Ve,oe*=Ve,de*=Ve),V.set(re,oe,de,Ve),he.equals(V)===!1&&(n.clearColor(re,oe,de,Ve),he.copy(V))},reset:function(){C=!1,H=null,he.set(-1,0,0,0)}}}function i(){let C=!1,V=!1,H=null,he=null,re=null;return{setReversed:function(oe){if(V!==oe){let de=e.get("EXT_clip_control");oe?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),V=oe;let Ve=re;re=null,this.setClear(Ve)}},getReversed:function(){return V},setTest:function(oe){oe?Se(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(oe){H!==oe&&!C&&(n.depthMask(oe),H=oe)},setFunc:function(oe){if(V&&(oe=gp[oe]),he!==oe){switch(oe){case Ho:n.depthFunc(n.NEVER);break;case Wo:n.depthFunc(n.ALWAYS);break;case jo:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case qo:n.depthFunc(n.EQUAL);break;case Xo:n.depthFunc(n.GEQUAL);break;case Yo:n.depthFunc(n.GREATER);break;case Zo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=oe}},setLocked:function(oe){C=oe},setClear:function(oe){re!==oe&&(re=oe,V&&(oe=1-oe),n.clearDepth(oe))},reset:function(){C=!1,H=null,he=null,re=null,V=!1}}}function s(){let C=!1,V=null,H=null,he=null,re=null,oe=null,de=null,Ve=null,fe=null;return{setTest:function(Le){C||(Le?Se(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(Le){V!==Le&&!C&&(n.stencilMask(Le),V=Le)},setFunc:function(Le,Ye,xe){(H!==Le||he!==Ye||re!==xe)&&(n.stencilFunc(Le,Ye,xe),H=Le,he=Ye,re=xe)},setOp:function(Le,Ye,xe){(oe!==Le||de!==Ye||Ve!==xe)&&(n.stencilOp(Le,Ye,xe),oe=Le,de=Ye,Ve=xe)},setLocked:function(Le){C=Le},setClear:function(Le){fe!==Le&&(n.clearStencil(Le),fe=Le)},reset:function(){C=!1,V=null,H=null,he=null,re=null,oe=null,de=null,Ve=null,fe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,d={},p={},f={},g=new WeakMap,_=[],v=null,x=!1,m=null,M=null,w=null,E=null,T=null,R=null,y=null,S=new ft(0,0,0),L=0,N=!1,G=null,W=null,Z=null,$=null,J=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ue=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Y=ue>=1):Q.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Y=ue>=2);let ne=null,ce={},Pe=n.getParameter(n.SCISSOR_BOX),$e=n.getParameter(n.VIEWPORT),se=new Nt().fromArray(Pe),Ee=new Nt().fromArray($e);function we(C,V,H,he){let re=new Uint8Array(4),oe=n.createTexture();n.bindTexture(C,oe),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let de=0;de<H;de++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(V,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(V+de,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return oe}let Ne={};Ne[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Ne[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ne[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(n.DEPTH_TEST),a.setFunc(lr),ye(!1),me(Wh),Se(n.CULL_FACE),ve(As);function Se(C){d[C]!==!0&&(n.enable(C),d[C]=!0)}function ke(C){d[C]!==!1&&(n.disable(C),d[C]=!1)}function ht(C,V){return f[C]!==V?(n.bindFramebuffer(C,V),f[C]=V,C===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=V),C===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=V),!0):!1}function Fe(C,V){let H=_,he=!1;if(C){H=g.get(V),H===void 0&&(H=[],g.set(V,H));let re=C.textures;if(H.length!==re.length||H[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,de=re.length;oe<de;oe++)H[oe]=n.COLOR_ATTACHMENT0+oe;H.length=re.length,he=!0}}else H[0]!==n.BACK&&(H[0]=n.BACK,he=!0);he&&n.drawBuffers(H)}function Ie(C){return v!==C?(n.useProgram(C),v=C,!0):!1}let We={[Ts]:n.FUNC_ADD,[Bf]:n.FUNC_SUBTRACT,[zf]:n.FUNC_REVERSE_SUBTRACT};We[kf]=n.MIN,We[$f]=n.MAX;let ae={[Vf]:n.ZERO,[Gf]:n.ONE,[Hf]:n.SRC_COLOR,[Yh]:n.SRC_ALPHA,[Zf]:n.SRC_ALPHA_SATURATE,[Xf]:n.DST_COLOR,[jf]:n.DST_ALPHA,[Wf]:n.ONE_MINUS_SRC_COLOR,[Zh]:n.ONE_MINUS_SRC_ALPHA,[Yf]:n.ONE_MINUS_DST_COLOR,[qf]:n.ONE_MINUS_DST_ALPHA,[Jf]:n.CONSTANT_COLOR,[Kf]:n.ONE_MINUS_CONSTANT_COLOR,[Qf]:n.CONSTANT_ALPHA,[ep]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(C,V,H,he,re,oe,de,Ve,fe,Le){if(C===As){x===!0&&(ke(n.BLEND),x=!1);return}if(x===!1&&(Se(n.BLEND),x=!0),C!==Ff){if(C!==m||Le!==N){if((M!==Ts||T!==Ts)&&(n.blendEquation(n.FUNC_ADD),M=Ts,T=Ts),Le)switch(C){case Sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jh:n.blendFunc(n.ONE,n.ONE);break;case qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",C);break}else switch(C){case Sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qh:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xh:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",C);break}w=null,E=null,R=null,y=null,S.set(0,0,0),L=0,m=C,N=Le}return}re=re||V,oe=oe||H,de=de||he,(V!==M||re!==T)&&(n.blendEquationSeparate(We[V],We[re]),M=V,T=re),(H!==w||he!==E||oe!==R||de!==y)&&(n.blendFuncSeparate(ae[H],ae[he],ae[oe],ae[de]),w=H,E=he,R=oe,y=de),(Ve.equals(S)===!1||fe!==L)&&(n.blendColor(Ve.r,Ve.g,Ve.b,fe),S.copy(Ve),L=fe),m=C,N=!1}function pe(C,V){C.side===$n?ke(n.CULL_FACE):Se(n.CULL_FACE);let H=C.side===yn;V&&(H=!H),ye(H),C.blending===Sr&&C.transparent===!1?ve(As):ve(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let he=C.stencilWrite;o.setTest(he),he&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Be(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(C){G!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),G=C)}function me(C){C!==Df?(Se(n.CULL_FACE),C!==W&&(C===Wh?n.cullFace(n.BACK):C===Of?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),W=C}function ge(C){C!==Z&&(Y&&n.lineWidth(C),Z=C)}function Be(C,V,H){C?(Se(n.POLYGON_OFFSET_FILL),($!==V||J!==H)&&($=V,J=H,a.getReversed()&&(V=-V,H=-H),n.polygonOffset(V,H))):ke(n.POLYGON_OFFSET_FILL)}function at(C){C?Se(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function st(C){C===void 0&&(C=n.TEXTURE0+X-1),ne!==C&&(n.activeTexture(C),ne=C)}function mt(C,V,H){H===void 0&&(ne===null?H=n.TEXTURE0+X-1:H=ne);let he=ce[H];he===void 0&&(he={type:void 0,texture:void 0},ce[H]=he),(he.type!==C||he.texture!==V)&&(ne!==H&&(n.activeTexture(H),ne=H),n.bindTexture(C,V||Ne[C]),he.type=C,he.texture=V)}function D(){let C=ce[ne];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ze(){try{n.compressedTexImage2D(...arguments)}catch(C){it("WebGLState:",C)}}function _e(){try{n.compressedTexImage3D(...arguments)}catch(C){it("WebGLState:",C)}}function Je(){try{n.texSubImage2D(...arguments)}catch(C){it("WebGLState:",C)}}function be(){try{n.texSubImage3D(...arguments)}catch(C){it("WebGLState:",C)}}function je(){try{n.compressedTexSubImage2D(...arguments)}catch(C){it("WebGLState:",C)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(C){it("WebGLState:",C)}}function z(){try{n.texStorage2D(...arguments)}catch(C){it("WebGLState:",C)}}function u(){try{n.texStorage3D(...arguments)}catch(C){it("WebGLState:",C)}}function h(){try{n.texImage2D(...arguments)}catch(C){it("WebGLState:",C)}}function b(){try{n.texImage3D(...arguments)}catch(C){it("WebGLState:",C)}}function P(C){return p[C]!==void 0?p[C]:n.getParameter(C)}function A(C,V){p[C]!==V&&(n.pixelStorei(C,V),p[C]=V)}function U(C){se.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),se.copy(C))}function B(C){Ee.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),Ee.copy(C))}function F(C,V){let H=c.get(V);H===void 0&&(H=new WeakMap,c.set(V,H));let he=H.get(C);he===void 0&&(he=n.getUniformBlockIndex(V,C.name),n.uniformBlockBinding(V,he,he),H.set(C,he))}function O(C,V,H){let re=c.get(V).get(C);l[re]!==H&&(n.bindBufferBase(n.UNIFORM_BUFFER,re,H),l[re]=H)}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},p={},ne=null,ce={},f={},l={},g=new WeakMap,_=[],v=null,x=!1,m=null,M=null,w=null,E=null,T=null,R=null,y=null,S=new ft(0,0,0),L=0,N=!1,G=null,W=null,Z=null,$=null,J=null,se.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:ke,bindFramebuffer:ht,drawBuffers:Fe,useProgram:Ie,setBlending:ve,setMaterial:pe,setFlipSided:ye,setCullFace:me,setLineWidth:ge,setPolygonOffset:Be,setScissorTest:at,activeTexture:st,bindTexture:mt,unbindTexture:D,compressedTexImage2D:ze,compressedTexImage3D:_e,texImage2D:h,texImage3D:b,pixelStorei:A,getParameter:P,updateUBOMapping:F,uniformBlockBinding:O,texStorage2D:z,texStorage3D:u,texSubImage2D:Je,texSubImage3D:be,compressedTexSubImage2D:je,compressedTexSubImage3D:Oe,scissor:U,viewport:B,reset:ee}}function iM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,d=new WeakMap,p=new Set,f,g=new WeakMap,_=new Set,v=new FinalizationRegistry(u=>_.delete(u)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(u,h){return x?new OffscreenCanvas(u,h):Yr("canvas")}function M(u,h,b){let P=1,A=z(u);if((A.width>b||A.height>b)&&(P=b/Math.max(A.width,A.height)),P<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){let U=Math.floor(P*A.width),B=Math.floor(P*A.height);f===void 0&&(f=m(U,B));let F=h?m(U,B):f;return F.width=U,F.height=B,F.getContext("2d").drawImage(u,0,0,U,B),tt("WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+U+"x"+B+")."),F}else return"data"in u&&tt("WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),u;return u}function w(u){return u.generateMipmaps}function E(u){n.generateMipmap(u)}function T(u){return u.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?n.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(u,h,b,P,A,U=!1){if(u!==null){if(n[u]!==void 0)return n[u];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let B;P&&(B=e.get("EXT_texture_norm16"),B||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=h;if(h===n.RED&&(b===n.FLOAT&&(F=n.R32F),b===n.HALF_FLOAT&&(F=n.R16F),b===n.UNSIGNED_BYTE&&(F=n.R8),b===n.UNSIGNED_SHORT&&B&&(F=B.R16_EXT),b===n.SHORT&&B&&(F=B.R16_SNORM_EXT)),h===n.RED_INTEGER&&(b===n.UNSIGNED_BYTE&&(F=n.R8UI),b===n.UNSIGNED_SHORT&&(F=n.R16UI),b===n.UNSIGNED_INT&&(F=n.R32UI),b===n.BYTE&&(F=n.R8I),b===n.SHORT&&(F=n.R16I),b===n.INT&&(F=n.R32I)),h===n.RG&&(b===n.FLOAT&&(F=n.RG32F),b===n.HALF_FLOAT&&(F=n.RG16F),b===n.UNSIGNED_BYTE&&(F=n.RG8),b===n.UNSIGNED_SHORT&&B&&(F=B.RG16_EXT),b===n.SHORT&&B&&(F=B.RG16_SNORM_EXT)),h===n.RG_INTEGER&&(b===n.UNSIGNED_BYTE&&(F=n.RG8UI),b===n.UNSIGNED_SHORT&&(F=n.RG16UI),b===n.UNSIGNED_INT&&(F=n.RG32UI),b===n.BYTE&&(F=n.RG8I),b===n.SHORT&&(F=n.RG16I),b===n.INT&&(F=n.RG32I)),h===n.RGB_INTEGER&&(b===n.UNSIGNED_BYTE&&(F=n.RGB8UI),b===n.UNSIGNED_SHORT&&(F=n.RGB16UI),b===n.UNSIGNED_INT&&(F=n.RGB32UI),b===n.BYTE&&(F=n.RGB8I),b===n.SHORT&&(F=n.RGB16I),b===n.INT&&(F=n.RGB32I)),h===n.RGBA_INTEGER&&(b===n.UNSIGNED_BYTE&&(F=n.RGBA8UI),b===n.UNSIGNED_SHORT&&(F=n.RGBA16UI),b===n.UNSIGNED_INT&&(F=n.RGBA32UI),b===n.BYTE&&(F=n.RGBA8I),b===n.SHORT&&(F=n.RGBA16I),b===n.INT&&(F=n.RGBA32I)),h===n.RGB&&(b===n.UNSIGNED_SHORT&&B&&(F=B.RGB16_EXT),b===n.SHORT&&B&&(F=B.RGB16_SNORM_EXT),b===n.UNSIGNED_INT_5_9_9_9_REV&&(F=n.RGB9_E5),b===n.UNSIGNED_INT_10F_11F_11F_REV&&(F=n.R11F_G11F_B10F)),h===n.RGBA){let O=U?Xr:yt.getTransfer(A);b===n.FLOAT&&(F=n.RGBA32F),b===n.HALF_FLOAT&&(F=n.RGBA16F),b===n.UNSIGNED_BYTE&&(F=O===Et?n.SRGB8_ALPHA8:n.RGBA8),b===n.UNSIGNED_SHORT&&B&&(F=B.RGBA16_EXT),b===n.SHORT&&B&&(F=B.RGBA16_SNORM_EXT),b===n.UNSIGNED_SHORT_4_4_4_4&&(F=n.RGBA4),b===n.UNSIGNED_SHORT_5_5_5_1&&(F=n.RGB5_A1)}return(F===n.R16F||F===n.R32F||F===n.RG16F||F===n.RG32F||F===n.RGBA16F||F===n.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function y(u,h){let b;return u?h===null||h===Kn||h===Cs?b=n.DEPTH24_STENCIL8:h===Qn?b=n.DEPTH32F_STENCIL8:h===Ar&&(b=n.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===Kn||h===Cs?b=n.DEPTH_COMPONENT24:h===Qn?b=n.DEPTH_COMPONENT32F:h===Ar&&(b=n.DEPTH_COMPONENT16),b}function S(u,h){return w(u)===!0||u.isFramebufferTexture&&u.minFilter!==Qt&&u.minFilter!==xn?Math.log2(Math.max(h.width,h.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?h.mipmaps.length:1}function L(u){let h=new WeakRef(u);i.get(u).__ref=h,_.add(h),v.register(u,h,h)}function N(u){let h=i.get(u).__ref;h!==void 0&&(_.delete(h),v.unregister(h))}function G(u){Z(u.target)}function W(u){$(u.target)}function Z(u){u.removeEventListener("dispose",G),N(u),X(u),u.isVideoTexture&&d.delete(u),u.isHTMLTexture&&p.delete(u)}function $(u){u.removeEventListener("dispose",W),N(u),ue(u)}function J(){for(let u of _){let h=u.deref();h!==void 0&&(h.isRenderTarget===!0?$(h):Z(h))}_.clear(),p.clear()}function X(u){let h=i.get(u);if(h.__webglInit===void 0)return;let b=u.source,P=g.get(b);if(P){let A=P[h.__cacheKey];A.usedTimes--,A.usedTimes===0&&Y(u),Object.keys(P).length===0&&g.delete(b)}i.remove(u)}function Y(u){let h=i.get(u);n.deleteTexture(h.__webglTexture);let b=u.source,P=g.get(b);delete P[h.__cacheKey],a.memory.textures--}function ue(u){let h=i.get(u);h.__depthDisposeCallback&&h.__depthDisposeCallback();let b=u.depthTexture;if(b&&b.renderTarget===u&&Z(b),u.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(h.__webglFramebuffer[A]))for(let U=0;U<h.__webglFramebuffer[A].length;U++)n.deleteFramebuffer(h.__webglFramebuffer[A][U]);else n.deleteFramebuffer(h.__webglFramebuffer[A]);h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer[A])}else{if(Array.isArray(h.__webglFramebuffer))for(let A=0;A<h.__webglFramebuffer.length;A++)n.deleteFramebuffer(h.__webglFramebuffer[A]);else n.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&n.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let A=0;A<h.__webglColorRenderbuffer.length;A++)h.__webglColorRenderbuffer[A]&&n.deleteRenderbuffer(h.__webglColorRenderbuffer[A]);h.__webglDepthRenderbuffer&&n.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let P=u.textures;for(let A=0,U=P.length;A<U;A++){let B=i.get(P[A]);B.__webglTexture&&(n.deleteTexture(B.__webglTexture),a.memory.textures--),i.remove(P[A])}i.remove(u)}let Q=0;function ne(){Q=0}function ce(){return Q}function Pe(u){Q=u}function $e(){let u=Q;return u>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,u}function se(u){let h=[];return h.push(u.wrapS),h.push(u.wrapT),h.push(u.wrapR||0),h.push(u.magFilter),h.push(u.minFilter),h.push(u.anisotropy),h.push(u.internalFormat),h.push(u.format),h.push(u.type),h.push(u.generateMipmaps),h.push(u.mipmapsAutoUpdate),h.push(u.premultiplyAlpha),h.push(u.flipY),h.push(u.unpackAlignment),h.push(u.colorSpace),h.join()}function Ee(u,h){let b=i.get(u);if(u.isVideoTexture&&je(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&b.__version!==u.version){let P=u.image;if(P===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(b,u,h);return}}else u.isExternalTexture&&(b.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,b.__webglTexture,n.TEXTURE0+h)}function we(u,h){let b=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&b.__version!==u.version){pe(b,u,h);return}else u.isExternalTexture&&(b.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,b.__webglTexture,n.TEXTURE0+h)}function Ne(u,h){let b=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&b.__version!==u.version){pe(b,u,h);return}t.bindTexture(n.TEXTURE_3D,b.__webglTexture,n.TEXTURE0+h)}function Se(u,h){let b=i.get(u);if(u.version>0&&b.__version!==u.version){ye(b,u,h);return}t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+h)}let ke={[Jo]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[Ko]:n.MIRRORED_REPEAT},ht={[Qt]:n.NEAREST,[ip]:n.NEAREST_MIPMAP_NEAREST,[wa]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[Pl]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},Fe={[op]:n.NEVER,[mu]:n.ALWAYS,[lp]:n.LESS,[fu]:n.LEQUAL,[cp]:n.EQUAL,[pu]:n.GEQUAL,[hp]:n.GREATER,[up]:n.NOTEQUAL};function Ie(u,h){if(h.type===Qn&&e.has("OES_texture_float_linear")===!1&&(h.magFilter===xn||h.magFilter===Pl||h.magFilter===wa||h.magFilter===Pi||h.minFilter===xn||h.minFilter===Pl||h.minFilter===wa||h.minFilter===Pi)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(u,n.TEXTURE_WRAP_S,ke[h.wrapS]),n.texParameteri(u,n.TEXTURE_WRAP_T,ke[h.wrapT]),(u===n.TEXTURE_3D||u===n.TEXTURE_2D_ARRAY)&&n.texParameteri(u,n.TEXTURE_WRAP_R,ke[h.wrapR]),n.texParameteri(u,n.TEXTURE_MAG_FILTER,ht[h.magFilter]),n.texParameteri(u,n.TEXTURE_MIN_FILTER,ht[h.minFilter]),h.compareFunction&&(n.texParameteri(u,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(u,n.TEXTURE_COMPARE_FUNC,Fe[h.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===Qt||h.minFilter!==wa&&h.minFilter!==Pi||h.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||i.get(h).__currentAnisotropy){let b=e.get("EXT_texture_filter_anisotropic");n.texParameterf(u,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,s.getMaxAnisotropy())),i.get(h).__currentAnisotropy=h.anisotropy}}}function We(u,h){let b=!1;u.__webglInit===void 0&&(u.__webglInit=!0,h.addEventListener("dispose",G),L(h));let P=h.source,A=g.get(P);A===void 0&&(A={},g.set(P,A));let U=se(h);if(U!==u.__cacheKey){A[U]===void 0&&(A[U]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,b=!0),A[U].usedTimes++;let B=A[u.__cacheKey];B!==void 0&&(A[u.__cacheKey].usedTimes--,B.usedTimes===0&&Y(h)),u.__cacheKey=U,u.__webglTexture=A[U].texture}return b}function ae(u,h,b){return Math.floor(Math.floor(u/b)/h)}function ve(u,h,b,P){let U=u.updateRanges;if(U.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,h.width,h.height,b,P,h.data);else{U.sort((C,V)=>C.start-V.start);let B=0;for(let C=1;C<U.length;C++){let V=U[B],H=U[C],he=V.start+V.count,re=ae(H.start,h.width,4),oe=ae(V.start,h.width,4);H.start<=he+1&&re===oe&&ae(H.start+H.count-1,h.width,4)===re?V.count=Math.max(V.count,H.start+H.count-V.start):(++B,U[B]=H)}U.length=B+1;let F=t.getParameter(n.UNPACK_ROW_LENGTH),O=t.getParameter(n.UNPACK_SKIP_PIXELS),ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,h.width);for(let C=0,V=U.length;C<V;C++){let H=U[C],he=Math.floor(H.start/4),re=Math.ceil(H.count/4),oe=he%h.width,de=Math.floor(he/h.width),Ve=re,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,de),t.texSubImage2D(n.TEXTURE_2D,0,oe,de,Ve,fe,b,P,h.data)}u.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,F),t.pixelStorei(n.UNPACK_SKIP_PIXELS,O),t.pixelStorei(n.UNPACK_SKIP_ROWS,ee)}}function pe(u,h,b){let P=n.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(P=n.TEXTURE_2D_ARRAY),h.isData3DTexture&&(P=n.TEXTURE_3D);let A=We(u,h),U=h.source;t.bindTexture(P,u.__webglTexture,n.TEXTURE0+b);let B=i.get(U);if(U.version!==B.__version||A===!0){if(t.activeTexture(n.TEXTURE0+b),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let fe=yt.getPrimaries(yt.workingColorSpace),Le=h.colorSpace===Ni?null:yt.getPrimaries(h.colorSpace),Ye=h.colorSpace===Ni||fe===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment);let O=M(h.image,!1,s.maxTextureSize);O=Oe(h,O);let ee=r.convert(h.format,h.colorSpace),C=r.convert(h.type),V=R(h.internalFormat,ee,C,h.normalized,h.colorSpace,h.isVideoTexture);Ie(P,h);let H,he=h.mipmaps,re=h.isVideoTexture!==!0,oe=B.__version===void 0||A===!0,de=U.dataReady,Ve=S(h,O);if(h.isDepthTexture)V=y(h.format===Li,h.type),oe&&(re?t.texStorage2D(n.TEXTURE_2D,1,V,O.width,O.height):t.texImage2D(n.TEXTURE_2D,0,V,O.width,O.height,0,ee,C,null));else if(h.isDataTexture)if(he.length>0){re&&oe&&t.texStorage2D(n.TEXTURE_2D,Ve,V,he[0].width,he[0].height);for(let fe=0,Le=he.length;fe<Le;fe++)H=he[fe],re?de&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,H.width,H.height,ee,C,H.data):t.texImage2D(n.TEXTURE_2D,fe,V,H.width,H.height,0,ee,C,H.data);h.generateMipmaps=!1}else re?(oe&&t.texStorage2D(n.TEXTURE_2D,Ve,V,O.width,O.height),de&&ve(h,O,ee,C)):t.texImage2D(n.TEXTURE_2D,0,V,O.width,O.height,0,ee,C,O.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){re&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,V,he[0].width,he[0].height,O.depth);for(let fe=0,Le=he.length;fe<Le;fe++)if(H=he[fe],h.format!==ti)if(ee!==null)if(re){if(de)if(h.layerUpdates.size>0){let Ye=Au(H.width,H.height,h.format,h.type);for(let xe of h.layerUpdates){let nt=H.data.subarray(xe*Ye/H.data.BYTES_PER_ELEMENT,(xe+1)*Ye/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,xe,H.width,H.height,1,ee,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,H.width,H.height,O.depth,ee,H.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,V,H.width,H.height,O.depth,0,H.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,H.width,H.height,O.depth,ee,C,H.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,V,H.width,H.height,O.depth,0,ee,C,H.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{re&&oe&&t.texStorage2D(n.TEXTURE_2D,Ve,V,he[0].width,he[0].height);for(let fe=0,Le=he.length;fe<Le;fe++)H=he[fe],h.format!==ti?ee!==null?re?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,H.width,H.height,ee,H.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,V,H.width,H.height,0,H.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?de&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,H.width,H.height,ee,C,H.data):t.texImage2D(n.TEXTURE_2D,fe,V,H.width,H.height,0,ee,C,H.data)}else if(h.isDataArrayTexture)if(re){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,V,O.width,O.height,O.depth),de)if(h.layerUpdates.size>0){let fe=Au(O.width,O.height,h.format,h.type);for(let Le of h.layerUpdates){let Ye=O.data.subarray(Le*fe/O.data.BYTES_PER_ELEMENT,(Le+1)*fe/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Le,O.width,O.height,1,ee,C,Ye)}h.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ee,C,O.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,V,O.width,O.height,O.depth,0,ee,C,O.data);else if(h.isData3DTexture)re?(oe&&t.texStorage3D(n.TEXTURE_3D,Ve,V,O.width,O.height,O.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ee,C,O.data)):t.texImage3D(n.TEXTURE_3D,0,V,O.width,O.height,O.depth,0,ee,C,O.data);else if(h.isFramebufferTexture){if(oe)if(re)t.texStorage2D(n.TEXTURE_2D,Ve,V,O.width,O.height);else{let fe=O.width,Le=O.height;for(let Ye=0;Ye<Ve;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,V,fe,Le,0,ee,C,null),fe>>=1,Le>>=1}}else if(h.isHTMLTexture){if("texElementImage2D"in n){let fe=n.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),O.parentNode!==fe){fe.appendChild(O),p.add(h),fe.onpaint=Le=>{let Ye=Le.changedElements;for(let xe of p)Ye.includes(xe.image)&&(xe.needsUpdate=!0)},fe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,O);else{let Ye=n.RGBA,xe=n.RGBA,nt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,xe,nt,O)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(re&&oe){let fe=z(he[0]);t.texStorage2D(n.TEXTURE_2D,Ve,V,fe.width,fe.height)}for(let fe=0,Le=he.length;fe<Le;fe++)H=he[fe],re?de&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ee,C,H):t.texImage2D(n.TEXTURE_2D,fe,V,ee,C,H);h.generateMipmaps=!1}else if(re){if(oe){let fe=z(O);t.texStorage2D(n.TEXTURE_2D,Ve,V,fe.width,fe.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee,C,O)}else t.texImage2D(n.TEXTURE_2D,0,V,ee,C,O);w(h)&&h.mipmapsAutoUpdate===!0&&E(P),B.__version=U.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function ye(u,h,b){if(h.image.length!==6)return;let P=We(u,h),A=h.source;t.bindTexture(n.TEXTURE_CUBE_MAP,u.__webglTexture,n.TEXTURE0+b);let U=i.get(A);if(A.version!==U.__version||P===!0){t.activeTexture(n.TEXTURE0+b);let B=yt.getPrimaries(yt.workingColorSpace),F=h.colorSpace===Ni?null:yt.getPrimaries(h.colorSpace),O=h.colorSpace===Ni||B===F?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let ee=h.isCompressedTexture||h.image[0].isCompressedTexture,C=h.image[0]&&h.image[0].isDataTexture,V=[];for(let xe=0;xe<6;xe++)!ee&&!C?V[xe]=M(h.image[xe],!0,s.maxCubemapSize):V[xe]=C?h.image[xe].image:h.image[xe],V[xe]=Oe(h,V[xe]);let H=V[0],he=r.convert(h.format,h.colorSpace),re=r.convert(h.type),oe=R(h.internalFormat,he,re,h.normalized,h.colorSpace),de=h.isVideoTexture!==!0,Ve=U.__version===void 0||P===!0,fe=A.dataReady,Le=S(h,H);Ie(n.TEXTURE_CUBE_MAP,h);let Ye;if(h.isDepthTexture){if(oe=y(h.format===Li,h.type),Ve)if(de)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,oe,H.width,H.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,oe,H.width,H.height,0,he,re,null)}else if(ee){de&&Ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,oe,H.width,H.height);for(let xe=0;xe<6;xe++){Ye=V[xe].mipmaps;for(let nt=0;nt<Ye.length;nt++){let Ge=Ye[nt];h.format!==ti?he!==null?de?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt,0,0,Ge.width,Ge.height,he,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt,oe,Ge.width,Ge.height,0,Ge.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt,0,0,Ge.width,Ge.height,he,re,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt,oe,Ge.width,Ge.height,0,he,re,Ge.data)}}}else{if(Ye=h.mipmaps,de&&Ve){Ye.length>0&&Le++;let xe=z(V[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,oe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(C){de?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,V[xe].width,V[xe].height,he,re,V[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,oe,V[xe].width,V[xe].height,0,he,re,V[xe].data);for(let nt=0;nt<Ye.length;nt++){let ot=Ye[nt].image[xe].image;de?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt+1,0,0,ot.width,ot.height,he,re,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt+1,oe,ot.width,ot.height,0,he,re,ot.data)}}else{de?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,he,re,V[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,oe,he,re,V[xe]);for(let nt=0;nt<Ye.length;nt++){let Ge=Ye[nt];de?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt+1,0,0,he,re,Ge.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt+1,oe,he,re,Ge.image[xe])}}}w(h)&&h.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),U.__version=A.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function me(u,h,b,P,A,U){let B=r.convert(b.format,b.colorSpace),F=r.convert(b.type),O=R(b.internalFormat,B,F,b.normalized,b.colorSpace),ee=i.get(h),C=i.get(b);if(C.__renderTarget=h,!ee.__hasExternalTextures){let V=Math.max(1,h.width>>U),H=Math.max(1,h.height>>U);A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?t.texImage3D(A,U,O,V,H,h.depth,0,B,F,null):t.texImage2D(A,U,O,V,H,0,B,F,null)}t.bindFramebuffer(n.FRAMEBUFFER,u),be(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,P,A,C.__webglTexture,0,Je(h)):(A===n.TEXTURE_2D||A>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&A<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,P,A,C.__webglTexture,U),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(u,h,b){if(n.bindRenderbuffer(n.RENDERBUFFER,u),h.depthBuffer){let P=h.depthTexture,A=P&&P.isDepthTexture?P.type:null,U=y(h.stencilBuffer,A),B=h.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(h),U,h.width,h.height):b?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(h),U,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,U,h.width,h.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,u)}else{let P=h.textures;for(let A=0;A<P.length;A++){let U=P[A],B=r.convert(U.format,U.colorSpace),F=r.convert(U.type),O=R(U.internalFormat,B,F,U.normalized,U.colorSpace);be(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(h),O,h.width,h.height):b?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(h),O,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,O,h.width,h.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(u,h,b){let P=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,u),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let A=i.get(h.depthTexture);A.__renderTarget=h;let U=P?h.depthTexture.image[0]:h.depthTexture.image;(!A.__webglTexture||U.width!==h.width||U.height!==h.height)&&(U.width=h.width,U.height=h.height,h.depthTexture.needsUpdate=!0),P?Se(h.depthTexture,0):Ee(h.depthTexture,0);let B=A.__webglTexture,F=Je(h),O=P?n.TEXTURE_CUBE_MAP_POSITIVE_X+b:n.TEXTURE_2D,ee=h.depthTexture.format===Li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(h.depthTexture.format===wi)be(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,O,B,0,F):n.framebufferTexture2D(n.FRAMEBUFFER,ee,O,B,0);else if(h.depthTexture.format===Li)be(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,O,B,0,F):n.framebufferTexture2D(n.FRAMEBUFFER,ee,O,B,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(u){let h=i.get(u),b=u.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==u.depthTexture){let P=u.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),P){let A=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,P.removeEventListener("dispose",A)};P.addEventListener("dispose",A),h.__depthDisposeCallback=A}h.__boundDepthTexture=P}if(u.depthTexture&&!h.__autoAllocateDepthBuffer)if(b)for(let P=0;P<6;P++)Be(h.__webglFramebuffer[P],u,P);else u.texture.mipmaps.length>0?Be(h.__webglFramebuffer[0],u,0):Be(h.__webglFramebuffer,u,0);else if(b){h.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[P]),h.__webglDepthbuffer[P]===void 0)h.__webglDepthbuffer[P]=n.createRenderbuffer(),ge(h.__webglDepthbuffer[P],u,!1);else{let A=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=h.__webglDepthbuffer[P];n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,A,n.RENDERBUFFER,U)}}else if(u.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=n.createRenderbuffer(),ge(h.__webglDepthbuffer,u,!1);else{let A=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=h.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,A,n.RENDERBUFFER,U)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(u,h,b){let P=i.get(u);h!==void 0&&me(P.__webglFramebuffer,u,u.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),b!==void 0&&at(u)}function mt(u){let h=u.texture,b=i.get(u),P=i.get(h);u.addEventListener("dispose",W),L(u);let A=u.textures,U=u.isWebGLCubeRenderTarget===!0,B=A.length>1;if(B||(P.__webglTexture===void 0&&(P.__webglTexture=n.createTexture()),P.__version=h.version,a.memory.textures++),U){b.__webglFramebuffer=[];for(let F=0;F<6;F++)if(h.mipmaps.length>0){b.__webglFramebuffer[F]=[];for(let O=0;O<h.mipmaps.length;O++)b.__webglFramebuffer[F][O]=n.createFramebuffer()}else b.__webglFramebuffer[F]=n.createFramebuffer()}else{if(h.mipmaps.length>0){b.__webglFramebuffer=[];for(let F=0;F<h.mipmaps.length;F++)b.__webglFramebuffer[F]=n.createFramebuffer()}else b.__webglFramebuffer=n.createFramebuffer();if(B)for(let F=0,O=A.length;F<O;F++){let ee=i.get(A[F]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(u.samples>0&&be(u)===!1){b.__webglMultisampledFramebuffer=n.createFramebuffer(),b.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let F=0;F<A.length;F++){let O=A[F];b.__webglColorRenderbuffer[F]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,b.__webglColorRenderbuffer[F]);let ee=r.convert(O.format,O.colorSpace),C=r.convert(O.type),V=R(O.internalFormat,ee,C,O.normalized,O.colorSpace,u.isXRRenderTarget===!0),H=Je(u);n.renderbufferStorageMultisample(n.RENDERBUFFER,H,V,u.width,u.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.RENDERBUFFER,b.__webglColorRenderbuffer[F])}n.bindRenderbuffer(n.RENDERBUFFER,null),u.depthBuffer&&(b.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(b.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(U){t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture),Ie(n.TEXTURE_CUBE_MAP,h);for(let F=0;F<6;F++)if(h.mipmaps.length>0)for(let O=0;O<h.mipmaps.length;O++)me(b.__webglFramebuffer[F][O],u,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+F,O);else me(b.__webglFramebuffer[F],u,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);w(h)?E(n.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(B){for(let F=0,O=A.length;F<O;F++){let ee=A[F],C=i.get(ee),V=n.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(V=u.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,C.__webglTexture),Ie(V,ee),me(b.__webglFramebuffer,u,ee,n.COLOR_ATTACHMENT0+F,V,0),w(ee)&&E(V)}t.unbindTexture()}else{let F=n.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(F=u.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,P.__webglTexture),Ie(F,h),h.mipmaps.length>0)for(let O=0;O<h.mipmaps.length;O++)me(b.__webglFramebuffer[O],u,h,n.COLOR_ATTACHMENT0,F,O);else me(b.__webglFramebuffer,u,h,n.COLOR_ATTACHMENT0,F,0);w(h)?E(F):h.mipmaps.length>0&&n.texParameteri(F,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}u.depthBuffer&&at(u)}function D(u){let h=u.textures;for(let b=0,P=h.length;b<P;b++){let A=h[b];if(w(A)&&A.mipmapsAutoUpdate===!0){let U=T(u),B=i.get(A).__webglTexture;t.bindTexture(U,B),E(U),t.unbindTexture()}}}let ze=[];function _e(u){if(u.samples>0){if(be(u)===!1){let h=u.textures,b=u.width,P=u.height,A=n.COLOR_BUFFER_BIT,U=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=i.get(u),F=h.length>1;if(F)for(let ee=0;ee<h.length;ee++)t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let ee=0;ee<h.length;ee++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(A|=n.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(A|=n.STENCIL_BUFFER_BIT)),F){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,B.__webglColorRenderbuffer[ee]);let C=i.get(h[ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,b,P,0,0,b,P,A,n.NEAREST),l===!0&&(ze.length=0,ze.push(n.COLOR_ATTACHMENT0+ee),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&ze.push(U),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),F)for(let ee=0;ee<h.length;ee++){t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,B.__webglColorRenderbuffer[ee]);let C=i.get(h[ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,C,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&l){let h=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[h])}}}function Je(u){return Math.min(s.maxSamples,u.samples)}function be(u){let h=i.get(u);return u.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function je(u){let h=a.render.frame;d.get(u)!==h&&(d.set(u,h),u.update())}function Oe(u,h){let b=u.colorSpace,P=u.format,A=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||b!==qr&&b!==Ni&&(yt.getTransfer(b)===Et?(P!==ti||A!==En)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",b)),h}function z(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(c.width=u.naturalWidth||u.width,c.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(c.width=u.displayWidth,c.height=u.displayHeight):(c.width=u.width,c.height=u.height),c}this.allocateTextureUnit=$e,this.resetTextureUnits=ne,this.getTextureUnits=ce,this.setTextureUnits=Pe,this.setTexture2D=Ee,this.setTexture2DArray=we,this.setTexture3D=Ne,this.setTextureCube=Se,this.rebindTextures=st,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=J}function sM(n,e){function t(i,s=Ni){let r,a=yt.getTransfer(s);if(i===En)return n.UNSIGNED_BYTE;if(i===Nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===au)return n.BYTE;if(i===ou)return n.SHORT;if(i===Ar)return n.UNSIGNED_SHORT;if(i===Ll)return n.INT;if(i===Kn)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===ei)return n.HALF_FLOAT;if(i===hu)return n.ALPHA;if(i===uu)return n.RGB;if(i===ti)return n.RGBA;if(i===wi)return n.DEPTH_COMPONENT;if(i===Li)return n.DEPTH_STENCIL;if(i===du)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===ts)return n.RG;if(i===Ul)return n.RG_INTEGER;if(i===Fl)return n.RGBA_INTEGER;if(i===Ca||i===Ra||i===Ia||i===Pa)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bl||i===zl||i===kl||i===$l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vl||i===Gl||i===Hl||i===Wl||i===jl||i===La||i===ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vl||i===Gl)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wl)return r.COMPRESSED_R11_EAC;if(i===jl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===La)return r.COMPRESSED_RG11_EAC;if(i===ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xl||i===Yl||i===Zl||i===Jl||i===Kl||i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ec)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ic)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ac)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lc||i===cc||i===hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===lc)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===dc||i===Na||i===fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var rM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aM=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new li({vertexShader:rM,fragmentShader:aM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kn(new ma(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ku=class extends Jn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,p=null,f=null,g=null,_=null,v=typeof XRWebGLBinding<"u",x=new zu,m={},M=t.getContextAttributes(),w=null,E=null,T=[],R=[],y=new Me,S=null,L=null,N=new gn;N.viewport=new Nt;let G=new gn;G.viewport=new Nt;let W=[N,G],Z=new wl,$=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let Ee=T[se];return Ee===void 0&&(Ee=new pr,T[se]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(se){let Ee=T[se];return Ee===void 0&&(Ee=new pr,T[se]=Ee),Ee.getGripSpace()},this.getHand=function(se){let Ee=T[se];return Ee===void 0&&(Ee=new pr,T[se]=Ee),Ee.getHandSpace()};function X(se){let Ee=R.indexOf(se.inputSource);if(Ee===-1)return;let we=T[Ee];we!==void 0&&(we.update(se.inputSource,se.frame,c||a),we.dispatchEvent({type:se.type,data:se.inputSource}))}function Y(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ue);for(let se=0;se<T.length;se++){let Ee=R[se];Ee!==null&&(R[se]=null,T[se].disconnect(Ee))}$=null,J=null,x.reset();for(let se in m)delete m[se];if(e.setRenderTarget(w),g=null,f=null,p=null,s=null,E=null,$e.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),L!==null){let se=L.camera;se.fov=L.fov,se.zoom=L.zoom,se.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ue),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ne=null,Se=null;M.depth&&(Se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=M.stencil?Li:wi,Ne=M.stencil?Cs:Kn);let ke={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Nn(f.textureWidth,f.textureHeight,{format:ti,type:En,depthTexture:new Ii(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let we={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Nn(g.framebufferWidth,g.framebufferHeight,{format:ti,type:En,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$e.setContext(s),$e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ue(se){for(let Ee=0;Ee<se.removed.length;Ee++){let we=se.removed[Ee],Ne=R.indexOf(we);Ne>=0&&(R[Ne]=null,T[Ne].disconnect(we))}for(let Ee=0;Ee<se.added.length;Ee++){let we=se.added[Ee],Ne=R.indexOf(we);if(Ne===-1){for(let ke=0;ke<T.length;ke++)if(ke>=R.length){R.push(we),Ne=ke;break}else if(R[ke]===null){R[ke]=we,Ne=ke;break}if(Ne===-1)break}let Se=T[Ne];Se&&Se.connect(we)}}function Q(se,Ee){Ee===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(Ee.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let Ee=se.near,we=se.far;x.texture!==null&&(x.depthNear>0&&(Ee=x.depthNear),x.depthFar>0&&(we=x.depthFar)),Z.near=G.near=N.near=Ee,Z.far=G.far=N.far=we,($!==Z.near||J!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),$=Z.near,J=Z.far),Z.layers.mask=se.layers.mask|6,N.layers.mask=Z.layers.mask&-5,G.layers.mask=Z.layers.mask&-3;let Ne=se.parent,Se=Z.cameras;Q(Z,Ne);for(let ke=0;ke<Se.length;ke++)Q(Se[ke],Ne);Z.projectionMatrix.copy(N.projectionMatrix),Z.projectionMatrixInverse.copy(N.projectionMatrixInverse),L===null&&se.isPerspectiveCamera&&(L={camera:se,fov:se.fov,zoom:se.zoom}),ne(se,Z,Ne)};function ne(se,Ee,we){we===null?se.matrix.copy(Ee.matrixWorld):(se.matrix.copy(we.matrixWorld),se.matrix.invert(),se.matrix.multiply(Ee.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(Ee.projectionMatrix),se.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=ur*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(se){l=se,f!==null&&(f.fixedFoveation=se),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=se)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Z)},this.getCameraTexture=function(se){return m[se]};let ce=null;function Pe(se,Ee){if(d=Ee.getViewerPose(c||a),_=Ee,d!==null){let we=d.views;g!==null&&(e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E));let Ne=!1;we.length!==Z.cameras.length&&(Z.cameras.length=0,Ne=!0);for(let Fe=0;Fe<we.length;Fe++){let Ie=we[Fe],We=null;if(g!==null)We=g.getViewport(Ie);else{let ve=p.getViewSubImage(f,Ie);We=ve.viewport,Fe===0&&(e.setRenderTargetTextures(E,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(E))}let ae=W[Fe];ae===void 0&&(ae=new gn,ae.layers.enable(Fe),ae.viewport=new Nt,W[Fe]=ae),ae.matrix.fromArray(Ie.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Ie.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(We.x,We.y,We.width,We.height),Fe===0&&(Z.matrix.copy(ae.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Ne===!0&&Z.cameras.push(ae)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=i.getBinding();let Fe=p.getDepthInformation(we[0]);Fe&&Fe.isValid&&Fe.texture&&x.init(Fe,s.renderState)}if(Se&&Se.includes("camera-access")&&v){e.state.unbindTexture(),p=i.getBinding();for(let Fe=0;Fe<we.length;Fe++){let Ie=we[Fe].camera;if(Ie){let We=m[Ie];We||(We=new sa,m[Ie]=We);let ae=p.getCameraImage(Ie);We.sourceTexture=ae}}}}for(let we=0;we<T.length;we++){let Ne=R[we],Se=T[we];Ne!==null&&Se!==void 0&&Se.update(Ne,Ee,c||a)}ce&&ce(se,Ee),Ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ee}),_=null}let $e=new Xp;$e.setAnimationLoop(Pe),this.setAnimationLoop=function(se){ce=se},this.dispose=function(){}}},oM=new At,sm=new rt;sm.set(-1,0,0,0,1,0,0,0,1);function lM(n,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Mu(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,M,w,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),p(x,m)):m.isMeshPhongMaterial?(r(x,m),d(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&g(x,m,E)):m.isMeshMatcapMaterial?(r(x,m),_(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),v(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,M,w):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===yn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===yn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let M=e.get(m),w=M.envMap,E=M.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(oM.makeRotationFromEuler(E)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(sm),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,M,w){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*M,x.scale.value=w*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function d(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function p(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function g(x,m,M){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,m){m.matcap&&(x.matcap.value=m.matcap)}function v(x,m){let M=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function cM(n,e,t,i){let s={},r={};function a(M,w){let E=w.program;i.uniformBlockBinding(M,E,s[M.id])}function o(M,w){let E=s[M.id];E===void 0&&(_(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",x));let T=w.program;i.updateUBOMapping(M,T);let R=e.render.frame;r[M.id]!==R&&(c(M),r[M.id]=R)}function l(M){let w=n.createBuffer(),E=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],E=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let R=0,y=E.length;R<y;R++){let S=E[R];if(Array.isArray(S))for(let L=0,N=S.length;L<N;L++)d(S[L],R,L,T);else d(S,R,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,w,E,T){if(f(M,w,E,T)===!0){let R=M.__offset,y=M.value;if(Array.isArray(y)){let S=0;for(let L=0;L<y.length;L++){let N=y[L],G=v(N,!0);p(N,M.__data,S),S+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,M.__data)}}function p(M,w,E){typeof M=="number"||typeof M=="boolean"?w[E]=M:M.isMatrix3?(w[E]=M.elements[0],w[E+1]=M.elements[1],w[E+2]=M.elements[2],w[E+3]=0,w[E+4]=M.elements[3],w[E+5]=M.elements[4],w[E+6]=M.elements[5],w[E+7]=0,w[E+8]=M.elements[6],w[E+9]=M.elements[7],w[E+10]=M.elements[8],w[E+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-E),E):M.toArray(w,E)}function f(M,w,E,T){let R=M.value,y=w+"_"+E;if(Array.isArray(R)){T[y]===void 0&&(T[y]=[]);let S=T[y],L=!1;for(let N=0;N<R.length;N++)g(R[N],S,N)===!0&&(L=!0);return L}return g(R,T,y)}function g(M,w,E){if(w[E]===void 0)return typeof M=="number"||typeof M=="boolean"?w[E]=M:ArrayBuffer.isView(M)?w[E]=M.slice():w[E]=M.clone(),!0;{let T=w[E];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return w[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function _(M){let w=M.uniforms,E=0,T=16;for(let y=0,S=w.length;y<S;y++){let L=Array.isArray(w[y])?w[y]:[w[y]];for(let N=0,G=L.length;N<G;N++){let W=L[N],Z=Array.isArray(W.value)?W.value:[W.value],$=Array.isArray(w[y])||Array.isArray(W.value),J=E;for(let Y=0,ue=Z.length;Y<ue;Y++){let Q=Z[Y],ne=v(Q,$),ce=E%T,Pe=ce%ne.boundary,$e=ce+Pe;E+=Pe,$e!==0&&T-$e<ne.storage&&(E+=T-$e),Y===0&&(J=E),E+=ne.storage}let X=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new X((E-J)/Float32Array.BYTES_PER_ELEMENT),W.__offset=J}}let R=E%T;return R>0&&(E+=T-R),M.__size=E,M.__cache={},this}function v(M,w){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function x(M){let w=M.target;w.removeEventListener("dispose",x),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var hM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function uM(){return hi===null&&(hi=new il(hM,16,16,ts,ei),hi.name="DFG_LUT",hi.minFilter=xn,hi.magFilter=xn,hi.wrapS=ri,hi.wrapT=ri,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var _c=class{constructor(e={}){let{canvas:t=fp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:g=En}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let v=g,x=new Set([Fl,Ul,Ol]),m=new Set([En,Kn,Ar,Cs,Nl,Dl]),M=new Uint32Array(4),w=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},T=null,R=null,y=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,G=!1,W=null,Z=null,$=null,J=null;this._outputColorSpace=Pn;let X=0,Y=0,ue=null,Q=-1,ne=null,ce=new Nt,Pe=new Nt,$e=null,se=new ft(0),Ee=0,we=t.width,Ne=t.height,Se=1,ke=null,ht=null,Fe=new Nt(0,0,we,Ne),Ie=new Nt(0,0,we,Ne),We=!1,ae=new qi,ve=new sl,pe=!1,ye=!1,me=new At,ge=new q,Be=new Nt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function mt(){return ue===null?Se:1}let D=i;function ze(I,j){return t.getContext(I,j)}let _e,Je,be,je,Oe,z,u,h,b,P,A,U,B,F,O,ee,C,V,H,he,re,oe,de;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",xe,!1),D===null){let j="webgl2";if(D=ze(j,I),D===null)throw ze(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(I){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),it("WebGLRenderer: "+I.message),I}function Ve(){_e=new Mv(D),_e.init(),re=new sM(D,_e),Je=new uv(D,_e,e,re),be=new nM(D,_e),Je.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),Z=D.createFramebuffer(),$=D.createFramebuffer(),J=D.createFramebuffer(),je=new Av(D),Oe=new Vb,z=new iM(D,_e,be,Oe,Je,re,je),u=new bv(N),h=new wx(D),oe=new cv(D,h),b=new Sv(D,h,je,oe),P=new wv(D,b,h,oe,je),V=new Tv(D,Je,z),O=new dv(Oe),A=new $b(N,u,_e,Je,oe,O),U=new lM(N,Oe),B=new Hb,F=new Zb(_e),C=new lv(N,u,be,P,_,l),ee=new tM(N,P,Je),de=new cM(D,je,Je,be),H=new hv(D,_e,je),he=new Ev(D,_e,je),je.programs=A.programs,N.capabilities=Je,N.extensions=_e,N.properties=Oe,N.renderLists=B,N.shadowMap=ee,N.state=be,N.info=je}v!==En&&(L=new Rv(v,t.width,t.height,o,s,r));let fe=new ku(N,D);this.xr=fe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let I=_e.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=_e.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(I){I!==void 0&&(Se=I,this.setSize(we,Ne,!1))},this.getSize=function(I){return I.set(we,Ne)},this.setSize=function(I,j,ie=!0){if(fe.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}we=I,Ne=j,t.width=Math.floor(I*Se),t.height=Math.floor(j*Se),ie===!0&&(t.style.width=I+"px",t.style.height=j+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(we*Se,Ne*Se).floor()},this.setDrawingBufferSize=function(I,j,ie){we=I,Ne=j,Se=ie,t.width=Math.floor(I*ie),t.height=Math.floor(j*ie),this.setViewport(0,0,I,j)},this.setEffects=function(I){if(v===En){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let j=0;j<I.length;j++)if(I[j].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ce)},this.getViewport=function(I){return I.copy(Fe)},this.setViewport=function(I,j,ie,K){I.isVector4?Fe.set(I.x,I.y,I.z,I.w):Fe.set(I,j,ie,K),be.viewport(ce.copy(Fe).multiplyScalar(mt()).round())},this.getScissor=function(I){return I.copy(Ie)},this.setScissor=function(I,j,ie,K){I.isVector4?Ie.set(I.x,I.y,I.z,I.w):Ie.set(I,j,ie,K),be.scissor(Pe.copy(Ie).multiplyScalar(mt()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(I){be.setScissorTest(We=I)},this.setOpaqueSort=function(I){ke=I},this.setTransparentSort=function(I){ht=I},this.getClearColor=function(I){return I.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,ie=!0){let K=0;if(I){let te=!1;if(ue!==null){let Ce=ue.texture.format;te=x.has(Ce)}if(te){let Ce=ue.texture.type,He=m.has(Ce),Te=C.getClearColor(),Ue=C.getClearAlpha(),Ze=Te.r,lt=Te.g,xt=Te.b;He?(M[0]=Ze,M[1]=lt,M[2]=xt,M[3]=Ue,D.clearBufferuiv(D.COLOR,0,M)):(w[0]=Ze,w[1]=lt,w[2]=xt,w[3]=Ue,D.clearBufferiv(D.COLOR,0,w))}else K|=D.COLOR_BUFFER_BIT}j&&(K|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),W=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),C.dispose(),B.dispose(),F.dispose(),z.dispose(),Oe.dispose(),u.dispose(),P.dispose(),b.dispose(),oe.dispose(),de.dispose(),A.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Ot),fe.removeEventListener("sessionend",Ut),Hn.stop()};function Le(I){I.preventDefault(),xu("WebGLRenderer: Context Lost."),G=!0}function Ye(){xu("WebGLRenderer: Context Restored."),G=!1;let I=je.autoReset,j=ee.enabled,ie=ee.autoUpdate,K=ee.needsUpdate,te=ee.type;Ve(),je.autoReset=I,ee.enabled=j,ee.autoUpdate=ie,ee.needsUpdate=K,ee.type=te}function xe(I){it("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function nt(I){let j=I.target;j.removeEventListener("dispose",nt),Ge(j)}function Ge(I){ot(I),Oe.remove(I)}function ot(I){let j=Oe.get(I).programs;j!==void 0&&(j.forEach(function(ie){A.releaseProgram(ie)}),I.isShaderMaterial&&A.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,ie,K,te,Ce){j===null&&(j=at);let He=te.isMesh&&te.matrixWorld.determinantAffine()<0,Te=R0(I,j,ie,K,te);be.setMaterial(K,He);let Ue=ie.index,Ze=1;if(K.wireframe===!0){if(Ue=b.getWireframeAttribute(ie),Ue===void 0)return;Ze=2}let lt=ie.drawRange,xt=ie.attributes.position,qe=lt.start*Ze,_t=(lt.start+lt.count)*Ze;Ce!==null&&(qe=Math.max(qe,Ce.start*Ze),_t=Math.min(_t,(Ce.start+Ce.count)*Ze)),Ue!==null?(qe=Math.max(qe,0),_t=Math.min(_t,Ue.count)):xt!=null&&(qe=Math.max(qe,0),_t=Math.min(_t,xt.count));let Vt=_t-qe;if(Vt<0||Vt===1/0)return;oe.setup(te,K,Te,ie,Ue);let Pt,Ct=H;if(Ue!==null&&(Pt=h.get(Ue),Ct=he,Ct.setIndex(Pt)),te.isMesh)K.wireframe===!0?(be.setLineWidth(K.wireframeLinewidth*mt()),Ct.setMode(D.LINES)):Ct.setMode(D.TRIANGLES);else if(te.isLine){let ln=K.linewidth;ln===void 0&&(ln=1),be.setLineWidth(ln*mt()),te.isLineSegments?Ct.setMode(D.LINES):te.isLineLoop?Ct.setMode(D.LINE_LOOP):Ct.setMode(D.LINE_STRIP)}else te.isPoints?Ct.setMode(D.POINTS):te.isSprite&&Ct.setMode(D.TRIANGLES);if(te.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Ct.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let ln=te._multiDrawStarts,Xe=te._multiDrawCounts,pn=te._multiDrawCount,Mt=Ue?h.get(Ue).bytesPerElement:1,ls=Oe.get(K).currentProgram.getUniforms();for(let cn=0;cn<pn;cn++)ls.setValue(D,"_gl_DrawID",cn),Ct.render(ln[cn]/Mt,Xe[cn])}else if(te.isInstancedMesh)Ct.renderInstances(qe,Vt,te.count);else if(ie.isInstancedBufferGeometry){let ln=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Xe=Math.min(ie.instanceCount,ln);Ct.renderInstances(qe,Vt,Xe)}else Ct.render(qe,Vt)};function It(I,j,ie,K){W!==null&&I.isNodeMaterial&&W.setObject(K,I),pe===!0&&O.setState(I,ie,!1),I.transparent===!0&&I.side===$n&&I.forceSinglePass===!1?(I.side=yn,I.needsUpdate=!0,Lr(I,j,K),I.side=es,I.needsUpdate=!0,Lr(I,j,K),I.side=$n):Lr(I,j,K)}this.compile=function(I,j,ie=null){ie===null&&(ie=I),W!==null&&W.renderStart(I,j,ie),R=F.get(ie),R.init(j),S.push(R),ie.traverseVisible(function(te){te.isLight&&te.layers.test(j.layers)&&(R.pushLight(te),te.castShadow&&R.pushShadow(te))}),I!==ie&&I.traverseVisible(function(te){te.isLight&&te.layers.test(j.layers)&&(R.pushLight(te),te.castShadow&&R.pushShadow(te))}),R.setupLights(),W!==null&&W.updateLights(R.state.lightsArray),ye=this.localClippingEnabled,pe=O.init(this.clippingPlanes,ye),pe===!0&&O.setGlobalState(this.clippingPlanes,j),W!==null&&ee.render(R.state.shadowsArray,ie,j);let K=new Set;return I.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ce=te.material;if(Ce)if(Array.isArray(Ce))for(let He=0;He<Ce.length;He++){let Te=Ce[He];It(Te,ie,j,te),K.add(Te)}else It(Ce,ie,j,te),K.add(Ce)}),R=S.pop(),W!==null&&W.renderEnd(),K},this.compileAsync=function(I,j,ie=null){let K=this.compile(I,j,ie);return new Promise(te=>{function Ce(){if(K.forEach(function(He){let Ue=Oe.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&K.delete(He)}),K.size===0){te(I);return}setTimeout(Ce,10)}_e.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Tt=null;function wt(I){Tt&&Tt(I)}function Ot(){Hn.stop()}function Ut(){Hn.start()}let Hn=new Xp;Hn.setAnimationLoop(wt),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(I){Tt=I,fe.setAnimationLoop(I),I===null?Hn.stop():Hn.start()},fe.addEventListener("sessionstart",Ot),fe.addEventListener("sessionend",Ut),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;W!==null&&W.renderStart(I,j);let ie=fe.enabled===!0&&fe.isPresenting===!0,K=L!==null&&(ue===null||ie)&&L.begin(N,ue);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(j),j=fe.getCamera()),I.isScene===!0&&I.onBeforeRender(N,I,j,ue),R=F.get(I,S.length),R.init(j),R.state.textureUnits=z.getTextureUnits(),S.push(R),me.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?ve.setFromArrayCamera(j):ae.setFromProjectionMatrix(me,Bn,j.reversedDepth),ye=this.localClippingEnabled,pe=O.init(this.clippingPlanes,ye),T=B.get(I,y.length),T.init(),y.push(T),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let He=N.xr.getDepthSensingMesh();He!==null&&ii(He,j,-1/0,N.sortObjects)}ii(I,j,0,N.sortObjects),T.finish(),W!==null&&W.updateLights(R.state.lightsArray),N.sortObjects===!0&&T.sort(ke,ht),st=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,st&&C.addToRenderList(T,I),this.info.autoReset===!0&&this.info.reset(),pe===!0&&O.beginShadows();let te=R.state.shadowsArray;if(ee.render(te,I,j),pe===!0&&O.endShadows(),(K&&L.hasRenderPass())===!1){let He=T.opaque,Te=T.transmissive;if(R.setupLights(),j.isArrayCamera){let Ue=j.cameras;if(Te.length>0)for(let Ze=0,lt=Ue.length;Ze<lt;Ze++){let xt=Ue[Ze];Za(He,Te,I,xt)}st&&C.render(I);for(let Ze=0,lt=Ue.length;Ze<lt;Ze++){let xt=Ue[Ze];ks(T,I,xt,xt.viewport)}}else Te.length>0&&Za(He,Te,I,j),st&&C.render(I),ks(T,I,j)}ue!==null&&Y===0&&(z.updateMultisampleRenderTarget(ue),z.updateRenderTargetMipmap(ue)),K&&L.end(N),I.isScene===!0&&I.onAfterRender(N,I,j),oe.resetDefaultState(),Q=-1,ne=null,S.pop(),S.length>0?(R=S[S.length-1],z.setTextureUnits(R.state.textureUnits),pe===!0&&O.setGlobalState(N.clippingPlanes,R.state.camera)):R=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,W!==null&&W.renderEnd()};function ii(I,j,ie,K){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)ie=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)R.pushLight(I),I.castShadow&&R.pushShadow(I);else if(I.isSprite){let He=j.isArrayCamera?ve:ae;if(!I.frustumCulled||I.intersectsFrustum(He)){K&&Be.setFromMatrixPosition(I.matrixWorld).applyMatrix4(me);let Te=P.update(I),Ue=I.material;Ue.visible&&T.push(I,Te,Ue,ie,Be.z,null,j)}}else if(I.isMesh||I.isLine||I.isPoints){let He=j.isArrayCamera?ve:ae;if(!I.frustumCulled||I.intersectsFrustum(He)){let Te=P.update(I),Ue=I.material;if(K&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Be.copy(I.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Be.copy(Te.boundingSphere.center)),Be.applyMatrix4(I.matrixWorld).applyMatrix4(me)),Array.isArray(Ue)){let Ze=Te.groups;for(let lt=0,xt=Ze.length;lt<xt;lt++){let qe=Ze[lt],_t=Ue[qe.materialIndex];_t&&_t.visible&&T.push(I,Te,_t,ie,Be.z,qe,j)}}else Ue.visible&&T.push(I,Te,Ue,ie,Be.z,null,j)}}}let Ce=I.children;for(let He=0,Te=Ce.length;He<Te;He++)ii(Ce[He],j,ie,K)}function ks(I,j,ie,K){let{opaque:te,transmissive:Ce,transparent:He}=I;R.setupLightsView(ie),pe===!0&&O.setGlobalState(N.clippingPlanes,ie),K&&be.viewport(ce.copy(K)),te.length>0&&$s(te,j,ie),Ce.length>0&&$s(Ce,j,ie),He.length>0&&$s(He,j,ie),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Za(I,j,ie,K){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[K.id]===void 0){let qe=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[K.id]=new Nn(1,1,{generateMipmaps:!0,type:qe?ei:En,minFilter:Pi,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Ce=R.state.transmissionRenderTarget[K.id],He=K.viewport||ce;Ce.setSize(He.z*N.transmissionResolutionScale,He.w*N.transmissionResolutionScale);let Te=N.getRenderTarget(),Ue=N.getActiveCubeFace(),Ze=N.getActiveMipmapLevel();N.setRenderTarget(Ce),N.getClearColor(se),Ee=N.getClearAlpha(),Ee<1&&N.setClearColor(16777215,.5),N.clear(),st&&C.render(ie);let lt=N.toneMapping;N.toneMapping=ci;let xt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),R.setupLightsView(K),pe===!0&&O.setGlobalState(N.clippingPlanes,K),$s(I,ie,K),z.updateMultisampleRenderTarget(Ce),z.updateRenderTargetMipmap(Ce),_e.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let _t=0,Vt=j.length;_t<Vt;_t++){let Pt=j[_t],{object:Ct,geometry:ln,material:Xe,group:pn}=Pt;if(Xe.side===$n&&Ct.layers.test(K.layers)){let Mt=Xe.side;Xe.side=yn,Xe.needsUpdate=!0,Ja(Ct,ie,K,ln,Xe,pn),Xe.side=Mt,Xe.needsUpdate=!0,qe=!0}}qe===!0&&(z.updateMultisampleRenderTarget(Ce),z.updateRenderTargetMipmap(Ce))}N.setRenderTarget(Te,Ue,Ze),N.setClearColor(se,Ee),xt!==void 0&&(K.viewport=xt),N.toneMapping=lt}function $s(I,j,ie){let K=j.isScene===!0?j.overrideMaterial:null;for(let te=0,Ce=I.length;te<Ce;te++){let He=I[te],{object:Te,geometry:Ue,group:Ze}=He,lt=He.material;lt.allowOverride===!0&&K!==null&&(lt=K),Te.layers.test(ie.layers)&&Ja(Te,j,ie,Ue,lt,Ze)}}function Ja(I,j,ie,K,te,Ce){W!==null&&te.isNodeMaterial&&W.setObject(I,te),I.onBeforeRender(N,j,ie,K,te,Ce),I.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),te.onBeforeRender(N,j,ie,K,I,Ce),te.transparent===!0&&te.side===$n&&te.forceSinglePass===!1?(te.side=yn,te.needsUpdate=!0,N.renderBufferDirect(ie,j,K,te,I,Ce),te.side=es,te.needsUpdate=!0,N.renderBufferDirect(ie,j,K,te,I,Ce),te.side=$n):N.renderBufferDirect(ie,j,K,te,I,Ce),I.onAfterRender(N,j,ie,K,te,Ce)}function pd(I){let j=0;for(let ie of I)ie.texture!==null&&j++;return j}function Lr(I,j,ie){j.isScene!==!0&&(j=at);let K=Oe.get(I),te=R.state.lights,Ce=R.state.shadowsArray,He=te.state.version,Te=A.getParameters(I,te.state,Ce,j,ie,R.state.lightProbeGridArray),Ue=A.getProgramCacheKey(Te),Ze=K.programs;K.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?j.environment:null,K.fog=j.fog;let lt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;K.envMap=u.get(I.envMap||K.environment,lt),K.envMapRotation=K.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,Ze===void 0&&(I.addEventListener("dispose",nt),Ze=new Map,K.programs=Ze,K.programVariants=new Map);let xt=Ze.get(Ue);if(xt!==void 0){if(K.currentProgram===xt&&K.lightsStateVersion===He)return gd(I,Te),xt}else Te.uniforms=A.getUniforms(I),W!==null&&I.isNodeMaterial&&W.build(I,ie,Te),I.onBeforeCompile(Te,N),xt=A.acquireProgram(Te,Ue),Ze.set(Ue,xt),K.uniforms=Te.uniforms;let qe=K.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(qe.clippingPlanes=O.uniform),gd(I,Te),K.needsLights=P0(I),K.lightsStateVersion=He,K.needsLights&&(qe.ambientLightColor.value=te.state.ambient,qe.lightProbe.value=te.state.probe,qe.sunLights.value=te.state.sun,qe.sunLightShadows.value=te.state.sunShadow,qe.directionalLights.value=te.state.directional,qe.directionalLightShadows.value=te.state.directionalShadow,qe.spotLights.value=te.state.spot,qe.spotLightShadows.value=te.state.spotShadow,qe.rectAreaLights.value=te.state.rectArea,qe.ltc_1.value=te.state.rectAreaLTC1,qe.ltc_2.value=te.state.rectAreaLTC2,qe.pointLights.value=te.state.point,qe.pointLightShadows.value=te.state.pointShadow,qe.hemisphereLights.value=te.state.hemi,qe.sunShadowMatrix.value=te.state.sunShadowMatrix,qe.sunShadowCascade.value=te.state.sunShadowCascade,qe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,qe.spotLightMatrix.value=te.state.spotLightMatrix,qe.spotLightMap.value=te.state.spotLightMap,qe.pointShadowMatrix.value=te.state.pointShadowMatrix),K.numLightProbeGrids=pd(R.state.lightProbeGridArray),K.currentProgram=xt,K.uniformsList=null,xt}function C0(I,j,ie,K,te){let Ce=Oe.get(I),He=Ce.currentProgram.id+","+K+","+te,Te=Ce.programVariants.get(He);return Te===void 0?(Te=Lr(I,j,ie),Ce.programVariants.set(He,Te)):(Ce.currentProgram=Te,Ce.uniformsList=null,Ce.outputColorSpace=K,Ce.toneMapping=te),Te}function md(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=Tr.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function gd(I,j){let ie=Oe.get(I);ie.outputColorSpace=j.outputColorSpace,ie.batching=j.batching,ie.batchingColor=j.batchingColor,ie.instancing=j.instancing,ie.instancingColor=j.instancingColor,ie.instancingMorph=j.instancingMorph,ie.skinning=j.skinning,ie.morphTargets=j.morphTargets,ie.morphNormals=j.morphNormals,ie.morphColors=j.morphColors,ie.morphTargetsCount=j.morphTargetsCount,ie.numClippingPlanes=j.numClippingPlanes,ie.numIntersection=j.numClipIntersection,ie.vertexAlphas=j.vertexAlphas,ie.vertexTangents=j.vertexTangents,ie.toneMapping=j.toneMapping}function R0(I,j,ie,K,te){j.isScene!==!0&&(j=at),z.resetTextureUnits();let Ce=j.fog,He=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?j.environment:null,Te=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:yt.workingColorSpace,Ue=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ze=u.get(K.envMap||He,Ue),lt=K.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,xt=!!ie.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),qe=!!ie.morphAttributes.position,_t=!!ie.morphAttributes.normal,Vt=!!ie.morphAttributes.color,Pt=ci;K.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Pt=N.toneMapping);let Ct=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,ln=Ct!==void 0?Ct.length:0,Xe=Oe.get(K),pn=R.state.lights;if(pe===!0&&(ye===!0||I!==ne)){let Ft=I===ne&&K.id===Q;O.setState(K,I,Ft)}let Mt=!1,ls=!1;K.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==pn.state.version||te.isBatchedMesh&&Xe.batching===!1||!te.isBatchedMesh&&Xe.batching===!0||te.isBatchedMesh&&Xe.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Xe.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Xe.instancing===!1||!te.isInstancedMesh&&Xe.instancing===!0||te.isSkinnedMesh&&Xe.skinning===!1||!te.isSkinnedMesh&&Xe.skinning===!0||te.isInstancedMesh&&Xe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Xe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Xe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Xe.instancingMorph===!1&&te.morphTexture!==null||Xe.envMap!==Ze||K.fog===!0&&Xe.fog!==Ce||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==O.numPlanes||Xe.numIntersection!==O.numIntersection)||Xe.vertexAlphas!==lt||Xe.vertexTangents!==xt||Xe.morphTargets!==qe||Xe.morphNormals!==_t||Xe.morphColors!==Vt||Xe.morphTargetsCount!==ln||Xe.numLightProbeGrids!==pd(R.state.lightProbeGridArray)?Mt=!0:(Xe.outputColorSpace!==Te||Xe.toneMapping!==Pt)&&(ls=!0):(Mt=!0,Xe.__version=K.version);let cn=Xe.currentProgram;(Mt===!0||ls===!0)&&(cn=ls===!0?C0(K,j,te,Te,Pt):Lr(K,j,te),W&&K.isNodeMaterial&&W.onUpdateProgram(K,cn,Xe));let Ka=!1,Oi=!1,cs=!1,vt=cn.getUniforms(),nn=Xe.uniforms;if(be.useProgram(cn.program)&&(Ka=!0,Oi=!0,cs=!0),K.id!==Q&&(Q=K.id,Oi=!0),Ka||ne!==I){be.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),vt.setValue(D,"projectionMatrix",I.projectionMatrix),vt.setValue(D,"viewMatrix",I.matrixWorldInverse);let Jt=vt.map.cameraPosition;Jt!==void 0&&Jt.setValue(D,ge.setFromMatrixPosition(I.matrixWorld)),Je.logarithmicDepthBuffer&&vt.setValue(D,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&vt.setValue(D,"isOrthographic",I.isOrthographicCamera===!0),ne!==I&&(ne=I,Oi=!0,cs=!0)}if(Xe.needsLights&&(pn.state.sunShadowMap.length>0&&vt.setValue(D,"sunShadowMap",pn.state.sunShadowMap,z),pn.state.directionalShadowMap.length>0&&vt.setValue(D,"directionalShadowMap",pn.state.directionalShadowMap,z),pn.state.spotShadowMap.length>0&&vt.setValue(D,"spotShadowMap",pn.state.spotShadowMap,z),pn.state.pointShadowMap.length>0&&vt.setValue(D,"pointShadowMap",pn.state.pointShadowMap,z)),te.isSkinnedMesh){vt.setOptional(D,te,"bindMatrix"),vt.setOptional(D,te,"bindMatrixInverse");let Ft=te.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),vt.setValue(D,"boneTexture",Ft.boneTexture,z))}te.isBatchedMesh&&(vt.setOptional(D,te,"batchingTexture"),vt.setValue(D,"batchingTexture",te._matricesTexture,z),vt.setOptional(D,te,"batchingIdTexture"),vt.setValue(D,"batchingIdTexture",te._indirectTexture,z),vt.setOptional(D,te,"batchingColorTexture"),te._colorsTexture!==null&&vt.setValue(D,"batchingColorTexture",te._colorsTexture,z));let Wn=ie.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&V.update(te,ie,cn),(Oi||Xe.receiveShadow!==te.receiveShadow)&&(Xe.receiveShadow=te.receiveShadow,vt.setValue(D,"receiveShadow",te.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&j.environment!==null&&(nn.envMapIntensity.value=j.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=uM()),Oi){if(vt.setValue(D,"toneMappingExposure",N.toneMappingExposure),Xe.needsLights&&I0(nn,cs),Ce&&K.fog===!0&&U.refreshFogUniforms(nn,Ce),U.refreshMaterialUniforms(nn,K,Se,Ne,R.state.transmissionRenderTarget[I.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let Ft=E,Jt=0;for(let xi of R.state.lightProbeGridArray)xi.texture!==null&&(Ft.textures[Jt]=xi.texture,Ft.min[Jt]=xi.boundingBox.min,Ft.max[Jt]=xi.boundingBox.max,Ft.resolution[Jt]=xi.resolution,Jt++);for(let xi in Ft)Ft[xi].length=Jt;nn.probesSH.value=Ft.textures,nn.probesMin.value=Ft.min,nn.probesMax.value=Ft.max,nn.probesResolution.value=Ft.resolution}Tr.upload(D,md(Xe),nn,z)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Tr.upload(D,md(Xe),nn,z),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&vt.setValue(D,"center",te.center),vt.setValue(D,"modelViewMatrix",te.modelViewMatrix),vt.setValue(D,"normalMatrix",te.normalMatrix),vt.setValue(D,"modelMatrix",te.matrixWorld),K.uniformsGroups!==void 0){let Ft=K.uniformsGroups;for(let Jt=0,xi=Ft.length;Jt<xi;Jt++){let _d=Ft[Jt];de.update(_d,cn),de.bind(_d,cn)}}return cn}function I0(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.sunLights.needsUpdate=j,I.sunLightShadows.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function P0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(I,j,ie){let K=Oe.get(I);K.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Oe.get(I.texture).__webglTexture=j,Oe.get(I.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ie,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){let ie=Oe.get(I);ie.__webglFramebuffer=j,ie.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,ie=0){ue=I,X=j,Y=ie;let K=null,te=!1,Ce=!1;if(I){let Te=Oe.get(I);if(Te.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(D.FRAMEBUFFER,Te.__webglFramebuffer),ce.copy(I.viewport),Pe.copy(I.scissor),$e=I.scissorTest,be.viewport(ce),be.scissor(Pe),be.setScissorTest($e),Q=-1;return}else if(Te.__webglFramebuffer===void 0)z.setupRenderTarget(I);else if(Te.__hasExternalTextures)z.rebindTextures(I,Oe.get(I.texture).__webglTexture,Oe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let lt=I.depthTexture;if(Te.__boundDepthTexture!==lt){if(lt!==null&&Oe.has(lt)&&(I.width!==lt.image.width||I.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(I)}}let Ue=I.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ce=!0);let Ze=Oe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ze[j])?K=Ze[j][ie]:K=Ze[j],te=!0):I.samples>0&&z.useMultisampledRTT(I)===!1?K=Oe.get(I).__webglMultisampledFramebuffer:Array.isArray(Ze)?K=Ze[ie]:K=Ze,ce.copy(I.viewport),Pe.copy(I.scissor),$e=I.scissorTest}else ce.copy(Fe).multiplyScalar(Se).floor(),Pe.copy(Ie).multiplyScalar(Se).floor(),$e=We;if(ie!==0&&(K=Z),be.bindFramebuffer(D.FRAMEBUFFER,K)&&be.drawBuffers(I,K),be.viewport(ce),be.scissor(Pe),be.setScissorTest($e),te){let Te=Oe.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+j,Te.__webglTexture,ie)}else if(Ce){let Te=j;for(let Ue=0;Ue<I.textures.length;Ue++){let Ze=Oe.get(I.textures[Ue]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ue,Ze.__webglTexture,ie,Te)}}else if(I!==null&&ie!==0){let Te=Oe.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Te.__webglTexture,ie)}Q=-1};function xd(I){let j=Oe.get(I);return(j.__readFormat!==I.format||j.__readType!==I.type)&&(j.__readFormat=I.format,j.__readType=I.type,j.__formatReadable=Je.textureFormatReadable(I.format),j.__typeReadable=Je.textureTypeReadable(I.type)),j}this.readRenderTargetPixels=function(I,j,ie,K,te,Ce,He,Te=0){if(!(I&&I.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Oe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){be.bindFramebuffer(D.FRAMEBUFFER,Ue);try{let Ze=I.textures[Te],lt=Ze.format,xt=Ze.type;I.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te);let qe=xd(Ze);if(qe.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-K&&ie>=0&&ie<=I.height-te&&D.readPixels(j,ie,K,te,re.convert(lt),re.convert(xt),Ce)}finally{let Ze=ue!==null?Oe.get(ue).__webglFramebuffer:null;be.bindFramebuffer(D.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(I,j,ie,K,te,Ce,He,Te=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Oe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(j>=0&&j<=I.width-K&&ie>=0&&ie<=I.height-te){be.bindFramebuffer(D.FRAMEBUFFER,Ue);let Ze=I.textures[Te],lt=Ze.format,xt=Ze.type;I.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te);let qe=xd(Ze);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,_t),D.bufferData(D.PIXEL_PACK_BUFFER,Ce.byteLength,D.STREAM_READ),D.readPixels(j,ie,K,te,re.convert(lt),re.convert(xt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Vt=ue!==null?Oe.get(ue).__webglFramebuffer:null;be.bindFramebuffer(D.FRAMEBUFFER,Vt);let Pt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await mp(D,Pt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,_t),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ce),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(_t),D.deleteSync(Pt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,ie=0){let K=Math.pow(2,-ie),te=Math.floor(I.image.width*K),Ce=Math.floor(I.image.height*K),He=j!==null?j.x:0,Te=j!==null?j.y:0;z.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,ie,0,0,He,Te,te,Ce),be.unbindTexture()},this.copyTextureToTexture=function(I,j,ie=null,K=null,te=0,Ce=0){let He,Te,Ue,Ze,lt,xt,qe,_t,Vt,Pt=I.isCompressedTexture?I.mipmaps[Ce]:I.image;if(ie!==null)He=ie.max.x-ie.min.x,Te=ie.max.y-ie.min.y,Ue=ie.isBox3?ie.max.z-ie.min.z:1,Ze=ie.min.x,lt=ie.min.y,xt=ie.isBox3?ie.min.z:0;else{let vt=Math.pow(2,-te);He=Math.floor(Pt.width*vt),Te=Math.floor(Pt.height*vt),I.isDataArrayTexture?Ue=Pt.depth:I.isData3DTexture?Ue=Math.floor(Pt.depth*vt):Ue=1,Ze=0,lt=0,xt=0}K!==null?(qe=K.x,_t=K.y,Vt=K.z):(qe=0,_t=0,Vt=0);let Ct=re.convert(j.format),ln=re.convert(j.type),Xe;j.isData3DTexture?(z.setTexture3D(j,0),Xe=D.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(z.setTexture2DArray(j,0),Xe=D.TEXTURE_2D_ARRAY):(z.setTexture2D(j,0),Xe=D.TEXTURE_2D),be.activeTexture(D.TEXTURE0),be.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,j.flipY),be.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),be.pixelStorei(D.UNPACK_ALIGNMENT,j.unpackAlignment);let pn=be.getParameter(D.UNPACK_ROW_LENGTH),Mt=be.getParameter(D.UNPACK_IMAGE_HEIGHT),ls=be.getParameter(D.UNPACK_SKIP_PIXELS),cn=be.getParameter(D.UNPACK_SKIP_ROWS),Ka=be.getParameter(D.UNPACK_SKIP_IMAGES);be.pixelStorei(D.UNPACK_ROW_LENGTH,Pt.width),be.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pt.height),be.pixelStorei(D.UNPACK_SKIP_PIXELS,Ze),be.pixelStorei(D.UNPACK_SKIP_ROWS,lt),be.pixelStorei(D.UNPACK_SKIP_IMAGES,xt);let Oi=I.isDataArrayTexture||I.isData3DTexture,cs=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){let vt=Oe.get(I),nn=Oe.get(j),Wn=Oe.get(vt.__renderTarget),Ft=Oe.get(nn.__renderTarget);be.bindFramebuffer(D.READ_FRAMEBUFFER,Wn.__webglFramebuffer),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Jt=0;Jt<Ue;Jt++)Oi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.get(I).__webglTexture,te,xt+Jt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.get(j).__webglTexture,Ce,Vt+Jt)),D.blitFramebuffer(Ze,lt,Ze+He,lt+Te,qe,_t,qe+He,_t+Te,D.DEPTH_BUFFER_BIT,D.NEAREST);be.bindFramebuffer(D.READ_FRAMEBUFFER,null),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(te!==0||I.isRenderTargetTexture||Oe.has(I)){let vt=Oe.get(I),nn=Oe.get(j);be.bindFramebuffer(D.READ_FRAMEBUFFER,$),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,J);for(let Wn=0;Wn<Ue;Wn++)Oi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.__webglTexture,te,xt+Wn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vt.__webglTexture,te),cs?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nn.__webglTexture,Ce,Vt+Wn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,nn.__webglTexture,Ce),te!==0?D.blitFramebuffer(Ze,lt,Ze+He,lt+Te,qe,_t,qe+He,_t+Te,D.COLOR_BUFFER_BIT,D.NEAREST):cs?D.copyTexSubImage3D(Xe,Ce,qe,_t,Vt+Wn,Ze,lt,He,Te):D.copyTexSubImage2D(Xe,Ce,qe,_t,Ze,lt,He,Te);be.bindFramebuffer(D.READ_FRAMEBUFFER,null),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else cs?I.isDataTexture||I.isData3DTexture?D.texSubImage3D(Xe,Ce,qe,_t,Vt,He,Te,Ue,Ct,ln,Pt.data):j.isCompressedArrayTexture?D.compressedTexSubImage3D(Xe,Ce,qe,_t,Vt,He,Te,Ue,Ct,Pt.data):D.texSubImage3D(Xe,Ce,qe,_t,Vt,He,Te,Ue,Ct,ln,Pt):I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ce,qe,_t,He,Te,Ct,ln,Pt.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ce,qe,_t,Pt.width,Pt.height,Ct,Pt.data):D.texSubImage2D(D.TEXTURE_2D,Ce,qe,_t,He,Te,Ct,ln,Pt);be.pixelStorei(D.UNPACK_ROW_LENGTH,pn),be.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mt),be.pixelStorei(D.UNPACK_SKIP_PIXELS,ls),be.pixelStorei(D.UNPACK_SKIP_ROWS,cn),be.pixelStorei(D.UNPACK_SKIP_IMAGES,Ka),Ce===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&D.generateMipmap(Xe),be.unbindTexture()},this.initRenderTarget=function(I){Oe.get(I).__webglFramebuffer===void 0&&z.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?z.setTextureCube(I,0):I.isData3DTexture?z.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?z.setTexture2DArray(I,0):z.setTexture2D(I,0),be.unbindTexture()},this.resetState=function(){X=0,Y=0,ue=null,be.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var rm={type:"change"},Vu={type:"start"},om={type:"end"},bc=new ji,am=new mn,dM=Math.cos(70*Da.DEG2RAD),Yt=new q,An=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$u=1e-6,Mc=class extends Aa{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ki.ROTATE,MIDDLE:Ki.DOLLY,RIGHT:Ki.PAN},this.touches={ONE:Qi.ROTATE,TWO:Qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new Ln,this._lastTargetPosition=new q,this._quat=new Ln().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new br,this._sphericalDelta=new br,this._scale=1,this._panOffset=new q,this._rotateStart=new Me,this._rotateEnd=new Me,this._rotateDelta=new Me,this._panStart=new Me,this._panEnd=new Me,this._panDelta=new Me,this._dollyStart=new Me,this._dollyEnd=new Me,this._dollyDelta=new Me,this._dollyDirection=new q,this._mouse=new Me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pM.bind(this),this._onPointerDown=fM.bind(this),this._onPointerUp=mM.bind(this),this._onContextMenu=MM.bind(this),this._onMouseWheel=_M.bind(this),this._onKeyDown=yM.bind(this),this._onTouchStart=vM.bind(this),this._onTouchMove=bM.bind(this),this._onMouseDown=gM.bind(this),this._onMouseMove=xM.bind(this),this._interceptControlDown=SM.bind(this),this._interceptControlUp=EM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=St.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(rm),this.update(),this.state=St.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Yt.copy(t).sub(this.target),Yt.applyQuaternion(this._quat),this._spherical.setFromVector3(Yt),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=An:i>Math.PI&&(i-=An),s<-Math.PI?s+=An:s>Math.PI&&(s-=An),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Yt.setFromSpherical(this._spherical),Yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Yt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new q(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(bc.origin.copy(this.object.position),bc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bc.direction))<dM?this.object.lookAt(this.target):(am.setFromNormalAndCoplanarPoint(this.object.up,this.target),bc.intersectPlane(am,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$u||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$u||this._lastTargetPosition.distanceToSquared(this.target)>$u?(this.dispatchEvent(rm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?An/60*this.autoRotateSpeed*e:An/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Yt.setFromMatrixColumn(t,0),Yt.multiplyScalar(-e),this._panOffset.add(Yt)}_panUp(e,t){this.screenSpacePanning===!0?Yt.setFromMatrixColumn(t,1):(Yt.setFromMatrixColumn(t,0),Yt.crossVectors(this.object.up,Yt)),Yt.multiplyScalar(e),this._panOffset.add(Yt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Yt.copy(s).sub(this.target);let r=Yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(An*this._rotateDelta.x/t.clientHeight),this._rotateUp(An*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(An*this._rotateDelta.x/t.clientHeight),this._rotateUp(An*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function fM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function pM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function mM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(om),this.state=St.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function gM(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=St.DOLLY;break;case Ki.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=St.ROTATE}break;case Ki.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Vu)}function xM(n){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function _M(n){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(n.preventDefault(),this.dispatchEvent(Vu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(om))}function yM(n){this.enabled!==!1&&this._handleKeyDown(n)}function vM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Qi.ROTATE:if(this.enableRotate===!1){this.state=St.NONE;break}this._handleTouchStartRotate(n),this.state=St.TOUCH_ROTATE;break;case Qi.PAN:if(this.enablePan===!1){this.state=St.NONE;break}this._handleTouchStartPan(n),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case Qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=St.TOUCH_DOLLY_PAN;break;case Qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Vu)}function bM(n){switch(this._trackPointer(n),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=St.NONE}}function MM(n){this.enabled!==!1&&n.preventDefault()}function SM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function EM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Sc=class extends jt{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new Me(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this.rotation2D=e.rotation2D,this}},Cr=new q,lm=new At,cm=new At,hm=new q,um=new q,Ec=class{constructor(e={}){let t=this,i,s,r,a,o={objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.sortObjects=!0,this.getSize=function(){return{width:i,height:s}},this.render=function(_,v){_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),lm.copy(v.matrixWorldInverse),cm.multiplyMatrices(v.projectionMatrix,lm),d(_,_,v),this.sortObjects&&g(_)},this.setSize=function(_,v){i=_,s=v,r=i/2,a=s/2,l.style.width=_+"px",l.style.height=v+"px"};function c(_){_.isCSS2DObject&&(_.element.style.display="none");for(let v=0,x=_.children.length;v<x;v++)c(_.children[v])}function d(_,v,x){if(_.visible===!1){c(_);return}if(_.isCSS2DObject){Cr.setFromMatrixPosition(_.matrixWorld),Cr.applyMatrix4(cm);let m=Cr.z>=-1&&Cr.z<=1&&_.layers.test(x.layers)===!0,M=_.element;if(M.style.display=m===!0?"":"none",m===!0){_.onBeforeRender(t,v,x);let E=100*_.center.x,T=100*_.center.y;M.style.transformOrigin=`${E}% ${T}%`;let R=-_.rotation2D,y=Cr.x*r+r,S=-Cr.y*a+a;M.style.transform=`translate(${-E}%, ${-T}%) translate(${y}px, ${S}px) rotate(${R}rad)`,M.parentNode!==l&&l.appendChild(M),_.onAfterRender(t,v,x)}let w={distanceToCameraSquared:p(x,_)};o.objects.set(_,w)}for(let m=0,M=_.children.length;m<M;m++)d(_.children[m],v,x)}function p(_,v){return hm.setFromMatrixPosition(_.matrixWorld),um.setFromMatrixPosition(v.matrixWorld),hm.distanceToSquared(um)}function f(_){let v=[];return _.traverseVisible(function(x){x.isCSS2DObject&&v.push(x)}),v}function g(_){let v=f(_).sort(function(m,M){if(m.renderOrder!==M.renderOrder)return M.renderOrder-m.renderOrder;let w=o.objects.get(m).distanceToCameraSquared,E=o.objects.get(M).distanceToCameraSquared;return w-E}),x=v.length;for(let m=0,M=v.length;m<M;m++)v[m].element.style.zIndex=x-m}}};var Gu={on:!1,zona:"C",entorno:"IV",altura:10,sistema:"CONF-39-A",eje:60},Di={alto:[300,4e3],altura:[1,200]},fm={I:"I \xB7 borde del mar o de un lago",II:"II \xB7 terreno rural llano sin obst\xE1culos",III:"III \xB7 zona rural con algunos obst\xE1culos",IV:"IV \xB7 zona urbana, industrial o forestal",V:"V \xB7 centro de ciudad con edificios en altura"};function Ps(){let n=globalThis.AISLANTECH_VIENTO;if(!n||!n.SISTEMAS)throw new Error("Falta datos/persianas-viento.js");return n}function pm(n,e,t=Ps()){let i=t.CTE_PARAMS[e];if(!i)return 1;let s=i.k*Math.log(Math.max(n,i.Z)/i.L);return Math.max(s*(s+7*i.k),1)}var AM=(n,e,t,i=Ps())=>.5*1.25*n*n*pm(e,t,i)*i.CP_PERSIANA;function TM(n,e=Ps()){for(let[t,i]of e.CLASES)if(n>=i)return t;return null}function wM(n,e,t){let i=n.viento,s=Object.keys(i).map(Number).sort((d,p)=>d-p),r=d=>i[d][t]||0;if(s.length===1)return{ancho:r(s[0]),fuera:e>s[0]};let a=s[0],o=s[s.length-1],l=r(a),c=r(o);return e<=a?{ancho:l,fuera:!1}:e>o?{ancho:null,fuera:!0}:{ancho:l+(c-l)*(e-a)/(o-a),fuera:!1}}var Ac=(n,e,t)=>Math.sqrt(t*t+e*n);function mm(n,e=Ps()){let t=e.SISTEMAS[n];return t?{nombre:n,alto:t.cobertura,espesor:t.k*Math.PI/4,k:t.k}:null}var Ls=n=>Number.isFinite(n)&&n>=Di.alto[0]&&n<=Di.alto[1];function dm(n,e,t,i,s,r,a,o){let l=Ac(s,n.k,t),c={sistema:e,eje:t,ancho:i,alto:s,D:l,camara:r,cabe:l<=r};if(a.on){let d=o.VB_ZONA[a.zona],p=AM(d,a.altura,a.entorno,o),f=TM(p,o),g=f||"V2",{ancho:_,fuera:v}=wM(n,s,g);c.viento={zona:a.zona,vb:d,entorno:a.entorno,altura:a.altura,ce:pm(a.altura,a.entorno,o),pa:p,clase:f,claseCalc:g,anchoMax:_,fuera:v,panos:v?null:Math.ceil(i/_)}}return c.estado=c.cabe?c.viento?c.viento.fuera?"consultar":c.viento.panos>1?"panos":"ok":"ok":"no-cabe",c}function gm({ancho:n,alto:e},t,i,s=Ps()){let r=s.SISTEMAS[i.sistema];if(!r||!Ls(e)||!(n>0)||!(t>0))return null;let a=dm(r,i.sistema,i.eje,n,e,t,i,s);if(a.estado!=="ok")for(let o of[i.eje,...s.EJES.filter(l=>l!==i.eje)]){let l=Object.entries(s.SISTEMAS).map(([c,d])=>dm(d,c,o,n,e,t,i,s)).filter(c=>c.estado==="ok");if(l.length){l.sort((c,d)=>c.D-d.D||c.sistema.localeCompare(d.sistema)),a.alternativa={sistema:l[0].sistema,eje:o,D:l[0].D};break}}return a}var xm={on:!0,alto:1200,cierre:.5};function Tc(n){let e=mm(n.sistema)||{nombre:"lama",alto:39,espesor:10*Math.PI/4,k:10},t=n.eje||60;return{D:Ac(n.alto*(1-n.cierre),e.k,t),Dmax:Ac(n.alto,e.k,t),lama:e}}var CM="#1976d2",RM="#eb6834",IM="#d32f2f",Hu="#333",wc="#666",PM="#e6e8eb",di=(n,e=1)=>n.toLocaleString("es-ES",{minimumFractionDigits:e,maximumFractionDigits:e}),Ns=[[.87,.93,.99],[.62,.78,.97],[.32,.61,.93],[.14,.44,.8],[.06,.29,.59],[.04,.2,.43]];function ju(n){let e=Math.min(1,Math.max(0,n))*(Ns.length-1),t=Math.min(Ns.length-2,Math.floor(e)),i=e-t;return Ns[t].map((s,r)=>s+(Ns[t+1][r]-s)*i)}var Wu=n=>`rgb(${n.map(e=>Math.round(e*255)).join(",")})`,_m=`linear-gradient(90deg,${Ns.map(Wu).join(",")})`;function za(n,e,t){let i=n.u[e],s=n.X.length,r=[];for(let a=0;a<=n.nz;a++){let o=0;for(let l=0;l<s;l++)o=Math.max(o,-i[2*(a*s+l)+t]);r.push(o)}return r}var LM=n=>{let e=10**Math.floor(Math.log10(n)),t=n/e;return(t<=1?1:t<=2?2:t<=2.5?2.5:t<=5?5:10)*e};function qu(n,e){let t=Math.max(280,n.clientWidth||520),i=232,s=40,r=14,a=16,o=46,l=[e.sin&&{n:e.nombreSin,v:e.sin,c:RM},{n:e.nombreCon,v:e.con,c:CM}].filter(Boolean),c=Math.max(e.lim,...l.flatMap(T=>T.v))*1.12,d=LM(c/4),p=Math.ceil(c/d)*d,f=d<1?d<.1?2:1:d%1?1:0,g=T=>s+(t-s-r)*T/e.luz,_=T=>a+(i-a-o)*T/p,v=T=>e.luz*T/(e.con.length-1),x="";for(let T=0;T<=p+1e-9;T+=d)x+=`<line x1="${s}" x2="${t-r}" y1="${_(T)}" y2="${_(T)}" stroke="${PM}"/><text x="${s-6}" y="${_(T)+4}" text-anchor="end">${di(T,f)}</text>`;let m=e.luz>2200?1e3:500;for(let T=0;T<=e.luz;T+=m)x+=`<text x="${g(T)}" y="${i-o+16}" text-anchor="middle">${di(T,0)}</text>`;for(let T of e.marcas)x+=T.tipo==="cartela"?`<rect x="${g(T.z)-5}" y="${a-9}" width="10" height="9" fill="${Hu}"/>`:`<path d="M${g(T.z)} ${a-9}v9" stroke="${Hu}" stroke-width="3"/>`;for(let T of l){let R=T.v.map((y,S)=>`${g(v(S)).toFixed(1)},${_(y).toFixed(1)}`);x+=`<polygon points="${s},${_(0)} ${R.join(" ")} ${t-r},${_(0)}" fill="${T.c}" opacity=".1"/><polyline points="${R.join(" ")}" fill="none" stroke="${T.c}" stroke-width="2" stroke-linejoin="round"/>`}x+=`<line x1="${s}" x2="${t-r}" y1="${_(e.lim)}" y2="${_(e.lim)}" stroke="${wc}" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${t-r}" y="${_(e.lim)+14}" text-anchor="end" class="gl-lim">Admisible ${di(e.lim)} mm</text>`,x+=`<text x="${(s+t-r)/2}" y="${i-o+34}" text-anchor="middle">Posici\xF3n a lo largo del caj\xF3n (mm)</text><g class="gl-cruz" visibility="hidden"><line y1="${a}" y2="${i-o}" stroke="${wc}"/>${l.map(T=>`<circle r="4.5" fill="${T.c}" stroke="#fff" stroke-width="2"/>`).join("")}</g>`,n.innerHTML=`<h3>${e.titulo}</h3><div class="gl-ley">${l.map(T=>`<span><i style="background:${T.c}"></i>${T.n}: <b>${di(Math.max(...T.v))} mm</b></span>`).join("")}${e.leyenda||""}</div><svg viewBox="0 0 ${t} ${i}" width="100%" role="img" aria-label="${e.titulo}">${x}</svg>`;let M=n.querySelector("svg"),w=M.querySelector(".gl-cruz"),E=e.tip;M.addEventListener("pointermove",T=>{let R=M.getBoundingClientRect(),y=Math.min(e.con.length-1,Math.max(0,Math.round(((T.clientX-R.left)*t/R.width-s)/(t-s-r)*(e.con.length-1))));w.setAttribute("visibility","visible"),w.querySelector("line").setAttribute("x1",g(v(y))),w.querySelector("line").setAttribute("x2",g(v(y))),w.querySelectorAll("circle").forEach((S,L)=>{S.setAttribute("cx",g(v(y))),S.setAttribute("cy",_(l[L].v[y]))}),E.textContent=`A ${di(v(y),0)} mm \xB7 `+l.map(S=>`${S.n}: ${di(S.v[y],2)} mm`).join(" \xB7 "),E.style.display="block",E.style.left=Math.min(T.clientX+14,innerWidth-260)+"px",E.style.top=T.clientY+14+"px"}),M.addEventListener("pointerleave",()=>{w.setAttribute("visibility","hidden"),E.style.display="none"})}function ym(n,e){n.innerHTML="<h3>Cu\xE1nto se aprovecha cada l\xEDmite</h3>"+e.map(t=>{let i=t.valor/t.max*100,s=i>100.05;return`<div class="uso" title="${di(t.valor,t.d)} de ${di(t.max,t.d)} ${t.unidad}"><span>${t.nombre}</span><div class="uso-p"><i style="width:${Math.min(100,Math.max(i,.6))}%;${s?`background:${IM}`:""}"></i></div><b>${s?"\u2718 ":""}${di(i,0)} %</b></div>`}).join("")}function Xu(n,e,t,i){let s=n.clientWidth;if(!s)return;let r=Math.round(s*.92),a=window.devicePixelRatio||1,o=T=>Math.hypot(t[3*T],t[3*T+1]),l=0;for(let T of e.celdas)for(let R of T.n)l=Math.max(l,o(R));let c=[1,2,5,10,20,50,100,200].filter(T=>T*l<=34).pop()||1;n.style.height=r+"px",n.width=s*a,n.height=r*a;let d=n.getContext("2d");d.scale(a,a);let p=e.x0||0,f=Math.min((s-24)/(p+e.P+e.e+50),(r-92)/(e.H+44)),g=(s-f*(p+e.P+e.e+40))/2+f*(40+p),_=T=>g+f*T,v=T=>34+f*(e.H+6-T),x=(T,R)=>{d.beginPath(),T.forEach((y,S)=>d[S?"lineTo":"moveTo"](_(e.X[y]+R*t[3*y]),v(e.Y[y]+R*t[3*y+1]))),d.closePath(),d.fill(),d.stroke()};d.lineWidth=.7,d.fillStyle=d.strokeStyle="#e3e5e8";for(let T of e.celdas)x(T.n,0);for(let T of e.celdas)d.fillStyle=d.strokeStyle=T.c===1?"#b07a2a":T.c===2?"#1d1d1d":Wu(ju(l?T.n.reduce((R,y)=>R+o(y),0)/4/l:0)),x(T.n,c);d.fillStyle=Hu,d.font='600 13px "Open Sans",sans-serif',d.fillText(i,10,19),d.textAlign="right",d.font='12px "Open Sans",sans-serif',d.fillStyle=wc,d.fillText(`dibujada \xD7${c}`,s-10,19);let m=Math.min(160,s-150),M=(s-m)/2,w=r-30,E=d.createLinearGradient(M,0,M+m,0);Ns.forEach((T,R)=>E.addColorStop(R/(Ns.length-1),Wu(T))),d.fillStyle=E,d.fillRect(M,w,m,8),d.fillStyle=wc,d.fillText("0",M-6,w+9),d.textAlign="left",d.fillText(`${di(l,l<1?2:1)} mm`,M+m+6,w+9),d.textAlign="left",d.fillText("\u2190 vivienda",10,r-8),d.textAlign="right",d.fillText("calle \u2192",s-10,r-8)}var Re={WebGLRenderer:_c,Scene:Jr,PerspectiveCamera:gn,HemisphereLight:va,DirectionalLight:Sa,Group:Ai,MeshStandardMaterial:xa,MeshBasicMaterial:mr,LineBasicMaterial:gr,DoubleSide:$n,Raycaster:Ea,Vector2:Me,Vector3:q,Shape:Ss,Path:Ms,ExtrudeGeometry:pa,ShapeGeometry:ga,Mesh:kn,LineSegments:ea,EdgesGeometry:aa,BoxGeometry:Xi,BufferGeometry:_n,Line:bs,LineLoop:ta,Box3:oi,MathUtils:Da,Plane:mn,Color:ft,CylinderGeometry:xr,ConeGeometry:ra,BufferAttribute:zn},Yu={EPS:{color:15001578,roughness:.92,metalness:0},OSB:{color:13214247,roughness:.8,metalness:0},ACERO:{color:11121597,roughness:.35,metalness:.6},ACUSTICA:{color:6111287,roughness:.7,metalness:0},NEOPOR:{color:10988980,roughness:.95,metalness:0},PYL:{color:16777215,roughness:.95,metalness:0,transparent:!0,opacity:.55},MURO:{color:11902854,roughness:1,metalness:0,transparent:!0,opacity:.3,depthWrite:!1},FORJADO:{color:10133670,roughness:1,metalness:0,transparent:!0,opacity:.28,depthWrite:!1},MARCO:{color:5988712,roughness:.5,metalness:.2},VIDRIO:{color:10474479,roughness:.05,metalness:0,transparent:!0,opacity:.28,depthWrite:!1},LAMA:{color:14014941,roughness:.5,metalness:.25},LAMA_KO:{color:15037299,roughness:.5,metalness:.1},CARTELA:{color:14246443,roughness:.45,metalness:.35},CINTA:{color:1668818,roughness:.4,metalness:.4},TACO:{color:8226189,roughness:.95,metalness:0,transparent:!0,opacity:.22,depthWrite:!1},GUIA:{color:9080983,roughness:.4,metalness:.5},MADERA:{color:13209422,roughness:.8,metalness:0},TAPA:{color:5093036,roughness:.8,metalness:0,transparent:!0,opacity:.45,depthWrite:!1}},NM={EPS:"EPS",OSB:"Tablero OSB",ACERO:"Acero galvanizado 0,5 mm",ACUSTICA:"L\xE1mina ac\xFAstica de alta densidad",NEOPOR:"EPS grafitado (recrecido)",PYL:"Placa de yeso laminado (obra, solo c\xE1lculo)",MURO:"Muro (referencia, solo 3D)",FORJADO:"Forjado (referencia, solo 3D)",MARCO:"Carpinter\xEDa",VIDRIO:"Vidrio",LAMA:"Persiana",LAMA_KO:"Persiana",GUIA:"Gu\xEDa",MADERA:"Madera",TAPA:"Tapa de registro"},Cc={e:15,canto:40};function vm(n,e){let{cx:t,cy:i,r:s}=n.rollo,{P:r,L:a,H:o}=n,l=o+(n.rec&&n.rec.sup||0),c=Math.min(o-Cc.canto,i+s-2),d=Math.asin(Math.max(0,Math.min(1,(c-i)/s))),p=[[e,0],[a,0]];for(let f=0;f<=40;f++){let g=Math.PI+(d-Math.PI)*f/40;p.push([t+s*Math.cos(g),i+s*Math.sin(g)])}return{yb:c,pts:[...p,[r-1,c],...l>o?[[r-1,l],[e,l]]:[[r-1,o-1],[r-26,o-1],[r-26,o],[e,o]]]}}var DM=(n,e)=>bm(n.map(([t,i])=>[-i,t]),-e).map(([t,i])=>[i,-t]);function bm(n,e){let t=[];return n.forEach((i,s)=>{let r=n[(s+1)%n.length],a=i[0]>=e,o=r[0]>=e;a&&t.push(i),a!==o&&t.push([e,i[1]+(r[1]-i[1])*(e-i[0])/(r[0]-i[0])])}),t}var Rc=class{constructor(e,t){this.el=e,this.tip=t,this.renderer=new Re.WebGLRenderer({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setClearColor(16251130),this.renderer.localClippingEnabled=!0,this.plano=new Re.Plane(new Re.Vector3(0,0,1),0),e.appendChild(this.renderer.domElement),this.etq=new Ec,this.etq.domElement.className="etiquetas3d",e.appendChild(this.etq.domElement),this.scene=new Re.Scene,this.camera=new Re.PerspectiveCamera(32,1,1,1e5),this.controls=new Mc(this.camera,this.etq.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.scene.add(new Re.HemisphereLight(16777215,9080726,1.6));let i=new Re.DirectionalLight(16777215,1.6);i.position.set(-1500,2500,1800),this.scene.add(i);let s=new Re.DirectionalLight(16777215,.5);s.position.set(1500,800,-2e3),this.scene.add(s),this.grupo=new Re.Group,this.scene.add(this.grupo),this.mats=Object.fromEntries(Object.entries(Yu).map(([a,o])=>[a,new Re.MeshStandardMaterial({...o,side:Re.DoubleSide,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})])),this.matArista=new Re.LineBasicMaterial({color:4079166,transparent:!0,opacity:.55}),this.matCorteBorde=new Re.LineBasicMaterial({color:1118481}),this.matsCorte=Object.fromEntries(Object.entries(Yu).map(([a,o])=>[a,new Re.MeshBasicMaterial({color:new Re.Color(o.color).multiplyScalar(a==="EPS"||a==="NEOPOR"?.86:.9),side:Re.DoubleSide,transparent:!!o.transparent,opacity:o.opacity??1})])),this.matCota=new Re.LineBasicMaterial({color:1668818}),this.ray=new Re.Raycaster,this.ptr=new Re.Vector2,this.etq.domElement.addEventListener("pointermove",a=>this.hover(a)),this.etq.domElement.addEventListener("pointerleave",()=>{this.tip&&(this.tip.style.display="none")}),new ResizeObserver(()=>this.redimensionar()).observe(e),this.redimensionar();let r=a=>{this.animar(a),this.controls.update(),this.renderer.render(this.scene,this.camera),this.etq.render(this.scene,this.camera),this._raf=requestAnimationFrame(r)};r(0)}redimensionar(){let e=this.el.clientWidth,t=this.el.clientHeight||400;this.renderer.setSize(e,t),this.etq.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}limpiar(){this.sim=null,this.grupo.traverse(e=>{e.geometry&&e.geometry.dispose(),e.element&&e.element.remove()}),this.grupo.clear()}extruir(e,t,i,s,r,a){let o=a?e:rn(e,.6),l=new Re.Shape(o.map(([p,f])=>new Re.Vector2(p,f))),c=new Re.ExtrudeGeometry(l,{depth:i-t,bevelEnabled:!1,curveSegments:1});c.translate(0,0,t);let d=new Re.Mesh(c,this.mats[s]);if(d.userData={info:r,mat:s,cajon:!0},this.grupo.add(d),!["MURO","FORJADO","PYL","TACO"].includes(s)){let p=new Re.LineSegments(new Re.EdgesGeometry(c,25),this.matArista);p.userData={arista:d},this.grupo.add(p)}return d}caraCorte(e,t,i,s,r=[],a){let o=(a?e:rn(e,.4)).map(([f,g])=>new Re.Vector2(f,g)),l=new Re.Shape(o),c=new Re.ShapeGeometry(l);c.translate(0,0,t);let d=new Re.Mesh(c,this.matsCorte[i]);d.userData={info:"Secci\xF3n \xB7 "+s,mat:i},this.grupo.add(d);let p=new Re.BufferGeometry().setFromPoints(o.map(f=>new Re.Vector3(f.x,f.y,t-.2)));this.grupo.add(new Re.LineLoop(p,this.matCorteBorde));for(let f of r){let g=new Re.BufferGeometry().setFromPoints(rn(f,.4).map(([_,v])=>new Re.Vector3(_,v,t-.2)));this.grupo.add(new Re.LineLoop(g,this.matCorteBorde))}}caja(e,t,i,s,r,a,o,l){let c=new Re.BoxGeometry(s-e,r-t,a-i);c.translate((e+s)/2,(t+r)/2,(i+a)/2);let d=new Re.Mesh(c,this.mats[o]);return d.userData={info:l,mat:o,cajon:o==="PYL"},this.grupo.add(d),d}etiqueta(e,t,i,s,r=""){let a=document.createElement("div");a.className="etq3d "+r,a.textContent=e;let o=new Sc(a);return o.position.set(t,i,s),this.grupo.add(o),o}cota(e,t,i,s=[0,0,0]){let r=new Re.BufferGeometry().setFromPoints([new Re.Vector3(...e),new Re.Vector3(...t)]);this.grupo.add(new Re.Line(r,this.matCota));for(let o of[e,t]){let l=new Re.BufferGeometry().setFromPoints([new Re.Vector3(o[0]-12,o[1],o[2]),new Re.Vector3(o[0]+12,o[1],o[2])]);this.grupo.add(new Re.Line(l,this.matCota))}let a=e.map((o,l)=>(o+t[l])/2+s[l]);this.etiqueta(i,...a,"cota")}construir(e,t,i){this.limpiar();let s=t.ancho+t.apoyoIzq+t.apoyoDer,r=t.testero,a=-s/2,o=s/2,l=!!i.corte,c=l?Math.min(o-r-1,Math.max(a+r+1,a+s*i.posCorte)):a-1;this.plano.constant=-c,this.zc=l?c:-1/0;let d=l?[this.plano]:[];for(let X of[...Object.values(this.mats),this.matArista])X.clippingPlanes=d,X.needsUpdate=!0;this.mats.PYL.opacity=i.fijaciones?.2:Yu.PYL.opacity,this.mats.NEOPOR.transparent=!!i.fijaciones,this.mats.NEOPOR.opacity=i.fijaciones?.3:1,this.mats.NEOPOR.depthWrite=!i.fijaciones;let p=i.fijaciones,f=X=>a+r/2+X,g=p?p.cartelas.map(X=>[f(X)-70,f(X)+70]):[],_=p?vm(e,p.tapa):null;for(let X of e.piezas){let Y=so.includes(X.id),ue=Y?a+r:a,Q=Y?o-r:o,ne=`${X.nombre} \xB7 ${NM[X.material]}`,ce=rn(X.contorno,.6),Pe=ce.map(Ie=>Ie[0]),$e=ce.map(Ie=>Ie[1]),se=Math.min(...Pe),Ee=Math.max(...Pe),we=Math.min(...$e),Ne=Math.max(...$e),Se=X.recrecido&&X.recrecido!=="sup",ke=g.length&&!Se&&se<e.L-1,ht=g.length&&!Se&&Ee>e.L+15&&Ne>_.yb&&X.material!=="ACERO",Fe=(Ie,We,ae,ve)=>{this.extruir(Ie,We,ae,X.material,ne,ve).userData.sim=!0};if(!ke&&!ht)Fe(X.contorno,ue,Q);else{let Ie=ke?Ee>e.L+15?bm(ce,e.L):null:ce,We=ht&&!ke&&we<_.yb-1?DM(ce,_.yb):ke||ht?null:ce,ae=Cc.e,ve=[],pe=ue;for(let[ye,me]of g)ve.push([X.contorno,pe,ye,!1],[We,ye,ye+ae,!0],[Ie,ye+ae,me-ae,!0],[We,me-ae,me,!0]),pe=me;ve.push([X.contorno,pe,Q,!1]);for(let[ye,me,ge,Be]of ve)!ye||ge<=me||(Fe(ye,me,ge,Be),l&&c>=me&&c<ge&&this.caraCorte(ye,c,X.material,X.nombre,Be?[]:X.islas,Be));continue}l&&this.caraCorte(X.contorno,c,X.material,X.nombre,X.islas)}let{lado:v,e:x}=sn,m=e.P,M=`\xC1ngulo de refuerzo ${v} \xD7 ${v} \xB7 Acero galvanizado ${x} mm (arista vertical)`;this.caja(m,0,a,m+x,e.H,a+v,"ACERO",M),this.caja(m-v,0,a-x,m+x,e.H,a,"ACERO",M),this.caja(m,0,o-v,m+x,e.H,o,"ACERO",M),this.caja(m-v,0,o,m+x,e.H,o+x,"ACERO",M),this.extruir(e.testero,a,a+r,"OSB",`Testero izquierdo \xB7 OSB ${r} mm`),this.extruir(e.testero,o-r,o,"OSB",`Testero derecho \xB7 OSB ${r} mm`),this.apoyos(e,t,a,o,r,l?c:null,!!i.tapa);let w=e.envolvente||{x0:0,x1:e.P,y1:e.H},E=w.y1,T=i.placa,R=T?T.espesorTotal:0;if(T)for(let X=0;X<T.capas;X++)this.caja(w.x0-(X+1)*T.espesor,0,a,w.x0-X*T.espesor,E,o,"PYL",`Placa de yeso ${X+1}/${T.capas}: ${T.espesor} mm ${T.tipo==="acustica"?"ac\xFAstica alta densidad":"est\xE1ndar"} (obra, solo c\xE1lculo)`);this.tPyl=R-w.x0;let y=i.obra||{},S=!!i.muro,L=y.muro>0?y.muro:300,N=y.holgura>=0?y.holgura:20,G=y.canto>0?y.canto:250,W=E+N;if(S){let X=i.ventana,Y=X&&X.on?X.alto:320,ue=220,Q=-this.tPyl||0,ne=Q+L,ce=`Muro ${L} mm`;this.caja(Q,-Y,a-ue,ne,0,a+t.apoyoIzq,"MURO",`Jamba izquierda \xB7 ${ce}`),this.caja(Q,-Y,o-t.apoyoDer,ne,0,o+ue,"MURO",`Jamba derecha \xB7 ${ce}`),this.caja(Q,0,a-ue,ne,W,a,"MURO",`${ce} \xB7 lateral izquierdo`),this.caja(Q,0,o,ne,W,o+ue,"MURO",`${ce} \xB7 lateral derecho`),this.caja(Q-350,W,a-ue,ne,W+G,o+ue,"FORJADO",`Forjado \xB7 canto ${G} mm, a ${N} mm sobre el caj\xF3n`),X&&X.on&&this.caja(Q,-Y-150,a-ue,ne,-Y,o+ue,"MURO",`Antepecho \xB7 ${ce}`)}p&&this.fijaciones(e,p,f,W,l?c:null,L-this.tPyl),this.infoVentana=i.ventana&&i.ventana.on?this.ventana(e,t,i.ventana,a,o,r):null;let Z=w.x0-30,$=(S?W+G:E)+45;this.cota([Z,$,a+t.apoyoIzq],[Z,$,o-t.apoyoDer],`Hueco ${t.ancho}`),this.cota([Z,$+70,a],[Z,$+70,o],`Longitud ${s}`),t.apoyoIzq>0&&this.cota([Z,$,a],[Z,$,a+t.apoyoIzq],`Apoyo izq. ${t.apoyoIzq}`,[0,28,0]),t.apoyoDer>0&&this.cota([Z,$,o-t.apoyoDer],[Z,$,o],`Apoyo der. ${t.apoyoDer}`,[0,28,0]);let J=l?(c+o)/2:0;this.etiqueta("INTERIOR",w.x0-40,E/2,J,"lado int"),this.etiqueta("EXTERIOR",w.x1+40,E/2,J,"lado ext"),l&&this.etiqueta(`Secci\xF3n \xB7 \xD8 c\xE1mara ${e.rollo.D} mm`,e.rollo.cx,e.rollo.cy,c-1,"diam"),this.lt=s,this.sec=e,(!this._encuadrado||i.reencuadrar)&&(this.encuadrar(),this._encuadrado=!0)}fijaciones(e,t,i,s,r,a){let o=e.L,l=e.H+(e.rec&&e.rec.sup||0),c=t.espesor,d=55-c,p=t.tapa,f=Math.max(0,s-l-20),g=s,_=`Cartela \xB7 acero ${c} mm con doble pliegue`,v=(...E)=>{let T=this.caja(...E);return T.userData.fija=!0,T};for(let E of t.cartelas){let T=i(E),R=[[o-c,f,T-55,o,g,T+55,"CARTELA",_],[p,f,T-55,o-c,g,T-d,"CARTELA",_],[p,f,T+d,o-c,g,T+55,"CARTELA",_],[p,g-2*c,T-d,o-c,g,T+d,"CARTELA",`${_} \xB7 contra el forjado`],[p,f,T-d,o-c,f+2*c,T+d,"CARTELA",`${_} \xB7 a la carpinter\xEDa`],[p,f+2*c,T-d,o-c,g-2*c,T+d,"TACO","Taco en T de EPS grafitado \xB7 relleno"],[0,0,T-70,p,l,T+70,"TACO",`Taco en T de EPS grafitado \xB7 cabeza de ${p} mm`]];for(let L of R)v(...L),r!==null&&r>L[2]&&r<L[5]&&this.caraCorte([[L[0],L[1]],[L[3],L[1]],[L[3],L[4]],[L[0],L[4]]],r,L[6],L[7],[],!0);let y="Escuadra de OSB 15 mm, atornillada a la cartela \xB7 su brazo va calzado contra el forjado",S=vm(e,p).pts;for(let L of[T-70,T+55])this.extruir(S,L,L+Cc.e,"OSB",y,!0).userData.fija=!0,r!==null&&r>L&&r<L+Cc.e&&this.caraCorte(S,r,"OSB",y,[],!0);for(let L of[-1,1]){let N=new Re.CylinderGeometry(5,5,125,16),G=new Re.CylinderGeometry(9.5,9.5,8,6),W=(o+c+p)/2-c,Z=T+L*35;N.translate(W,g+41,Z),G.translate(W,g-2*c-5,Z);for(let $ of[N,G]){let J=new Re.Mesh($,this.mats.ACERO);J.userData={info:"Anclaje M10 al forjado",mat:"ACERO",fija:!0},this.grupo.add(J)}}}let x="Cinta met\xE1lica de la T al forjado \xB7 sujeta el peso",m=e.P,M=a-m>=30,w=(E,T,R,y)=>{let S=new Re.CylinderGeometry(6,6,4,6);y&&S.rotateZ(Math.PI/2),S.translate(E,T,R);let L=new Re.Mesh(S,this.mats.ACERO);L.userData={info:"Fijaci\xF3n de la cinta al forjado",mat:"ACERO",fija:!0},this.grupo.add(L)};for(let E of t.cintas){let T=i(E),R=T-12,y=T+12;v(-1.5,-1.5,R,24,0,y,"CINTA",x),v(-1.5,0,R,0,s,y,"CINTA",x),v(-55,s-1.5,R,0,s,y,"CINTA",x),w(-32,s-3.5,T)}for(let E of t.cintasExt||[]){let T=i(E),R=T-12,y=T+12,S=Math.min(55,a-m);v(m-24,-1.5,R,m+1.5,0,y,"CINTA",x),v(m,0,R,m+1.5,s,y,"CINTA",x),M?(v(m,s-1.5,R,m+S,s,y,"CINTA",x),w(m+S-15,s-3.5,T)):(v(Math.min(m,a),s-1.5,R,Math.max(m,a)+1.5,s,y,"CINTA",x),v(a,s,R,a+1.5,s+70,y,"CINTA",x),w(a+3.5,s+45,T,!0))}}simular(e){if(this.sim){for(let R of this.sim.propios)this.grupo.remove(R),R.geometry.dispose();this.sim=null}for(let R of this.grupo.children){let y=R.userData.arista?R.userData.arista.userData:R.userData;y.oculto&&(R.visible=!0,R.userData.arista||(y.quitar=!0))}for(let R of this.grupo.children)R.userData.quitar&&(delete R.userData.quitar,delete R.userData.oculto);if(!e)return null;for(let R of this.grupo.children){let y=R.userData.arista?R.userData.arista.userData:R.userData;(y.sim||["PYL","MARCO","VIDRIO","LAMA","LAMA_KO","GUIA","TACO","TAPA"].includes(y.mat)||y.mat==="ACERO"&&!y.fija||e.sin&&y.fija&&/cinta/i.test(y.info)===(e.caso==="peso"))&&(R.visible=!1,R.userData.arista||(y.oculto=!0))}let t=e.campo,i=t.X.length,s=t.u[e.sin?e.caso+"Sin":e.caso],r=new Float32Array(3*i*(t.nz+1)),a=new Float32Array(r.length),o=[],l=-this.lt/2+e.testero/2,c=0;for(let R=0;R<i*(t.nz+1);R++)c=Math.max(c,Math.hypot(s[2*R],s[2*R+1]));for(let R=0;R<=t.nz;R++)for(let y=0;y<i;y++){let S=R*i+y,L=new Re.Color().setRGB(...ju(c?Math.hypot(s[2*S],s[2*S+1])/c:0),"srgb");r.set([t.X[y],t.Y[y],l+t.luz*R/t.nz],3*S),a.set([L.r,L.g,L.b],3*S)}for(let R=0;R<t.nz;R++)for(let[y,S]of t.seg){let L=R*i+y,N=R*i+S;o.push(L,N,N+i,L,N+i,L+i)}let d=new Re.BufferGeometry;d.setAttribute("position",new Re.BufferAttribute(r.slice(),3)),d.setAttribute("color",new Re.BufferAttribute(a,3)),d.setIndex(o),this.matSim||(this.matSim=new Re.MeshStandardMaterial({vertexColors:!0,roughness:.75,metalness:0,side:Re.DoubleSide,flatShading:!0}));let p=new Re.Mesh(d,this.matSim);p.userData={info:"Caj\xF3n deformado",mat:"EPS"},p.frustumCulled=!1;let f=[],g=new Re.CylinderGeometry(3.5,3.5,60,10),_=new Re.ConeGeometry(10,24,14);g.translate(0,54,0),_.translate(0,12,0);let v=this.matFlecha||(this.matFlecha=new Re.MeshStandardMaterial({color:4079166,roughness:.6})),x=this.sec.envolvente,m=x?x.x1:this.sec.P,M=x?x.y1:this.sec.H,w=Math.max(3,Math.round(t.luz/450));for(let R=0;R<w;R++)for(let y of e.caso==="viento"?[.25,.75]:[0])for(let S of[g,_]){let L=new Re.Mesh(S.clone(),v);L.userData={info:e.caso==="viento"?"Viento":"Peso",mat:"EPS"};let N=l+t.luz*(R+.5)/w;e.caso==="viento"?(L.rotation.z=-Math.PI/2,L.position.set(m+45,M*y,N)):L.position.set(m/2,-115,N),L.userData.x=L.position.x,L.userData.y=L.position.y,f.push(L)}let E=[p,...f];for(let R of E)this.grupo.add(R);let T=[1,2,5,10,20,50,100,200,500].filter(R=>R*c<=60).pop()||1;return this.sim={propios:E,flechas:f,malla:p,base:r,u:s,escala:T,caso:e.caso,quieto:window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,pintado:!1},{max:c,escala:T}}animar(e){let t=this.sim;if(!t||t.quieto&&t.pintado)return;let i=t.quieto?1:.5-.5*Math.cos((e||0)/1e3*(t.caso==="viento"?2.4:1.6)),s=t.malla.geometry.attributes.position,r=i*t.escala;for(let a=0;a<s.count;a++)s.array[3*a]=t.base[3*a]+r*t.u[2*a],s.array[3*a+1]=t.base[3*a+1]+r*t.u[2*a+1];s.needsUpdate=!0,t.pintado=!0;for(let a of t.flechas)t.caso==="viento"?a.position.x=a.userData.x+30*(1-i):a.position.y=a.userData.y+30*(1-i)}apoyos(e,t,i,s,r,a,o){let l=Rt.e,c=`Apoyo de madera ${l} mm \xB7 saliente de ${Rt.saliente} mm para atornillar la tapa de registro, con dos pasos para la persiana`,d=i+t.apoyoIzq,p=s-t.apoyoDer;for(let[_,v,x]of[[d,1,t.apoyoIzq-r],[p,-1,t.apoyoDer-r]]){let m=qn(e,x),M=new Re.ExtrudeGeometry(new Re.Shape(m.pts.map(([T,R])=>new Re.Vector2(T,_+v*R))),{depth:l,bevelEnabled:!1});M.rotateX(Math.PI/2),M.translate(0,l,0);let w=new Re.Mesh(M,this.mats.MADERA);w.userData={info:c,mat:"MADERA",cajon:!0},this.grupo.add(w);let E=new Re.LineSegments(new Re.EdgesGeometry(M,25),this.matArista);if(E.userData={arista:w},this.grupo.add(E),a!==null){let T=v*(a-_),[R,y]=T<0?[e.a,e.b]:[m.x0,m.x1];T>-x&&T<(m.cabe?Rt.saliente:0)&&this.caraCorte([[R,0],[y,0],[y,l],[R,l]],a,"MADERA",c,[],!0)}}if(!o||!qn(e,0).cabe)return;let[f,g]=Cn(t)==="int"?[e.a+Rt.rebaje,e.b]:[e.a,e.b-Rt.rebaje];this.caja(f,-10,d+1,g,0,p-1,"TAPA","Tapa de registro, atornillada a los apoyos de madera (referencia: no se suministra)")}ventana(e,t,i,s,r,a){let o=i.alto,l=s+t.apoyoIzq,c=r-t.apoyoDer,d=60,p=e.a,f=e.a-Math.min(70,e.a+(this.tPyl||0)),g=(f+p)/2,_=[[f,-d,l,p,0,c,"Carpinter\xEDa \xB7 travesa\xF1o superior"],[f,-o,l,p,-o+d,c,"Carpinter\xEDa \xB7 travesa\xF1o inferior"],[f,-o+d,l,p,-d,l+d,"Carpinter\xEDa \xB7 montante"],[f,-o+d,c-d,p,-d,c,"Carpinter\xEDa \xB7 montante"]],v=c-l>1300,x=(l+c)/2;v&&_.push([f,-o+d,x-40,p,-d,x+40,"Carpinter\xEDa \xB7 montante central"]);for(let[Ie,We,ae,ve,pe,ye,me]of _)this.caja(Ie,We,ae,ve,pe,ye,"MARCO",`${me} (referencia, solo 3D)`).userData.cajon=!0;let m=v?[[l+d,x-40],[x+40,c-d]]:[[l+d,c-d]];for(let[Ie,We]of m)this.caja(g-12,-o+d,Ie,g+12,-d,We,"VIDRIO","Acristalamiento (referencia, solo 3D)");let{D:M,lama:w}=Tc(i),E=w.espesor,T=Nd(e,Cn(t)),R=Cn(t)==="int";this.caja(T-11,-o,l,T+11,0,l+30,"GUIA","Gu\xEDa de persiana (referencia)"),this.caja(T-11,-o,c-30,T+11,0,c,"GUIA","Gu\xEDa de persiana (referencia)");let y=o*i.cierre,S=l+12,L=c-12;for(let Ie=0;Ie>-y+.5;Ie-=w.alto){let We=Math.max(-y,Ie-w.alto+1.5);this.caja(T-E/2,We,S,T+E/2,Ie,L,"LAMA",`Persiana \xB7 lama ${w.nombre} (referencia)`)}let{cx:N,cy:G,r:W}=e.rollo,Z=M/2,$=zi(e)/2,J=Z<=$,X=L-S,Y=new Re.CylinderGeometry(Math.min(Z,W+15),Math.min(Z,W+15),X,48);Y.rotateX(Math.PI/2),Y.translate(N,G,(S+L)/2);let ue=new Re.CylinderGeometry(i.eje/2||30,i.eje/2||30,r-s-2*a-10,32);ue.rotateX(Math.PI/2),ue.translate(N,G,(s+r)/2);let Q=new Re.Mesh(ue,this.mats.GUIA);Q.userData={info:`Eje de la persiana \xD8 ${i.eje||60} mm (referencia)`,mat:"GUIA"},this.grupo.add(Q);let ne=new Re.Mesh(Y,this.mats[J?"LAMA":"LAMA_KO"]);ne.userData={info:`Persiana enrollada \xB7 \xD8 estimado ${Math.round(M)} mm${J?"":` \xB7 NO CABE: m\xE1ximo \xD8 ${Math.round(2*$)} mm`}`,mat:"LAMA"},this.grupo.add(ne);let ce=Math.min(Z,W),Pe=T-N,$e=-G,se=Math.hypot(Pe,$e),Ee=Math.atan2($e,Pe),we=Math.acos(Math.min(1,ce/se)),Ne=[Ee+we,Ee-we].map(Ie=>[N+ce*Math.cos(Ie),G+ce*Math.sin(Ie)]).sort((Ie,We)=>R?Ie[0]-We[0]:We[0]-Ie[0])[0],Se=Math.hypot(Ne[0]-T,Ne[1]),ke=Math.atan2(Ne[1],Ne[0]-T),ht=new Re.BoxGeometry(Se,E,L-S);ht.rotateZ(ke),ht.translate((T+Ne[0])/2,Ne[1]/2,(S+L)/2);let Fe=new Re.Mesh(ht,this.mats.LAMA);return Fe.userData={info:"Persiana \xB7 pa\xF1o hasta el rollo (referencia)",mat:"LAMA"},this.grupo.add(Fe),{D:M,cabe:J}}encuadrar(){let e=new Re.Box3;this.grupo.children.forEach(a=>{a.isMesh&&a.userData.cajon&&e.expandByObject(a)});let t=e.getCenter(new Re.Vector3),s=e.getSize(new Re.Vector3).length()/2/Math.sin(Re.MathUtils.degToRad(this.camera.fov/2))*.78,r=new Re.Vector3(-.9,.62,-1.05).normalize();this.camera.position.copy(t).addScaledVector(r,s),this.camera.near=s/100,this.camera.far=s*20,this.camera.updateProjectionMatrix(),this.controls.target.copy(t),this.controls.update()}encuadrarCorte(){if(!this.sec||!Number.isFinite(this.zc))return this.encuadrar();let e=this.sec.envolvente||{x0:0,x1:this.sec.P,y1:this.sec.H},t=new Re.Vector3((e.x0+e.x1)/2,e.y1/2,this.zc),i=Math.max(e.x1-e.x0,e.y1)*5.2;this.camera.position.copy(t).addScaledVector(new Re.Vector3(-.42,.32,-1).normalize(),i),this.camera.near=i/100,this.camera.far=i*40,this.camera.updateProjectionMatrix(),this.controls.target.copy(t),this.controls.update()}hover(e){if(!this.tip)return;let t=this.etq.domElement.getBoundingClientRect();this.ptr.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.ray.setFromCamera(this.ptr,this.camera);let i=this.ray.intersectObjects(this.grupo.children.filter(s=>s.isMesh),!1).find(s=>s.object.visible&&s.point.z>=this.zc-.5);i&&i.object.userData.info?(this.tip.textContent=i.object.userData.info,this.tip.style.display="block",this.tip.style.left=e.clientX+14+"px",this.tip.style.top=e.clientY+12+"px"):this.tip.style.display="none"}captura(){return this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png")}};var Mm=`// Motor de c\xE1lculo de la flecha del caj\xF3n t\xFAnel (unidades internas: N, mm, MPa).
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
`;var UM={cp:.8,parteExt:50,limite:500,limiteViento:200,cartela_ud:null,revocoE:5e3,revocoResistencia:.4,marcos:{alu60:{nombre:"Aluminio, serie de 60 mm",EI:9},alu70:{nombre:"Aluminio, serie de 70 mm",EI:12},alu85:{nombre:"Aluminio, serie de 85 mm",EI:18},pvc:{nombre:"PVC con refuerzo de acero",EI:5},nd:{nombre:"No lo s\xE9 (no se cuenta)",EI:0}}},Ju=n=>({...UM,...n.flecha||{}}),fi={revoco:[0,40],inercia:[1,500],cartelasMax:6},ns={aluminio:{nombre:"Aluminio",E:70},acero:{nombre:"Acero (refuerzo del PVC)",E:210},madera:{nombre:"Madera",E:11}},ka=n=>n.inercia>=fi.inercia[0]&&n.inercia<=fi.inercia[1];function $a(n,e){return n.marco==="propio"?ka(n)?(ns[n.inerciaMat]||ns.madera).E*n.inercia/100:0:(e[n.marco]||e.nd).EI}var is={ancho:110,espesor:4,tapa:5,saliente:20,sep:70,k:500,anclaje:5.6,empuje:950,altoMax:300,fondoMin:30,m10:{hef:100,c:100,Nrkp:15.6},ref:{d:40,h:250,k:1652.04,tension:.11106,anclaje:5.3599},espuma:{E:.1,e:20}},Ku={paso:800,donde:"ambas",k:500,ancho:30},Ic=n=>(n.cintas||[]).length*(n.carasCinta||1),Pc=110;function ss(n){return n.premarco?"no se calcula sobre premarco met\xE1lico":n.material!=="eps_g"?"solo se calcula con EPS grafitado de 32 kg/m\xB3":n.alto>=300&&n.alto<=4e3?n.revoco>=fi.revoco[0]&&n.revoco<=fi.revoco[1]?"":`revoco: entre ${fi.revoco[0]} y ${fi.revoco[1]} mm`:"indica el alto del hueco"}function Em(n,e,t){let i=Ju(t),s=jn(n,t.placasYeso||{}),r=n.lamina?(t.laminaAcustica||{}).densidad||1600:0,a={sup:n.recSup||0,int:n.recInt||0,ext:n.recExt||0};return{ancho:n.ancho,viento:{zona:e.zona,entorno:e.entorno,altura:e.altura,cp:i.cp},limite:i.limite,limiteViento:i.limiteViento,resistencia:i.revocoResistencia,cartelas:n.cartelas==="auto"?"auto":Number(n.cartelas)||0,cartela:is,cintas:{...Ku,...i.cintas||{}},maxCartelas:fi.cartelasMax,modelo:{P:n.P,L:n.L,H:n.H,grande:!!n.grande,luz:n.ancho+n.apoyoIzq+n.apoyoDer-n.testero,Eeps:8.4,fluencia:7,revExt:0,revInt:(s?s.masa:0)+r*(n.lamina||0)/1e3,...n.lamina?{lamina:n.lamina}:{},...a.sup||a.int||a.ext?{rec:a}:{},extra:0,h:4,reparto:"repartido",parteExt:i.parteExt,altoVentana:n.alto,EImarco:$a(n,i.marcos),revoco:n.revoco>0?{e:n.revoco,E:i.revocoE}:null}}}function Am(n,e,t){let i=n.ancho/n.limite,s=n.ancho/n.limiteViento,r=n.cartela,a=n.modelo.L-r.tapa,o=n.modelo.rec||{},l=n.modelo.H+(o.sup||0)+r.saliente,c=e.presionViento(n.viento.zona,n.viento.entorno,n.viento.altura,n.viento.cp).presion,d=a>=Math.max(r.fondoMin,t.fondoMinimo(r.espesor)),p=d?Math.min(n.maxCartelas,Math.floor(n.ancho*.8/r.ancho)):0,f=null,g=null,_=new Map,v=n.cintas.paso>0?e.posicionesCintas(n.modelo.luz,n.cintas.paso):[],x=(y,S)=>{if(y&&!f){let Z=t.calcular({b:r.ancho,d:a,t:r.espesor,h:l,sep:r.sep}),$=r.ref;f={k:r.k*Z.k/$.k,anclaje:r.anclaje*Z.anclaje/$.anclaje,empuje:r.empuje*Math.min(1,r.altoMax/l)},g=t.anclaje({...r.m10,s:r.sep})}let L=e.calcular({...n.modelo,viento:c,memo:_,campo:S,nmax:11,cintas:{...n.cintas,zs:v},espuma:y?r.espuma:null,cartelas:y?{N:y,donde:"interior",ancho:r.ancho,k:f.k,nmax:11}:null}),N=1.5*L.dentro.reaccion,G=y?N*f.anclaje/1e3:0,W={N:y,lim:i,limViento:s,presion:c,dentro:L.dentro.final.valor,exterior:L.dentro.exterior.valor,interior:L.dentro.interior.valor,abajo:L.abajo.final.valor,inicial:L.abajo.inicial.valor,abajoSin:L.abajo.sinCintas.valor,cintas:v,carasCinta:n.cintas.donde==="ambas"?2:1,tiroCinta:Math.max(0,...L.abajo.cintas.map(Z=>Z.R)),luz:n.modelo.luz,zCartelas:e.posiciones(n.modelo.luz,y),revoco:L.revoco.traccion,empuje:y?N:0,empujeMax:y?f.empuje:0,traccion:G,Nrd:y?g.Nrd:0,fondo:a,alto:l};return W.motivos=[],W.dentro>s&&W.motivos.push("viento"),W.abajo>i&&W.motivos.push("peso"),y&&(N>W.empujeMax||G>g.Nrd)&&W.motivos.push("cartela"),n.modelo.revoco&&W.revoco>n.resistencia&&W.motivos.push("revoco"),{x:W,r:L}},m;if(n.cartelas==="auto"){let y=n.modelo.rec?Math.min(p,Am({...n,modelo:{...n.modelo,rec:void 0}},e,t).resumen.N):0;for(let S=y;S<=p;S++){let L=x(S);if(m&&!m.x.motivos.includes("cartela")&&m.x.dentro-L.x.dentro<.02*L.x.dentro||(m=L,!L.x.motivos.some(N=>N!=="peso")))break}}else m=x(Math.min(n.cartelas,p)),n.cartelas>p&&m.x.motivos.push("caben");!d&&m.x.motivos.length&&m.x.motivos.push("pared"),m.x.cumple=!m.x.motivos.length;let M=x(m.x.N,!0).r.campo,w=m.r.malla,E=m.r.geo,T=w.celdas.filter(y=>y.eps+y.osb+y.acero+y.revoco>.4),R={X:Array.from(w.X),Y:Array.from(w.Y),u:Array.from(m.r.dentro.u),uPeso:Array.from(m.r.abajo.u),campo:M,P:E.P+E.re,H:E.H+E.rs,x0:E.ri,e:E.eRev,celdas:T.map(y=>({n:Array.from(y.n),c:y.revoco?3:y.acero>.2?2:y.osb>.5?1:0}))};return{resumen:m.x,dibujo:R}}var Zu=null,Sm=Promise.resolve();function Tm(n){let e=()=>new Promise((i,s)=>{Zu||(Zu=URL.createObjectURL(new Blob([`${Mm}
const resolver=${Am.toString()};
onmessage=e=>{try{postMessage({r:resolver(e.data,FlechaCajon,CartelaForjado)})}catch(er){postMessage({mensaje:er.message})}};`],{type:"text/javascript"})));let r=new Worker(Zu);r.onmessage=a=>{r.terminate(),a.data.r?i(a.data.r):s(new Error(a.data.mensaje))},r.onerror=a=>{r.terminate(),s(new Error(a.message||"error en el c\xE1lculo"))},r.postMessage(n)}),t=Sm.then(e,e);return Sm=t.catch(()=>{}),t}function wm(n,e){let t={viento:"la flecha por viento supera el l\xEDmite",peso:"la flecha hacia abajo supera el l\xEDmite aun con las cintas fijadas",cartela:(n.dentro<=n.limViento?"la flecha por viento cumple, pero ":"")+[n.empuje>n.empujeMax&&`cada cartela recibir\xEDa ${Math.round(n.empuje)} N y se admiten ${Math.round(n.empujeMax)}`,n.traccion>n.Nrd&&`cada anclaje tirar\xEDa ${n.traccion.toFixed(1).replace(".",",")} kN y se admiten ${n.Nrd.toFixed(1).replace(".",",")}`].filter(Boolean).join("; ")+". Pon m\xE1s cartelas",revoco:"el revoco se fisurar\xEDa",caben:"no caben tantas cartelas",pared:`en la pared de ${e} mm la cartela no es viable (m\xEDnimo ${is.fondoMin+is.tapa} mm)`};return n.motivos.map(i=>t[i]).join("; ")}var rs=n=>n?`${n} cartela${n>1?"s":""}`:"sin cartelas";var FM=[35,45,60,80],BM=[0,.05,.1],zM=[[.0208,.0199,.0186],[.0242,.0234,.0219],[.0279,.0272,.0257],[.0312,.0305,.0291]],kM=[[.536,.713,.76],[.539,.721,.768],[.543,.727,.777],[.55,.734,.784]];function Cm(n,e){let t=Math.min(n[n.length-1],Math.max(n[0],e)),i=0;for(;i<n.length-2&&t>n[i+1];)i++;return[i,(t-n[i])/(n[i+1]-n[i])]}function Rm(n,e,t){let[i,s]=Cm(FM,e),[r,a]=Cm(BM,t);return(n[i][r]*(1-a)+n[i][r+1]*a)*(1-s)+(n[i+1][r]*(1-a)+n[i+1][r+1]*a)*s}function Im(n,{L:e,H:t,ancho:i,N:s,pl:r,rec:a={},lambdaRec:o=.031}){if(!n||!(s>0))return null;let l=(r?r.espesorTotal/1e3/r.lambda:0)+(a.int||0)/1e3/o,c=t+(a.sup||0),d=Rm(zM,e,l)*(c+8.75)/238.75,p=Math.min(n.fRsi,Rm(kM,e,l));return{N:s,chi:d,U:n.U+s*d/(i*c*1e-6),fRsi:p,cumple:p>=n.fRsiMin-1e-12,fRsiMin:n.fRsiMin}}var Qu=`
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

`;var VM=12.5,Lc={OSB:.13,ACERO:50,PYL:.25},GM=25,td={cav_vent:"Bien ventilada (= exterior, Rs 0,13)",cav_slight:"Ligeramente ventilada (2\xB7\u03BBeq)",cav_unvent:"No ventilada (\u03BBeq)"},HM=.25;function Lm(n,{mat:e,pyl:t,placa:i,camara:s="cav_vent",lamina:r={},recrecido:a=null}){let o=i||(t?{espesorTotal:VM,lambda:Lc.PYL,texto:"12,5 mm est\xE1ndar"}:null),l=M=>rn(M,.5).map(([w,E])=>({x:w,y:E})),c=[];for(let M of n.piezas){let w=M.material==="EPS"?"eps":M.alojamiento?"acero_t":M.material.toLowerCase();c.push({pts:l(M.contorno),comp:w,nombre:M.nombre,sinBorde:M.sinBorde});for(let E of M.islas||[])c.push({pts:l(E),comp:M.alojamiento||M.islasAire?"holgura":w,nombre:M.nombre,sinBorde:M.sinBorde})}c.push({pts:l(n.aire.camara),comp:"camara",nombre:"C\xE1mara del rollo"}),n.aire.holguras.forEach(M=>c.push({pts:l(M),comp:"holgura",nombre:"Holgura de junta"}));let d=n.envolvente||{x0:0,y1:n.H},p=d.x0,f=d.y1;if(o){let M=o.espesorTotal,w=[...new Set(c.flatMap(E=>E.pts).filter(E=>Math.abs(E.x-p)<1e-9&&E.y>1e-9&&E.y<f-1e-9).map(E=>E.y))].sort((E,T)=>E-T);c.push({pts:[{x:p-M,y:0},{x:p,y:0},...w.map(E=>({x:p,y:E})),{x:p,y:f},{x:p-M,y:f}],comp:"pyl",nombre:`Placa de yeso laminado ${o.texto}`})}let g=a||e,_={eps:{nombre:e.nombre,k:e.lambda,kind:"solid",color:"#e4e7ea"},osb:{nombre:"Tablero OSB",k:Lc.OSB,kind:"solid",color:"#c9a227"},acero:{nombre:"Acero galvanizado \xB7 \xE1ngulo 0,5 mm",k:Lc.ACERO,kind:"solid",color:"#7f8c8d"},acero_t:{nombre:"Perfil T acero galvanizado 0,5 mm (\u03BB equivalente en alojamiento de 1 mm)",k:GM,kind:"solid",color:"#566573"},acustica:{nombre:`${r.nombre||"L\xE1mina ac\xFAstica de alta densidad"}`,k:r.lambda??HM,kind:"solid",color:"#5d4037"},neopor:{nombre:`${g.nombre} \xB7 recrecidos`,k:g.lambda,kind:"solid",color:"#b0b6bd"},pyl:{nombre:`Placa de yeso laminado${o?" "+o.texto:""}`,k:o?o.lambda:Lc.PYL,kind:"solid",color:"#eceff1"},camara:{nombre:"C\xE1mara del rollo \xB7 "+td[s],k:0,kind:s,color:"#b3e5fc"},holgura:{nombre:"Holguras de junta \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#ecf0f1"}};n.piezas.some(M=>M.material==="ACUSTICA")||delete _.acustica,n.piezas.some(M=>M.material==="NEOPOR")||delete _.neopor;let v=o?o.espesorTotal:0,x=n.envolvente||{ancho:n.P,alto:n.H},m=Math.max(x.ancho+v,x.alto)/Math.min(Math.max(n.P+v,n.H),300);return{polys:c,materiales:_,bordes:WM(c),lp:f,escalaMalla:m}}function WM(n){let e=new Map,t=r=>Math.round(r*1e3);for(let r of n)r.sinBorde||r.pts.forEach((a,o)=>{let l=r.pts[(o+1)%r.pts.length],c=`${t(a.x)},${t(a.y)}|${t(l.x)},${t(l.y)}`,d=`${t(l.x)},${t(l.y)}|${t(a.x)},${t(a.y)}`;e.has(d)?e.get(d).n++:e.has(c)?e.get(c).n++:e.set(c,{p1:a,p2:l,n:1})});let i=1/0,s=-1/0;return n.forEach(r=>r.pts.forEach(a=>{i=Math.min(i,a.x),s=Math.max(s,a.x)})),[...e.values()].filter(r=>r.n===1).map(r=>{let a=3;return Math.abs(r.p1.x-i)<.001&&Math.abs(r.p2.x-i)<.001?a=2:Math.abs(r.p1.x-s)<.001&&Math.abs(r.p2.x-s)<.001&&(a=1),{p1:r.p1,p2:r.p2,type:a}})}function Nm(n,{res:e=600,ti:t=20,te:i=0,mallado:s=!0}={}){let r=Object.keys(n.materiales),a=1/0,o=-1/0,l=1/0,c=-1/0;n.polys.forEach(f=>f.pts.forEach(g=>{a=Math.min(a,g.x),o=Math.max(o,g.x),l=Math.min(l,g.y),c=Math.max(c,g.y)}));let d=(o-a)*.05,p=(c-l)*.05;return{polygons:n.polys.map(f=>({pts:f.pts,matIdx:r.indexOf(f.comp)})),materials:r.map(f=>({k:n.materiales[f].k,kind:n.materiales[f].kind})),boundaryEdges:n.bordes,bounds:{minX:a-d,maxX:o+d,minY:l-p,maxY:c+p},res:Math.round(e*(n.escalaMalla||1)),te:i,ti:t,emiss:.9,flowDir:"h",dTcav:10,lp:n.lp/1e3,meshCheck:s,RsU:{vent:.13},RsF:{vent:.13}}}var ed=null;function jM(){return ed||(ed=URL.createObjectURL(new Blob([Qu+`
self.onmessage = function (e) { const m = e.data; try {
  if (m.modo === 'analizar') { const r = AT_analyze(m.params, pr => self.postMessage({ tipo: 'progreso', valor: pr }));
    self.postMessage({ tipo: 'ok', id: m.id, r }, [r.T.buffer, r.TF.buffer, r.kGrid.buffer]); }
  else if (m.modo === 'verificar') { self.postMessage({ tipo: 'ok', id: m.id, r: AT_runVerification() }); }
} catch (err) { self.postMessage({ tipo: 'error', id: m.id, mensaje: (err && err.message) || String(err) }); } };`],{type:"application/javascript"}))),new Worker(ed)}var Pm=Promise.resolve();function Dm(n,e){let t=()=>new Promise((s,r)=>{let a=jM();a.onmessage=o=>{let l=o.data;if(l.tipo==="progreso"){e&&e(l.valor);return}a.terminate(),l.tipo==="ok"?s(l.r):r(new Error(l.mensaje))},a.onerror=o=>{a.terminate(),r(new Error(o.message||"Error en el c\xE1lculo"))},a.postMessage({modo:"analizar",params:n,id:1})}),i=Pm.then(t,t);return Pm=i.catch(()=>{}),i}var Nc=(Qu.match(/AT_VERSION\s*=\s*'([^']+)'/)||[])[1]||"?";function Om(n,{ti:e,te:t,fRsiMin:i=.7}){return{U:n.U,L2D:n.L2D,fRsi:n.fRsi,tsiMin:n.tsiMin,tsiMinX:n.tsiMinX,tsiMinY:n.tsiMinY,ti:e,te:t,fRsiMin:i,cumpleFRsi:n.fRsi>=i-1e-12,convergido:n.conv.U.ok&&n.conv.F.ok,malla:n.mesh?n.mesh.change:null,res:n.grid?Math.round(Math.max(n.grid.nx,n.grid.ny)):null,version:n.version,fecha:new Date().toISOString()}}function nd(n,e,t,{ti:i,te:s}){let r=n.getContext("2d"),a=n.width,o=n.height,l=1/0,c=-1/0,d=1/0,p=-1/0;t.polys.forEach(S=>S.pts.forEach(L=>{l=Math.min(l,L.x),c=Math.max(c,L.x),d=Math.min(d,L.y),p=Math.max(p,L.y)}));let f=Math.min((a-60)/(c-l),(o-70)/(p-d)),g=(a-(c-l)*f)/2-l*f,_=(o+(p-d)*f)/2+d*f-10,v=S=>g+S*f,x=S=>_-S*f;r.fillStyle="#fff",r.fillRect(0,0,a,o);let m=e.grid,M=e.TF,w=e.kGrid,E=m.h*f;for(let S=0;S<m.ny;S++)for(let L=0;L<m.nx;L++){let N=S*m.nx+L;if(!(w[N]>0))continue;let G=Math.max(0,Math.min(1,(M[N]-s)/(i-s)));r.fillStyle=`hsl(${(1-G)*240},75%,50%)`,r.fillRect(v(m.x0+L*m.h),x(m.y0+(S+1)*m.h),E+.6,E+.6)}r.fillStyle="rgba(160,0,0,0.95)";for(let S=0;S<m.ny;S++)for(let L=0;L<m.nx;L++){let N=S*m.nx+L;w[N]>0&&(L<m.nx-1&&w[N+1]>0&&(M[N]-13)*(M[N+1]-13)<0&&r.fillRect(v(m.x0+(L+1)*m.h)-1,x(m.y0+(S+.5)*m.h)-1,2,2),S<m.ny-1&&w[N+m.nx]>0&&(M[N]-13)*(M[N+m.nx]-13)<0&&r.fillRect(v(m.x0+(L+.5)*m.h)-1,x(m.y0+(S+1)*m.h)-1,2,2))}for(let S of t.polys)r.beginPath(),S.pts.forEach((L,N)=>N?r.lineTo(v(L.x),x(L.y)):r.moveTo(v(L.x),x(L.y))),r.closePath(),S.comp==="camara"&&t.materiales.camara.kind==="cav_vent"&&(r.fillStyle="rgba(179,229,252,0.55)",r.fill()),r.strokeStyle="rgba(0,0,0,0.5)",r.lineWidth=.7,r.stroke();r.lineWidth=4;for(let S of t.bordes)S.type!==3&&(r.strokeStyle=S.type===2?"#d32f2f":"#1976d2",r.beginPath(),r.moveTo(v(S.p1.x),x(S.p1.y)),r.lineTo(v(S.p2.x),x(S.p2.y)),r.stroke());if(r.font="bold 13px Montserrat, sans-serif",r.fillStyle="#d32f2f",r.textAlign="left",r.fillText("INTERIOR",v(l),x(d)+22),r.fillStyle="#1976d2",r.textAlign="right",r.fillText("EXTERIOR",v(c),x(d)+22),r.textAlign="left",e.tsiMinX!==null&&e.tsiMinX!==void 0){let S=v(e.tsiMinX),L=x(e.tsiMinY);r.beginPath(),r.arc(S,L,8,0,7),r.strokeStyle="#fff",r.lineWidth=4,r.stroke(),r.strokeStyle="#d32f2f",r.lineWidth=2,r.stroke();let N=`\u03B8si,min ${e.tsiMin.toFixed(1).replace(".",",")} \xB0C`;r.font="bold 12px Montserrat, sans-serif";let G=r.measureText(N).width;r.fillStyle="rgba(255,255,255,.88)",r.fillRect(S+10,L-20,G+8,17),r.fillStyle="#d32f2f",r.fillText(N,S+14,L-7)}let T=o-16,R=30,y=a-60;for(let S=0;S<y;S++)r.fillStyle=`hsl(${(1-S/y)*240},75%,50%)`,r.fillRect(R+S,T,1,8);r.fillStyle="#555",r.font="11px Open Sans, sans-serif",r.fillText(`${s} \xB0C`,R,T-3),r.textAlign="right",r.fillText(`${i} \xB0C`,R+y,T-3),r.textAlign="center",r.fillText("campo de temperaturas (Rsi 0,25) \xB7 l\xEDnea roja: isoterma 13 \xB0C",a/2,T-3),r.textAlign="left"}var qM=[["\u2014 Sin asignar \u2014",0,"#e0e0e0","unassigned"],["Cavidad aire NO ventilada (\u03BBeq ISO 10077-2)",0,"#ecf0f1","cav_unvent"],["Cavidad aire ligeramente ventilada (2\xB7\u03BBeq)",0,"#d5dbdb","cav_slight"],["Cavidad aire BIEN ventilada (= exterior)",0,"#b3e5fc","cav_vent"],["Aluminio",160,"#95a5a6","solid"],["Acero (Carbono)",50,"#546e7a","solid"],["Acero Inoxidable",17,"#b0bec5","solid"],["Poliamida 25% FV",.3,"#d35400","solid"],["PVC R\xEDgido",.17,"#9b59b6","solid"],["EPDM / Juntas",.25,"#2c3e50","solid"],["Silicona",.35,"#00bcd4","solid"],["Madera Blanda",.13,"#d3a36a","solid"],["Madera Dura",.18,"#8d6e63","solid"],["Tablero OSB",.13,"#c9a227","solid"],["Vidrio S\xF3dico",1,"#81d4fa","solid"],["Ladrillo Macizo (CTE)",.87,"#d84315","solid"],["Aislante XPS (CTE)",.034,"#f1c40f","solid"],["Aislante EPS (CTE)",.039,"#ffee58","solid"],["Poliuretano PUR (CTE)",.028,"#f39c12","solid"],["Lana Mineral MW (CTE)",.035,"#a1887f","solid"]].map(([n,e,t,i])=>({name:n,k:e,color:t,kind:i}));function Um(n){let e=qM.map(s=>({...s})),t=(s,r,a,o)=>{let l=e.findIndex(c=>c.kind===a&&(a!=="solid"||Math.abs(c.k-r)<1e-9&&c.name===s));return l<0&&(e.push({name:s,k:r,color:o,kind:a}),l=e.length-1),l},i=n.map(({nombre:s,modelo:r,ti:a=20,te:o=0})=>{let l={};for(let[x,m]of Object.entries(r.materiales))l[x]=m.kind==="solid"?t(`${m.nombre} (\u03BB ${m.k})`,m.k,"solid",m.color):t(null,0,m.kind);let c=r.polys.map(x=>{let m=0;return x.pts.forEach((M,w)=>{let E=x.pts[(w+1)%x.pts.length];m+=M.x*E.y-E.x*M.y}),{pts:x.pts,signedArea:m/2,area:Math.abs(m/2),matIdx:l[x.comp]}}),d=r.bordes.map(x=>({p1:x.p1,p2:x.p2,type:x.type})),p=d.map(()=>[]);for(let x=0;x<d.length;x++)for(let m=x+1;m<d.length;m++){let M=d[x],w=d[m],E=(T,R)=>Math.hypot(T.x-R.x,T.y-R.y);Math.min(E(M.p1,w.p1),E(M.p1,w.p2),E(M.p2,w.p1),E(M.p2,w.p2))<.2&&(p[x].push(m),p[m].push(x))}let f=1/0,g=-1/0,_=1/0,v=-1/0;return c.forEach(x=>x.pts.forEach(m=>{f=Math.min(f,m.x),g=Math.max(g,m.x),_=Math.min(_,m.y),v=Math.max(v,m.y)})),{name:s,polygons:c,boundaryEdges:d,boundaryAdj:p,minX:f,maxX:g,minY:_,maxY:v,cropRect:null,calcBounds:null,zoomLevel:1,offsetX:0,offsetY:0,baseScale:1,T:null,kGrid:null,TF:null,showThermalMap:!1,showIsotherms:!1,lastU:0,lastFlux:0,lastL2D:0,lastFRsi:0,lastTsiMin:0,lastTsiMinX:null,lastTsiMinY:null,lastAlgo:"FDM \xB7 gradiente conjugado (v2)",results:null,settings:{tol:.1,Lp:r.lp,tExt:o,tInt:a,res:Math.round(600*(r.escalaMalla||1)),emiss:.9,flowDir:"h",dTcav:10,rsVent:.13,fRsiMin:.7,meshCheck:!0,psi:[]}}});return{format:"aislantherm",version:Nc,origen:"Presupuestador caj\xF3n t\xFAnel \xB7 AISLANTECH",materials:e,workspaces:i}}var Ke=window.AISLANTECH_TARIFAS;if(!Ke)throw new Error("Falta config/tarifas.js");var Wt=Object.assign({ti:20,te:0,fRsiMin:.7,resolucion:600},Ke.termico||{}),k=n=>document.getElementById(n),Dt=n=>n.toLocaleString("es-ES",{style:"currency",currency:Ke.moneda||"EUR"}),le=(n,e=0)=>n.toLocaleString("es-ES",{minimumFractionDigits:e,maximumFractionDigits:e}),en=(n,e)=>n==null||!isFinite(n)?"\u2014":le(n,e),ct=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),XM=new URLSearchParams(location.search).get("modo")==="interno",$m="aislantech.presupuestador.cajon.v2",YM="aislantech.aislantherm.importar",ZM="../Aislantherm%20v2.html?importar=presupuestador",Vm=()=>new Date().toLocaleDateString("es-ES"),Gm=["ancho","alto","apoyoIzq","apoyoDer","personalizada","grande","P","L","H","testero","material","camara","cantidad","pyl","pylCapas","pylEspesor","pylTipo","lamina","premarco","recSup","recInt","recExt","marco","inercia","inerciaMat","revoco","cartelas","salida","referencia"],JM=["personalizada","grande","pyl"],KM=["referencia","material","camara","pylTipo","premarco","marco","inerciaMat","cartelas","salida"],Bs=()=>({alto:1200,lamina:0,premarco:"",recSup:0,recInt:0,recExt:0,pylCapas:1,pylEspesor:12.5,pylTipo:"estandar",marco:"alu60",inercia:0,inerciaMat:"aluminio",revoco:15,cartelas:"auto",salida:"ext",...Ke.porDefecto,H:Ke.porDefecto.H||_i,referencia:""}),Ha=Ke.laminaAcustica={nombre:"L\xE1mina ac\xFAstica de alta densidad",lambda:.25,precio_m2:{},...Ke.laminaAcustica||{}},Ae=eS()||Bs(),et=[],wn=null,Qe=null,ni=new Map;try{let n=JSON.parse(localStorage.getItem($m));n&&Array.isArray(n.lineas)&&(et=n.lineas)}catch{}var Us=()=>{try{localStorage.setItem($m,JSON.stringify({lineas:et}))}catch{}},Hm="aislantech.presupuestador.cajon.obra",Va={muro:300,holgura:20,canto:250,...Ke.obra||{}};try{Object.assign(Va,JSON.parse(localStorage.getItem(Hm))||{})}catch{}var Wm="aislantech.presupuestador.cajon.ventana",mi={...xm,...Ke.ventana||{}};try{Object.assign(mi,JSON.parse(localStorage.getItem(Wm))||{})}catch{}var QM=()=>{try{localStorage.setItem(Wm,JSON.stringify(mi))}catch{}},tn=Ps(),jm="aislantech.presupuestador.cajon.persiana";function Uc(n){let e={...Gu,...Ke.persiana||{}},t={...e,...n};return t.on=!!t.on,tn.SISTEMAS[t.sistema]||(t.sistema=e.sistema),t.eje=Number(t.eje),tn.EJES.includes(t.eje)||(t.eje=e.eje),tn.VB_ZONA[t.zona]||(t.zona=e.zona),tn.CTE_PARAMS[t.entorno]||(t.entorno=e.entorno),t.altura=Number(t.altura),t.altura>=Di.altura[0]&&t.altura<=Di.altura[1]||(t.altura=e.altura),t}var gt={...Gu};try{gt=Uc(JSON.parse(localStorage.getItem(jm))||{})}catch{gt=Uc({})}var qm=()=>{try{localStorage.setItem(jm,JSON.stringify(gt))}catch{}},Bc=(n,e)=>gm({ancho:n.ancho,alto:n.alto},zi(e),gt,tn),Xm=n=>({...mi,alto:Ls(n.alto)?n.alto:mi.alto,sistema:gt.sistema,eje:gt.eje});function eS(){if(!location.hash.slice(1))return null;let n=new URLSearchParams(location.hash.slice(1)),e=Bs();for(let t of Gm)n.has(t)&&(e[t]=JM.includes(t)?n.get(t)==="1":KM.includes(t)?n.get(t):Number(n.get(t)));return e}function tS(){let n=new URLSearchParams;for(let e of Gm)n.set(e,typeof Ae[e]=="boolean"?Ae[e]?"1":"0":Ae[e]);history.replaceState(null,"","#"+n.toString())}function zc(n,e,t,i){k(n).innerHTML=t.map(s=>`<label class="opt"><input type="radio" name="${e}" value="${s}"><span>${i(s)}</span></label>`).join("")}zc("optP","P",us.P,n=>`<b>${n} mm</b><small>profundidad</small>`);zc("optL","L",us.L,n=>`<b>${n} mm</b><small class="diam"></small>`);zc("optSalida","salida",["ext","int"],n=>`<b>${n==="ext"?"Por fuera":"Por dentro"}</b><small>${n==="ext"?"alejada de la ventana":"junto a la ventana"}</small>`);zc("optT","testero",us.testero,n=>`<b>OSB ${n} mm</b><small>${n===15?"est\xE1ndar":"reducido"}</small>`);k("material").innerHTML=(Ke.materiales||[]).map(n=>`<option value="${ct(n.id)}">${ct(n.nombre)} \xB7 \u03BB ${le(n.lambda,3)}</option>`).join("");var nS=n=>(Qa.find(e=>e.id===n)||kc()[n]||{nombre:n}).nombre,iS="aislantech.presupuestador.premarco.perfiles",kc=()=>{try{return JSON.parse(localStorage.getItem(iS)||"{}")||{}}catch{return{}}};Cd(n=>kc()[n]||null);function Ym(){let n=Object.values(kc());k("premarco").innerHTML=`<option value="">Sin premarco (perfil T interior)</option><optgroup label="Cat\xE1logo">${Qa.map(e=>`<option value="${e.id}">${ct(e.nombre)}</option>`).join("")}</optgroup>`+(n.length?`<optgroup label="Subidos en el presupuestador de fundas">${n.map(e=>`<option value="${ct(e.id)}">${ct(e.nombre)}</option>`).join("")}</optgroup>`:"")}Ym();k("lamina").innerHTML='<option value="0">Sin l\xE1mina</option>'+Yc.map(n=>`<option value="${n}">${n} mm</option>`).join("");var as=Ke.placasYeso||{},vn=n=>jn(n,as);k("pylCapas").innerHTML=Jc.map(n=>`<option value="${n}">${n===1?"1 placa":"2 placas"}</option>`).join("");k("pylEspesor").innerHTML=Zc.map(n=>`<option value="${n}">${String(n).replace(".",",")} mm</option>`).join("");k("pylTipo").innerHTML=Object.keys({...ao,...as}).map(n=>{let e=jn({pyl:!0,pylTipo:n},as),t=(as[n]||ao[n]||{}).corto||e.nombre;return`<option value="${n}" title="${ct(e.nombre)}">${ct(t.charAt(0).toUpperCase()+t.slice(1))} \xB7 \u03BB ${le(e.lambda,2)}</option>`}).join("");k("camara").innerHTML=Object.entries(td).map(([n,e])=>`<option value="${n}">${e}</option>`).join("");function sS(n){let e=n?Or:io,t=Dr(n),i=s=>le(s,Number.isInteger(s)?0:1);return`Profundidad ${e.P[0]}\u2013${e.P[1]} mm \xB7 pared interior ${e.L[0]}\u2013${e.L[1]} mm \xB7 altura ${e.H[0]}\u2013${e.H[1]} mm. C\xE1mara del rollo \xD8 = profundidad \u2212 pared interior \u2212 ${i(t.ext)} mm (m\xEDnimo 100 mm).`+(n?` Gran formato: tapa de ${t.tapa} mm (${t.sup} mm como m\xEDnimo sobre el rollo) y pared exterior de ${i(t.ext)} mm como m\xEDnimo frente al rollo, 1,5 veces las del est\xE1ndar.`:" Para m\xE1s profundidad o altura, usa los recrecidos o el gran formato.")}var sd=n=>n.grande?"Gran formato":"Personalizada",Fm=[Ke.limites.recrecidoMin??Fi.min,Ke.limites.recrecidoMax??Fi.max],Un=ps(Ke),zs=n=>!!(n.recSup||n.recInt||n.recExt),rd=n=>[n.recSup&&`sup. ${le(n.recSup)}`,n.recInt&&`int. ${le(n.recInt)}`,n.recExt&&`ext. ${le(n.recExt)}`].filter(Boolean).join(" \xB7 "),Tn=Ju(Ke);k("marco").innerHTML=Object.entries(Tn.marcos).map(([n,e])=>`<option value="${ct(n)}">${ct(e.nombre)}</option>`).join("")+'<option value="propio">Introducir su inercia</option>';k("inerciaMat").innerHTML=Object.entries(ns).map(([n,e])=>`<option value="${n}">${e.nombre}</option>`).join("");k("cartelas").innerHTML='<option value="auto">Las necesarias</option><option value="0">Ninguna</option>'+Array.from({length:fi.cartelasMax},(n,e)=>`<option>${e+1}</option>`).join("");function $c(){for(let n of["ancho","apoyoIzq","apoyoDer","cantidad","referencia","material","camara"])k(n).value=Ae[n]??"";k("alto").value=Number.isFinite(Ae.alto)&&Ae.alto>0?Ae.alto:"",k("pyl").checked=!!Ae.pyl,k("pylCapas").value=String(Ae.pylCapas||1),k("pylEspesor").value=String(Ae.pylEspesor||12.5),k("pylTipo").value=Ae.pylTipo||"estandar",E0(),k("lamina").value=String(Ae.lamina||0),k("marco").value=Tn.marcos[Ae.marco]||Ae.marco==="propio"?Ae.marco:"nd",k("inercia").value=Ae.inercia>0?Ae.inercia:"",k("inerciaMat").value=ns[Ae.inerciaMat]?Ae.inerciaMat:"aluminio",k("revoco").value=Number.isFinite(Ae.revoco)?Ae.revoco:"",k("cartelas").value=String(Ae.cartelas??"auto"),Ym(),k("premarco").value=Ae.premarco||"";for(let n of Fi.claves)k(n).value=Ae[n]>0?Ae[n]:"";document.querySelector(`input[name="tipoSec"][value="${Ae.grande?"gran":Ae.personalizada?"per":"cat"}"]`).checked=!0,k("Pp").value=Ae.P,k("Lp").value=Ae.L,k("Hp").value=Ae.H;for(let n of["P","L","testero"])document.querySelectorAll(`input[name="${n}"]`).forEach(e=>{e.checked=Number(e.value)===Ae[n]});document.querySelector(`input[name="salida"][value="${Cn(Ae)}"]`).checked=!0,Zm()}function Zm(){let n=document.querySelector('input[name="tipoSec"]:checked').value,e=n!=="cat";k("secCatalogo").hidden=e,k("secPersonal").hidden=!e,k("limitesPer").textContent=sS(n==="gran")}function rS(){let n=s=>{let r=k(s).value.trim();return r===""?NaN:Number(r)},e=document.querySelector('input[name="tipoSec"]:checked').value,t=e!=="cat",i=s=>Number(document.querySelector(`input[name="${s}"]:checked`)?.value);Ae={ancho:n("ancho"),alto:n("alto"),apoyoIzq:n("apoyoIzq"),apoyoDer:n("apoyoDer"),cantidad:n("cantidad"),referencia:k("referencia").value.trim(),pyl:k("pyl").checked,pylCapas:Number(k("pylCapas").value)||1,pylEspesor:Number(k("pylEspesor").value)||12.5,pylTipo:k("pylTipo").value||"estandar",lamina:Number(k("lamina").value)||0,premarco:k("premarco").value||"",material:k("material").value,camara:k("camara").value,marco:k("marco").value,inercia:n("inercia")||0,inerciaMat:k("inerciaMat").value,revoco:n("revoco"),cartelas:k("cartelas").value,salida:document.querySelector('input[name="salida"]:checked')?.value||"ext",personalizada:t,grande:e==="gran",testero:i("testero"),P:t?n("Pp"):i("P"),L:t?n("Lp"):i("L"),H:t?n("Hp"):_i};for(let s of Fi.claves){let r=n(s);Ae[s]=Number.isNaN(r)?0:r}}var Jm=n=>Mn(Ke,n.material).lambda,Fs=n=>[n.P,n.L,n.H,...n.grande?["G"]:[],...zs(n)?[`r${n.recSup||0}/${n.recInt||0}/${n.recExt||0}/${Un.lambda}`]:[],Jm(n),vn(n)?vn(n).clave:0,n.lamina||0,n.lamina?Ha.lambda:"",n.premarco||"",n.camara,Wt.ti,Wt.te,Wt.resolucion].join("|");function Km(n){let e=Mn(Ke,n.material);return Lm(Bi(n),{mat:{nombre:e.nombre,lambda:e.lambda},pyl:n.pyl,placa:vn(n),camara:n.camara,lamina:Ha,recrecido:{nombre:Un.nombre,lambda:Un.lambda}})}async function qa(n,e){let t=Fs(n);if(ni.has(t)&&ni.get(t).r)return ni.get(t);let i=Km(n),s=await Dm(Nm(i,{res:Wt.resolucion,ti:Wt.ti,te:Wt.te,mallado:!0}),e),r={r:s,modelo:i,resumen:Om(s,{ti:Wt.ti,te:Wt.te,fRsiMin:Wt.fRsiMin})};for(ni.set(t,r);ni.size>8;)ni.delete(ni.keys().next().value);let a=!1;for(let o of et)Fs(o.cfg)===t&&(o.termico={...r.resumen,clave:t},a=!0);return a&&(Us(),Gn()),r}function Rr(n){let e=Fs(n);if(ni.has(e))return ni.get(e).resumen;let t=et.find(i=>i.termico&&Fs(i.cfg)===e);return t?t.termico:null}var aS=n=>n&&n.stage?`${n.stage==="U"?"C\xE1lculo de U":n.stage==="fRsi"?"C\xE1lculo de fRsi":"Comprobaci\xF3n de malla"} \xB7 iteraci\xF3n ${n.iter??""}`:"Calculando\u2026";async function oS(){if(!Qe)return;let n={...Qe.cfg};k("btnTermico").disabled=!0,k("termEstado").textContent="Calculando con Aislantherm v2\u2026";try{await qa(n,e=>{k("termEstado").textContent=aS(e)})}catch(e){k("termEstado").innerHTML=`<span class="ko">Error en el c\xE1lculo: ${ct(e.message)}</span>`}finally{k("btnTermico").disabled=!1,Wa()}}var Qm=(n,e)=>{let t=e&&Ir(n);return t?Im(e,{L:n.L,H:n.H,ancho:n.ancho,N:t.N,pl:vn(n),rec:{sup:n.recSup,int:n.recInt},lambdaRec:Un.lambda}):null},e0=(n,e)=>{let t=Qm(n,e);return t?`<br><small class="${t.cumple?"":"ko"}">con cartelas: U ${en(t.U,3)}, f<sub>Rsi</sub> ${en(t.fRsi,2)}</small>`:""};function lS(n){return n?`
    <div class="kpi"><div class="kpi-l">U con ${rs(n.N)}</div><div class="kpi-v">${en(n.U,3)} <small>W/(m\xB2K)</small></div><div class="kpi-s">\u03C7 ${en(n.chi,3)} W/K cada una</div></div>
    <div class="kpi ${n.cumple?"ok":"bad"}"><div class="kpi-l">f<sub>Rsi</sub> en la cartela</div><div class="kpi-v">${en(n.fRsi,2)}</div><div class="kpi-s">${n.cumple?"\u2714 cumple":"\u2718 riesgo de condensaci\xF3n:"} \u2265 ${en(n.fRsiMin,2)}</div></div>`:""}function t0(n){if(!n)return"";let e=[];return n.convergido||e.push('<div class="errbox">C\xE1lculo no convergido: no uses estos valores.</div>'),n.malla!==null&&n.malla>=.01&&e.push(`<div class="warn">Malla: L2D var\xEDa ${en(n.malla*100,2)} % (criterio &lt; 1 %).</div>`),`${e.join("")}
    <div class="kpi"><div class="kpi-l">U<sub>sb</sub></div><div class="kpi-v">${en(n.U,3)} <small>W/(m\xB2K)</small></div></div>
    <div class="kpi ${n.cumpleFRsi?"ok":"bad"}"><div class="kpi-l">f<sub>Rsi</sub></div><div class="kpi-v">${en(n.fRsi,3)}</div><div class="kpi-s">${n.cumpleFRsi?"\u2714 cumple":"\u2718 no cumple"} \u2265 ${en(n.fRsiMin,2)}</div></div>
    <div class="kpi"><div class="kpi-l">\u03B8<sub>si,min</sub></div><div class="kpi-v">${en(n.tsiMin,1)} <small>\xB0C</small></div><div class="kpi-s">${n.ti} / ${n.te} \xB0C</div></div>`}function Wa(){let n=!!Qe;if(k("btnTermico").disabled=!n,!n){k("termKpis").innerHTML="",k("campo").hidden=!0,["btnInforme","btnAislantherm","btnProyecto"].forEach(s=>{k(s).disabled=!0});return}let e=Qe.cfg,t=ni.get(Fs(e)),i=Rr(e);k("termKpis").innerHTML=t0(i)+lS(Qm(e,i)),k("btnInforme").disabled=!i,k("btnAislantherm").disabled=k("btnProyecto").disabled=!1,t&&t.r?(k("campo").hidden=!1,nd(k("campo"),t.r,t.modelo,Wt)):k("campo").hidden=!0,k("btnTermico").disabled||(k("termEstado").innerHTML=i?`Calculado con el n\xFAcleo Aislantherm ${ct(i.version)} \xB7 malla ${i.malla!==null?en(i.malla*100,2)+" %":"\u2014"} \xB7 \u03BB ${le(Jm(e),3)} (${ct(Mn(Ke,e.material).nombre)})`:"Sin calcular para esta configuraci\xF3n. Tarda unos segundos.")}var gi=new Rc(k("visor"),k("tip"));function Zt({reencuadrar:n=!1}={}){if(rS(),SS(),!Ae.personalizada&&Number.isFinite(Ae.P)&&Number.isFinite(Ae.L)&&!ds(Ae.P,Ae.L)){let l=us.L.find(c=>ds(Ae.P,c));document.querySelectorAll('input[name="L"]').forEach(c=>{c.checked=Number(c.value)===l}),on(`Con profundidad ${Ae.P} mm solo est\xE1 disponible la pared interior de ${l} mm`),Ae.L=l}document.querySelectorAll('input[name="L"]').forEach(l=>{let c=Number(l.value),d=ds(Ae.P,c);l.disabled=!d,l.closest(".opt").classList.toggle("off",!d),l.closest(".opt").querySelector(".diam").textContent=d?`\xD8 c\xE1mara ${Ae.P-c-15} mm`:"no disponible"});let e=ah(Ae,Ke.limites),t=Ae.ancho+Ae.apoyoIzq+Ae.apoyoDer;k("longitudTotal").innerHTML=Number.isFinite(t)?`Longitud total del caj\xF3n: <b>${le(t)} mm</b> (hueco + apoyos)`:"",k("diamCamara").textContent=Number.isFinite(Ae.P-Ae.L)?`\xD8 c\xE1mara del rollo: ${le(Ae.P-Ae.L-Dr(Ae.grande).ext,1)} mm \xB7 altura ${le(Ae.H)} mm`:"";let i=Ae.P+(Ae.recInt||0)+(Ae.recExt||0),s=Ae.H+(Ae.recSup||0);if(k("recNota").textContent=`Primero el superior (ancho = profundidad del caj\xF3n); despu\xE9s interior y exterior, de la base a la coronaci\xF3n del superior. Espesor de ${Fm[0]} a ${Fm[1]} mm, en ${Un.nombre} (\u03BB ${le(Un.lambda,3)}).`+(zs(Ae)&&Number.isFinite(i+s)?` Secci\xF3n total: ${le(i)} \xD7 ${le(s)} mm.`:""),k("premarcoNota").textContent=Ae.premarco?`El caj\xF3n apoya en el dintel del premarco, que queda alojado en la base de la pared interior (holgura ${le(hs.holgura,1)} mm). Sustituye al perfil T interior. Las jambas del premarco llevan la funda de EPS (presupuestador de fundas, remate superior \xABcaj\xF3n t\xFAnel\xBB).`:"",k("errores").hidden=!e.length,k("errores").innerHTML=e.length?"<b>Revisa:</b><ul>"+e.map(l=>`<li>${ct(l)}</li>`).join("")+"</ul>":"",document.body.classList.toggle("invalido",e.length>0),k("btnDxf").disabled=k("btnIfc").disabled=k("btnCO2").disabled=k("btnAnadir").disabled=e.length>0,e.length){Qe=null,k("precioLinea").textContent="",k("acustica").innerHTML="",k("persianaRes").innerHTML="",Wa(),zm();return}let r=Bi(Ae),a=co(r,ad(Ae),Ke);Qe={sec:r,pre:a,cfg:{...Ae}};let o=`${a.medidas.longitud}|${r.envolvente.ancho}|${r.envolvente.alto}`;o!==Zt.clave&&(n=!0,Zt.clave=o),gi.construir(r,Ae,{placa:vn(Ae),muro:k("muro").checked,tapa:k("tapaReg").checked,fijaciones:hS(Ae),obra:Va,ventana:Xm(Ae),reencuadrar:n,corte:k("corte").checked,posCorte:k("posCorte").value/100}),od(),n&&k("corte").checked&&gi.encuadrarCorte(),TS(r),CS(r),k("seccion").innerHTML=po(r,Ae,as),k("precioLinea").innerHTML=`${r.catalogo?"":`<span class="badge">${sd(Ae)}</span> `}Precio de esta l\xEDnea: <b>${Dt(a.unidad)}</b> /ud \xD7 ${a.cantidad}${mS(a)} = <b>${Dt(a.base)}</b> + IVA${pS(a)}`,PS(r,a),Wa(),zm(),uS(),tS()}var Vn=new Map,Dc=new Map,cS=()=>({zona:gt.zona,entorno:gt.entorno,altura:gt.altura}),os=n=>({...Bs(),...n}),pi=n=>JSON.stringify(Em(os(n),cS(),Ke));function Xa(n){let e=pi(n),t=Vn.get(e);if(t)return t.error?t:t.resumen;let i=et.find(s=>s.flecha&&s.flecha.clave===e);return i?i.flecha:null}var Ir=n=>{let e=ss(os(n))?null:Xa(n);return e&&!e.error?{...e,clave:pi(n)}:null},hS=n=>{let e=k("fijaciones").checked?Ir(n):null;return e&&e.zCartelas?{cartelas:e.zCartelas,cintas:h0(e),cintasExt:e.carasCinta===2?e.cintas:[],fondo:e.fondo,tapa:is.tapa,espesor:is.espesor}:null},n0=n=>!ss(os(n))&&!Xa(n),ad=n=>{let e=Ir(n);return{...n,nCartelas:e?e.N:0}};async function i0(n){let e=pi(n);if(!Vn.has(e))for(Dc.has(e)||Dc.set(e,Tm(JSON.parse(e)).then(t=>{Vn.set(e,t)},t=>{Vn.set(e,{error:t.message})}).finally(()=>Dc.delete(e))),await Dc.get(e);Vn.size>25;)Vn.delete(Vn.keys().next().value)}var Bm;function uS(){clearTimeout(Bm),!(!Qe||ss(os(Qe.cfg))||Vn.has(pi(Qe.cfg)))&&(Bm=setTimeout(async()=>{if(!Qe)return;let n=pi(Qe.cfg);await i0(Qe.cfg),Qe&&pi(Qe.cfg)===n&&Zt()},500))}var Oc=!1;async function dS(){if(Oc)return;Oc=!0;let n=!1;try{for(let t;t=et.find(i=>n0(i.cfg));){let i=pi(t.cfg);await i0(t.cfg);let s=Vn.get(i);s&&s.resumen&&(t.flecha={...s.resumen,clave:i}),n=!0}let e=n;for(let t of et){let i=Ir(t.cfg);JSON.stringify(i)!==JSON.stringify(t.flecha||null)&&(t.flecha=i,e=!0)}Oc=!1,e&&(Us(),Gn())}finally{Oc=!1}}function s0(n){let e=ss(os(n));if(e)return`no calculada: ${ct(e)}`;let t=Xa(n);return t?t.error?`no calculada: ${ct(t.error)}`:`hacia la vivienda ${le(t.dentro,1)} mm de ${le(t.limViento??t.lim,1)} \xB7 hacia abajo ${le(t.abajo,1)} mm de ${le(t.lim,1)} \xB7 ${rs(t.N)}${t.cintas&&t.cintas.length?` \xB7 ${l0(Ic(t))}`:""} \xB7 ${t.cumple?"cumple":'<b class="ko">pendiente de revisi\xF3n t\xE9cnica</b>'}`:"calculando\u2026"}function fS(n){let e=ss(os(n))?null:Xa(n);return`<div class="fle-chip ${!e||e.error?"":e.cumple?"ok":"ko"}">Flecha: ${s0(n)}</div>`}var pS=n=>n.cartelas.porCajon&&n.cartelas.pendiente?`<br>${rs(n.cartelas.total)} al forjado: <b>precio aparte, a consultar</b>`:"",r0=n=>rs(n.total)+(n.alta?n.total>1?" altas":" alta":""),mS=n=>n.cartelas.porCajon&&!n.cartelas.pendiente?` + ${r0(n.cartelas)} \xD7 ${Dt(n.cartelas.unidad)}`:"",a0=n=>n.cartelas.porCajon?`<br><small>${n.cartelas.pendiente?`+ ${rs(n.cartelas.total)}, a consultar`:`+ ${r0(n.cartelas)} \xD7 ${Dt(n.cartelas.unidad)}`}</small>`:"";function gS(n){let e=n.reduce((i,s)=>i+(s.pre&&s.pre.cartelas.pendiente?s.pre.cartelas.total:0),0),t=et.map((i,s)=>{let r=Ir(i.cfg);return r&&!r.cumple?s+1:0}).filter(Boolean);return[e&&`El importe no incluye ${rs(e)} al forjado: te enviamos su precio aparte.`,t.length&&`Pendiente de revisi\xF3n t\xE9cnica por flecha: l\xEDnea${t.length>1?"s":""} ${t.join(", ")}.`].filter(Boolean).join(" ")}var o0=()=>`Flecha del caj\xF3n: estimaci\xF3n por c\xE1lculo, sin contrastar con ensayo; no es una garant\xEDa. Viento sobre el caj\xF3n con C<sub>p</sub> ${le(Tn.cp,2)}, ${le(Tn.parteExt)} % en la pared exterior y ${le(100-Tn.parteExt)} % en la interior. Es distinto del C<sub>p</sub> ${le(tn.CP_PERSIANA,2)} de la persiana, que sirve para elegir su clase seg\xFAn UNE-EN 13659. Admisible: ancho / ${le(Tn.limiteViento)} por viento y ancho / ${le(Tn.limite)} hacia abajo. Supone el revoco sin fisurar y adherido, la rigidez del marco estimada, o la que resulta de la inercia que indiques, y forjado de hormig\xF3n macizo. Hacia abajo cuenta con todas las cintas de las dos T fijadas al forjado y tensas. Con cartelas, cuenta con el hueco superior relleno de espuma y las escuadras calzadas. Hay que confirmarlo antes de ejecutar la obra.`,l0=n=>`${n} cinta${n>1?"s":""}`,xS=n=>`<div class="note mt-s"><b>Fija las ${l0(n)} al forjado</b>, tensas, antes de la espuma y del revoco. Van atornilladas a las dos T, ${n/2} en la interior y ${n/2} en la exterior, cada ${le(Ku.paso)} mm. Si en la interior coinciden con una cartela, despl\xE1zalas ${le(Pc)} mm. Una cinta floja no sujeta: la flecha crece lo que mida la holgura.</div>`,_S=n=>`<div class="note mt-s"><b>Montaje obligatorio de las cartelas</b><ol>
  <li>Calza el extremo de cada escuadra de OSB contra el forjado con un taco r\xEDgido.</li>
  <li>Rellena de espuma de poliuretano r\xEDgida (compresi\xF3n de 20 kPa o m\xE1s) todo el hueco entre el caj\xF3n y el forjado, sin zonas vac\xEDas. Deja libre solo el sitio de la cartela.</li>
  <li>Sube la cartela por los colisos hasta pegarla al forjado, fija los dos M10, separados 70 mm y con 100 mm de empotramiento, y aprieta los tornillos a las escuadras.</li>
  <li>Si el pliegue inferior no toca la carpinter\xEDa, pon un suplemento r\xEDgido antes de atornillar. La espuma no sirve ah\xED.</li>
  <li>Pega al final el taco en T de EPS grafitado. Su cabeza de 5 mm debe tapar todo el acero y el OSB, a ras de la pared, sin huecos; despu\xE9s va la placa de yeso.</li>${n.recSup?`
  <li>Recrecido superior: d\xE9jale un paso de 140 mm en cada cartela. La cartela y las escuadras suben por \xE9l hasta el forjado.</li>`:""}${n.recInt?`
  <li>Recrecido interior: deja sin pegar un tramo de 140 mm delante de cada cartela y col\xF3calo al final. Fija tambi\xE9n antes las cintas interiores.</li>`:""}${n.recExt?`
  <li>Recrecido exterior: fija las cintas exteriores antes de pegarlo.</li>`:""}${n.lamina?`
  <li>L\xE1mina ac\xFAstica: se interrumpe 140 mm en cada cartela. Sella las juntas con masilla ac\xFAstica.</li>`:""}</ol></div>`,yS=n=>ka(n)?`marco con inercia de ${le(n.inercia,1)} cm\u2074 (${(ns[n.inerciaMat]||ns.madera).nombre.toLowerCase()})`:"marco sin inercia v\xE1lida: no se cuenta";function vS(n){if(k("marcoPropio").hidden=n.marco!=="propio",n.marco!=="propio")return;let[e,t]=fi.inercia,i=["alu60","alu70","alu85"].map(s=>Tn.marcos[s]&&le(Tn.marcos[s].EI/ns.aluminio.E*100)).filter(Boolean);k("inerciaNota").classList.toggle("ko",!ka(n)),k("inerciaNota").textContent=ka(n)?`Rigidez que se usa: ${le($a(n,Tn.marcos),1)} kN\xB7m\xB2. Como referencia, las series de 60, 70 y 85 mm de la lista equivalen a ${i.join(", ")} cm\u2074 de aluminio.`:`Escribe un valor entre ${e} y ${t} cm\u2074. Mientras tanto, se calcula sin contar el marco.`}function zm(){Qe&&vS(Qe.cfg),k("flechaNota").innerHTML=o0();let n=k("flecha"),e=Qe&&ss(os(Qe.cfg)),t=Qe&&!e?Xa(Qe.cfg):null;if(k("flechaDetalle").hidden=!t||!!t.error,!Qe){n.innerHTML="";return}if(e||!t||t.error){n.innerHTML=`<p class="note">${e?`Flecha no calculada: ${ct(e)}.`:t?`Flecha no calculada: ${ct(t.error)}.`:"Calculando la flecha\u2026"}</p>`;return}let i=(o,l,c,d)=>`<div class="kpi ${d}"><div class="kpi-l">${o}</div><div class="kpi-v">${l}</div><div class="kpi-s">${c}</div></div>`,s=o=>`admisible ${le(o,1)} mm`,r=wm(t,le(Qe.cfg.L));n.innerHTML=`<div class="kpis">${i("Hacia la vivienda, por viento",`${le(t.dentro,1)} <small>mm</small>`,s(t.limViento),t.dentro<=t.limViento?"ok":"bad")}${i("Hacia abajo, a largo plazo",`${le(t.abajo,1)} <small>mm</small>`,s(t.lim),t.abajo<=t.lim?"ok":"bad")}${i("Cartelas al forjado",t.N,t.N?`${is.espesor} mm, dos M10 cada una`:"ninguna","")}${i("Cintas al forjado",Ic(t),t.cintas.length?`${t.cintas.length} en cada T, tiro hasta ${le(t.tiroCinta)} N`:"no hacen falta","")}</div>
    <div class="per-res mt-s ${t.cumple?"":"ko"}"><b>${t.cumple?`Cumple ${t.N?"con ":""}${rs(t.N)}${t.N?" al forjado":""}`:"Pendiente de revisi\xF3n t\xE9cnica"}</b>${t.cumple?"":`<br>${ct(r.charAt(0).toUpperCase()+r.slice(1))}.`}</div>${t.cintas.length?xS(Ic(t)):""}${t.N?_S(Qe.cfg):""}`,k("flechaDatos").innerHTML=[["Rigidez del marco de la ventana",$a(Qe.cfg,Tn.marcos)?`${le($a(Qe.cfg,Tn.marcos),1)} kN\xB7m\xB2${Qe.cfg.marco==="propio"?", con la inercia indicada":", estimada"}`:"no se cuenta"],["Presi\xF3n de viento sobre el caj\xF3n",`${le(t.presion)} Pa`],["Si todo el viento fuera a la pared exterior",`${le(t.exterior,1)} mm`],["Si todo el viento fuera a la pared interior",`${le(t.interior,1)} mm`],["Hacia abajo, inicial",`${le(t.inicial,2)} mm`],["Hacia abajo, si no se fijan las cintas",`${le(t.abajoSin,1)} mm`],...Qe.cfg.revoco>0?[["Tracci\xF3n en el revoco",`${le(t.revoco,2)} de ${le(Tn.revocoResistencia,1)} MPa`]]:[],...t.N?[["Cartela",`${is.ancho} \xD7 ${le(t.fondo,1)} \xD7 ${le(t.alto)} mm, acero S235`],["Empuje por cartela",`${le(t.empuje)} de ${le(t.empujeMax)} N`],["Tracci\xF3n por anclaje M10",`${le(t.traccion,1)} de ${le(t.Nrd,1)} kN`]]:[]].map(([o,l])=>`<tr><th>${o}</th><td>${l}</td></tr>`).join("");let a=Vn.get(pi(Qe.cfg));k("mecanica").hidden=!a,a&&c0(a.dibujo,t)}function c0(n,e){let t=n.campo,i=e.zCartelas.map(a=>({z:a,tipo:"cartela"})),s=h0(e).map(a=>({z:a,tipo:"cinta"})),r=(a,o,l)=>a?`<span><i class="${l}"></i>${o}</span>`:"";qu(k("gViento"),{titulo:"Hacia la vivienda, por viento",con:za(t,"viento",0),sin:e.N?za(t,"vientoSin",0):null,nombreCon:e.N?"Con cartelas":"Sin cartelas",nombreSin:"Sin cartelas",lim:e.limViento,luz:t.luz,marcas:i,leyenda:r(e.N,"cartela","m-car"),tip:k("tip")}),qu(k("gPeso"),{titulo:"Hacia abajo, a largo plazo",con:za(t,"peso",1),sin:s.length?za(t,"pesoSin",1):null,nombreCon:s.length?"Con cintas":"Sin cintas",nombreSin:"Sin cintas",lim:e.lim,luz:t.luz,marcas:s,leyenda:r(s.length,"cinta","m-cin"),tip:k("tip")}),ym(k("gUso"),[{nombre:"Flecha por viento",valor:e.dentro,max:e.limViento,unidad:"mm",d:1},{nombre:"Flecha hacia abajo",valor:e.abajo,max:e.lim,unidad:"mm",d:1},...Qe.cfg.revoco>0?[{nombre:"Tracci\xF3n en el revoco",valor:e.revoco,max:Tn.revocoResistencia,unidad:"MPa",d:2}]:[],...e.N?[{nombre:"Empuje en la cartela",valor:e.empuje,max:e.empujeMax,unidad:"N",d:0},{nombre:"Tiro del anclaje M10",valor:e.traccion,max:e.Nrd,unidad:"kN",d:1}]:[]]),Xu(k("secViento"),n,n.u,"Viento"),Xu(k("secPeso"),n,n.uPeso,"Peso, a largo plazo")}var h0=n=>(n.cintas||[]).map(e=>{let t=n.zCartelas.find(i=>Math.abs(i-e)<Pc);return t===void 0?e:t+(t>n.luz/2?1:-1)*Pc}),km;window.addEventListener("resize",()=>{clearTimeout(km),km=setTimeout(()=>{let n=Qe&&Vn.get(pi(Qe.cfg));n&&n.dibujo&&c0(n.dibujo,n.resumen)},150)});function od(){let n=Qe&&!ss(os(Qe.cfg))?Vn.get(pi(Qe.cfg)):null,e=!!(n&&n.dibujo),t=document.querySelector("input[name=sim]:checked").value;document.querySelectorAll("input[name=sim]").forEach(a=>{a.value&&(a.disabled=!e)});let i=t==="viento"?e&&n.resumen.N>0:e&&n.resumen.cintas.length>0,s=k("simSin").checked&&i;if(k("simSin").disabled=!i,k("simSinTxt").textContent=t==="peso"?"Ver sin fijar las cintas":"Ver sin cartelas",k("simFila").hidden=!t||!e,!t||!e){gi.simular(null);return}let r=gi.simular({campo:n.dibujo.campo,caso:t,sin:s,testero:Qe.cfg.testero});k("simMax").textContent=`${le(r.max,r.max<1?2:1)} mm`,k("simEsc").textContent=`Movimiento dibujado \xD7${le(r.escala)}`}var bS="../An%C3%A1lisis%20viento%20persianas.html",MS=Object.keys(tn.SISTEMAS).sort((n,e)=>tn.SISTEMAS[e].tipo.localeCompare(tn.SISTEMAS[n].tipo)||n.localeCompare(e));k("perSistema").innerHTML=["PUR","EX"].map(n=>`<optgroup label="${n==="PUR"?"Conformadas (CONF)":"Extrusionadas (EXTR)"}">${MS.filter(e=>tn.SISTEMAS[e].tipo===n).map(e=>{let t=tn.SISTEMAS[e];return`<option value="${e}">${e} \xB7 cobertura ${t.cobertura} mm${t.densidad==="AD"?" \xB7 alta densidad":""}</option>`}).join("")}</optgroup>`).join("");k("perEje").innerHTML=tn.EJES.map(n=>`<option value="${n}">\xD8 ${n} mm</option>`).join("");k("vientoZona").innerHTML=Object.entries(tn.VB_ZONA).map(([n,e])=>`<option value="${n}">${n} \xB7 vb ${e} m/s</option>`).join("");k("vientoEntorno").innerHTML=Object.entries(fm).map(([n,e])=>`<option value="${n}">${ct(e)}</option>`).join("");function u0(){k("perSistema").value=gt.sistema,k("perEje").value=String(gt.eje),k("vientoOn").checked=gt.on,k("vientoZona").value=gt.zona,k("vientoEntorno").value=gt.entorno,k("vientoAltura").value=gt.altura,ld()}function ld(){k("vientoOpciones").classList.remove("off")}function SS(){let n=JSON.stringify(gt),e=Number(k("vientoAltura").value);gt=Uc({...gt,sistema:k("perSistema").value,eje:k("perEje").value,on:k("vientoOn").checked,zona:k("vientoZona").value,entorno:k("vientoEntorno").value,altura:k("vientoAltura").value.trim()!==""&&e>=Di.altura[0]&&e<=Di.altura[1]?e:gt.altura}),ld(),JSON.stringify(gt)!==n&&(qm(),et.length&&Gn())}var d0={ok:"ok",panos:"aviso",consultar:"aviso","no-cabe":"ko"};function f0(n){if(!n)return"";let e=n.clase?`clase ${n.clase}`:"por debajo de V2 (se comprueba con V2)";return n.fuera?`${e} \xB7 alto fuera de la tabla ensayada: consultar`:`${e} \xB7 ancho m\xE1x. por pa\xF1o ${le(n.anchoMax)} mm \u2192 ${n.panos===1?"1 pa\xF1o":`${n.panos} pa\xF1os (gu\xEDa intermedia)`}`}var cd=n=>n?`${n.sistema} con eje \xD8 ${n.eje} (rollo \xD8 ${le(n.D)} mm)`:"ning\xFAn sistema de la tabla cumple: consultar";function ES(n){if(!n)return'<div class="per-chip">Persiana: sin alto del hueco</div>';let e=n.viento,t=`${ct(n.sistema)} \xD8${n.eje} \xB7 rollo \xD8 ${le(n.D)}/${le(n.camara)} mm${n.cabe?"":" NO CABE"}${e?` \xB7 viento ${e.clase||"< V2"}${e.fuera?": consultar":e.panos>1?`: ${e.panos} pa\xF1os`:""}`:""}`;return`<div class="per-chip ${d0[n.estado]}">Persiana: ${t}${n.estado!=="ok"?` \xB7 alternativa: ${ct(cd(n.alternativa))}`:""}</div>`}function AS(n,e){let t=[["Persiana (referencia)",`${ct(gt.sistema)} \xB7 eje \xD8 ${gt.eje} mm${Ls(e.alto)?` \xB7 alto ${le(e.alto)} mm`:" \xB7 sin alto del hueco"}`]];if(!n)return t;t.push(["Rollo de la persiana subida",`\xD8 \u2248 ${le(n.D)} mm = \u221A(eje\xB2 + k \xB7 alto) \xB7 m\xE1ximo \xD8 ${le(n.camara,1)} mm \xB7 ${n.cabe?"cabe":'<b class="ko">NO CABE</b>'}`]);let i=n.viento;return t.push(["Viento (UNE-EN 13659 \xB7 CTE DB-SE-AE)",i?`zona ${i.zona} (vb ${i.vb} m/s), entorno ${i.entorno}, z ${le(i.altura,1)} m \u2192 p \u2248 ${le(Math.round(i.pa))} Pa \xB7 ${f0(i)}`:"sin comprobar"]),n.estado!=="ok"&&t.push(["Alternativa que cumple",ct(cd(n.alternativa))]),t}function TS(n){IS(n);let e=Xm(Ae),{D:t,Dmax:i}=Tc(e),s=zi(n),r=i<=s;k("ventanaFila").classList.toggle("off",!mi.on),k("ventanaCierreTxt").textContent=`${Math.round(mi.cierre*100)} %`,k("rolloInfo").className="obra-info"+(r?"":" ko"),k("rolloInfo").textContent=`${gt.sistema} \xB7 eje \xD8 ${gt.eje} \xB7 alto ${le(e.alto)} mm${Ls(Ae.alto)?"":" (sin alto del hueco: valor de simulaci\xF3n)"}: rollo subido \xD8 \u2248 ${le(i)} mm \xB7 m\xE1ximo \xD8 ${le(s,1)} mm${oo(n)?", por el apoyo de madera":""}${r?" \xB7 cabe":" \xB7 NO CABE"} (ahora \xD8 \u2248 ${le(t)} mm).`;let a=Bc(Ae,n),o;if(!a)o=`<p class="note">Indica el alto del hueco (${le(Di.alto[0])} a ${le(Di.alto[1])} mm) para comprobar el rollo${gt.on?" y el viento":""} de esta l\xEDnea.</p>`;else{let l=a.viento,c=d0[a.estado],d={ok:"Cumple",panos:`Necesita ${l&&l.panos} pa\xF1os`,consultar:"Consultar al fabricante","no-cabe":"El rollo no cabe"}[a.estado];o=`<div class="per-res ${c}"><b>${d}</b> <small>\xB7 l\xEDnea en edici\xF3n, hueco ${le(a.ancho)} \xD7 ${le(a.alto)} mm</small>
      <ul><li>Rollo subido: \xD8 \u2248 ${le(a.D)} mm (${ct(a.sistema)}, eje \xD8 ${a.eje}) \xB7 m\xE1ximo \xD8 ${le(a.camara,1)} mm \xB7 ${a.cabe?"cabe":"<b>no cabe</b>"}</li>
      ${l?`<li>Viento: p \u2248 ${le(Math.round(l.pa))} Pa (vb ${l.vb} m/s \xB7 c<sub>e</sub> ${le(l.ce,2)} \xB7 C<sub>p</sub> ${le(tn.CP_PERSIANA,2)} \xB7 z ${le(l.altura,1)} m) \u2192 ${f0(l)}</li>`:""}
      ${a.estado!=="ok"?`<li>Alternativa: ${ct(cd(a.alternativa))}</li>`:""}</ul></div>`}k("persianaRes").innerHTML=o,k("vientoNota").textContent=gt.on?"Zona seg\xFAn el mapa de la Figura D.1 del CTE (por ejemplo, Bilbao, A Coru\xF1a y Barcelona: C; Zaragoza, Murcia y Vigo: B; Madrid, Sevilla y Val\xE8ncia: A). Ancho m\xE1ximo por pa\xF1o seg\xFAn las tablas del sistema.":"Sin marcar la casilla, de la persiana solo se comprueba que el rollo cabe. La zona, el entorno y la altura se usan siempre para la flecha del caj\xF3n."}function wS(){let n=gt;return`<p class="note"><b>Persiana:</b> ${ct(n.sistema)}, eje \xD8 ${n.eje} mm; rollo \xD8 = \u221A(eje\xB2 + k \xB7 alto). ${n.on?`<b>Viento</b> (orientativo, no cambia el precio): zona ${n.zona} (vb ${tn.VB_ZONA[n.zona]} m/s), entorno ${n.entorno}, altura del hueco m\xE1s alto ${le(n.altura,1)} m, C<sub>p</sub> ${le(tn.CP_PERSIANA,2)}; clase seg\xFAn UNE-EN 13659 y ancho m\xE1ximo por pa\xF1o seg\xFAn las tablas del sistema. El fabricante de la persiana debe confirmar el sistema.`:"Resistencia al viento no comprobada."}</p>`}document.addEventListener("click",n=>{let e=n.target.closest("#lnkViento");if(!e)return;let i=(et.length?et.map((r,a)=>({c:r.cfg,ref:r.cfg.referencia||`L\xEDnea ${a+1}`})):[{c:Ae,ref:Ae.referencia||"Hueco"}]).filter(r=>Ls(r.c.alto)&&r.c.ancho>0).map(r=>({ref:r.ref,planta:+(gt.altura/tn.ALTURA_PLANTA).toFixed(3),ancho:r.c.ancho,alto:r.c.alto})),s={zona:gt.on?gt.zona:null,aspereza:gt.entorno,altura:gt.altura,sistema:gt.sistema,eje:gt.eje,huecos:i};e.href=`${bS}#presupuestador=${encodeURIComponent(JSON.stringify(s))}`});k("vientoOn").addEventListener("change",ld);var id=(n=Ae)=>oh(n,Ke),Ds=n=>le(Math.round(n));function CS(n){let e=js(n,Ae,id()),t;if(!e.fiable)t=`<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">no estimable</div></div>
    <p class="note">La pared interior sola pesa \u2248 ${le(e.mInf,1)} kg/m\xB2: por debajo de ${le(5)} kg/m\xB2 la ley de masa no es aplicable. Marca la placa de yeso o a\xF1ade la l\xE1mina ac\xFAstica para obtener una referencia.</p>`;else{let i="";if(!e.lamina)try{let s=Bi({...Ae,lamina:5}),r=js(s,Ae,id());i=` \xB7 con l\xE1mina ac\xFAstica de 5 mm \u2248 ${Ds(r.Dne)} dB`}catch{}t=`<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">\u2248 ${Ds(e.Dne)} <small>dB</small></div><div class="kpi-s">solo referencia</div></div>
    <p class="note">Pared interior: R<sub>A</sub> \u2248 ${Ds(e.RA)} dBA (franja inferior ${le(e.mInf,1)} kg/m\xB2 \u2192 ${Ds(e.rInf)} dBA; franja superior sin l\xE1mina ${le(e.mSup,1)} kg/m\xB2 \u2192 ${Ds(e.rSup)} dBA) \xB7 cara interior ${le(e.S,2)} m\xB2${i}.</p>`}return k("acustica").innerHTML=t+`<div class="warn aviso-ac"><b>Solo como referencia.</b> ${ct(Yd)}${e.pyl?"":" Sin la placa de yeso el valor es todav\xEDa menos fiable."}</div>`,e}function p0(n,e){let t=Zd(n,e,Ke);return{Dne:t.acustica&&t.acustica.fiable?t.acustica.Dne:null,co2:t.co2?t.co2.co2:NaN}}var m0=n=>`<span title="Dn,e,A estimado por ley de masa: solo referencia">${n.Dne===null?"D<sub>n,e,A</sub> no estimable":`D<sub>n,e,A</sub> \u2248 ${Ds(n.Dne)} dB`}</span><br>${Number.isFinite(n.co2)?`${le(n.co2,1)} kg CO\u2082e/ud`:"CO\u2082 \u2014"}`,g0=(n,e)=>n>0?`<p class="note">Huella de producci\xF3n del presupuesto (A1-A3, cuna a puerta): <b>\u2248 ${le(n,0)} kg CO\u2082e</b>${e?"":" (sin las l\xEDneas con error)"}. Factores gen\xE9ricos (EPS 3,50 \xB7 OSB 0,418 \xB7 acero galvanizado 2,70 \xB7 l\xE1mina ac\xFAstica 1,51 kg CO\u2082e/kg); no incluye placa de yeso, cola, tornillos, embalaje ni transporte. Atenuaci\xF3n D<sub>n,e,A</sub>: estimaci\xF3n por ley de masa, solo referencia; no sustituye a un ensayo.</p>`:"";function RS(n,e){let t=qn(n,0);return`2 \xD7 tablero de ${Rt.e} mm, ${le(t.ancho,1)} mm de ancho y ${[...new Set([e.apoyoIzq,e.apoyoDer])].map(i=>le(i-e.testero+t.largo)).join(" / ")} mm de largo \xB7 ${t.cabe?`saliente central de ${le(t.centro,1)} \xD7 ${Rt.saliente} mm y dos rebajes de ${Rt.rebaje} mm para la persiana`:'<b class="ko">sin saliente: la abertura es demasiado estrecha para los dos rebajes</b>'}`}function IS(n){let e=qn(n,0);k("salidaNota").innerHTML=`Dos tableros de madera de ${Rt.e} mm, uno en cada extremo, hacen de apoyo sobre las jambas. ${e.cabe?`Su parte central sobresale ${Rt.saliente} mm hacia el hueco para atornillar la tapa de registro. La pieza es la misma en las dos opciones.`:"<b>En esta secci\xF3n no caben los dos rebajes y el saliente: consulta con el taller.</b>"}${oo(n)?` <b>El saliente limita el rollo a \xD8 ${le(zi(n),1)} mm</b>, frente a los ${le(n.rollo.D,1)} mm de la c\xE1mara.${Kc(n)<=(n.grande?Or:io).H[1]?` Con ${n.grande?"":"medidas personalizadas y "}una altura de ${le(Kc(n))} mm se aprovechar\xEDa entera.`:""}`:""}${Cn(Ae)==="int"?" Con la persiana por dentro, la tapa queda en el lado de la calle: comprueba que se puede abrir.":""}`}function PS(n,e){let t=e.medidas,i=Ae,s=Mn(Ke,i.material),r=[["Tipo",n.catalogo?"Cat\xE1logo":`${sd(i)} \xB7 requiere revisi\xF3n t\xE9cnica`],["Dimensiones (P \xD7 H \xD7 L)",`${le(n.P,1)} \xD7 ${le(n.H,1)} \xD7 ${le(t.longitud)} mm`],["Recrecidos",zs(i)?`${ct(Un.nombre)} \u03BB ${le(Un.lambda,3)}: ${rd(i)} mm \xB7 ${le(t.volRecrecido,4)} m\xB3 \xB7 secci\xF3n total ${le(n.envolvente.ancho,1)} \xD7 ${le(n.envolvente.alto,1)} mm`:"sin recrecidos"],["Hueco / apoyos",`${i.ancho} mm \xB7 izq. ${i.apoyoIzq} mm \xB7 der. ${i.apoyoDer} mm`],["Pared interior (m\xEDnimo frente al rollo)",`${le(n.L,1)} mm`],["Pared exterior (m\xEDnimo frente al rollo)",`${le(n.ext,1)} mm`],["Tapa superior",`${le(n.formato.tapa)} mm \xB7 ${le(n.formato.sup)} mm como m\xEDnimo sobre el rollo`],["\xD8 c\xE1mara del rollo",`${le(n.rollo.D,1)} mm`],["Abertura inferior entre paredes",`${le(n.b-n.a,1)} mm`],["Material",`${s.nombre} \xB7 \u03BB ${le(s.lambda,3)} W/(m\xB7K)`],["Testeros",`2 \xD7 OSB ${i.testero} mm`],["Apoyos laterales de madera",RS(n,i)],["Salida de la persiana",Ws[Cn(i)]],["Volumen de EPS",`${le(t.volEPS,4)} m\xB3`],["Premarco",n.premarco?`${ct(n.premarco.nombre)} \xB7 ${le(n.premarco.D,1)} \xD7 ${le(n.premarco.H,1)} mm \xB7 alojamiento ${le(n.premarco.xP,1)} \xD7 ${le(n.premarco.yP,1)} mm en la base de la pared interior \xB7 sustituye al perfil T interior \xB7 de obra, no se suministra`:"sin premarco"],["L\xE1mina ac\xFAstica (cara del rollo, pared interior)",i.lamina?`${ct(Ha.nombre)} ${i.lamina} mm \xB7 ${le(t.m2Lamina,3)} m\xB2 \xB7 \u03BB ${le(Ha.lambda,3)}`:"sin l\xE1mina"],["Atenuaci\xF3n ac\xFAstica (referencia, no ensayada)",(()=>{let a=js(n,i,id(i));return a.fiable?`D<sub>n,e,A</sub> \u2248 ${Ds(a.Dne)} dB (estimaci\xF3n por ley de masa)`:"no estimable sin placa de yeso ni l\xE1mina"})()],["Huella de CO\u2082 (A1-A3, por caj\xF3n)",(()=>{try{let a=fo(n,i,Ke);return`\u2248 ${le(a.co2,1)} kg CO\u2082e \xB7 ${le(a.kg,2)} kg de material (${a.filas.map(o=>`${ct(o.nombre.split(" (")[0])} ${le(o.kg,2)} kg`).join(" \xB7 ")}). Factores gen\xE9ricos; detalle y fuentes en la Calculadora de CO\u2082`}catch{return"\u2014"}})()],...AS(Bc(i,n),i),["Flecha del caj\xF3n (estimaci\xF3n, sin ensayo)",s0(i)],["Cara interior",vn(i)?`placa de yeso ${vn(i).texto} \xB7 ${le(vn(i).masa,1)} kg/m\xB2 \xB7 \u03BB ${le(vn(i).lambda,2)} (obra; solo para el c\xE1lculo, no se suministra)`:"sin placa"]];k("datos").innerHTML=r.map(([a,o])=>`<tr><th>${a}</th><td>${o}</td></tr>`).join("")}function x0(n,e){let t=Mn(Ke,n.material);return`${n.personalizada?`<span class="badge">${sd(n)}</span> `:""}P ${le(n.P,1)} \xB7 H ${le(n.H,1)} \xB7 pared int. ${le(n.L,1)} mm<br>
    <small>L ${le(n.ancho+n.apoyoIzq+n.apoyoDer)} mm (hueco ${n.ancho}${Ls(n.alto)?` \xD7 ${n.alto}`:""} + ${n.apoyoIzq}/${n.apoyoDer}) \xB7 ${ct(t.nombre)} \xB7 testeros ${n.testero} mm \xB7 persiana ${Cn(n)==="int"?"por dentro":"por fuera"}${zs(n)?` \xB7 recrecidos ${rd(n)} mm`:""}${n.lamina?` \xB7 l\xE1mina ac\xFAstica ${n.lamina} mm`:""}${n.premarco?` \xB7 sobre premarco ${ct(nS(n.premarco))}`:""}${vn(n)?` \xB7 PYL ${vn(n).texto} (c\xE1lculo)`:""}${n.marco==="propio"?` \xB7 ${yS(n)}`:""}</small>${e===void 0?"":ES(e)}${fS(n)}`}function hd(n){try{let e=Bi(n.cfg);return{sec:e,pre:co(e,ad(n.cfg),Ke),err:ah(n.cfg,Ke.limites),per:Bc(n.cfg,e)}}catch(e){return{err:[e.message]}}}function Gn(){if(k("nLineas").textContent=et.length?`${et.length} l\xEDnea${et.length>1?"s":""}`:"",["btnTermTodas","btnDxfTodas","btnIfcTodas","btnAislanthermTodas","btnImprimir","btnExportar","btnVaciar"].forEach(r=>{k(r).disabled=!et.length}),!et.length){k("lineas").innerHTML='<p class="note">Todav\xEDa no hay l\xEDneas. Configura un caj\xF3n y pulsa \xABA\xF1adir al presupuesto\xBB. Puedes a\xF1adir tantas como ventanas tenga la obra.</p>',ja();return}let n=[],e='<div class="tabla-scroll"><table class="t lineas"><tr><th>#</th><th>Referencia</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th title="Atenuaci\xF3n ac\xFAstica estimada (ley de masa, solo referencia) y huella de producci\xF3n A1-A3 por caj\xF3n">Ac\xFAstica \xB7 CO\u2082</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th><th></th></tr>',t=0,i=!0;et.forEach((r,a)=>{let{sec:o,pre:l,err:c,per:d}=hd(r);l&&!c.length&&n.push(l.base);let p=o&&!c.length?p0(o,r.cfg):null;p&&Number.isFinite(p.co2)?t+=p.co2*r.cfg.cantidad:i=!1;let f=r.termico&&Fs(r.cfg)===r.termico.clave?r.termico:Rr(r.cfg)||null,g=f?`<span class="${f.cumpleFRsi?"":"ko"}">U ${en(f.U,3)}<br>f<sub>Rsi</sub> ${en(f.fRsi,3)}</span>${e0(r.cfg,f)}`:`<button class="btn btn-out btn-xs" data-acc="term" data-i="${a}" type="button">Calcular</button>`;e+=`<tr class="${wn===a?"editando":""}"><td>${a+1}</td><td>${ct(r.cfg.referencia)||"\u2014"}</td><td>${x0(r.cfg,d)}${c.length?`<div class="ko">${ct(c.join(" \xB7 "))}</div>`:""}</td>
      <td class="term">${g}</td><td class="term">${p?m0(p):"\u2014"}</td><td class="r">${r.cfg.cantidad}</td><td class="r">${l?Dt(l.unidad)+a0(l):"\u2014"}</td><td class="r"><b>${l?Dt(l.base):"\u2014"}</b></td>
      <td class="acc"><button class="btn btn-out btn-xs" data-acc="editar" data-i="${a}" type="button">Editar</button><button class="btn btn-out btn-xs" data-acc="dup" data-i="${a}" type="button">Duplicar</button><button class="btn btn-out btn-xs" data-acc="dxf" data-i="${a}" type="button">DXF</button><button class="btn btn-out btn-xs" data-acc="ifc" data-i="${a}" type="button">BIM</button><button class="btn btn-out btn-xs" data-acc="informe" data-i="${a}" type="button">Informe</button><button class="btn btn-out btn-xs del" data-acc="borrar" data-i="${a}" type="button" aria-label="Eliminar l\xEDnea ${a+1}">\u2715</button></td></tr>`});let s=ho(n,Ke);e+=`<tr class="subt"><td colspan="7">Base imponible</td><td class="r">${Dt(s.base)}</td><td></td></tr>
        <tr class="subt"><td colspan="7">IVA ${le(Ke.iva*100)} %</td><td class="r">${Dt(s.iva)}</td><td></td></tr>
        <tr class="total"><td colspan="7">TOTAL</td><td class="r">${Dt(s.total)}</td><td></td></tr></table></div>
        ${g0(t,i)}`,k("lineas").innerHTML=e,ja(),dS()}function LS(){if(!Qe)return;let n=Rr(Qe.cfg),e={cfg:{...Qe.cfg},termico:n?{...n,clave:Fs(Qe.cfg)}:null,flecha:Ir(Qe.cfg)};wn!==null?(et[wn]={...et[wn],...e},on(`L\xEDnea ${wn+1} actualizada`),Pr()):(et.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),...e}),on(`L\xEDnea ${et.length} a\xF1adida al presupuesto`),k("referencia").value=""),Us(),Gn(),Zt()}function NS(n){wn=n,Ae={...Bs(),...et[n].cfg},$c(),k("modoEdicion").hidden=!1,k("modoEdicion").innerHTML=`Editando la <b>l\xEDnea ${n+1}</b>${et[n].cfg.referencia?" \xB7 "+ct(et[n].cfg.referencia):""}`,k("btnAnadir").textContent=`Guardar cambios en la l\xEDnea ${n+1}`,k("btnCancelar").hidden=!1,Zt({reencuadrar:!0}),Gn(),window.scrollTo({top:0,behavior:"smooth"})}function Pr(){wn=null,k("modoEdicion").hidden=!0,k("btnAnadir").textContent="A\xF1adir al presupuesto",k("btnCancelar").hidden=!0,Gn()}k("lineas").addEventListener("click",async n=>{let e=n.target.closest("button[data-acc]");if(!e)return;let t=Number(e.dataset.i),i=et[t];if(e.dataset.acc==="editar")NS(t);else if(e.dataset.acc==="dup")et.splice(t+1,0,{...JSON.parse(JSON.stringify(i)),id:Date.now().toString(36)}),Us(),Gn(),on(`L\xEDnea ${t+1} duplicada`);else if(e.dataset.acc==="borrar"){if(!confirm(`\xBFEliminar la l\xEDnea ${t+1}${i.cfg.referencia?" ("+i.cfg.referencia+")":""}?`))return;et.splice(t,1),wn===t?Pr():wn!==null&&wn>t&&wn--,Us(),Gn()}else if(e.dataset.acc==="dxf")ud([{cfg:i.cfg,titulo:`L\xEDnea ${t+1}`}]);else if(e.dataset.acc==="ifc")dd([{cfg:i.cfg,titulo:`L\xEDnea ${t+1}`}]);else if(e.dataset.acc==="term"){e.disabled=!0,e.textContent="\u2026";try{await qa(i.cfg)}catch(s){on("Error: "+s.message)}Gn(),Wa()}else e.dataset.acc==="informe"&&M0(i.cfg,`L\xEDnea ${t+1}`)});async function DS(){let n=k("btnTermTodas");n.disabled=!0;try{for(let e=0;e<et.length;e++)if(!Rr(et[e].cfg)){n.textContent=`Calculando ${e+1}/${et.length}\u2026`;try{await qa(et[e].cfg)}catch(t){on(`L\xEDnea ${e+1}: ${t.message}`)}}}finally{n.textContent="Calcular t\xE9rmica de todas",n.disabled=!1,Gn(),Wa()}}function Ya(n,e,t){let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e],{type:t})),i.download=n,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1e3)}var Fc=n=>(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w-]+/g,"_").slice(0,30);function ud(n){let e=n.map(({cfg:s,titulo:r})=>({sec:Bi(s),cfg:{...s,fecha:Vm(),catalogoPlacas:as},titulo:r})),t,i;if(e.length===1){let{sec:s,cfg:r,titulo:a}=e[0];i=e[0].titulo?Qc(e):Fd(s,r),t=`cajon_tunel_${s.grande?"GF_":""}P${s.P}_L${s.L}_H${s.H}${zs(r)?`_R${r.recSup||0}-${r.recInt||0}-${r.recExt||0}`:""}_${r.ancho+r.apoyoIzq+r.apoyoDer}mm${r.referencia?"_"+Fc(r.referencia):""}${a?"_"+Fc(a):""}.dxf`}else i=Qc(e),t=`presupuesto_cajon_tunel_${e.length}_lineas.dxf`;Ya(t,Ud(i),"application/dxf"),on(`DXF descargado: ${t}`)}function dd(n){let e=n.map(({cfg:a,titulo:o})=>{let l=Bi(a),c=Mn(Ke,a.material);return{sec:l,cfg:a,pre:co(l,a,Ke),termico:Rr(a),titulo:o,matEPS:{nombre:c.nombre,lambda:c.lambda,densidad:c.densidad},matRec:{nombre:Un.nombre,lambda:Un.lambda,densidad:Un.densidad},lamina:Ha,placa:vn(a),persiana:Bc(a,l),cp:tn.CP_PERSIANA}}),t=e.filter(a=>!a.termico).length,i=e[0].cfg,s=e[0].sec,r=e.length===1?`cajon_tunel_${s.grande?"GF_":""}P${s.P}_L${s.L}_H${s.H}_${i.ancho+i.apoyoIzq+i.apoyoDer}mm${i.referencia?"_"+Fc(i.referencia):""}${e[0].titulo?"_"+Fc(e[0].titulo):""}.ifc`:`presupuesto_cajon_tunel_${e.length}_lineas.ifc`;Ya(r,zd(e,{nombreArchivo:r,condiciones:Wt,nucleo:Nc}),"application/x-step"),on(`BIM descargado: ${r}${t?` \xB7 ${t===1&&e.length===1?"sin":t+" sin"} resultados t\xE9rmicos (calcula antes para incluirlos)`:""}`)}function _0(n){return Um(n.map(({cfg:e,titulo:t})=>({nombre:`${t?t+" \xB7 ":""}${e.referencia?e.referencia+" \xB7 ":""}P${e.P} L${e.L} H${e.H}${zs(e)?` \xB7 rec. ${e.recSup||0}/${e.recInt||0}/${e.recExt||0}`:""}`,modelo:Km(e),ti:Wt.ti,te:Wt.te})))}function y0(n){let e=JSON.stringify(_0(n));try{localStorage.setItem(YM,e)}catch{Ya("Aislantherm_v2_cajon.json",e,"application/json"),on("No se pudo pasar directamente: abre el .json descargado en Aislantherm v2");return}window.open(ZM,"_blank")}function v0(n,e){k("impresion").className="impresion "+e,k("impresion").innerHTML=n,setTimeout(()=>window.print(),60)}var b0=n=>`<div class="f-cab"><span class="logo">AISLAN<b>TECH</b></span><div><b>${n}</b><br>${Vm()}</div></div>`;async function M0(n,e=""){on("Preparando el informe t\xE9rmico\u2026");let t;try{t=await qa(n)}catch(d){on("Error en el c\xE1lculo: "+d.message);return}let i=t.resumen,s=Bi(n),r=Mn(Ke,n.material),a=document.createElement("canvas");a.width=1100,a.height=900,nd(a,t.r,t.modelo,Wt);let o=t.r,l=Object.values(t.modelo.materiales),c=`${b0("Informe t\xE9rmico \xB7 caj\xF3n t\xFAnel a medida")}
  <h3>${ct(e)}${n.referencia?" \xB7 "+ct(n.referencia):""}</h3>
  <p>${s.catalogo?"Secci\xF3n de cat\xE1logo":`<b>${s.grande?"Secci\xF3n de gran formato (pared exterior \xD7 1,8 y tapa \xD7 1,5)":"Secci\xF3n personalizada"} (pendiente de revisi\xF3n t\xE9cnica)</b>`}: profundidad ${le(s.P,1)} mm, altura ${le(s.H,1)} mm, pared interior ${le(s.L,1)} mm, \xD8 c\xE1mara del rollo ${le(s.rollo.D,1)} mm. Longitud ${le(n.ancho+n.apoyoIzq+n.apoyoDer)} mm.${zs(n)?` Recrecidos de ${ct(Un.nombre)} (\u03BB ${le(Un.lambda,3)}): ${rd(n)} mm; secci\xF3n total ${le(s.envolvente.ancho,1)} \xD7 ${le(s.envolvente.alto,1)} mm.`:""}</p>
  <div class="kpis imp">${t0(i)}<div class="kpi"><div class="kpi-l">L<sup>2D</sup></div><div class="kpi-v">${en(i.L2D,4)} <small>W/(m\xB7K)</small></div></div></div>
  <div class="f-g"><img src="${a.toDataURL("image/png")}" alt="Campo de temperaturas"><div>${po(s,n,as)}</div></div>
  <h3>Materiales</h3>
  <table class="t">${l.map(d=>`<tr><th>${ct(d.nombre)}</th><td>${d.kind==="solid"?"\u03BB = "+le(d.k,3)+" W/(m\xB7K)":d.kind==="cav_vent"?"ambiente exterior, Rs = 0,13 m\xB2K/W":d.kind==="cav_slight"?"2 \xB7 \u03BBeq (ISO 10077-2)":"\u03BBeq seg\xFAn ISO 10077-2 (cavidad no ventilada)"}</td></tr>`).join("")}</table>
  <h3>Condiciones y m\xE9todo</h3>
  <table class="t">
    <tr><th>Temperaturas</th><td>\u03B8i = ${Wt.ti} \xB0C \xB7 \u03B8e = ${Wt.te} \xB0C</td></tr>
    <tr><th>U (ISO 10077-2)</th><td>Rsi = 0,13 \xB7 Rse = 0,04 m\xB2K/W \xB7 U = L2D / altura de la cara interior (${le(s.envolvente.alto,1)} mm)</td></tr>
    <tr><th>fRsi (ISO 13788)</th><td>Rsi = 0,25 m\xB2K/W \xB7 criterio fRsi \u2265 ${le(Wt.fRsiMin,2)}</td></tr>
    <tr><th>Contornos</th><td>Cara interior: ${vn(n)?`placa de yeso ${ct(vn(n).texto)}, \u03BB ${le(vn(n).lambda,2)}`:"EPS sin placa"} (Rsi) \xB7 cara exterior (Rse) \xB7 base y coronaci\xF3n adiab\xE1ticas (caj\xF3n aislado)</td></tr>
    <tr><th>C\xE1lculo</th><td>Diferencias finitas 2D, gradiente conjugado \xB7 resoluci\xF3n ${i.res||Wt.resolucion} \xB7 convergencia ${i.convergido?"OK":"NO"} (balance U ${o.conv.U.balance.toExponential(1)}) \xB7 independencia de malla \u0394L2D ${i.malla!==null?en(i.malla*100,2)+" %":"\u2014"} (criterio &lt; 1 %)</td></tr>
    <tr><th>Software</th><td>N\xFAcleo Aislantherm ${ct(Nc)}. Bater\xEDa de verificaci\xF3n con soluciones exactas (muro multicapa, Laplace 2D, \u03BBeq de cavidades, regiones anidadas): 9/9 casos OK.</td></tr>
  </table>
  <p class="note"><b>Alcance.</b> C\xE1lculo del caj\xF3n aislado, con base y coronaci\xF3n adiab\xE1ticas. No incluye el puente t\xE9rmico de su instalaci\xF3n en obra (muro, dintel, carpinter\xEDa, gu\xEDa). Para \u03A8 y el fRsi en obra hay que modelar el encuentro completo en Aislantherm v2. Los \u03BB son ${Ke.ejemplo?"orientativos":"los de la tarifa"}: para documentaci\xF3n oficial usa el \u03BBD declarado (DoP) del material.${s.catalogo?"":" La geometr\xEDa personalizada se genera con las reglas del modelo CAD de cat\xE1logo y debe revisarse antes de fabricar."}</p>`;v0(c,"informe")}function OS(){let n=[],e=0,t=!0,i="";et.forEach((r,a)=>{let{sec:o,pre:l,per:c,err:d}=hd(r);if(!l)return;n.push(l.base);let p=Rr(r.cfg),f=d.length?null:p0(o,r.cfg);f&&Number.isFinite(f.co2)?e+=f.co2*r.cfg.cantidad:t=!1,i+=`<tr><td>${a+1}</td><td class="mini">${po(o,r.cfg,as)}</td><td><b>${ct(r.cfg.referencia)||"\u2014"}</b><br>${x0(r.cfg,c)}</td>
      <td>${p?`U ${en(p.U,3)}<br>fRsi ${en(p.fRsi,3)}${e0(r.cfg,p)}`:"\u2014"}</td><td>${f?m0(f):"\u2014"}</td><td class="r">${r.cfg.cantidad}</td><td class="r">${Dt(l.unidad)}${a0(l)}</td><td class="r">${Dt(l.base)}</td></tr>`});let s=ho(n,Ke);v0(`${b0("Presupuesto \xB7 caj\xF3n t\xFAnel a medida")}
    <table class="t lineas"><tr><th>#</th><th>Secci\xF3n</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th>Ac\xFAstica \xB7 CO\u2082</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th></tr>${i}
    <tr class="subt"><td colspan="7">Base imponible</td><td class="r">${Dt(s.base)}</td></tr><tr class="subt"><td colspan="7">IVA ${le(Ke.iva*100)} %</td><td class="r">${Dt(s.iva)}</td></tr>
    <tr class="total"><td colspan="7">TOTAL</td><td class="r">${Dt(s.total)}</td></tr></table>
    ${g0(e,t)}
    <p class="note">${Ke.ejemplo?"<b>TARIFA DE EJEMPLO, sin validez comercial.</b> ":""}Precio orientativo sujeto a revisi\xF3n t\xE9cnica. U y fRsi: caj\xF3n aislado, c\xE1lculo Aislantherm v2 (Rsi 0,13 / 0,25; \u03B8i ${Wt.ti} \xB0C, \u03B8e ${Wt.te} \xB0C). Las l\xEDneas personalizadas requieren revisi\xF3n t\xE9cnica antes de fabricar.</p><p class="note">${o0()}</p>${wS()}`,"presupuesto")}function US(){Ya(`presupuesto_cajon_tunel_${new Date().toISOString().slice(0,10)}.json`,JSON.stringify({formato:"aislantech-presupuesto-cajon",version:2,fecha:new Date().toISOString(),persiana:gt,lineas:et},null,1),"application/json")}function FS(n){let e=new FileReader;e.onload=()=>{try{let t=JSON.parse(e.result);if(t.formato!=="aislantech-presupuesto-cajon"||!Array.isArray(t.lineas))throw new Error("no es un presupuesto de caj\xF3n t\xFAnel");let i=t.lineas.filter(s=>s&&s.cfg).map(s=>({id:s.id||Date.now().toString(36),cfg:{...Bs(),...s.cfg},termico:s.termico||null,flecha:s.flecha||null}));if(et.length&&!confirm(`\xBFSustituir las ${et.length} l\xEDneas actuales por las ${i.length} del archivo?`))return;et=i,t.persiana&&(gt=Uc(t.persiana),qm(),u0()),Pr(),Us(),Zt(),on(`${i.length} l\xEDneas cargadas${t.persiana?" (con su persiana y viento)":""}`)}catch(t){on("Archivo no v\xE1lido: "+t.message)}},e.readAsText(n)}function on(n){let e=k("toast");e.textContent=n,e.classList.add("on"),clearTimeout(on._t),on._t=setTimeout(()=>e.classList.remove("on"),2800)}k("form").addEventListener("input",n=>{n.target.name!=="tipoSec"&&Zt()});k("form").addEventListener("change",n=>{if(n.target.name==="tipoSec"){if(n.target.value==="per")k("Pp").value=Ae.P,k("Lp").value=Ae.L,k("Hp").value=Ae.H||_i;else if(n.target.value==="gran"){let e=Or,t=(i,s,r)=>i>=e[s][0]&&i<=e[s][1]?i:r;k("Pp").value=t(Ae.P,"P",320),k("Lp").value=Ae.L,k("Hp").value=t(Ae.H,"H",320)}Zm()}Zt()});k("form").addEventListener("submit",n=>n.preventDefault());k("btnAnadir").addEventListener("click",LS);k("btnCancelar").addEventListener("click",()=>{Pr(),Ae=Bs(),$c(),Zt({reencuadrar:!0})});k("btnDxf").addEventListener("click",()=>Qe&&ud([{cfg:Qe.cfg}]));k("btnIfc").addEventListener("click",()=>Qe&&dd([{cfg:Qe.cfg}]));k("btnCO2").addEventListener("click",()=>Qe&&qd(jd(Qe.sec,Qe.cfg,Ke),"../Calculadora%20de%20CO2.html"));k("btnIfcTodas").addEventListener("click",()=>dd(et.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));k("btnTermico").addEventListener("click",oS);k("btnInforme").addEventListener("click",()=>Qe&&M0(Qe.cfg,wn!==null?`L\xEDnea ${wn+1}`:"Configuraci\xF3n en edici\xF3n"));k("btnAislantherm").addEventListener("click",()=>Qe&&y0([{cfg:Qe.cfg}]));k("btnProyecto").addEventListener("click",()=>Qe&&Ya("Aislantherm_v2_cajon.json",JSON.stringify(_0([{cfg:Qe.cfg}])),"application/json"));k("btnTermTodas").addEventListener("click",DS);k("btnDxfTodas").addEventListener("click",()=>ud(et.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));k("btnAislanthermTodas").addEventListener("click",()=>y0(et.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));k("btnImprimir").addEventListener("click",OS);k("btnExportar").addEventListener("click",US);k("fichImportar").addEventListener("change",n=>{n.target.files[0]&&FS(n.target.files[0]),n.target.value=""});k("btnVaciar").addEventListener("click",()=>{confirm("\xBFVaciar el presupuesto? Se eliminan todas las l\xEDneas.")&&(et=[],Pr(),Us(),Gn())});k("muro").addEventListener("change",()=>Zt());k("corte").addEventListener("change",()=>{k("posCorte").disabled=!k("corte").checked,Zt(),k("corte").checked?gi.encuadrarCorte():gi.encuadrar()});k("posCorte").addEventListener("input",()=>Zt());k("fijaciones").addEventListener("change",()=>Zt());k("tapaReg").addEventListener("change",()=>Zt());k("simRampa").style.background=_m;document.querySelectorAll("input[name=sim]").forEach(n=>n.addEventListener("change",()=>{n.value&&k("corte").checked&&k("corte").click(),od()}));k("simSin").addEventListener("change",od);k("btnEncuadrar").addEventListener("click",()=>k("corte").checked?gi.encuadrarCorte():gi.encuadrar());k("btnReiniciar").addEventListener("click",()=>{Pr(),Ae=Bs(),$c(),Zt({reencuadrar:!0})});k("btnEnlace").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.href),on("Enlace copiado: abre esta misma configuraci\xF3n")}catch{on("No se pudo copiar; copia la direcci\xF3n de la barra del navegador")}});var BS={obraMuro:["muro",100,1e3],obraHolgura:["holgura",0,300],obraCanto:["canto",100,600]};for(let[n,[e,t,i]]of Object.entries(BS))k(n).value=Va[e],k(n).addEventListener("input",()=>{let s=Number(k(n).value);if(!(!Number.isFinite(s)||s<t||s>i)){Va[e]=s;try{localStorage.setItem(Hm,JSON.stringify(Va))}catch{}Zt()}});k("ventana").checked=mi.on;k("ventanaCierre").value=Math.round(mi.cierre*100);function S0(){mi.on=k("ventana").checked,mi.cierre=Number(k("ventanaCierre").value)/100,QM(),Zt()}k("ventanaCierre").addEventListener("input",S0);k("ventana").addEventListener("change",()=>{S0(),k("corte").checked||gi.encuadrar()});function E0(){k("pylOpciones").classList.toggle("off",!k("pyl").checked);for(let n of["pylCapas","pylEspesor","pylTipo"])k(n).disabled=!k("pyl").checked}k("pyl").addEventListener("change",E0);var A0=()=>k("obraFila").classList.toggle("off",!k("muro").checked);k("muro").addEventListener("change",A0);var zS=(Ke.servidorPrecios||"").replace(/\/api\/precios-cajon$/,"/api/order-cajon"),kS="2026-12d",fd="aislantech.presupuestador.cajon.cliente",T0=["nombre","email","telefono","direccion","cp","facturacion"],Os=(()=>{try{return JSON.parse(localStorage.getItem(fd))||{}}catch{return{}}})();for(let n of T0)k("c_"+n).value=Os[n]||"",k("c_"+n).addEventListener("input",()=>{Os[n]=k("c_"+n).value;try{localStorage.setItem(fd,JSON.stringify(Os))}catch{}ja()});k("entrega").value=nh[Os.entrega]?Os.entrega:"barcelona";k("acepto").addEventListener("change",()=>ja());k("entrega").addEventListener("change",()=>{Os.entrega=k("entrega").value;try{localStorage.setItem(fd,JSON.stringify(Os))}catch{}ja()});function w0(){let n=et.map(hd),e=n.every(i=>i.pre&&!i.err.length),t=$d(n.filter(i=>i.pre).map(i=>i.pre.base),Ke,k("entrega").value);return{calc:n,validas:e,t}}function ja(){let{calc:n,validas:e,t}=w0(),i=k("entrega").value,s=i==="taller",r=i==="consultar",a=ih(Ke),o=Math.max(0,a-t.subtotal),l=Dt(a).replace(/,00(?=\s*€)/,"");document.querySelectorAll(".pedido .envio").forEach(f=>f.classList.toggle("off",s)),k("entregaNota").textContent=i==="barcelona"?`Env\xEDo gratuito a la provincia de Barcelona (CP 08xxx) en pedidos desde ${l} sin IVA.`+(o>0&&et.length?` Te faltan ${Dt(o)}.`:""):s?"Sin portes. Taller: Riera, 3 \xB7 08393 Caldes d'Estrac (Barcelona). Te avisamos cuando est\xE9 listo.":`Fuera de la provincia de Barcelona, o en pedidos por debajo de ${l}: te enviamos el precio del transporte y el pedido se paga cuando lo confirmes.`,k("totalesPedido").innerHTML=`<tr><td>Cajones (${et.length} l\xEDnea${et.length===1?"":"s"})</td><td class="r">${Dt(t.subtotal)}</td></tr>
    <tr><td>${s?"Portes (recogida en taller)":r?"Transporte":"Portes (provincia de Barcelona)"}</td><td class="r">${r?"a consultar":Dt(t.portes)}</td></tr>
    <tr><td>Base imponible${r?" (sin transporte)":""}</td><td class="r">${Dt(t.base)}</td></tr><tr><td>IVA ${le(Ke.iva*100)} %</td><td class="r">${Dt(t.iva)}</td></tr>
    <tr class="total"><td>Total${r?" sin transporte":""}</td><td class="r">${Dt(t.total)}</td></tr>`;let c=et.length&&e?rh(i,t.subtotal,void 0,Ke):"",d=gS(n),p=et.length?e?et.some(f=>n0(f.cfg))?"Calculando la flecha de las l\xEDneas\u2026":c?c+" Elige recogida en taller o consulta el transporte.":!r&&!Ke.preciosServidor?"No se han podido cargar los precios vigentes: recarga la p\xE1gina.":"":"Corrige las l\xEDneas marcadas en rojo.":"A\xF1ade al menos un caj\xF3n al presupuesto.";k("btnPedido").textContent=r?"Consultar transporte por email":"Pagar con tarjeta",k("btnPedido").disabled=!!p||Ga,Ga||(k("msgPedido").className="note"+(p&&et.length?" ko":""),k("msgPedido").textContent=p||(r?"Se abre tu correo con el resumen del pedido para info@aislantech.es. Te respondemos con el precio del transporte. Plazo de entrega: 2 semanas desde el pago.":"Pago seguro con tarjeta a trav\xE9s de Redsys. Plazo de entrega: 2 semanas desde la confirmaci\xF3n del pago. Te enviamos la confirmaci\xF3n por email."),d&&et.length&&(k("msgPedido").textContent+=" "+d))}function $S(n,e,t){let i=a=>le(a,Number.isInteger(a)?0:1),r=["Hola, quiero el precio del transporte para este pedido de cajones t\xFAnel:","",...et.map((a,o)=>{let l=a.cfg,c=l.ancho+l.apoyoIzq+l.apoyoDer;return`${o+1}. ${l.referencia?`\xAB${l.referencia}\xBB `:""}${l.grande?"Gran formato \xB7 ":l.personalizada?"Personalizada \xB7 ":""}P ${i(l.P)} \xD7 H ${i(l.H)} \xB7 pared int. ${i(l.L)} mm \xB7 longitud ${c} mm \xB7 ${l.cantidad} ud \xB7 ${Dt(e[o].pre.base)} sin IVA`}),"",`Cajones: ${Dt(t.subtotal)} sin IVA (${Dt(t.total)} con IVA, sin transporte)`,"",`Entrega en: ${n.direccion}, ${n.cp}`,`Nombre o empresa: ${n.nombre}`,`Tel\xE9fono: ${n.telefono}`,`Email: ${n.email}`,n.facturacion?`Facturaci\xF3n: ${n.facturacion}`:"","","Configuraci\xF3n completa: adjunto el presupuesto guardado (.json) si lo necesit\xE1is."].filter((a,o,l)=>a!==""||l[o-1]!=="");return`mailto:info@aislantech.es?subject=${encodeURIComponent(`Consulta de transporte \xB7 caj\xF3n t\xFAnel \xB7 CP ${n.cp}`)}&body=${encodeURIComponent(r.join(`
`))}`}var Ga=!1;k("btnPedido").addEventListener("click",async()=>{if(Ga)return;let n=(p,f=!0)=>{k("msgPedido").className="note"+(f?" ko":""),k("msgPedido").textContent=p};if(wn!==null)return n("Guarda o cancela la l\xEDnea que est\xE1s editando antes de pagar.");let e=Object.fromEntries(T0.map(p=>[p,String(k("c_"+p).value||"").trim()])),t=k("entrega").value,i=t==="taller";if(!e.nombre||!e.telefono||!i&&!e.direccion)return n(i?"Completa nombre, email y tel\xE9fono.":"Completa nombre, email, tel\xE9fono y direcci\xF3n de entrega.");if(!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e.email))return n("El email no es v\xE1lido.");if(!i&&!/^\d{5}$/.test(e.cp))return n("Revisa el c\xF3digo postal (5 cifras).");let{calc:s,validas:r,t:a}=w0();if(!et.length||!r)return n("Revisa las l\xEDneas del presupuesto.");if(t==="consultar"){let p=$S(e,s,a);k("msgPedido").className="note",k("msgPedido").innerHTML=`Se abre tu correo con la consulta. Si no se abre, <a id="enlaceConsulta" href="${ct(p)}">pulsa aqu\xED</a> o escr\xEDbenos a info@aislantech.es.`,location.href=p;return}if(t==="barcelona"&&!sh(e.cp))return n("El env\xEDo gratuito es solo para la provincia de Barcelona (c\xF3digos postales 08xxx). Para otras provincias, elige \xABconsultar transporte\xBB.");let o=rh(t,a.subtotal,e.cp,Ke);if(o)return n(o);if(!k("acepto").checked)return n("Debes aceptar las condiciones de contrataci\xF3n.");let l=kc(),c={};for(let p of et)p.cfg.premarco&&l[p.cfg.premarco]&&(c[p.cfg.premarco]=l[p.cfg.premarco]);let d=new FormData;d.append("items",JSON.stringify(et.map((p,f)=>({cfg:ad(p.cfg),base:s[f].pre.base})))),d.append("premarcos",JSON.stringify(c)),d.append("cliente",JSON.stringify({nombre:e.nombre,email:e.email,telefono:e.telefono,direccion:i?"":`${e.direccion}, ${e.cp}`,codigoPostal:i?"":e.cp,facturacion:e.facturacion,aceptaCondiciones:!0,versionCondiciones:kS,fechaAceptacion:new Date().toISOString()})),d.append("entrega",t),d.append("total",a.total.toFixed(2)),Ga=!0,k("btnPedido").disabled=!0,n("Preparando el pago seguro\u2026",!1);try{let p=await fetch(zS,{method:"POST",body:d}),f=await p.text();if(!p.ok)throw new Error(f||`Error del servidor (${p.status})`);let g=document.createElement("div");g.hidden=!0,g.innerHTML=f,document.body.appendChild(g);let _=g.querySelector("form");if(!_)throw g.remove(),new Error("respuesta sin formulario de pago");n("Redirigiendo a la pasarela de pago\u2026",!1),_.submit()}catch(p){Ga=!1,n("No se ha podido iniciar el pago: "+p.message+" Si el problema contin\xFAa, escr\xEDbenos a info@aislantech.es."),k("btnPedido").disabled=!1}});async function VS(){if(!Ke.servidorPrecios)return;let n=new AbortController,e=setTimeout(()=>n.abort(),4e3);try{let t=await fetch(Ke.servidorPrecios,{cache:"no-store",signal:n.signal});if(!t.ok)throw new Error("HTTP "+t.status);let i=await t.json();if(kd(Ke,i),Ke.preciosServidor=!0,i.origen!=="panel")return;Ke.ejemplo=!1,Ke.origenPrecios="Tarifa vigente"+(i.actualizado?` (actualizada el ${new Date(i.actualizado).toLocaleDateString("es-ES")}).`:".")}catch(t){console.warn("Precios del servidor no disponibles; se usa config/tarifas.js:",t.message)}finally{clearTimeout(e)}}XM&&document.body.classList.add("interno");k("muro").checked=Ke.porDefecto.muro!==!1;A0();var GS=(async()=>{await VS(),k("avisoTarifa").hidden=!Ke.ejemplo,k("origenPrecios").textContent=Ke.origenPrecios||"",$c(),u0(),Zt({reencuadrar:!0}),Gn()})();window.PRESUPUESTADOR={estado:()=>Qe,lineas:()=>et,persiana:()=>gt,actualizar:Zt,termica:qa,cache:ni,listo:GS,tarifa:Ke,visor:gi};})();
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
