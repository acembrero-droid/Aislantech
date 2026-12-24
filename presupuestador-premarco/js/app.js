(()=>{var cp=Object.create;var $h=Object.defineProperty;var hp=Object.getOwnPropertyDescriptor;var up=Object.getOwnPropertyNames;var dp=Object.getPrototypeOf,fp=Object.prototype.hasOwnProperty;var pp=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var mp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of up(t))!fp.call(i,s)&&s!==e&&$h(i,s,{get:()=>t[s],enumerable:!(n=hp(t,s))||n.enumerable});return i};var gp=(i,t,e)=>(e=i!=null?cp(dp(i)):{},mp(t||!i||!i.__esModule?$h(e,"default",{value:i,enumerable:!0}):e,i));var Yh=pp((Ll,Dl)=>{(function(i,t){typeof Ll=="object"&&typeof Dl<"u"?Dl.exports=t():typeof define=="function"&&define.amd?define(t):(i=typeof globalThis<"u"?globalThis:i||self,i.polygonClipping=t())})(Ll,(function(){"use strict";function i(k,u){var h={label:0,sent:function(){if(A[0]&1)throw A[1];return A[1]},trys:[],ops:[]},v,I,A,z;return z={next:F(0),throw:F(1),return:F(2)},typeof Symbol=="function"&&(z[Symbol.iterator]=function(){return this}),z;function F(N){return function(Q){return O([N,Q])}}function O(N){if(v)throw new TypeError("Generator is already executing.");for(;h;)try{if(v=1,I&&(A=N[0]&2?I.return:N[0]?I.throw||((A=I.return)&&A.call(I),0):I.next)&&!(A=A.call(I,N[1])).done)return A;switch(I=0,A&&(N=[N[0]&2,A.value]),N[0]){case 0:case 1:A=N;break;case 4:return h.label++,{value:N[1],done:!1};case 5:h.label++,I=N[1],N=[0];continue;case 7:N=h.ops.pop(),h.trys.pop();continue;default:if(A=h.trys,!(A=A.length>0&&A[A.length-1])&&(N[0]===6||N[0]===2)){h=0;continue}if(N[0]===3&&(!A||N[1]>A[0]&&N[1]<A[3])){h.label=N[1];break}if(N[0]===6&&h.label<A[1]){h.label=A[1],A=N;break}if(A&&h.label<A[2]){h.label=A[2],h.ops.push(N);break}A[2]&&h.ops.pop(),h.trys.pop();continue}N=u.call(k,h)}catch(Q){N=[6,Q],I=0}finally{v=A=0}if(N[0]&5)throw N[1];return{value:N[0]?N[1]:void 0,done:!0}}}var t=(function(){function k(u,h){this.next=null,this.key=u,this.data=h,this.left=null,this.right=null}return k})();function e(k,u){return k>u?1:k<u?-1:0}function n(k,u,h){for(var v=new t(null,null),I=v,A=v;;){var z=h(k,u.key);if(z<0){if(u.left===null)break;if(h(k,u.left.key)<0){var F=u.left;if(u.left=F.right,F.right=u,u=F,u.left===null)break}A.left=u,A=u,u=u.left}else if(z>0){if(u.right===null)break;if(h(k,u.right.key)>0){var F=u.right;if(u.right=F.left,F.left=u,u=F,u.right===null)break}I.right=u,I=u,u=u.right}else break}return I.right=u.left,A.left=u.right,u.left=v.right,u.right=v.left,u}function s(k,u,h,v){var I=new t(k,u);if(h===null)return I.left=I.right=null,I;h=n(k,h,v);var A=v(k,h.key);return A<0?(I.left=h.left,I.right=h,h.left=null):A>=0&&(I.right=h.right,I.left=h,h.right=null),I}function r(k,u,h){var v=null,I=null;if(u){u=n(k,u,h);var A=h(u.key,k);A===0?(v=u.left,I=u.right):A<0?(I=u.right,u.right=null,v=u):(v=u.left,u.left=null,I=u)}return{left:v,right:I}}function a(k,u,h){return u===null?k:(k===null||(u=n(k.key,u,h),u.left=k),u)}function o(k,u,h,v,I){if(k){v(""+u+(h?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+I(k)+`
`);var A=u+(h?"    ":"\u2502   ");k.left&&o(k.left,A,!1,v,I),k.right&&o(k.right,A,!0,v,I)}}var l=(function(){function k(u){u===void 0&&(u=e),this._root=null,this._size=0,this._comparator=u}return k.prototype.insert=function(u,h){return this._size++,this._root=s(u,h,this._root,this._comparator)},k.prototype.add=function(u,h){var v=new t(u,h);this._root===null&&(v.left=v.right=null,this._size++,this._root=v);var I=this._comparator,A=n(u,this._root,I),z=I(u,A.key);return z===0?this._root=A:(z<0?(v.left=A.left,v.right=A,A.left=null):z>0&&(v.right=A.right,v.left=A,A.right=null),this._size++,this._root=v),this._root},k.prototype.remove=function(u){this._root=this._remove(u,this._root,this._comparator)},k.prototype._remove=function(u,h,v){var I;if(h===null)return null;h=n(u,h,v);var A=v(u,h.key);return A===0?(h.left===null?I=h.right:(I=n(u,h.left,v),I.right=h.right),this._size--,I):h},k.prototype.pop=function(){var u=this._root;if(u){for(;u.left;)u=u.left;return this._root=n(u.key,this._root,this._comparator),this._root=this._remove(u.key,this._root,this._comparator),{key:u.key,data:u.data}}return null},k.prototype.findStatic=function(u){for(var h=this._root,v=this._comparator;h;){var I=v(u,h.key);if(I===0)return h;I<0?h=h.left:h=h.right}return null},k.prototype.find=function(u){return this._root&&(this._root=n(u,this._root,this._comparator),this._comparator(u,this._root.key)!==0)?null:this._root},k.prototype.contains=function(u){for(var h=this._root,v=this._comparator;h;){var I=v(u,h.key);if(I===0)return!0;I<0?h=h.left:h=h.right}return!1},k.prototype.forEach=function(u,h){for(var v=this._root,I=[],A=!1;!A;)v!==null?(I.push(v),v=v.left):I.length!==0?(v=I.pop(),u.call(h,v),v=v.right):A=!0;return this},k.prototype.range=function(u,h,v,I){for(var A=[],z=this._comparator,F=this._root,O;A.length!==0||F;)if(F)A.push(F),F=F.left;else{if(F=A.pop(),O=z(F.key,h),O>0)break;if(z(F.key,u)>=0&&v.call(I,F))return this;F=F.right}return this},k.prototype.keys=function(){var u=[];return this.forEach(function(h){var v=h.key;return u.push(v)}),u},k.prototype.values=function(){var u=[];return this.forEach(function(h){var v=h.data;return u.push(v)}),u},k.prototype.min=function(){return this._root?this.minNode(this._root).key:null},k.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},k.prototype.minNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.left;)u=u.left;return u},k.prototype.maxNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.right;)u=u.right;return u},k.prototype.at=function(u){for(var h=this._root,v=!1,I=0,A=[];!v;)if(h)A.push(h),h=h.left;else if(A.length>0){if(h=A.pop(),I===u)return h;I++,h=h.right}else v=!0;return null},k.prototype.next=function(u){var h=this._root,v=null;if(u.right){for(v=u.right;v.left;)v=v.left;return v}for(var I=this._comparator;h;){var A=I(u.key,h.key);if(A===0)break;A<0?(v=h,h=h.left):h=h.right}return v},k.prototype.prev=function(u){var h=this._root,v=null;if(u.left!==null){for(v=u.left;v.right;)v=v.right;return v}for(var I=this._comparator;h;){var A=I(u.key,h.key);if(A===0)break;A<0?h=h.left:(v=h,h=h.right)}return v},k.prototype.clear=function(){return this._root=null,this._size=0,this},k.prototype.toList=function(){return p(this._root)},k.prototype.load=function(u,h,v){h===void 0&&(h=[]),v===void 0&&(v=!1);var I=u.length,A=this._comparator;if(v&&_(u,h,0,I-1,A),this._root===null)this._root=c(u,h,0,I),this._size=I;else{var z=m(this.toList(),d(u,h),A);I=this._size+I,this._root=f({head:z},0,I)}return this},k.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(k.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(k.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),k.prototype.toString=function(u){u===void 0&&(u=function(v){return String(v.key)});var h=[];return o(this._root,"",!0,function(v){return h.push(v)},u),h.join("")},k.prototype.update=function(u,h,v){var I=this._comparator,A=r(u,this._root,I),z=A.left,F=A.right;I(u,h)<0?F=s(h,v,F,I):z=s(h,v,z,I),this._root=a(z,F,I)},k.prototype.split=function(u){return r(u,this._root,this._comparator)},k.prototype[Symbol.iterator]=function(){var u,h,v;return i(this,function(I){switch(I.label){case 0:u=this._root,h=[],v=!1,I.label=1;case 1:return v?[3,6]:u===null?[3,2]:(h.push(u),u=u.left,[3,5]);case 2:return h.length===0?[3,4]:(u=h.pop(),[4,u]);case 3:return I.sent(),u=u.right,[3,5];case 4:v=!0,I.label=5;case 5:return[3,1];case 6:return[2]}})},k})();function c(k,u,h,v){var I=v-h;if(I>0){var A=h+Math.floor(I/2),z=k[A],F=u[A],O=new t(z,F);return O.left=c(k,u,h,A),O.right=c(k,u,A+1,v),O}return null}function d(k,u){for(var h=new t(null,null),v=h,I=0;I<k.length;I++)v=v.next=new t(k[I],u[I]);return v.next=null,h.next}function p(k){for(var u=k,h=[],v=!1,I=new t(null,null),A=I;!v;)u?(h.push(u),u=u.left):h.length>0?(u=A=A.next=h.pop(),u=u.right):v=!0;return A.next=null,I.next}function f(k,u,h){var v=h-u;if(v>0){var I=u+Math.floor(v/2),A=f(k,u,I),z=k.head;return z.left=A,k.head=k.head.next,z.right=f(k,I+1,h),z}return null}function m(k,u,h){for(var v=new t(null,null),I=v,A=k,z=u;A!==null&&z!==null;)h(A.key,z.key)<0?(I.next=A,A=A.next):(I.next=z,z=z.next),I=I.next;return A!==null?I.next=A:z!==null&&(I.next=z),v.next}function _(k,u,h,v,I){if(!(h>=v)){for(var A=k[h+v>>1],z=h-1,F=v+1;;){do z++;while(I(k[z],A)<0);do F--;while(I(k[F],A)>0);if(z>=F)break;var O=k[z];k[z]=k[F],k[F]=O,O=u[z],u[z]=u[F],u[F]=O}_(k,u,h,F,I),_(k,u,F+1,v,I)}}let b=(k,u)=>k.ll.x<=u.x&&u.x<=k.ur.x&&k.ll.y<=u.y&&u.y<=k.ur.y,x=(k,u)=>{if(u.ur.x<k.ll.x||k.ur.x<u.ll.x||u.ur.y<k.ll.y||k.ur.y<u.ll.y)return null;let h=k.ll.x<u.ll.x?u.ll.x:k.ll.x,v=k.ur.x<u.ur.x?k.ur.x:u.ur.x,I=k.ll.y<u.ll.y?u.ll.y:k.ll.y,A=k.ur.y<u.ur.y?k.ur.y:u.ur.y;return{ll:{x:h,y:I},ur:{x:v,y:A}}},g=Number.EPSILON;g===void 0&&(g=Math.pow(2,-52));let M=g*g,S=(k,u)=>{if(-g<k&&k<g&&-g<u&&u<g)return 0;let h=k-u;return h*h<M*k*u?0:k<u?-1:1};class w{constructor(){this.reset()}reset(){this.xRounder=new C,this.yRounder=new C}round(u,h){return{x:this.xRounder.round(u),y:this.yRounder.round(h)}}}class C{constructor(){this.tree=new l,this.round(0)}round(u){let h=this.tree.add(u),v=this.tree.prev(h);if(v!==null&&S(h.key,v.key)===0)return this.tree.remove(u),v.key;let I=this.tree.next(h);return I!==null&&S(h.key,I.key)===0?(this.tree.remove(u),I.key):u}}let P=new w,y=11102230246251565e-32,T=134217729,X=(3+8*y)*y;function U(k,u,h,v,I){let A,z,F,O,N=u[0],Q=v[0],E=0,B=0;Q>N==Q>-N?(A=N,N=u[++E]):(A=Q,Q=v[++B]);let G=0;if(E<k&&B<h)for(Q>N==Q>-N?(z=N+A,F=A-(z-N),N=u[++E]):(z=Q+A,F=A-(z-Q),Q=v[++B]),A=z,F!==0&&(I[G++]=F);E<k&&B<h;)Q>N==Q>-N?(z=A+N,O=z-A,F=A-(z-O)+(N-O),N=u[++E]):(z=A+Q,O=z-A,F=A-(z-O)+(Q-O),Q=v[++B]),A=z,F!==0&&(I[G++]=F);for(;E<k;)z=A+N,O=z-A,F=A-(z-O)+(N-O),N=u[++E],A=z,F!==0&&(I[G++]=F);for(;B<h;)z=A+Q,O=z-A,F=A-(z-O)+(Q-O),Q=v[++B],A=z,F!==0&&(I[G++]=F);return(A!==0||G===0)&&(I[G++]=A),G}function D(k,u){let h=u[0];for(let v=1;v<k;v++)h+=u[v];return h}function $(k){return new Float64Array(k)}let et=(3+16*y)*y,L=(2+12*y)*y,Y=(9+64*y)*y*y,j=$(4),Z=$(8),ht=$(12),q=$(16),tt=$(4);function at(k,u,h,v,I,A,z){let F,O,N,Q,E,B,G,ot,st,ct,dt,Pt,ut,Et,Bt,pt,Yt,oe,Ce=k-I,en=h-I,Ye=u-A,hn=v-A;Et=Ce*hn,B=T*Ce,G=B-(B-Ce),ot=Ce-G,B=T*hn,st=B-(B-hn),ct=hn-st,Bt=ot*ct-(Et-G*st-ot*st-G*ct),pt=Ye*en,B=T*Ye,G=B-(B-Ye),ot=Ye-G,B=T*en,st=B-(B-en),ct=en-st,Yt=ot*ct-(pt-G*st-ot*st-G*ct),dt=Bt-Yt,E=Bt-dt,j[0]=Bt-(dt+E)+(E-Yt),Pt=Et+dt,E=Pt-Et,ut=Et-(Pt-E)+(dt-E),dt=ut-pt,E=ut-dt,j[1]=ut-(dt+E)+(E-pt),oe=Pt+dt,E=oe-Pt,j[2]=Pt-(oe-E)+(dt-E),j[3]=oe;let Mn=D(4,j),mi=L*z;if(Mn>=mi||-Mn>=mi||(E=k-Ce,F=k-(Ce+E)+(E-I),E=h-en,N=h-(en+E)+(E-I),E=u-Ye,O=u-(Ye+E)+(E-A),E=v-hn,Q=v-(hn+E)+(E-A),F===0&&O===0&&N===0&&Q===0)||(mi=Y*z+X*Math.abs(Mn),Mn+=Ce*Q+hn*F-(Ye*N+en*O),Mn>=mi||-Mn>=mi))return Mn;Et=F*hn,B=T*F,G=B-(B-F),ot=F-G,B=T*hn,st=B-(B-hn),ct=hn-st,Bt=ot*ct-(Et-G*st-ot*st-G*ct),pt=O*en,B=T*O,G=B-(B-O),ot=O-G,B=T*en,st=B-(B-en),ct=en-st,Yt=ot*ct-(pt-G*st-ot*st-G*ct),dt=Bt-Yt,E=Bt-dt,tt[0]=Bt-(dt+E)+(E-Yt),Pt=Et+dt,E=Pt-Et,ut=Et-(Pt-E)+(dt-E),dt=ut-pt,E=ut-dt,tt[1]=ut-(dt+E)+(E-pt),oe=Pt+dt,E=oe-Pt,tt[2]=Pt-(oe-E)+(dt-E),tt[3]=oe;let jn=U(4,j,4,tt,Z);Et=Ce*Q,B=T*Ce,G=B-(B-Ce),ot=Ce-G,B=T*Q,st=B-(B-Q),ct=Q-st,Bt=ot*ct-(Et-G*st-ot*st-G*ct),pt=Ye*N,B=T*Ye,G=B-(B-Ye),ot=Ye-G,B=T*N,st=B-(B-N),ct=N-st,Yt=ot*ct-(pt-G*st-ot*st-G*ct),dt=Bt-Yt,E=Bt-dt,tt[0]=Bt-(dt+E)+(E-Yt),Pt=Et+dt,E=Pt-Et,ut=Et-(Pt-E)+(dt-E),dt=ut-pt,E=ut-dt,tt[1]=ut-(dt+E)+(E-pt),oe=Pt+dt,E=oe-Pt,tt[2]=Pt-(oe-E)+(dt-E),tt[3]=oe;let qs=U(jn,Z,4,tt,ht);Et=F*Q,B=T*F,G=B-(B-F),ot=F-G,B=T*Q,st=B-(B-Q),ct=Q-st,Bt=ot*ct-(Et-G*st-ot*st-G*ct),pt=O*N,B=T*O,G=B-(B-O),ot=O-G,B=T*N,st=B-(B-N),ct=N-st,Yt=ot*ct-(pt-G*st-ot*st-G*ct),dt=Bt-Yt,E=Bt-dt,tt[0]=Bt-(dt+E)+(E-Yt),Pt=Et+dt,E=Pt-Et,ut=Et-(Pt-E)+(dt-E),dt=ut-pt,E=ut-dt,tt[1]=ut-(dt+E)+(E-pt),oe=Pt+dt,E=oe-Pt,tt[2]=Pt-(oe-E)+(dt-E),tt[3]=oe;let ra=U(qs,ht,4,tt,q);return q[ra-1]}function yt(k,u,h,v,I,A){let z=(u-A)*(h-I),F=(k-I)*(v-A),O=z-F,N=Math.abs(z+F);return Math.abs(O)>=et*N?O:-at(k,u,h,v,I,A,N)}let Ct=(k,u)=>k.x*u.y-k.y*u.x,it=(k,u)=>k.x*u.x+k.y*u.y,xt=(k,u,h)=>{let v=yt(k.x,k.y,u.x,u.y,h.x,h.y);return v>0?-1:v<0?1:0},At=k=>Math.sqrt(it(k,k)),Ft=(k,u,h)=>{let v={x:u.x-k.x,y:u.y-k.y},I={x:h.x-k.x,y:h.y-k.y};return Ct(I,v)/At(I)/At(v)},St=(k,u,h)=>{let v={x:u.x-k.x,y:u.y-k.y},I={x:h.x-k.x,y:h.y-k.y};return it(I,v)/At(I)/At(v)},kt=(k,u,h)=>u.y===0?null:{x:k.x+u.x/u.y*(h-k.y),y:h},xe=(k,u,h)=>u.x===0?null:{x:h,y:k.y+u.y/u.x*(h-k.x)},Gt=(k,u,h,v)=>{if(u.x===0)return xe(h,v,k.x);if(v.x===0)return xe(k,u,h.x);if(u.y===0)return kt(h,v,k.y);if(v.y===0)return kt(k,u,h.y);let I=Ct(u,v);if(I==0)return null;let A={x:h.x-k.x,y:h.y-k.y},z=Ct(A,u)/I,F=Ct(A,v)/I,O=k.x+F*u.x,N=h.x+z*v.x,Q=k.y+F*u.y,E=h.y+z*v.y,B=(O+N)/2,G=(Q+E)/2;return{x:B,y:G}};class Ht{static compare(u,h){let v=Ht.comparePoints(u.point,h.point);return v!==0?v:(u.point!==h.point&&u.link(h),u.isLeft!==h.isLeft?u.isLeft?1:-1:lt.compare(u.segment,h.segment))}static comparePoints(u,h){return u.x<h.x?-1:u.x>h.x?1:u.y<h.y?-1:u.y>h.y?1:0}constructor(u,h){u.events===void 0?u.events=[this]:u.events.push(this),this.point=u,this.isLeft=h}link(u){if(u.point===this.point)throw new Error("Tried to link already linked events");let h=u.point.events;for(let v=0,I=h.length;v<I;v++){let A=h[v];this.point.events.push(A),A.point=this.point}this.checkForConsuming()}checkForConsuming(){let u=this.point.events.length;for(let h=0;h<u;h++){let v=this.point.events[h];if(v.segment.consumedBy===void 0)for(let I=h+1;I<u;I++){let A=this.point.events[I];A.consumedBy===void 0&&v.otherSE.point.events===A.otherSE.point.events&&v.segment.consume(A.segment)}}}getAvailableLinkedEvents(){let u=[];for(let h=0,v=this.point.events.length;h<v;h++){let I=this.point.events[h];I!==this&&!I.segment.ringOut&&I.segment.isInResult()&&u.push(I)}return u}getLeftmostComparator(u){let h=new Map,v=I=>{let A=I.otherSE;h.set(I,{sine:Ft(this.point,u.point,A.point),cosine:St(this.point,u.point,A.point)})};return(I,A)=>{h.has(I)||v(I),h.has(A)||v(A);let{sine:z,cosine:F}=h.get(I),{sine:O,cosine:N}=h.get(A);return z>=0&&O>=0?F<N?1:F>N?-1:0:z<0&&O<0?F<N?-1:F>N?1:0:O<z?-1:O>z?1:0}}}let Kt=0;class lt{static compare(u,h){let v=u.leftSE.point.x,I=h.leftSE.point.x,A=u.rightSE.point.x,z=h.rightSE.point.x;if(z<v)return 1;if(A<I)return-1;let F=u.leftSE.point.y,O=h.leftSE.point.y,N=u.rightSE.point.y,Q=h.rightSE.point.y;if(v<I){if(O<F&&O<N)return 1;if(O>F&&O>N)return-1;let E=u.comparePoint(h.leftSE.point);if(E<0)return 1;if(E>0)return-1;let B=h.comparePoint(u.rightSE.point);return B!==0?B:-1}if(v>I){if(F<O&&F<Q)return-1;if(F>O&&F>Q)return 1;let E=h.comparePoint(u.leftSE.point);if(E!==0)return E;let B=u.comparePoint(h.rightSE.point);return B<0?1:B>0?-1:1}if(F<O)return-1;if(F>O)return 1;if(A<z){let E=h.comparePoint(u.rightSE.point);if(E!==0)return E}if(A>z){let E=u.comparePoint(h.rightSE.point);if(E<0)return 1;if(E>0)return-1}if(A!==z){let E=N-F,B=A-v,G=Q-O,ot=z-I;if(E>B&&G<ot)return 1;if(E<B&&G>ot)return-1}return A>z?1:A<z||N<Q?-1:N>Q?1:u.id<h.id?-1:u.id>h.id?1:0}constructor(u,h,v,I){this.id=++Kt,this.leftSE=u,u.segment=this,u.otherSE=h,this.rightSE=h,h.segment=this,h.otherSE=u,this.rings=v,this.windings=I}static fromRing(u,h,v){let I,A,z,F=Ht.comparePoints(u,h);if(F<0)I=u,A=h,z=1;else if(F>0)I=h,A=u,z=-1;else throw new Error(`Tried to create degenerate segment at [${u.x}, ${u.y}]`);let O=new Ht(I,!0),N=new Ht(A,!1);return new lt(O,N,[v],[z])}replaceRightSE(u){this.rightSE=u,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let u=this.leftSE.point.y,h=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:u<h?u:h},ur:{x:this.rightSE.point.x,y:u>h?u:h}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(u){return u.x===this.leftSE.point.x&&u.y===this.leftSE.point.y||u.x===this.rightSE.point.x&&u.y===this.rightSE.point.y}comparePoint(u){if(this.isAnEndpoint(u))return 0;let h=this.leftSE.point,v=this.rightSE.point,I=this.vector();if(h.x===v.x)return u.x===h.x?0:u.x<h.x?1:-1;let A=(u.y-h.y)/I.y,z=h.x+A*I.x;if(u.x===z)return 0;let F=(u.x-h.x)/I.x,O=h.y+F*I.y;return u.y===O?0:u.y<O?-1:1}getIntersection(u){let h=this.bbox(),v=u.bbox(),I=x(h,v);if(I===null)return null;let A=this.leftSE.point,z=this.rightSE.point,F=u.leftSE.point,O=u.rightSE.point,N=b(h,F)&&this.comparePoint(F)===0,Q=b(v,A)&&u.comparePoint(A)===0,E=b(h,O)&&this.comparePoint(O)===0,B=b(v,z)&&u.comparePoint(z)===0;if(Q&&N)return B&&!E?z:!B&&E?O:null;if(Q)return E&&A.x===O.x&&A.y===O.y?null:A;if(N)return B&&z.x===F.x&&z.y===F.y?null:F;if(B&&E)return null;if(B)return z;if(E)return O;let G=Gt(A,this.vector(),F,u.vector());return G===null||!b(I,G)?null:P.round(G.x,G.y)}split(u){let h=[],v=u.events!==void 0,I=new Ht(u,!0),A=new Ht(u,!1),z=this.rightSE;this.replaceRightSE(A),h.push(A),h.push(I);let F=new lt(I,z,this.rings.slice(),this.windings.slice());return Ht.comparePoints(F.leftSE.point,F.rightSE.point)>0&&F.swapEvents(),Ht.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),v&&(I.checkForConsuming(),A.checkForConsuming()),h}swapEvents(){let u=this.rightSE;this.rightSE=this.leftSE,this.leftSE=u,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let h=0,v=this.windings.length;h<v;h++)this.windings[h]*=-1}consume(u){let h=this,v=u;for(;h.consumedBy;)h=h.consumedBy;for(;v.consumedBy;)v=v.consumedBy;let I=lt.compare(h,v);if(I!==0){if(I>0){let A=h;h=v,v=A}if(h.prev===v){let A=h;h=v,v=A}for(let A=0,z=v.rings.length;A<z;A++){let F=v.rings[A],O=v.windings[A],N=h.rings.indexOf(F);N===-1?(h.rings.push(F),h.windings.push(O)):h.windings[N]+=O}v.rings=null,v.windings=null,v.consumedBy=h,v.leftSE.consumedBy=h.leftSE,v.rightSE.consumedBy=h.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let u=this.prev.consumedBy||this.prev;this._beforeState=u.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let u=this.beforeState();this._afterState={rings:u.rings.slice(0),windings:u.windings.slice(0),multiPolys:[]};let h=this._afterState.rings,v=this._afterState.windings,I=this._afterState.multiPolys;for(let F=0,O=this.rings.length;F<O;F++){let N=this.rings[F],Q=this.windings[F],E=h.indexOf(N);E===-1?(h.push(N),v.push(Q)):v[E]+=Q}let A=[],z=[];for(let F=0,O=h.length;F<O;F++){if(v[F]===0)continue;let N=h[F],Q=N.poly;if(z.indexOf(Q)===-1)if(N.isExterior)A.push(Q);else{z.indexOf(Q)===-1&&z.push(Q);let E=A.indexOf(N.poly);E!==-1&&A.splice(E,1)}}for(let F=0,O=A.length;F<O;F++){let N=A[F].multiPoly;I.indexOf(N)===-1&&I.push(N)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let u=this.beforeState().multiPolys,h=this.afterState().multiPolys;switch(de.type){case"union":{let v=u.length===0,I=h.length===0;this._isInResult=v!==I;break}case"intersection":{let v,I;u.length<h.length?(v=u.length,I=h.length):(v=h.length,I=u.length),this._isInResult=I===de.numMultiPolys&&v<I;break}case"xor":{let v=Math.abs(u.length-h.length);this._isInResult=v%2===1;break}case"difference":{let v=I=>I.length===1&&I[0].isSubject;this._isInResult=v(u)!==v(h);break}default:throw new Error(`Unrecognized operation type found ${de.type}`)}return this._isInResult}}class mt{constructor(u,h,v){if(!Array.isArray(u)||u.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=h,this.isExterior=v,this.segments=[],typeof u[0][0]!="number"||typeof u[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let I=P.round(u[0][0],u[0][1]);this.bbox={ll:{x:I.x,y:I.y},ur:{x:I.x,y:I.y}};let A=I;for(let z=1,F=u.length;z<F;z++){if(typeof u[z][0]!="number"||typeof u[z][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let O=P.round(u[z][0],u[z][1]);O.x===A.x&&O.y===A.y||(this.segments.push(lt.fromRing(A,O,this)),O.x<this.bbox.ll.x&&(this.bbox.ll.x=O.x),O.y<this.bbox.ll.y&&(this.bbox.ll.y=O.y),O.x>this.bbox.ur.x&&(this.bbox.ur.x=O.x),O.y>this.bbox.ur.y&&(this.bbox.ur.y=O.y),A=O)}(I.x!==A.x||I.y!==A.y)&&this.segments.push(lt.fromRing(A,I,this))}getSweepEvents(){let u=[];for(let h=0,v=this.segments.length;h<v;h++){let I=this.segments[h];u.push(I.leftSE),u.push(I.rightSE)}return u}}class gt{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new mt(u[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let v=1,I=u.length;v<I;v++){let A=new mt(u[v],this,!1);A.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=A.bbox.ll.x),A.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=A.bbox.ll.y),A.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=A.bbox.ur.x),A.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=A.bbox.ur.y),this.interiorRings.push(A)}this.multiPoly=h}getSweepEvents(){let u=this.exteriorRing.getSweepEvents();for(let h=0,v=this.interiorRings.length;h<v;h++){let I=this.interiorRings[h].getSweepEvents();for(let A=0,z=I.length;A<z;A++)u.push(I[A])}return u}}class Rt{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof u[0][0][0]=="number"&&(u=[u])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let v=0,I=u.length;v<I;v++){let A=new gt(u[v],this);A.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=A.bbox.ll.x),A.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=A.bbox.ll.y),A.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=A.bbox.ur.x),A.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=A.bbox.ur.y),this.polys.push(A)}this.isSubject=h}getSweepEvents(){let u=[];for(let h=0,v=this.polys.length;h<v;h++){let I=this.polys[h].getSweepEvents();for(let A=0,z=I.length;A<z;A++)u.push(I[A])}return u}}class _t{static factory(u){let h=[];for(let v=0,I=u.length;v<I;v++){let A=u[v];if(!A.isInResult()||A.ringOut)continue;let z=null,F=A.leftSE,O=A.rightSE,N=[F],Q=F.point,E=[];for(;z=F,F=O,N.push(F),F.point!==Q;)for(;;){let B=F.getAvailableLinkedEvents();if(B.length===0){let st=N[0].point,ct=N[N.length-1].point;throw new Error(`Unable to complete output ring starting at [${st.x}, ${st.y}]. Last matching segment found ends at [${ct.x}, ${ct.y}].`)}if(B.length===1){O=B[0].otherSE;break}let G=null;for(let st=0,ct=E.length;st<ct;st++)if(E[st].point===F.point){G=st;break}if(G!==null){let st=E.splice(G)[0],ct=N.splice(st.index);ct.unshift(ct[0].otherSE),h.push(new _t(ct.reverse()));continue}E.push({index:N.length,point:F.point});let ot=F.getLeftmostComparator(z);O=B.sort(ot)[0].otherSE;break}h.push(new _t(N))}return h}constructor(u){this.events=u;for(let h=0,v=u.length;h<v;h++)u[h].segment.ringOut=this;this.poly=null}getGeom(){let u=this.events[0].point,h=[u];for(let N=1,Q=this.events.length-1;N<Q;N++){let E=this.events[N].point,B=this.events[N+1].point;xt(E,u,B)!==0&&(h.push(E),u=E)}if(h.length===1)return null;let v=h[0],I=h[1];xt(v,u,I)===0&&h.shift(),h.push(h[0]);let A=this.isExteriorRing()?1:-1,z=this.isExteriorRing()?0:h.length-1,F=this.isExteriorRing()?h.length:-1,O=[];for(let N=z;N!=F;N+=A)O.push([h[N].x,h[N].y]);return O}isExteriorRing(){if(this._isExteriorRing===void 0){let u=this.enclosingRing();this._isExteriorRing=u?!u.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let u=this.events[0];for(let I=1,A=this.events.length;I<A;I++){let z=this.events[I];Ht.compare(u,z)>0&&(u=z)}let h=u.segment.prevInResult(),v=h?h.prevInResult():null;for(;;){if(!h)return null;if(!v)return h.ringOut;if(v.ringOut!==h.ringOut)return v.ringOut.enclosingRing()!==h.ringOut?h.ringOut:h.ringOut.enclosingRing();h=v.prevInResult(),v=h?h.prevInResult():null}}}class $t{constructor(u){this.exteriorRing=u,u.poly=this,this.interiorRings=[]}addInterior(u){this.interiorRings.push(u),u.poly=this}getGeom(){let u=[this.exteriorRing.getGeom()];if(u[0]===null)return null;for(let h=0,v=this.interiorRings.length;h<v;h++){let I=this.interiorRings[h].getGeom();I!==null&&u.push(I)}return u}}class Ot{constructor(u){this.rings=u,this.polys=this._composePolys(u)}getGeom(){let u=[];for(let h=0,v=this.polys.length;h<v;h++){let I=this.polys[h].getGeom();I!==null&&u.push(I)}return u}_composePolys(u){let h=[];for(let v=0,I=u.length;v<I;v++){let A=u[v];if(!A.poly)if(A.isExteriorRing())h.push(new $t(A));else{let z=A.enclosingRing();z.poly||h.push(new $t(z)),z.poly.addInterior(A)}}return h}}class Qt{constructor(u){let h=arguments.length>1&&arguments[1]!==void 0?arguments[1]:lt.compare;this.queue=u,this.tree=new l(h),this.segments=[]}process(u){let h=u.segment,v=[];if(u.consumedBy)return u.isLeft?this.queue.remove(u.otherSE):this.tree.remove(h),v;let I=u.isLeft?this.tree.add(h):this.tree.find(h);if(!I)throw new Error(`Unable to find segment #${h.id} [${h.leftSE.point.x}, ${h.leftSE.point.y}] -> [${h.rightSE.point.x}, ${h.rightSE.point.y}] in SweepLine tree.`);let A=I,z=I,F,O;for(;F===void 0;)A=this.tree.prev(A),A===null?F=null:A.key.consumedBy===void 0&&(F=A.key);for(;O===void 0;)z=this.tree.next(z),z===null?O=null:z.key.consumedBy===void 0&&(O=z.key);if(u.isLeft){let N=null;if(F){let E=F.getIntersection(h);if(E!==null&&(h.isAnEndpoint(E)||(N=E),!F.isAnEndpoint(E))){let B=this._splitSafely(F,E);for(let G=0,ot=B.length;G<ot;G++)v.push(B[G])}}let Q=null;if(O){let E=O.getIntersection(h);if(E!==null&&(h.isAnEndpoint(E)||(Q=E),!O.isAnEndpoint(E))){let B=this._splitSafely(O,E);for(let G=0,ot=B.length;G<ot;G++)v.push(B[G])}}if(N!==null||Q!==null){let E=null;N===null?E=Q:Q===null?E=N:E=Ht.comparePoints(N,Q)<=0?N:Q,this.queue.remove(h.rightSE),v.push(h.rightSE);let B=h.split(E);for(let G=0,ot=B.length;G<ot;G++)v.push(B[G])}v.length>0?(this.tree.remove(h),v.push(u)):(this.segments.push(h),h.prev=F)}else{if(F&&O){let N=F.getIntersection(O);if(N!==null){if(!F.isAnEndpoint(N)){let Q=this._splitSafely(F,N);for(let E=0,B=Q.length;E<B;E++)v.push(Q[E])}if(!O.isAnEndpoint(N)){let Q=this._splitSafely(O,N);for(let E=0,B=Q.length;E<B;E++)v.push(Q[E])}}}this.tree.remove(h)}return v}_splitSafely(u,h){this.tree.remove(u);let v=u.rightSE;this.queue.remove(v);let I=u.split(h);return I.push(v),u.consumedBy===void 0&&this.tree.add(u),I}}let te=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,he=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class H{run(u,h,v){de.type=u,P.reset();let I=[new Rt(h,!0)];for(let E=0,B=v.length;E<B;E++)I.push(new Rt(v[E],!1));if(de.numMultiPolys=I.length,de.type==="difference"){let E=I[0],B=1;for(;B<I.length;)x(I[B].bbox,E.bbox)!==null?B++:I.splice(B,1)}if(de.type==="intersection")for(let E=0,B=I.length;E<B;E++){let G=I[E];for(let ot=E+1,st=I.length;ot<st;ot++)if(x(G.bbox,I[ot].bbox)===null)return[]}let A=new l(Ht.compare);for(let E=0,B=I.length;E<B;E++){let G=I[E].getSweepEvents();for(let ot=0,st=G.length;ot<st;ot++)if(A.insert(G[ot]),A.size>te)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let z=new Qt(A),F=A.size,O=A.pop();for(;O;){let E=O.key;if(A.size===F){let G=E.segment;throw new Error(`Unable to pop() ${E.isLeft?"left":"right"} SweepEvent [${E.point.x}, ${E.point.y}] from segment #${G.id} [${G.leftSE.point.x}, ${G.leftSE.point.y}] -> [${G.rightSE.point.x}, ${G.rightSE.point.y}] from queue.`)}if(A.size>te)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(z.segments.length>he)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let B=z.process(E);for(let G=0,ot=B.length;G<ot;G++){let st=B[G];st.consumedBy===void 0&&A.insert(st)}F=A.size,O=A.pop()}P.reset();let N=_t.factory(z.segments);return new Ot(N).getGeom()}}let de=new H;var zt={union:function(k){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return de.run("union",k,h)},intersection:function(k){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return de.run("intersection",k,h)},xor:function(k){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return de.run("xor",k,h)},difference:function(k){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return de.run("difference",k,h)}};return zt}))});var la=[{id:"cor1710",nombre:"COR-1710 \xB7 35,7 \xD7 18,4 mm",origen:"catalogo",insunits:4,orientacion:{ladoInt:"L",ladoCarp:"B"},loops:[{pts:[[34.7,1,0],[34.7,17.4,0],[10.4,17.4,0],[10.4,1,0]],closed:!0},{pts:[[9.4,9.6536,0],[9.4,.5,.414214],[9.9,0,0],[35.2,0,.414214],[35.7,.5,0],[35.7,17.9,.414214],[35.2,18.4,0],[.5,18.4,.414214],[0,17.9,0],[0,15.9,.414214],[.5,15.4,.414214],[1,15.9,0],[1,17.4,0],[9.4,17.4,0],[9.4,10.3464,.57735]],closed:!0}]}],Pl=i=>la.find(t=>t.id===i)||null,Il={1:25.4,2:304.8,4:1,5:10,6:1e3};function xp(i,t,e){let n=4*Math.atan(e),s=t[0]-i[0],r=t[1]-i[1],a=Math.hypot(s,r);if(a<1e-12||Math.abs(e)<1e-9)return[[t[0],t[1]]];let o=a/(2*Math.sin(n/2)),l=o*Math.cos(n/2),c=(i[0]+t[0])/2-r/a*l,d=(i[1]+t[1])/2+s/a*l,p=Math.atan2(i[1]-d,i[0]-c),f=Math.max(2,Math.ceil(Math.abs(n)/(Math.PI/24))),m=Math.abs(o),_=[];for(let b=1;b<=f;b++){let x=p+n*b/f;_.push([c+m*Math.cos(x),d+m*Math.sin(x)])}return _[_.length-1]=[t[0],t[1]],_}function ca(i){let t=i.pts,e=[[t[0][0],t[0][1]]];for(let r=0;r<t.length&&!(r+1>=t.length&&!i.closed);r++)e.push(...xp(t[r],t[(r+1)%t.length],t[r][2]||0));let n=e[0],s=e[e.length-1];return Math.hypot(n[0]-s[0],n[1]-s[1])<1e-9&&e.pop(),e}function Xh(i){let t=i.length,e=[];for(let n=t-1;n>=0;n--)e.push([i[n][0],i[n][1],n>0?-(i[n-1][2]||0):0]);return e}function _p(i,t,e,n){let s=i;for(;s<e.length-1&&n>=t[s+1];)s++;let r=[];for(let a=0;a<=i;a++)r.push(e[a+s-i].slice());for(let a=1;a<=i;a++)for(let o=i;o>=a;o--){let l=t[o+1+s-a]-t[o+s-i],c=l?(n-t[o+s-i])/l:0;r[o]=[(1-c)*r[o-1][0]+c*r[o][0],(1-c)*r[o-1][1]+c*r[o][1]]}return r[i]}function yp(i){let t=i.split(/\r?\n/),e=[];for(let p=0;p+1<t.length;p+=2)e.push([parseInt(t[p].trim(),10),t[p+1].trim()]);let n=null;for(let p=0;p<e.length-1;p++)if(e[p][0]===9&&e[p][1]==="$INSUNITS"){n=parseInt(e[p+1][1],10);break}let s=e.findIndex((p,f)=>p[0]===2&&p[1]==="ENTITIES"&&e[f-1]&&e[f-1][1]==="SECTION");if(s<0)throw new Error("no se encuentra la secci\xF3n ENTITIES (\xBFDXF binario?)");let r=[],a=null;for(s++;s<e.length;s++){let[p,f]=e[s];if(p===0){if(a&&r.push(a),f==="ENDSEC"){a=null;break}a={tipo:f,g:[]}}else a&&a.g.push([p,f])}let o=[],l=[],c={},d=parseFloat;for(let p=0;p<r.length;p++){let f=r[p],m=f.g,_=(b,x=0)=>{let g=m.find(M=>M[0]===b);return g?d(g[1]):x};if(f.tipo==="LWPOLYLINE"){let b=[],x=(_(70)&1)===1;for(let[g,M]of m)g===10?b.push([d(M),0,0]):g===20?b[b.length-1][1]=d(M):g===42&&b.length&&(b[b.length-1][2]=d(M));b.length>1&&(x?o:l).push({pts:b,closed:x})}else if(f.tipo==="POLYLINE"){let b=(_(70)&1)===1,x=[];for(;r[p+1]&&r[p+1].tipo==="VERTEX";){p++;let g=r[p].g,M=S=>{let w=g.find(C=>C[0]===S);return w?d(w[1]):0};x.push([M(10),M(20),M(42)])}r[p+1]&&r[p+1].tipo==="SEQEND"&&p++,x.length>1&&(b?o:l).push({pts:x,closed:b})}else if(f.tipo==="LINE")l.push({pts:[[_(10),_(20),0],[_(11),_(21),0]],closed:!1});else if(f.tipo==="ARC"||f.tipo==="CIRCLE"){let b=_(10),x=_(20),g=_(40),M=f.tipo==="ARC"?_(50)*Math.PI/180:0,S=f.tipo==="ARC"?_(51)*Math.PI/180:2*Math.PI;S<=M&&(S+=2*Math.PI);let w=Math.max(4,Math.ceil((S-M)/(Math.PI/24))),C=[];for(let P=0;P<=w;P++){let y=M+(S-M)*P/w;C.push([b+g*Math.cos(y),x+g*Math.sin(y),0])}f.tipo==="CIRCLE"?(C.pop(),o.push({pts:C,closed:!0})):l.push({pts:C,closed:!1})}else if(f.tipo==="ELLIPSE"){let b=_(10),x=_(20),g=_(11),M=_(21),S=_(40,1),w=_(41,0),C=_(42,2*Math.PI);C<=w&&(C+=2*Math.PI);let P=Math.max(8,Math.ceil((C-w)/(Math.PI/24))),y=[],T=-M*S,X=g*S;for(let U=0;U<=P;U++){let D=w+(C-w)*U/P;y.push([b+g*Math.cos(D)+T*Math.sin(D),x+M*Math.cos(D)+X*Math.sin(D),0])}Math.abs(C-w-2*Math.PI)<1e-6?(y.pop(),o.push({pts:y,closed:!0})):l.push({pts:y,closed:!1})}else if(f.tipo==="SPLINE"){let b=_(71,3),x=[],g=[],M=[];for(let[C,P]of m)C===40?x.push(d(P)):C===10?g.push([d(P),0]):C===20?g[g.length-1][1]=d(P):C===11?M.push([d(P),0]):C===21&&(M[M.length-1][1]=d(P));let S;if(g.length>b&&x.length===g.length+b+1){S=[];let C=x[b],P=x[g.length],y=g.length*8;for(let T=0;T<=y;T++)S.push(_p(b,x,g,C+(P-C)*T/y))}else S=M.length?M:g;let w=(_(70)&1)===1;S.length>1&&(w?o:l).push({pts:S.map(C=>[C[0],C[1],0]),closed:w})}else["POINT","TEXT","MTEXT","DIMENSION","HATCH","VIEWPORT","ATTRIB","ATTDEF"].includes(f.tipo)||(c[f.tipo]=(c[f.tipo]||0)+1)}if(l.length){let p=1/0,f=1/0,m=-1/0,_=-1/0;l.forEach(M=>M.pts.forEach(S=>{p=Math.min(p,S[0]),f=Math.min(f,S[1]),m=Math.max(m,S[0]),_=Math.max(_,S[1])}));let b=Math.max(m-p,_-f)*1e-5+1e-6,x=(M,S)=>Math.hypot(M[0]-S[0],M[1]-S[1])<=b,g=l.map(M=>M.pts.map(S=>[S[0],S[1],S[2]||0]));for(;g.length;){let M=g.shift(),S=!0;for(;S&&!x(M[0],M[M.length-1]);){S=!1;for(let w=0;w<g.length;w++){let C=g[w],P=M[M.length-1];if(x(P,C[0]))M=M.concat(C.slice(1));else if(x(P,C[C.length-1]))M=M.concat(Xh(C).slice(1));else if(x(M[0],C[C.length-1]))M=C.concat(M.slice(1));else if(x(M[0],C[0]))M=Xh(C).concat(M.slice(1));else continue;g.splice(w,1),S=!0;break}}x(M[0],M[M.length-1])&&M.length>3?(M.pop(),o.push({pts:M,closed:!0})):c["contorno abierto"]=(c["contorno abierto"]||0)+1}}return{loops:o,insunits:n,ignorado:c}}function qh(i,t){let e=yp(i);if(!e.loops.length)throw new Error("el DXF no tiene contornos cerrados");let n=e.loops.map(a=>({closed:!0,pts:a.pts.map(o=>o.map(l=>Math.round(l*1e5)/1e5))})),s=JSON.stringify(n),r=2166136261;for(let a=0;a<s.length;a++)r^=s.charCodeAt(a),r=Math.imul(r,16777619);return{id:"dxf_"+(r>>>0).toString(36),nombre:(t||"Perfil DXF").replace(/\.dxf$/i,""),origen:"dxf",insunits:e.insunits,loops:n,ignorado:e.ignorado}}var Js=gp(Yh(),1);var vp={boca:[5,20],prof:[3,10],anguloMax:30},Ol={e:[10,80],recExt:10,holgura:[0,2],ladoMin:200,ladoMax:4e3,Pmax:250};var is={L:[-1,0],R:[1,0],T:[0,1],B:[0,-1]},Nl=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},Jn=i=>Math.abs(Nl(i)),ha=i=>i.length>1&&i[0][0]===i[i.length-1][0]&&i[0][1]===i[i.length-1][1]?i.slice(0,-1):i,js=i=>[...i,i[0]];function Zs(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){let r=t[n],a=t[s];r[1]>i[1]!=a[1]>i[1]&&i[0]<(a[0]-r[0])*(i[1]-r[1])/(a[1]-r[1])+r[0]&&(e=!e)}return e}function Mp(i){let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let r of i)for(let a of r)t=Math.min(t,a[0]),e=Math.min(e,a[1]),n=Math.max(n,a[0]),s=Math.max(s,a[1]);return{x0:t,y0:e,x1:n,y1:s}}var Ul=i=>i.reduce((t,e)=>t+e.reduce((n,s,r)=>n+(r?-1:1)*Jn(ha(s)),0),0),kn=i=>Math.round(i*1e4)/1e4;function bp(i,t=.01){let e=i.map(s=>[kn(s[0]),kn(s[1])]).filter((s,r,a)=>r===0||Math.hypot(s[0]-a[r-1][0],s[1]-a[r-1][1])>t);e.length>2&&Math.hypot(e[0][0]-e[e.length-1][0],e[0][1]-e[e.length-1][1])<=t&&e.pop();let n=!0;for(;n&&e.length>3;){n=!1;for(let s=0;s<e.length;s++){let r=e[(s-1+e.length)%e.length],a=e[s],o=e[(s+1)%e.length],l=(a[0]-r[0])*(o[1]-r[1])-(a[1]-r[1])*(o[0]-r[0]);if(Math.abs(l)/(Math.hypot(o[0]-r[0],o[1]-r[1])||1)<t*.2){e.splice(s,1),n=!0;break}}}return e}function Sp(i,t){if(i=bp(i),!(t>0))return[[js(i)]];let e=[[js(i)]],n=8,s=t/Math.cos(Math.PI/n);for(let r=0;r<i.length;r++){let a=i[r],o=i[(r+1)%i.length],l=o[0]-a[0],c=o[1]-a[1],d=Math.hypot(l,c),p=-c/d*t,f=l/d*t;e.push([js([[a[0]+p,a[1]+f],[o[0]+p,o[1]+f],[o[0]-p,o[1]-f],[a[0]-p,a[1]-f]].map(_=>[kn(_[0]),kn(_[1])]))]);let m=[];for(let _=0;_<n;_++){let b=2*Math.PI*(_+.5)/n;m.push([kn(a[0]+s*Math.cos(b)),kn(a[1]+s*Math.sin(b))])}e.push([js(m)])}try{return Js.default.union(...e)}catch{let r=e[0];for(let a of e.slice(1))try{r=Js.default.union(r,a)}catch{}return r}}var ss=new Map;function Ks(i,{ladoInt:t="L",ladoCarp:e="B",unidades:n="auto"}={}){let s=`${i.id}|${t}|${e}|${n}`;if(ss.has(s))return ss.get(s);let r=[],a=n==="auto"?Il[i.insunits]||1:Number(n)||1;n==="auto"&&i.origen==="dxf"&&!Il[i.insunits]&&r.push("El DXF no declara unidades: se toma mil\xEDmetros.");let o=i.loops.map(y=>ca(y).map(T=>[T[0]*a,T[1]*a])).filter(y=>y.length>2&&Jn(y)>1e-6).sort((y,T)=>Jn(T)-Jn(y));if(!o.length)throw new Error("el perfil no tiene contornos cerrados con \xE1rea");let l=o[0],c=o.slice(1).filter(y=>Zs(Ep(y),l)&&Zs(y[0],l)),d=o.length-1-c.length;d>0&&r.push(`Se ignoran ${d} contorno(s) fuera del perfil principal (cotas, textos o piezas sueltas).`);let p=is[t]||is.L,f=is[e]||is.B;p[0]*f[0]+p[1]*f[1]!==0&&(r.push("La cara interior y la de la carpinter\xEDa deben ser perpendiculares: se toma la carpinter\xEDa abajo (o a la izquierda)."),f=p[0]!==0?is.B:is.L);let m=[-p[0],-p[1]],_=[-f[0],-f[1]],b=y=>y.map(T=>[T[0]*m[0]+T[1]*m[1],T[0]*_[0]+T[1]*_[1]]),x=b(l),g=c.map(b),M=Mp([x]),S=y=>y.map(T=>[kn(T[0]-M.x0),kn(T[1]-M.y0)]);x=S(x),g=g.map(S),Nl(x)<0&&x.reverse(),g.forEach(y=>{Nl(y)>0&&y.reverse()});let w=kn(M.x1-M.x0),C=kn(M.y1-M.y0);(w>200||C>200)&&r.push(`El perfil mide ${w.toFixed(1)} \xD7 ${C.toFixed(1)} mm: revisa las unidades del DXF.`),(w<5||C<5)&&r.push(`El perfil mide ${w.toFixed(1)} \xD7 ${C.toFixed(1)} mm: revisa las unidades del DXF (\xBFest\xE1 en metros o pulgadas?).`);let P={exterior:x,huecos:g,D:w,H:C,avisos:r,areaAcero:Jn(x)-g.reduce((y,T)=>y+Jn(T),0)};for(ss.set(s,P);ss.size>20;)ss.delete(ss.keys().next().value);return P}function Ep(i){let t=0,e=0;for(let n of i)t+=n[0],e+=n[1];return[t/i.length,e/i.length]}function jh(i,{P:t,e,caraRanura:n="auto",posRanura:s},r){let{D:a,H:o}=i,l=o+e,c=r.llave,d=[],p=[],f=r.llaveAncho+2*r.ranuraHolgura,m=Math.max(r.colaFondo||r.llaveAncho,r.llaveAncho)+2*r.ranuraHolgura,_=i.huecos,b=i.exterior,x=j=>Zs(j,b)&&!_.some(Z=>Zs(j,Z)),g=j=>_.some(Z=>Zs(j,Z)),M=(j,Z)=>{let ht=j/400,q=[],tt=[];for(let yt=0;yt<=400;yt++){let Ct=yt*ht;q.push(x(Z(Ct,.3))),tt.push(q[yt]&&g(Z(Ct,1.8)))}let at=yt=>{let Ct=null,it=-1;return yt.concat([!1]).forEach((xt,At)=>{if(xt&&it<0&&(it=At),!xt&&it>=0){let Ft=(At-1-it)*ht;(!Ct||Ft>Ct.L)&&(Ct={a:it*ht,b:(At-1)*ht,L:Ft}),it=-1}}),Ct};return at(tt)||at(q)},S=t-a-c,w=e-c,C=n;C==="auto"&&(C=S>=r.ligamentoMin?"exterior":"obra");let P=C==="exterior"?M(o,(j,Z)=>[a-Z,j]):M(a,(j,Z)=>[j,o-Z]),y=C==="exterior"?S:w;y<r.ligamentoMin&&d.push(C==="exterior"?`Ranura en la cara exterior: el recubrimiento exterior (${nn(t-a)} mm) deja ${nn(y)} mm de EPS bajo la llave; hacen falta \u2265 ${r.ligamentoMin} mm (recubrimiento \u2265 ${nn(c+r.ligamentoMin)} mm). Usa la cara de obra o sube la profundidad.`:`Ranura en la cara de obra: el grosor (${nn(e)} mm) deja ${nn(y)} mm de EPS bajo la llave; hacen falta \u2265 ${r.ligamentoMin} mm (grosor \u2265 ${nn(c+r.ligamentoMin)} mm).`);let T=Number.isFinite(s)?s:P?(P.a+P.b)/2:(C==="exterior"?o:a)/2;P?(P.L<r.llaveAncho&&p.push(`La cara del perfil donde se atornilla mide ${nn(P.L)} mm, menos que la llave (${r.llaveAncho} mm).`),(T<P.a||T>P.b)&&p.push(`El tornillo (a ${nn(T)} mm) no cae sobre la chapa \xFAtil del perfil (${nn(P.a)}\u2013${nn(P.b)} mm).`)):d.push("No se encuentra chapa del perfil donde atornillar en esa cara.");let X=C==="exterior"?l:t;(T-m/2<1||T+m/2>X-1)&&d.push(`La ranura (${nn(m)} mm) no cabe en la cara ${C==="exterior"?"exterior":"de obra"} en la posici\xF3n ${nn(T)} mm.`);let U=T-f/2,D=T+f/2,$=T-m/2,et=T+m/2,L=C==="exterior"?[[t-c,$],[t,U],[t+1,U],[t+1,D],[t,D],[t-c,et]]:[[$,l-c],[et,l-c],[D,l],[D,l+1],[U,l+1],[U,l]],Y=Math.ceil(c+Math.max(0,y)+1+6);return{cara:C,centro:T,ancho:m,boca:f,prof:c,lig:y,rect:L,tornillo:Y,errores:d,avisos:p,tramo:P}}var nn=i=>(Math.round(i*10)/10).toString().replace(".",","),rs=new Map;function ua(i,t){let{P:e,e:n,holgura:s=.3}=t,r={...Ui,...t.ac||{}},a=t.ranura===!1?null:jh(i,t,r),o=`${i.D}|${i.H}|${i.exterior.length}|${JSON.stringify(i.exterior[1]||"")}|${e}|${n}|${s}|${a?a.rect.flat().join(","):"-"}`;if(rs.has(o))return rs.get(o);let{D:l,H:c}=i,d=c+n,p=[[[0,0],[e,0],[e,d],[0,d],[0,0]]],f=Sp(i.exterior,s),m=[],_=[];try{m=Js.default.difference(p,f,...a?[[[js(a.rect)]]]:[])}catch(g){throw new Error("no se pudo construir la funda: "+g.message)}try{_=s>0?Js.default.intersection(p,f):[]}catch{_=[]}m=m.filter(g=>Jn(ha(g[0]))>.5);let b=Ul(m),x={D:l,H:c,P:e,e:n,S:d,ext:e-l,holgura:s,funda:m,holguraZona:_,area:b,perfil:i,piezas:m.length,ranura:a,ac:r};for(rs.set(o,x);rs.size>20;)rs.delete(rs.keys().next().value);return x}function Zh(i,t){let{P:e,e:n,holgura:s}=t,r=[],a=Ol;if(n>=a.e[0]&&n<=a.e[1]||r.push(`Grosor en la cara de obra entre ${a.e[0]} y ${a.e[1]} mm.`),e>=i.D?e-i.D>1e-6&&e-i.D<a.recExt&&r.push(`Recubrimiento exterior de ${(e-i.D).toFixed(1).replace(".",",")} mm: pieza fr\xE1gil. Usa 0 (sin recubrimiento) o \u2265 ${a.recExt} mm.`):r.push(`La profundidad no puede ser menor que la del perfil (${i.D.toFixed(1).replace(".",",")} mm).`),e<=a.Pmax||r.push(`Profundidad m\xE1xima ${a.Pmax} mm.`),s>=a.holgura[0]&&s<=a.holgura[1]||r.push(`Holgura de montaje entre ${a.holgura[0]} y ${a.holgura[1]} mm.`),!r.length&&t.ranura!==!1){let o={...Ui,...t.ac||{}},l=vp;o.llaveAncho>=l.boca[0]&&o.llaveAncho<=l.boca[1]?o.llave>=l.prof[0]&&o.llave<=l.prof[1]?o.colaFondo>=o.llaveAncho?(o.colaFondo-o.llaveAncho)/2>o.llave*Math.tan(l.anguloMax*Math.PI/180)+1e-9?r.push(`Cola de milano: \xE1ngulo de ${nn(Math.atan((o.colaFondo-o.llaveAncho)/2/o.llave)*180/Math.PI)}\xB0, m\xE1ximo ${l.anguloMax}\xB0 (el labio de EPS ser\xEDa demasiado fino). Fondo m\xE1ximo ${nn(o.llaveAncho+2*o.llave*Math.tan(l.anguloMax*Math.PI/180))} mm.`):o.casquillo>o.llaveAncho+1e-9&&o.casquillo>o.colaFondo?r.push(`Cola de milano: el casquillo (\xD8 ${o.casquillo}) es m\xE1s ancho que la llave.`):r.push(...jh(i,t,o).errores):r.push("Cola de milano: el fondo no puede ser m\xE1s estrecho que la boca."):r.push(`Cola de milano: profundidad entre ${l.prof[0]} y ${l.prof[1]} mm.`):r.push(`Cola de milano: boca entre ${l.boca[0]} y ${l.boca[1]} mm.`)}return r}function Jh({ancho:i,alto:t,lados:e=4,remate:n="funda"},s){let r=Number(e)!==3,a=n==="cajon",o=[];a||o.push({id:"dintel",nombre:"Dintel",lado:i,L:i+2*s,n:1,corte:"inglete / inglete"}),r&&o.push({id:"alfeizar",nombre:"Alf\xE9izar",lado:i,L:i+2*s,n:1,corte:"inglete / inglete"});let l=(a?0:1)+(r?1:0);return o.push({id:"jamba",nombre:"Jamba",lado:t,L:t+l*s,n:2,corte:l===2?"inglete / inglete":l===1?"inglete / recto":"recto / recto"}),o}var Fl=(i,t="funda")=>(Number(i)!==3?4:2)-(t==="cajon"?2:0),da=(i,{separacion:t=500,aExtremo:e=150}={})=>Math.max(2,Math.ceil(Math.max(0,i-2*e)/t)+1);function Kh(i,{barra:t=2e3,kerf:e=3}={}){let n=[],s=0;for(let o of i)for(let l=0;l<o.n;l++){let c=Math.ceil(o.L/t);s+=c-1;for(let d=0;d<c;d++)n.push({L:d<c-1?t:o.L-t*(c-1),etiqueta:o.etiqueta||o.nombre,empalme:c>1})}n.sort((o,l)=>l.L-o.L);let r=[];for(let o of n){let l=null;for(let c of r){let d=t-c.usado-e;d>=o.L-1e-9&&(!l||d<l.libre)&&(l={b:c,libre:d})}l?(l.b.usado+=o.L+e,l.b.tramos.push(o)):r.push({usado:o.L,tramos:[o]})}let a=i.reduce((o,l)=>o+l.n*l.L,0);return{barras:r,empalmes:s,tramos:n.length,lineal:a,aprovechamiento:r.length?a/(r.length*t):0}}var Ui={llave:5,llaveAncho:8,colaFondo:11,ranuraHolgura:.3,ligamentoMin:6,precompresion:.5,casquillo:8,taladro:4.5,brazo:70,ancho:30,separacion:500,aExtremo:150,tornilloDiam:4.2};function fa(i){let t=i.ranura;if(!t)return null;let e=i.ac,n=e.llave,s=t.centro-e.llaveAncho/2,r=t.centro+e.llaveAncho/2,a=e.casquillo/2,o=e.taladro/2,l=Math.max(e.colaFondo||e.llaveAncho,e.llaveAncho),c=t.centro-l/2,d=t.centro+l/2,p=t.lig-e.precompresion;if(t.cara==="exterior"){let m=i.P-n;return{llave:[[m,c],[i.P,s],[i.P,r],[m,d]],casquillo:[[m-p,t.centro-a],[m,t.centro-a],[m,t.centro+a],[m-p,t.centro+a]],eje:[[i.P+2,t.centro],[i.D-6,t.centro]],taladro:o}}let f=i.S-n;return{llave:[[c,f],[d,f],[r,i.S],[s,i.S]],casquillo:[[t.centro-a,f-p],[t.centro+a,f-p],[t.centro+a,f],[t.centro-a,f]],eje:[[t.centro,i.S+2],[t.centro,i.H-6]],taladro:o}}var zn=i=>i.length>1?[i.reduce((t,e)=>{let n=Math.max(...t[0].map(r=>r[1])),s=Math.max(...e[0].map(r=>r[1]));return s>n+1e-9||Math.abs(s-n)<=1e-9&&Jn(ha(e[0]))>Jn(ha(t[0]))?e:t})]:i;function xi(i,t){return(i.materiales||[]).find(e=>e.id===t)||(i.materiales||[])[0]}var Qs=i=>Math.round(i*100)/100;function Tp(i,t,e){let n=Math.max(1,Math.floor(t.cantidad||1)),s=e.barra||2e3,r=e.kerf??3,a=e.accesorios||{},o=Jh(t,i.e),l=o.map(f=>({...f,n:f.n*n,etiqueta:`${f.nombre[0]}`})),c=Kh(l,{barra:s,kerf:r}),d=t.relleno===!1?Ul(zn(i.funda)):i.area,p=o.reduce((f,m)=>f+m.n*da(m.lado,a),0)*n;return{cantidad:n,piezas:l,plan:c,barra:s,areaSeccion:d,barras:c.barras.length,volBarras:d*s*c.barras.length/1e9,volPiezas:d*c.lineal/1e9,cortes:c.tramos*2,empalmes:c.empalmes,escuadras:Fl(t.lados,t.remate)*n,fijaciones:p,tornillos:Fl(t.lados,t.remate)*2*n+p,largoTornillo:i.ranura?i.ranura.tornillo:0,metros:c.lineal/1e3}}function Qh(i,t,e,{perfilCatalogo:n=!0}={}){let s=Tp(i,t,e),r=xi(e,t.material),a=[],o=(f,m,_,b)=>{m>0&&a.push({concepto:f,cant:m,ud:_,precio:b,importe:m*b})},l=s.areaSeccion*s.barra/1e9*(r.precio_m3??0)+(e.corteBarra??0);o(`Barras de funda ${r.nombre} \xB7 ${s.barra} mm (secci\xF3n ${Math.round(s.areaSeccion)} mm\xB2)`,s.barras,"barra",l),o("Corte a inglete de piezas",s.cortes,"corte",e.corteInglete??0),o("Escuadras impresas en 3D",s.escuadras,"ud",e.escuadra_ud??0),o("Fijaciones laterales impresas en 3D",s.fijaciones,"ud",e.fijacion_ud??0),o(`Tornillos autotaladrantes${s.largoTornillo?` \xD8${(e.accesorios||{}).tornilloDiam??4.2} \xD7 ${s.largoTornillo} mm`:""}`,s.tornillos,"ud",e.tornillo_ud??0),o("Uniones de empalme (piezas m\xE1s largas que la barra)",s.empalmes,"ud",e.empalme_ud??0),o("Preparaci\xF3n de pedido",1,"ud",e.fijoLinea??0);let c=a.reduce((f,m)=>f+m.importe,0),d=!n&&e.recargoPerfilDXF>0?e.recargoPerfilDXF:0,p=Qs(c*e.coeficienteVenta*(1+d)/s.cantidad);return{medidas:s,lineas:a,coste:c,recargo:d,unidad:p,cantidad:s.cantidad,base:Qs(p*s.cantidad),moneda:e.moneda}}function Bl(i,t){let e=Qs(i.reduce((s,r)=>s+r,0)),n=Qs(e*t.iva);return{base:e,iva:n,total:Qs(e+n)}}function tu(i,t){let e=[],n=s=>Number.isFinite(s);return(!n(i.ancho)||i.ancho<t.ladoMin||i.ancho>t.ladoMax)&&e.push(`Ancho del premarco entre ${t.ladoMin} y ${t.ladoMax} mm.`),(!n(i.alto)||i.alto<t.ladoMin||i.alto>t.ladoMax)&&e.push(`Alto del premarco entre ${t.ladoMin} y ${t.ladoMax} mm.`),(!n(i.cantidad)||i.cantidad<1||i.cantidad>t.cantidadMax||!Number.isInteger(i.cantidad))&&e.push(`Cantidad entera entre 1 y ${t.cantidadMax}.`),[3,4].includes(Number(i.lados))||e.push("N\xFAmero de lados: 3 o 4."),i.remate&&!["funda","cajon"].includes(i.remate)&&e.push("Remate superior: funda o caj\xF3n t\xFAnel."),e}var Rn=i=>Math.abs(i-Math.round(i))<.05?String(Math.round(i)):i.toFixed(1).replace(".",","),tr=(i,t)=>"M"+i.map(([e,n])=>`${e.toFixed(3)},${t(n).toFixed(3)}`).join("L")+"Z";function kl(i,{accesorios:t=null,relleno:e=!0,mini:n=!1,muro:s=null,editable:r=!1}={}){let{P:a,S:o,D:l,H:c,e:d}=i,p=i.perfil,f=0,m=s&&Number(s.retranqueo)||0,_=s?(Number(s.pylCapas)||0)*(Number(s.pylEspesor)||0):0,b=-m,x=b-_,g=s?s.espesor-m:a,M=a+f,S=Math.max(M,o)/100,w=s?26*S:0,C=o+f+w,P=14*S,y=30*S,T=Math.min(-y,x-10*S),X=Math.max(M+y,s?Math.min(g,M+3*y)+4*S:0),U=[T,-P-6*S,X-T,C+2*P+18*S],D=q=>C-q,$=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${U.map(q=>q.toFixed(2)).join(" ")}" class="svg-seccion svg-funda${r?" editable":""}" role="img" aria-label="Secci\xF3n de la funda" data-ht="${C}">`;if($+=`<defs><pattern id="tramaObra" width="${3*S}" height="${3*S}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${3*S}" stroke="#c8b49c" stroke-width="${.6*S}"/></pattern></defs>`,s){let q=Math.min(g,X-2*S);$+=`<g ${r?'data-drag="muro" class="arrastre"':""}><rect x="${b}" y="${D(o+w)}" width="${q-b}" height="${w}" fill="url(#tramaObra)" stroke="#a38b6d" stroke-width="${.2*S}"><title>Muro (${s.espesor} mm)${r?" \xB7 arrastra para mover el premarco respecto al muro":""}</title></rect>`,_>0&&($+=`<rect x="${x}" y="${D(o+w)}" width="${_}" height="${w}" fill="#f3efe6" stroke="#9e9e9e" stroke-width="${.2*S}"><title>Placa de yeso ${s.pylCapas} \xD7 ${String(s.pylEspesor).replace(".",",")} mm${r?" \xB7 arrastra para moverla con el muro":""}</title></rect>`+(s.pylCapas>1?`<line x1="${x+_/2}" y1="${D(o+w)}" x2="${x+_/2}" y2="${D(o)}" stroke="#9e9e9e" stroke-width="${.12*S}"/>`:"")),$+="</g>"}else $+=`<rect x="${-y*.6}" y="${D(C)-P}" width="${M+y*1.2}" height="${P-2*S}" fill="url(#tramaObra)"><title>Obra (muro)</title></rect>`;$+=`<rect x="0" y="${D(0)+1.5*S}" width="${Math.min(a,l)*.9}" height="${5*S}" fill="#9aa0a6" opacity=".45"><title>Carpinter\xEDa (apoya en esta cara)</title></rect>`;let et=e?i.funda:zn(i.funda);for(let q of et)$+=`<path d="${q.map(tt=>tr(tt.slice(0,-1),D)).join("")}" fill="#e4e7ea" fill-rule="evenodd" stroke="#333" stroke-width="${.25*S}"><title>Funda de EPS</title></path>`;$+=`<path ${r?'data-drag="premarco" class="arrastre"':""} d="${[p.exterior,...p.huecos].map(q=>tr(q,D)).join("")}" fill="#6f7b86" fill-rule="evenodd" stroke="#222" stroke-width="${.15*S}"><title>Premarco de acero${r?" \xB7 arrastra para moverlo respecto al muro":""}</title></path>`,r&&($+=`<rect data-drag="premarco" class="arrastre" x="0" y="${D(c)}" width="${l}" height="${c}" fill="transparent" pointer-events="all"><title>Premarco de acero \xB7 arrastra para moverlo respecto al muro</title></rect>`);let L=t?fa(i):null;if(L){let[q,tt]=L.eje;$+=`<line x1="${q[0]}" y1="${D(q[1])}" x2="${tt[0]}" y2="${D(tt[1])}" stroke="#1b5e20" stroke-width="${L.taladro*.8}" stroke-linecap="round" opacity=".55"><title>Tornillo autotaladrante \xD8${i.ac.tornilloDiam} \xD7 ${i.ranura.tornillo} mm</title></line>`,$+=`<path d="${tr(L.casquillo,D)}" fill="#c98a55" opacity=".9" stroke="#7a4a22" stroke-width="${.12*S}"><title>Casquillo de tope (apoya en el acero)</title></path>`,$+=`<path ${r?'data-drag="ranura" class="arrastre"':""} d="${tr(L.llave,D)}" fill="#c98a55" stroke="#7a4a22" stroke-width="${.15*S}"><title>Llave en cola de milano${r?" \xB7 arrastra para mover la ranura":""}</title></path>`}let Y=3.2*S,j=1.6*S,Z=(q,tt,at,yt)=>`<g class="cota"><line x1="${q}" y1="${at}" x2="${tt}" y2="${at}"/><line x1="${q}" y1="${at-j}" x2="${q}" y2="${at+j}"/><line x1="${tt}" y1="${at-j}" x2="${tt}" y2="${at+j}"/><text x="${(q+tt)/2}" y="${at-.8*S}" text-anchor="middle" style="font-size:${Y}px">${yt}</text></g>`,ht=(q,tt,at,yt)=>`<g class="cota"><line x1="${at}" y1="${q}" x2="${at}" y2="${tt}"/><line x1="${at-j}" y1="${q}" x2="${at+j}" y2="${q}"/><line x1="${at-j}" y1="${tt}" x2="${at+j}" y2="${tt}"/><text x="${at+1.2*S}" y="${(q+tt)/2+Y/3}" style="font-size:${Y}px">${yt}</text></g>`;if(!n){$+=Z(0,a,D(0)+11*S,"P "+Rn(a)),$+=Z(0,l,D(0)+17*S,"perfil "+Rn(l)),i.ext>0&&($+=Z(l,a,D(0)+17*S,Rn(i.ext))),$+=ht(D(o),D(0),M+6*S,Rn(o)),$+=ht(D(o),D(c),-6*S,"e "+Rn(d)),$+=ht(D(c),D(0),-6*S,Rn(c));let q=i.ranura;q&&($+=q.cara==="exterior"?ht(D(q.centro+q.ancho/2),D(q.centro-q.ancho/2),M+14*S,Rn(q.ancho)+"\xD7"+Rn(q.prof)):Z(q.centro-q.ancho/2,q.centro+q.ancho/2,D(o)-8*S,"ranura "+Rn(q.ancho)+"\xD7"+Rn(q.prof)))}if(r){let q=(tt,at,yt,Ct,it,xt)=>`<rect data-drag="${it}" class="arrastre tirador" x="${tt}" y="${at}" width="${yt}" height="${Ct}" rx="${.8*S}" fill="#1976d2" opacity=".55"><title>${xt}</title></rect>`;$+=q(a-.9*S,D(o*.62),1.8*S,o*.24,"P","Arrastra para cambiar la profundidad P"),$+=q(a*.62,D(o)-.9*S,a*.24,1.8*S,"e","Arrastra para cambiar el grosor en la cara de obra e")}if(s&&!n&&Math.abs(m)>.05){let q=D(o)+4*S;$+=`<g class="cota"><line x1="${b}" y1="${q}" x2="0" y2="${q}"/><text x="${Math.min(b,0)-1*S}" y="${q+Y/3}" text-anchor="end" style="font-size:${Y}px">${m>0?"+":"\u2212"}${Rn(Math.abs(m))}</text></g>`}return $+=`<text x="${T+4*S}" y="${D(o/2)}" class="t-lado int" style="font-size:${3.4*S}px" transform="rotate(-90 ${T+6*S} ${D(o/2)})" text-anchor="middle">INTERIOR</text>`,$+=`<text x="${X-4*S}" y="${D(o/2)}" class="t-lado ext" style="font-size:${3.4*S}px" transform="rotate(90 ${X-6*S} ${D(o/2)})" text-anchor="middle">EXTERIOR</text>`,$+=`<text x="${s?(b+Math.min(g,X))/2:M/2}" y="${D(C)-(s?1.5*S:P+1.5*S)}" style="font-size:${3*S}px" text-anchor="middle" fill="#8d6e63">${s?"MURO":"OBRA"}</text>`,$+=`<text x="${Math.min(a,l)*.45}" y="${D(0)+5.4*S}" style="font-size:${2.6*S}px" text-anchor="middle" fill="#555">carpinter\xEDa</text>`,$+"</svg>"}function eu(i,{ladoInt:t="L",ladoCarp:e="B"}={}){let n=i.loops.map(ca),s=1/0,r=1/0,a=-1/0,o=-1/0;n.forEach(b=>b.forEach(([x,g])=>{s=Math.min(s,x),r=Math.min(r,g),a=Math.max(a,x),o=Math.max(o,g)}));let l=a-s,c=o-r,d=Math.max(l,c)/100,p=12*d,f=b=>o-b+r,m=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${(s-p).toFixed(3)} ${(r-p).toFixed(3)} ${(l+2*p).toFixed(3)} ${(c+2*p).toFixed(3)}" class="svg-perfil" role="img" aria-label="Perfil del DXF">`;m+=`<path d="${n.map(b=>tr(b,f)).join("")}" fill="#6f7b86" fill-rule="evenodd" stroke="#222" stroke-width="${.2*d}"/>`;let _=(b,x,g)=>{let M=4*d,S={L:[s-M,r,s-M,o],R:[a+M,r,a+M,o],T:[s,r-M,a,r-M],B:[s,o+M,a,o+M]}[b];if(!S)return"";let[w,C,P,y]=S,T=(w+P)/2,X=(C+y)/2,U=b==="L"||b==="R"?b==="L"?-90:90:0,D={L:[-3*d,0],R:[3*d,0],T:[0,-2.4*d],B:[0,4.6*d]}[b];return`<line x1="${w}" y1="${C}" x2="${P}" y2="${y}" stroke="${x}" stroke-width="${1.6*d}" stroke-linecap="round"/><text x="${T+D[0]}" y="${X+D[1]}" fill="${x}" style="font-size:${3.6*d}px" font-weight="700" text-anchor="middle" transform="rotate(${U} ${T+D[0]} ${X+D[1]})">${g}</text>`};return m+=_(t,"#d32f2f","INTERIOR")+_(e,"#1976d2","CARPINTER\xCDA"),m+"</svg>"}var nu=[["FUNDA_EPS",3],["PERFIL_ACERO",8],["ACCESORIO_LLAVE",30],["EJE_TORNILLO",1],["COTAS",2],["TEXTO",7]],Ze=i=>(Math.abs(i)<1e-9?0:i).toFixed(4),zl=class{constructor(){this.e=[],this.ox=0,this.min=[1/0,1/0],this.max=[-1/0,-1/0]}ext(t,e){this.min=[Math.min(this.min[0],t),Math.min(this.min[1],e)],this.max=[Math.max(this.max[0],t),Math.max(this.max[1],e)]}polilinea(t,e,n=!0){this.e.push("0","POLYLINE","8",t,"66","1","10","0.0","20","0.0","30","0.0","70",n?"1":"0");for(let s of e){let r=s[0]+this.ox,a=s[1];this.ext(r,a),this.e.push("0","VERTEX","8",t,"10",Ze(r),"20",Ze(a),"30","0.0"),s[2]&&this.e.push("42",s[2].toFixed(6))}this.e.push("0","SEQEND","8",t)}linea(t,e,n,s,r){e+=this.ox,s+=this.ox,this.ext(e,n),this.ext(s,r),this.e.push("0","LINE","8",t,"10",Ze(e),"20",Ze(n),"30","0.0","11",Ze(s),"21",Ze(r),"31","0.0")}texto(t,e,n,s,r,a=!1,o=0){e+=this.ox,this.ext(e,n),this.e.push("0","TEXT","8",t,"10",Ze(e),"20",Ze(n),"30","0.0","40",Ze(s),"1",r.replace(/[\r\n]+/g," ")),o&&this.e.push("50",o.toFixed(3)),a&&this.e.push("72","1","11",Ze(e),"21",Ze(n),"31","0.0")}cota(t,e,n,s,r,a=2.5){r==="h"?(this.linea("COTAS",t[0],t[1],t[0],n),this.linea("COTAS",e[0],e[1],e[0],n),this.linea("COTAS",t[0],n,e[0],n),this.texto("COTAS",(t[0]+e[0])/2,n+1,a,s,!0)):(this.linea("COTAS",t[0],t[1],n,t[1]),this.linea("COTAS",e[0],e[1],n,e[1]),this.linea("COTAS",n,t[1],n,e[1]),this.texto("COTAS",n+1.5,(t[1]+e[1])/2,a,s))}documento(){let t=["0","SECTION","2","HEADER","9","$ACADVER","1","AC1009","9","$INSUNITS","70","4","9","$EXTMIN","10",Ze(this.min[0]),"20",Ze(this.min[1]),"9","$EXTMAX","10",Ze(this.max[0]),"20",Ze(this.max[1]),"0","ENDSEC","0","SECTION","2","TABLES","0","TABLE","2","LAYER","70",String(nu.length)];for(let[e,n]of nu)t.push("0","LAYER","2",e,"70","0","62",String(n),"6","CONTINUOUS");return t.push("0","ENDTAB","0","ENDSEC","0","SECTION","2","ENTITIES"),[...t,...this.e,"0","ENDSEC","0","EOF"].join(`\r
`)+`\r
`}};function iu(i){let t=new Uint8Array(i.length);for(let e=0;e<i.length;e++){let n=i.charCodeAt(e);t[e]=n<256?n:63}return t}var pa=i=>Math.abs(i-Math.round(i))<.05?String(Math.round(i)):i.toFixed(1).replace(".",",");function su(i){let t=new zl,e=0;for(let n of i)t.ox=e,Ap(t,n),e+=n.sec.P+160;return t.documento()}function Ap(i,{sec:t,llave:e,lineas:n=[],relleno:s=!0}){let r=t.perfil,a=s?t.funda:zn(t.funda);for(let f of a)for(let m of f)i.polilinea("FUNDA_EPS",m.slice(0,-1));i.polilinea("PERFIL_ACERO",r.exterior),r.huecos.forEach(f=>i.polilinea("PERFIL_ACERO",f)),e&&(i.polilinea("ACCESORIO_LLAVE",e.llave),i.polilinea("ACCESORIO_LLAVE",e.casquillo),i.linea("EJE_TORNILLO",...e.eje[0],...e.eje[1]));let{P:o,S:l,D:c,H:d,e:p}=t;i.cota([0,0],[o,0],-8,`P ${pa(o)}`,"h"),i.cota([0,0],[c,0],-16,`perfil ${pa(c)}`,"h"),i.cota([o,0],[o,l],o+10,pa(l),"v"),i.cota([0,d],[0,l],-10,`e ${pa(p)}`,"v"),i.texto("TEXTO",-4,l/2,3,"INTERIOR",!0,90),i.texto("TEXTO",o+22,l/2,3,"EXTERIOR",!0,90),i.texto("TEXTO",o/2,l+6,3,"OBRA",!0),i.texto("TEXTO",c/2,-24,2.5,"cara de la carpinter\xEDa (v = 0)",!0),n.forEach((f,m)=>i.texto("TEXTO",0,-34-m*5,2.5,f))}var Ci={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gu=0,Ec=1,Vu=2;var zr=1,Hu=2,Ns=3,Ii=0,Qe=1,An=2,Xi=0,Os=1,Tc=2,Ac=3,wc=4,Wu=5;var qi=100,$u=101,Xu=102,qu=103,Yu=104,ju=200,Zu=201,Ju=202,Ku=203,Rc=204,Cc=205,Qu=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,ad=213,od=214,Wa=0,$a=1,Xa=2,Ms=3,qa=4,Ya=5,ja=6,Za=7,Pc=0,ld=1,cd=2,Wn=0,Ic=1,Lc=2,Dc=3,Nc=4,Oc=5,Uc=6,Fc=7;var Bc=300,Yi=301,Us=302,Lo=303,Do=304,Ja=1e3,Vn=1001,Ka=1002,Be=1003,hd=1004;var Gr=1005;var Ke=1006,No=1007;var di=1008;var an=1009,kc=1010,zc=1011,Fs=1012,Oo=1013,Nn=1014,On=1015,Un=1016,Uo=1017,Fo=1018,ji=1020,Gc=35902,Vc=35899,Hc=1021,Wc=1022,Fn=1023,ai=1026,fi=1027,$c=1028,Bo=1029,Li=1030,ko=1031;var zo=1033,Vr=33776,Hr=33777,Wr=33778,$r=33779,Go=35840,Vo=35841,Ho=35842,Wo=35843,$o=36196,Xo=37492,qo=37496,Yo=37488,jo=37489,Xr=37490,Zo=37491,Jo=37808,Ko=37809,Qo=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,al=37817,ol=37818,ll=37819,cl=37820,hl=37821,ul=36492,dl=36494,fl=36495,pl=36283,ml=36284,qr=36285,gl=36286;var ur=2300,Qa=2301,Va=2302,dc=2303,fc=2400,pc=2401,mc=2402;var ud=3200;var xl=0,dd=1,pi="",fn="srgb",dr="srgb-linear",fr="linear",ge="srgb";var Ha=7680;var fd=519,pd=512,md=513,gd=514,Xc=515,xd=516,_d=517,qc=518,Yc=519,yd=35044;var jc="300 es",Sn=2e3,bs=2001;function wp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){let i=pr("canvas");return i.style.display="block",i}var ru={},Ss=null;function Zc(...i){let t="THREE."+i.shift();Ss?Ss("log",t,...i):console.log(t,...i)}function Md(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=Md(i);let t="THREE."+i.shift();if(Ss)Ss("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=Md(i);let t="THREE."+i.shift();if(Ss)Ss("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function or(...i){let t=i.join(" ");t in ru||(ru[t]=!0,Vt(...i))}function bd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Sd={[Wa]:Wa,[Xa]:ja,[qa]:qa,[Ms]:Ya,[$a]:$a,[ja]:Xa,[Za]:Za,[Ya]:Ms},Ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],au=1234567,ys=Math.PI/180,Es=180/Math.PI;function Zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function Jc(i,t){return(i%t+t)%t}function Cp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pp(i,t,e){return i!==t?(e-i)/(t-i):0}function lr(i,t,e){return(1-e)*i+e*t}function Ip(i,t,e,n){return lr(i,t,1-Math.exp(-e*n))}function Lp(i,t=1){return t-Math.abs(Jc(i,t*2)-t)}function Dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Op(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Up(i,t){return i+Math.random()*(t-i)}function Fp(i){return i*(.5-Math.random())}function Bp(i){i!==void 0&&(au=i);let t=au+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kp(i){return i*ys}function zp(i){return i*Es}function Gp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),d=a((t+n)/2),p=r((t-n)/2),f=a((t-n)/2),m=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*d,l*p,l*f,o*c);break;case"YZY":i.set(l*f,o*d,l*p,o*c);break;case"ZXZ":i.set(l*p,l*f,o*d,o*c);break;case"XZX":i.set(o*d,l*_,l*m,o*c);break;case"YXY":i.set(l*m,o*d,l*_,o*c);break;case"ZYZ":i.set(l*_,l*m,o*d,o*c);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ed(i,t){if(t.constructor===Float32Array)return i;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Td(i,t){if(t.constructor===Float32Array)return i;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var th={DEG2RAD:ys,RAD2DEG:Es,generateUUID:Zi,clamp:jt,euclideanModulo:Jc,mapLinear:Cp,inverseLerp:Pp,lerp:lr,damp:Ip,pingpong:Lp,smoothstep:Dp,smootherstep:Np,randInt:Op,randFloat:Up,randFloatSpread:Fp,seededRandom:Bp,degToRad:kp,radToDeg:zp,isPowerOfTwo:Gp,ceilPowerOfTwo:Vp,floorPowerOfTwo:Kc,setQuaternionFromProperEuler:Hp,normalize:Td,denormalize:Ed},ah=class ah{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ah.prototype.isVector2=!0;var ft=ah,mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],p=n[s+3],f=r[a+0],m=r[a+1],_=r[a+2],b=r[a+3];if(p!==b||l!==f||c!==m||d!==_){let x=l*f+c*m+d*_+p*b;x<0&&(f=-f,m=-m,_=-_,b=-b,x=-x);let g=1-o;if(x<.9995){let M=Math.acos(x),S=Math.sin(M);g=Math.sin(g*M)/S,o=Math.sin(o*M)/S,l=l*g+f*o,c=c*g+m*o,d=d*g+_*o,p=p*g+b*o}else{l=l*g+f*o,c=c*g+m*o,d=d*g+_*o,p=p*g+b*o;let M=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=M,c*=M,d*=M,p*=M}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],p=r[a],f=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+d*p+l*m-c*f,t[e+1]=l*_+d*f+c*p-o*m,t[e+2]=c*_+d*m+o*f-l*p,t[e+3]=d*_-o*p-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),p=o(r/2),f=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*d*p+c*m*_,this._y=c*m*p-f*d*_,this._z=c*d*_+f*m*p,this._w=c*d*p-f*m*_;break;case"YXZ":this._x=f*d*p+c*m*_,this._y=c*m*p-f*d*_,this._z=c*d*_-f*m*p,this._w=c*d*p+f*m*_;break;case"ZXY":this._x=f*d*p-c*m*_,this._y=c*m*p+f*d*_,this._z=c*d*_+f*m*p,this._w=c*d*p-f*m*_;break;case"ZYX":this._x=f*d*p-c*m*_,this._y=c*m*p+f*d*_,this._z=c*d*_-f*m*p,this._w=c*d*p+f*m*_;break;case"YZX":this._x=f*d*p+c*m*_,this._y=c*m*p+f*d*_,this._z=c*d*_-f*m*p,this._w=c*d*p-f*m*_;break;case"XZY":this._x=f*d*p-c*m*_,this._y=c*m*p-f*d*_,this._z=c*d*_+f*m*p,this._w=c*d*p+f*m*_;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],p=e[10],f=n+o+p;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(d-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+d)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oh=class oh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),d=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*d,this.y=n+l*d+o*c-r*p,this.z=s+l*p+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gl.copy(this).projectOnVector(t),this.sub(Gl)}reflect(t){return this.sub(Gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};oh.prototype.isVector3=!0;var W=oh,Gl=new W,ou=new mn,lh=class lh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],p=n[7],f=n[2],m=n[5],_=n[8],b=s[0],x=s[3],g=s[6],M=s[1],S=s[4],w=s[7],C=s[2],P=s[5],y=s[8];return r[0]=a*b+o*M+l*C,r[3]=a*x+o*S+l*P,r[6]=a*g+o*w+l*y,r[1]=c*b+d*M+p*C,r[4]=c*x+d*S+p*P,r[7]=c*g+d*w+p*y,r[2]=f*b+m*M+_*C,r[5]=f*x+m*S+_*P,r[8]=f*g+m*w+_*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],p=d*a-o*c,f=o*l-d*r,m=c*r-a*l,_=e*p+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=p*b,t[1]=(s*c-d*n)*b,t[2]=(o*n-s*a)*b,t[3]=f*b,t[4]=(d*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=m*b,t[7]=(n*l-c*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vl.makeScale(t,e)),this}rotate(t){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vl.makeRotation(-t)),this}translate(t,e){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lh.prototype.isMatrix3=!0;var Xt=lh,Vl=new Xt,lu=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cu=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wp(){let i={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dr]:{primaries:t,whitePoint:n,transfer:fr,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var re=Wp();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,to=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{as===void 0&&(as=pr("canvas")),as.width=t.width,as.height=t.height;let s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=as}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$p=0,Ts=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hl(s[a].image)):r.push(Hl(s[a]))}else r=Hl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?to.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Xp=0,Wl=new W,sn=class i extends Ln{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=Ke,a=di,o=Fn,l=an,c=i.DEFAULT_ANISOTROPY,d=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Zi(),this.name="",this.source=new Ts(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wl).x}get height(){return this.source.getSize(Wl).y}get depth(){return this.source.getSize(Wl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ja:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ja:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Bc;sn.DEFAULT_ANISOTROPY=1;var ch=class ch{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],d=l[4],p=l[8],f=l[1],m=l[5],_=l[9],b=l[2],x=l[6],g=l[10];if(Math.abs(d-f)<.01&&Math.abs(p-b)<.01&&Math.abs(_-x)<.01){if(Math.abs(d+f)<.1&&Math.abs(p+b)<.1&&Math.abs(_+x)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,w=(m+1)/2,C=(g+1)/2,P=(d+f)/4,y=(p+b)/4,T=(_+x)/4;return S>w&&S>C?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=P/n,r=y/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=P/s,r=T/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=y/r,s=T/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-_)*(x-_)+(p-b)*(p-b)+(f-d)*(f-d));return Math.abs(M)<.001&&(M=1),this.x=(x-_)/M,this.y=(p-b)/M,this.z=(f-d)/M,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ch.prototype.isVector4=!0;var Se=ch,eo=class extends Ln{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ts(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},mr=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Io=class Io{constructor(t,e,n,s,r,a,o,l,c,d,p,f,m,_,b,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,d,p,f,m,_,b,x)}set(t,e,n,s,r,a,o,l,c,d,p,f,m,_,b,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=d,g[10]=p,g[14]=f,g[3]=m,g[7]=_,g[11]=b,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Io().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),a=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=a*d,m=a*p,_=o*d,b=o*p;e[0]=l*d,e[4]=-l*p,e[8]=c,e[1]=m+_*c,e[5]=f-b*c,e[9]=-o*l,e[2]=b-f*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*d,m=l*p,_=c*d,b=c*p;e[0]=f+b*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*p,e[5]=a*d,e[9]=-o,e[2]=m*o-_,e[6]=b+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*d,m=l*p,_=c*d,b=c*p;e[0]=f-b*o,e[4]=-a*p,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*d,e[9]=b-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*d,m=a*p,_=o*d,b=o*p;e[0]=l*d,e[4]=_*c-m,e[8]=f*c+b,e[1]=l*p,e[5]=b*c+f,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,m=a*c,_=o*l,b=o*c;e[0]=l*d,e[4]=b-f*p,e[8]=_*p+m,e[1]=p,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=m*p+_,e[10]=f-b*p}else if(t.order==="XZY"){let f=a*l,m=a*c,_=o*l,b=o*c;e[0]=l*d,e[4]=-p,e[8]=c*d,e[1]=f*p+b,e[5]=a*d,e[9]=m*p-_,e[2]=_*p-m,e[6]=o*d,e[10]=b*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qp,t,Yp)}lookAt(t,e,n){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),_i.crossVectors(n,un),_i.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),_i.crossVectors(n,un)),_i.normalize(),ma.crossVectors(un,_i),s[0]=_i.x,s[4]=ma.x,s[8]=un.x,s[1]=_i.y,s[5]=ma.y,s[9]=un.y,s[2]=_i.z,s[6]=ma.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],p=n[5],f=n[9],m=n[13],_=n[2],b=n[6],x=n[10],g=n[14],M=n[3],S=n[7],w=n[11],C=n[15],P=s[0],y=s[4],T=s[8],X=s[12],U=s[1],D=s[5],$=s[9],et=s[13],L=s[2],Y=s[6],j=s[10],Z=s[14],ht=s[3],q=s[7],tt=s[11],at=s[15];return r[0]=a*P+o*U+l*L+c*ht,r[4]=a*y+o*D+l*Y+c*q,r[8]=a*T+o*$+l*j+c*tt,r[12]=a*X+o*et+l*Z+c*at,r[1]=d*P+p*U+f*L+m*ht,r[5]=d*y+p*D+f*Y+m*q,r[9]=d*T+p*$+f*j+m*tt,r[13]=d*X+p*et+f*Z+m*at,r[2]=_*P+b*U+x*L+g*ht,r[6]=_*y+b*D+x*Y+g*q,r[10]=_*T+b*$+x*j+g*tt,r[14]=_*X+b*et+x*Z+g*at,r[3]=M*P+S*U+w*L+C*ht,r[7]=M*y+S*D+w*Y+C*q,r[11]=M*T+S*$+w*j+C*tt,r[15]=M*X+S*et+w*Z+C*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],p=t[6],f=t[10],m=t[14],_=t[3],b=t[7],x=t[11],g=t[15],M=l*m-c*f,S=o*m-c*p,w=o*f-l*p,C=a*m-c*d,P=a*f-l*d,y=a*p-o*d;return e*(b*M-x*S+g*w)-n*(_*M-x*C+g*P)+s*(_*S-b*C+g*y)-r*(_*w-b*P+x*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],p=t[9],f=t[10],m=t[11],_=t[12],b=t[13],x=t[14],g=t[15],M=e*o-n*a,S=e*l-s*a,w=e*c-r*a,C=n*l-s*o,P=n*c-r*o,y=s*c-r*l,T=d*b-p*_,X=d*x-f*_,U=d*g-m*_,D=p*x-f*b,$=p*g-m*b,et=f*g-m*x,L=M*et-S*$+w*D+C*U-P*X+y*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/L;return t[0]=(o*et-l*$+c*D)*Y,t[1]=(s*$-n*et-r*D)*Y,t[2]=(b*y-x*P+g*C)*Y,t[3]=(f*P-p*y-m*C)*Y,t[4]=(l*U-a*et-c*X)*Y,t[5]=(e*et-s*U+r*X)*Y,t[6]=(x*w-_*y-g*S)*Y,t[7]=(d*y-f*w+m*S)*Y,t[8]=(a*$-o*U+c*T)*Y,t[9]=(n*U-e*$-r*T)*Y,t[10]=(_*P-b*w+g*M)*Y,t[11]=(p*w-d*P-m*M)*Y,t[12]=(o*X-a*D-l*T)*Y,t[13]=(e*D-n*X+s*T)*Y,t[14]=(b*S-_*C-x*M)*Y,t[15]=(d*C-p*S+f*M)*Y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,p=o+o,f=r*c,m=r*d,_=r*p,b=a*d,x=a*p,g=o*p,M=l*c,S=l*d,w=l*p,C=n.x,P=n.y,y=n.z;return s[0]=(1-(b+g))*C,s[1]=(m+w)*C,s[2]=(_-S)*C,s[3]=0,s[4]=(m-w)*P,s[5]=(1-(f+g))*P,s[6]=(x+M)*P,s[7]=0,s[8]=(_+S)*y,s[9]=(x-M)*y,s[10]=(1-(f+b))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),l=os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cn.copy(this);let c=1/a,d=1/o,p=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=d,Cn.elements[5]*=d,Cn.elements[6]*=d,Cn.elements[8]*=p,Cn.elements[9]*=p,Cn.elements[10]*=p,e.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Sn,l=!1){let c=this.elements,d=2*r/(e-t),p=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===Sn)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===bs)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Sn,l=!1){let c=this.elements,d=2/(e-t),p=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===Sn)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===bs)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Io.prototype.isMatrix4=!0;var ve=Io,os=new W,Cn=new ve,qp=new W(0,0,0),Yp=new W(1,1,1),_i=new W,ma=new W,un=new W,hu=new ve,uu=new mn,oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],p=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uu.setFromEuler(this),this.setFromQuaternion(uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jp=0,du=new W,ls=new mn,Kn=new ve,ga=new W,er=new W,Zp=new W,Jp=new mn,fu=new W(1,0,0),pu=new W(0,1,0),mu=new W(0,0,1),gu={type:"added"},Kp={type:"removed"},cs={type:"childadded",child:null},$l={type:"childremoved",child:null},ze=class i extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new oi,n=new mn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Xt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(fu,t)}rotateY(t){return this.rotateOnAxis(pu,t)}rotateZ(t){return this.rotateOnAxis(mu,t)}translateOnAxis(t,e){return du.copy(t).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fu,t)}translateY(t){return this.translateOnAxis(pu,t)}translateZ(t){return this.translateOnAxis(mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ga.copy(t):ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(er,ga,this.up):Kn.lookAt(ga,er,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(Kn),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gu),cs.child=t,this.dispatchEvent(cs),cs.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kp),$l.child=t,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gu),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,Zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),p=a(t.shapes),f=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ze.DEFAULT_UP=new W(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let x=e.getJointPose(b,n),g=this._getHandJoint(c,b);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=d.position.distanceTo(p.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Xl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Jc(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Xl(a,r,t+1/3),this.g=Xl(a,r,t),this.b=Xl(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=Ad[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return re.workingToColorSpace($e.copy(this),t),Math.round(jt($e.r*255,0,255))*65536+Math.round(jt($e.g*255,0,255))*256+Math.round(jt($e.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=d<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=fn){re.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(xa);let n=lr(yi.h,xa.h,e),s=lr(yi.s,xa.s,e),r=lr(yi.l,xa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Zt;Zt.NAMES=Ad;var gr=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pn=new W,Qn=new W,ql=new W,ti=new W,hs=new W,us=new W,xu=new W,Yl=new W,jl=new W,Zl=new W,Jl=new Se,Kl=new Se,Ql=new Se,ii=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),Qn.subVectors(n,e),ql.subVectors(t,e);let a=Pn.dot(Pn),o=Pn.dot(Qn),l=Pn.dot(ql),c=Qn.dot(Qn),d=Qn.dot(ql),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,m=(c*l-o*d)*f,_=(a*d-o*l)*f;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(a,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Jl.setScalar(0),Kl.setScalar(0),Ql.setScalar(0),Jl.fromBufferAttribute(t,e),Kl.fromBufferAttribute(t,n),Ql.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Jl,r.x),a.addScaledVector(Kl,r.y),a.addScaledVector(Ql,r.z),a}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),Qn.subVectors(t,e),Pn.cross(Qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Pn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;hs.subVectors(s,n),us.subVectors(r,n),Yl.subVectors(t,n);let l=hs.dot(Yl),c=us.dot(Yl);if(l<=0&&c<=0)return e.copy(n);jl.subVectors(t,s);let d=hs.dot(jl),p=us.dot(jl);if(d>=0&&p<=d)return e.copy(s);let f=l*p-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(n).addScaledVector(hs,a);Zl.subVectors(t,r);let m=hs.dot(Zl),_=us.dot(Zl);if(_>=0&&m<=_)return e.copy(r);let b=m*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(us,o);let x=d*_-m*p;if(x<=0&&p-d>=0&&m-_>=0)return xu.subVectors(r,s),o=(p-d)/(p-d+(m-_)),e.copy(s).addScaledVector(xu,o);let g=1/(x+b+f);return a=b*g,o=f*g,e.copy(n).addScaledVector(hs,a).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),ya.subVectors(this.max,nr),ds.subVectors(t.a,nr),fs.subVectors(t.b,nr),ps.subVectors(t.c,nr),vi.subVectors(fs,ds),Mi.subVectors(ps,fs),Fi.subVectors(ds,ps);let e=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Fi.z,Fi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Fi.z,0,-Fi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Fi.y,Fi.x,0];return!tc(e,ds,fs,ps,ya)||(e=[1,0,0,0,1,0,0,0,1],!tc(e,ds,fs,ps,ya))?!1:(va.crossVectors(vi,Mi),e=[va.x,va.y,va.z],tc(e,ds,fs,ps,ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ei=[new W,new W,new W,new W,new W,new W,new W,new W],In=new W,_a=new Dn,ds=new W,fs=new W,ps=new W,vi=new W,Mi=new W,Fi=new W,nr=new W,ya=new W,va=new W,Bi=new W;function tc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bi.fromArray(i,r);let o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),d=n.dot(Bi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Ie=new W,Ma=new ft,tm=0,En=class extends Ln{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yd,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=t!==void 0?Qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ed(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Td(t,this.array)}};var xr=class extends En{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _r=class extends En{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends En{constructor(t,e,n){super(new Float32Array(t),e,n)}},em=new Dn,ir=new W,ec=new W,Vi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):em.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(ec)),this.expandByPoint(ir.copy(t.center).sub(ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nm=0,bn=new ve,nc=new ze,ms=new W,dn=new Dn,sr=new Dn,Fe=new W,rn=class i extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wp(t)?_r:xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(dn.min,sr.min),dn.expandByPoint(Fe),Fe.addVectors(dn.max,sr.max),dn.expandByPoint(Fe)):(dn.expandByPoint(sr.min),dn.expandByPoint(sr.max))}dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Fe.fromBufferAttribute(o,c),l&&(ms.fromBufferAttribute(t,c),Fe.add(ms)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new En(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let X=0;X<n.count;X++)o[X]=new W,l[X]=new W;let d=new W,p=new W,f=new W,m=new ft,_=new ft,b=new ft,x=new W,g=new W;function M(X,U,D){c[X]=c[U]=c[D]=1,d.fromBufferAttribute(n,X),p.fromBufferAttribute(n,U),f.fromBufferAttribute(n,D),m.fromBufferAttribute(r,X),_.fromBufferAttribute(r,U),b.fromBufferAttribute(r,D),p.sub(d),f.sub(d),_.sub(m),b.sub(m);let $=1/(_.x*b.y-b.x*_.y);isFinite($)&&(x.copy(p).multiplyScalar(b.y).addScaledVector(f,-_.y).multiplyScalar($),g.copy(f).multiplyScalar(_.x).addScaledVector(p,-b.x).multiplyScalar($),o[X].add(x),o[U].add(x),o[D].add(x),l[X].add(g),l[U].add(g),l[D].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let X=0,U=S.length;X<U;++X){let D=S[X],$=D.start,et=D.count;for(let L=$,Y=$+et;L<Y;L+=3)M(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let w=new W,C=new W,P=new W,y=new W;function T(X){P.fromBufferAttribute(s,X),y.copy(P);let U=o[X];w.copy(U),w.sub(P.multiplyScalar(P.dot(U))).normalize(),C.crossVectors(y,U);let $=C.dot(l[X])<0?-1:1;a.setXYZW(X,w.x,w.y,w.z,$)}for(let X=0,U=n.count;X<U;++X)c[X]&&T(X);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,d=new W,p=new W;if(t)for(let f=0,m=t.count;f<m;f+=3){let _=t.getX(f+0),b=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,x),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,x),o.add(d),l.add(d),c.add(d),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,p=o.normalized,f=new c.constructor(l.length*d),m=0,_=0;for(let b=0,x=l.length;b<x;b++){o.isInterleavedBufferAttribute?m=l[b]*o.data.stride+o.offset:m=l[b]*d;for(let g=0;g<d;g++)f[_++]=c[m++]}return new En(f,d,p)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,p=c.length;d<p;d++){let f=c[d],m=t(f,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let p=0,f=c.length;p<f;p++){let m=c[p];d.push(m.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],p=r[c];for(let f=0,m=p.length;f<m;f++)d.push(p[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ic=new W,im=new W,sm=new Xt,pn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ic.subVectors(n,e).cross(im.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sm.getNormalMatrix(t),s=this.coplanarPoint(ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rm=0,li=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Os,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Cc,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ni=new W,sc=new W,ba=new W,Sa=new W,Si=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sc.copy(t).add(e).multiplyScalar(.5),ba.copy(e).sub(t).normalize(),Sa.copy(this.origin).sub(sc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ba),o=Sa.dot(this.direction),l=-Sa.dot(ba),c=Sa.lengthSq(),d=Math.abs(1-a*a),p,f,m,_;if(d>0)if(p=a*l-o,f=a*o-l,_=r*d,p>=0)if(f>=-_)if(f<=_){let b=1/d;p*=b,f*=b,m=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+c;else f<=-_?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+c):f<=_?(p=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(sc).addScaledVector(ba,f),m}intersectSphere(t,e){if(t.radius<0)return null;ni.subVectors(t.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),d>=0?(r=(t.min.y-f.y)*d,a=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,a=(t.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(o=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,p=t.x-a.x,f=t.y-a.y,m=t.z-a.z,_=e.x-a.x,b=e.y-a.y,x=e.z-a.z,g=n.x-a.x,M=n.y-a.y,S=n.z-a.z,w=Math.abs(l),C=Math.abs(c),P=Math.abs(d),y,T,X,U,D,$,et,L,Y,j,Z,ht;if(w>=C&&w>=P?(X=l,$=p,Y=_,ht=g,l>=0?(y=c,T=d,U=f,D=m,et=b,L=x,j=M,Z=S):(y=d,T=c,U=m,D=f,et=x,L=b,j=S,Z=M)):C>=P?(X=c,$=f,Y=b,ht=M,c>=0?(y=d,T=l,U=m,D=p,et=x,L=_,j=S,Z=g):(y=l,T=d,U=p,D=m,et=_,L=x,j=g,Z=S)):(X=d,$=m,Y=x,ht=S,d>=0?(y=l,T=c,U=p,D=f,et=_,L=b,j=g,Z=M):(y=c,T=l,U=f,D=p,et=b,L=_,j=M,Z=g)),X===0)return null;let q=y/X,tt=T/X,at=1/X,yt=U-q*$,Ct=D-tt*$,it=et-q*Y,xt=L-tt*Y,At=j-q*ht,Ft=Z-tt*ht,St=At*xt-Ft*it,kt=yt*Ft-Ct*At,xe=it*Ct-xt*yt;if(s){if(St<0||kt<0||xe<0)return null}else if((St<0||kt<0||xe<0)&&(St>0||kt>0||xe>0))return null;let Gt=St+kt+xe;if(Gt===0)return null;let Ht=at*(St*$+kt*Y+xe*ht);return(Gt>0?Ht<0:Ht>0)?null:this.at(Ht/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},io=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_u=new ve,ki=new Si,Ea=new Vi,yu=new W,Ta=new W,Aa=new W,wa=new W,rc=new W,Ra=new W,vu=new W,Ca=new W,Tn=class extends ze{constructor(t=new rn,e=new io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],p=r[l];d!==0&&(rc.fromBufferAttribute(p,t),a?Ra.addScaledVector(rc,d):Ra.addScaledVector(rc.sub(e),d))}e.add(Ra)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(Ea.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Ea,yu)===null||ki.origin.distanceToSquared(yu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),ki.copy(t.ray).applyMatrix4(_u),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=f.length;_<b;_++){let x=f[_],g=a[x.materialIndex],M=Math.max(x.start,m.start),S=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let w=M,C=S;w<C;w+=3){let P=o.getX(w),y=o.getX(w+1),T=o.getX(w+2);s=Pa(this,g,t,n,c,d,p,P,y,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let x=_,g=b;x<g;x+=3){let M=o.getX(x),S=o.getX(x+1),w=o.getX(x+2);s=Pa(this,a,t,n,c,d,p,M,S,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=f.length;_<b;_++){let x=f[_],g=a[x.materialIndex],M=Math.max(x.start,m.start),S=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let w=M,C=S;w<C;w+=3){let P=w,y=w+1,T=w+2;s=Pa(this,g,t,n,c,d,p,P,y,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let x=_,g=b;x<g;x+=3){let M=x,S=x+1,w=x+2;s=Pa(this,a,t,n,c,d,p,M,S,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function am(i,t,e,n,s,r,a,o){let l;if(t.side===Qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ii,o),l===null)return null;Ca.copy(o),Ca.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:i}}function Pa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ta),i.getVertexPosition(l,Aa),i.getVertexPosition(c,wa);let d=am(i,t,e,n,Ta,Aa,wa,vu);if(d){let p=new W;ii.getBarycoord(vu,Ta,Aa,wa,p),s&&(d.uv=ii.getInterpolatedAttribute(s,o,l,c,p,new ft)),r&&(d.uv1=ii.getInterpolatedAttribute(r,o,l,c,p,new ft)),a&&(d.normal=ii.getInterpolatedAttribute(a,o,l,c,p,new W),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new W,materialIndex:0};ii.getNormal(Ta,Aa,wa,f.normal),d.face=f,d.barycoord=p}return d}var so=class extends sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Be,d=Be,p,f){super(null,a,o,l,c,d,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=new Vi,om=new ft(.5,.5),Ia=new W,Ei=class{constructor(t=new pn,e=new pn,n=new pn,s=new pn,r=new pn,a=new pn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Sn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],p=r[5],f=r[6],m=r[7],_=r[8],b=r[9],x=r[10],g=r[11],M=r[12],S=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-a,m-d,g-_,C-M).normalize(),s[1].setComponents(c+a,m+d,g+_,C+M).normalize(),s[2].setComponents(c+o,m+p,g+b,C+S).normalize(),s[3].setComponents(c-o,m-p,g-b,C-S).normalize(),n)s[4].setComponents(l,f,x,w).normalize(),s[5].setComponents(c-l,m-f,g-x,C-w).normalize();else if(s[4].setComponents(c-l,m-f,g-x,C-w).normalize(),e===Sn)s[5].setComponents(c+l,m+f,g+x,C+w).normalize();else if(e===bs)s[5].setComponents(l,f,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);let e=om.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mu=new ve,ro=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Mu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(Mu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ei),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Hi=class extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ao=new W,oo=new W,bu=new ve,rr=new Si,La=new Vi,ac=new W,Su=new W,lo=class extends ze{constructor(t=new rn,e=new Hi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ao.fromBufferAttribute(e,s-1),oo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ao.distanceTo(oo);t.setAttribute("lineDistance",new Le(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;bu.copy(s).invert(),rr.copy(t.ray).applyMatrix4(bu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){let m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let b=m,x=_-1;b<x;b+=c){let g=d.getX(b),M=d.getX(b+1),S=Da(this,t,rr,l,g,M,b);S&&e.push(S)}if(this.isLineLoop){let b=d.getX(_-1),x=d.getX(m),g=Da(this,t,rr,l,b,x,_-1);g&&e.push(g)}}else{let m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let b=m,x=_-1;b<x;b+=c){let g=Da(this,t,rr,l,b,b+1,b);g&&e.push(g)}if(this.isLineLoop){let b=Da(this,t,rr,l,_-1,m,_-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Da(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(ao.fromBufferAttribute(o,s),oo.fromBufferAttribute(o,r),e.distanceSqToSegment(ao,oo,ac,Su)>n)return;ac.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ac);if(!(c<t.near||c>t.far))return{distance:c,point:Su.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Eu=new W,Tu=new W,Rs=class extends lo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Eu.fromBufferAttribute(e,s),Tu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Eu.distanceTo(Tu);t.setAttribute("lineDistance",new Le(n,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yr=class extends sn{constructor(t=[],e=Yi,n,s,r,a,o,l,c,d){super(t,e,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ci=class extends sn{constructor(t,e,n=Nn,s,r,a,o=Be,l=Be,c,d=ai,p=1){if(d!==ai&&d!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vr=class extends ci{constructor(t,e=Nn,n=Yi,s,r,a=Be,o=Be,l,c=ai){let d={width:t,height:t,depth:1},p=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mr=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hi=class i extends rn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],p=[],f=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(p,2));function _(b,x,g,M,S,w,C,P,y,T,X){let U=w/y,D=C/T,$=w/2,et=C/2,L=P/2,Y=y+1,j=T+1,Z=0,ht=0,q=new W;for(let tt=0;tt<j;tt++){let at=tt*D-et;for(let yt=0;yt<Y;yt++){let Ct=yt*U-$;q[b]=Ct*M,q[x]=at*S,q[g]=L,c.push(q.x,q.y,q.z),q[b]=0,q[x]=0,q[g]=P>0?1:-1,d.push(q.x,q.y,q.z),p.push(yt/y),p.push(1-tt/T),Z+=1}}for(let tt=0;tt<T;tt++)for(let at=0;at<y;at++){let yt=f+at+Y*tt,Ct=f+at+Y*(tt+1),it=f+(at+1)+Y*(tt+1),xt=f+(at+1)+Y*tt;l.push(yt,Ct,xt),l.push(Ct,it,xt),ht+=6}o.addGroup(m,ht,X),m+=ht,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Na=new W,Oa=new W,oc=new W,Ua=new ii,br=class extends rn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ys*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],d=["a","b","c"],p=new Array(3),f=new Map,m=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:b,b:x,c:g}=Ua;if(b.fromBufferAttribute(o,c[0]),x.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Ua.getNormal(oc),p[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,p[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,p[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let M=0;M<3;M++){let S=(M+1)%3,w=p[M],C=p[S],P=Ua[d[M]],y=Ua[d[S]],T=`${w}_${C}`,X=`${C}_${w}`,U=f.get(X);U?(oc.dot(U.normal)<=r&&(m.push(P.x,P.y,P.z),m.push(y.x,y.y,y.z)),f.set(X,null)):f.has(T)||f.set(T,{index0:c[M],index1:c[S],normal:oc.clone()})}}for(let _ of f.values())if(_){let{index0:b,index1:x}=_;Na.fromBufferAttribute(o,b),Oa.fromBufferAttribute(o,x),m.push(Na.x,Na.y,Na.z),m.push(Oa.x,Oa.y,Oa.z)}this.setAttribute("position",new Le(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],f=n[s+1]-d,m=(a-d)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ft:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],a=[],o=new W,l=new ve;for(let m=0;m<=t;m++){let _=m/t;s[m]=this.getTangentAt(_,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(jt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(jt(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Cs=class extends xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*d-m*p+this.aX,c=f*p+m*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},co=class extends Cs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,p){let f=(a-r)/c-(o-r)/(c+d)+(o-a)/d,m=(o-a)/d-(l-a)/(d+p)+(l-o)/p;f*=d,m*=d,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Au=new W,wu=new W,lc=new eh,cc=new eh,hc=new eh,ho=class extends xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),c=wu);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Au.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Au),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),m),b=Math.pow(p.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(d),m);b<1e-4&&(b=1),_<1e-4&&(_=b),x<1e-4&&(x=b),lc.initNonuniformCatmullRom(c.x,p.x,f.x,d.x,_,b,x),cc.initNonuniformCatmullRom(c.y,p.y,f.y,d.y,_,b,x),hc.initNonuniformCatmullRom(c.z,p.z,f.z,d.z,_,b,x)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(c.x,p.x,f.x,d.x,this.tension),cc.initCatmullRom(c.y,p.y,f.y,d.y,this.tension),hc.initCatmullRom(c.z,p.z,f.z,d.z,this.tension));return n.set(lc.calc(l),cc.calc(l),hc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ru(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function lm(i,t){let e=1-i;return e*e*t}function cm(i,t){return 2*(1-i)*i*t}function hm(i,t){return i*i*t}function cr(i,t,e,n){return lm(i,t)+cm(i,e)+hm(i,n)}function um(i,t){let e=1-i;return e*e*e*t}function dm(i,t){let e=1-i;return 3*e*e*i*t}function fm(i,t){return 3*(1-i)*i*i*t}function pm(i,t){return i*i*i*t}function hr(i,t,e,n,s){return um(i,t)+dm(i,e)+fm(i,n)+pm(i,s)}var Sr=class extends xn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(hr(t,s.x,r.x,a.x,o.x),hr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uo=class extends xn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(hr(t,s.x,r.x,a.x,o.x),hr(t,s.y,r.y,a.y,o.y),hr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Er=class extends xn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends xn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends xn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(cr(t,s.x,r.x,a.x),cr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends xn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(cr(t,s.x,r.x,a.x),cr(t,s.y,r.y,a.y),cr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(Ru(o,l.x,c.x,d.x,p.x),Ru(o,l.y,c.y,d.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},gc=Object.freeze({__proto__:null,ArcCurve:co,CatmullRomCurve3:ho,CubicBezierCurve:Sr,CubicBezierCurve3:uo,EllipseCurve:Cs,LineCurve:Er,LineCurve3:fo,QuadraticBezierCurve:Tr,QuadraticBezierCurve3:po,SplineCurve:Ar}),mo=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ui=class extends mo{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Er(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Tr(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Sr(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ar(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Cs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ti=class extends ui{constructor(t){super(t),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ui().fromJSON(s))}return this}};function mm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=vm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let d=o,p=l;for(let f=e;f<s;f+=e){let m=i[f],_=i[f+1];m<o&&(o=m),_<l&&(l=_),m>d&&(d=m),_>p&&(p=_)}c=Math.max(d-o,p-l),c=c!==0?32767/c:0}return wr(r,a,e,o,l,c,0),a}function wd(i,t,e,n,s){let r;if(s===Im(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Cu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Cu(a/n|0,i[a],i[a+1],r);return r&&Ps(r,r.next)&&(Cr(r),r=r.next),r}function Wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ps(e,e.next)||we(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Tm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?xm(i,n,s,r):gm(i)){t.push(l.i,i.i,c.i),Cr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=_m(Wi(i),t),wr(i,t,e,n,s,r,2)):a===2&&ym(i,t,e,n,s,r):wr(Wi(i),t,e,n,s,r,1);break}}}function gm(i){let t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,d=Math.min(s,r,a),p=Math.min(o,l,c),f=Math.max(s,r,a),m=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=d&&_.x<=f&&_.y>=p&&_.y<=m&&ar(s,o,r,l,a,c,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function xm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(we(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,p=r.y,f=a.y,m=Math.min(o,l,c),_=Math.min(d,p,f),b=Math.max(o,l,c),x=Math.max(d,p,f),g=xc(m,_,t,e,n),M=xc(b,x,t,e,n),S=i.prevZ,w=i.nextZ;for(;S&&S.z>=g&&w&&w.z<=M;){if(S.x>=m&&S.x<=b&&S.y>=_&&S.y<=x&&S!==s&&S!==a&&ar(o,d,l,p,c,f,S.x,S.y)&&we(S.prev,S,S.next)>=0||(S=S.prevZ,w.x>=m&&w.x<=b&&w.y>=_&&w.y<=x&&w!==s&&w!==a&&ar(o,d,l,p,c,f,w.x,w.y)&&we(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;S&&S.z>=g;){if(S.x>=m&&S.x<=b&&S.y>=_&&S.y<=x&&S!==s&&S!==a&&ar(o,d,l,p,c,f,S.x,S.y)&&we(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;w&&w.z<=M;){if(w.x>=m&&w.x<=b&&w.y>=_&&w.y<=x&&w!==s&&w!==a&&ar(o,d,l,p,c,f,w.x,w.y)&&we(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function _m(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ps(n,s)&&Cd(n,e,e.next,s)&&Rr(n,s)&&Rr(s,n)&&(t.push(n.i,e.i,s.i),Cr(e),Cr(e.next),e=i=s),e=e.next}while(e!==i);return Wi(e)}function ym(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rm(a,o)){let l=Pd(a,o);a=Wi(a,a.next),l=Wi(l,l.next),wr(a,t,e,n,s,r,0),wr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function vm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=wd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(wm(c))}s.sort(Mm);for(let r=0;r<s.length;r++)e=bm(s[r],e);return e}function Mm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function bm(i,t){let e=Sm(i,t);if(!e)return t;let n=Pd(e,i);return Wi(n,n.next),Wi(e,e.next)}function Sm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ps(i,e))return e;do{if(Ps(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Rd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);Rr(e,i)&&(p<d||p===d&&(e.x>a.x||e.x===a.x&&Em(a,e)))&&(a=e,d=p)}e=e.next}while(e!==o);return a}function Em(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function Tm(i,t,e,n){let s=i;do s.z===0&&(s.z=xc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Am(s)}function Am(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function xc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ar(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Rd(i,t,e,n,s,r,a,o)}function Rm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cm(i,t)&&(Rr(i,t)&&Rr(t,i)&&Pm(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||Ps(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ps(i,t){return i.x===t.x&&i.y===t.y}function Cd(i,t,e,n){let s=Ba(we(i,t,e)),r=Ba(we(i,t,n)),a=Ba(we(e,n,i)),o=Ba(we(e,n,t));return!!(s!==r&&a!==o||s===0&&Fa(i,e,t)||r===0&&Fa(i,n,t)||a===0&&Fa(e,i,n)||o===0&&Fa(e,t,n))}function Fa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ba(i){return i>0?1:i<0?-1:0}function Cm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Rr(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function Pm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pd(i,t){let e=_c(i.i,i.x,i.y),n=_c(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cu(i,t,e,n){let s=_c(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _c(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Im(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var yc=class{static triangulate(t,e,n=2){return mm(t,e,n)}},Gi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pu(t),Iu(n,t);let a=t.length;e.forEach(Pu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Iu(n,e[l]);let o=yc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Iu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var $i=class i extends rn{constructor(t=new Ti([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:m-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Lm,S,w=!1,C,P,y,T;if(g){S=g.getSpacedPoints(d),w=!0,f=!1;let lt=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(d,lt),P=new W,y=new W,T=new W}f||(x=0,m=0,_=0,b=0);let X=o.extractPoints(c),U=X.shape,D=X.holes;if(!Gi.isClockWise(U)){U=U.reverse();for(let lt=0,mt=D.length;lt<mt;lt++){let gt=D[lt];Gi.isClockWise(gt)&&(D[lt]=gt.reverse())}}function et(lt){let gt=10000000000000001e-36,Rt=lt[0];for(let _t=1;_t<=lt.length;_t++){let $t=_t%lt.length,Ot=lt[$t],Qt=Ot.x-Rt.x,te=Ot.y-Rt.y,he=Qt*Qt+te*te,H=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Rt.x),Math.abs(Rt.y)),de=gt*H*H;if(he<=de){lt.splice($t,1),_t--;continue}Rt=Ot}}et(U),D.forEach(et);let L=D.length,Y=U;for(let lt=0;lt<L;lt++){let mt=D[lt];U=U.concat(mt)}function j(lt,mt,gt){return mt||Wt("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(mt,gt)}let Z=U.length;function ht(lt,mt,gt){let Rt,_t,$t,Ot=lt.x-mt.x,Qt=lt.y-mt.y,te=gt.x-lt.x,he=gt.y-lt.y,H=Ot*Ot+Qt*Qt,de=Ot*he-Qt*te;if(Math.abs(de)>Number.EPSILON){let ee=Math.sqrt(H),_e=Math.sqrt(te*te+he*he),vt=mt.x-Qt/ee,Te=mt.y+Ot/ee,zt=gt.x-he/_e,k=gt.y+te/_e,u=((zt-vt)*he-(k-Te)*te)/(Ot*he-Qt*te);Rt=vt+Ot*u-lt.x,_t=Te+Qt*u-lt.y;let h=Rt*Rt+_t*_t;if(h<=2)return new ft(Rt,_t);$t=Math.sqrt(h/2)}else{let ee=!1;Ot>Number.EPSILON?te>Number.EPSILON&&(ee=!0):Ot<-Number.EPSILON?te<-Number.EPSILON&&(ee=!0):Math.sign(Qt)===Math.sign(he)&&(ee=!0),ee?(Rt=-Qt,_t=Ot,$t=Math.sqrt(H)):(Rt=Ot,_t=Qt,$t=Math.sqrt(H/2))}return new ft(Rt/$t,_t/$t)}let q=[];for(let lt=0,mt=Y.length,gt=mt-1,Rt=lt+1;lt<mt;lt++,gt++,Rt++)gt===mt&&(gt=0),Rt===mt&&(Rt=0),q[lt]=ht(Y[lt],Y[gt],Y[Rt]);let tt=[],at,yt=q.concat();for(let lt=0,mt=L;lt<mt;lt++){let gt=D[lt];at=[];for(let Rt=0,_t=gt.length,$t=_t-1,Ot=Rt+1;Rt<_t;Rt++,$t++,Ot++)$t===_t&&($t=0),Ot===_t&&(Ot=0),at[Rt]=ht(gt[Rt],gt[$t],gt[Ot]);tt.push(at),yt=yt.concat(at)}let Ct;if(x===0)Ct=Gi.triangulateShape(Y,D);else{let lt=[],mt=[];for(let gt=0;gt<x;gt++){let Rt=gt/x,_t=m*Math.cos(Rt*Math.PI/2),$t=_*Math.sin(Rt*Math.PI/2)+b;for(let Ot=0,Qt=Y.length;Ot<Qt;Ot++){let te=j(Y[Ot],q[Ot],$t);kt(te.x,te.y,-_t),Rt===0&&lt.push(te)}for(let Ot=0,Qt=L;Ot<Qt;Ot++){let te=D[Ot];at=tt[Ot];let he=[];for(let H=0,de=te.length;H<de;H++){let ee=j(te[H],at[H],$t);kt(ee.x,ee.y,-_t),Rt===0&&he.push(ee)}Rt===0&&mt.push(he)}}Ct=Gi.triangulateShape(lt,mt)}let it=Ct.length,xt=_+b;for(let lt=0;lt<Z;lt++){let mt=f?j(U[lt],yt[lt],xt):U[lt];w?(y.copy(C.normals[0]).multiplyScalar(mt.x),P.copy(C.binormals[0]).multiplyScalar(mt.y),T.copy(S[0]).add(y).add(P),kt(T.x,T.y,T.z)):kt(mt.x,mt.y,0)}for(let lt=1;lt<=d;lt++)for(let mt=0;mt<Z;mt++){let gt=f?j(U[mt],yt[mt],xt):U[mt];w?(y.copy(C.normals[lt]).multiplyScalar(gt.x),P.copy(C.binormals[lt]).multiplyScalar(gt.y),T.copy(S[lt]).add(y).add(P),kt(T.x,T.y,T.z)):kt(gt.x,gt.y,p/d*lt)}for(let lt=x-1;lt>=0;lt--){let mt=lt/x,gt=m*Math.cos(mt*Math.PI/2),Rt=_*Math.sin(mt*Math.PI/2)+b;for(let _t=0,$t=Y.length;_t<$t;_t++){let Ot=j(Y[_t],q[_t],Rt);kt(Ot.x,Ot.y,p+gt)}for(let _t=0,$t=D.length;_t<$t;_t++){let Ot=D[_t];at=tt[_t];for(let Qt=0,te=Ot.length;Qt<te;Qt++){let he=j(Ot[Qt],at[Qt],Rt);w?kt(he.x,he.y+S[d-1].y,S[d-1].x+gt):kt(he.x,he.y,p+gt)}}}At(),Ft();function At(){let lt=s.length/3;if(f){let mt=0,gt=Z*mt;for(let Rt=0;Rt<it;Rt++){let _t=Ct[Rt];xe(_t[2]+gt,_t[1]+gt,_t[0]+gt)}mt=d+x*2,gt=Z*mt;for(let Rt=0;Rt<it;Rt++){let _t=Ct[Rt];xe(_t[0]+gt,_t[1]+gt,_t[2]+gt)}}else{for(let mt=0;mt<it;mt++){let gt=Ct[mt];xe(gt[2],gt[1],gt[0])}for(let mt=0;mt<it;mt++){let gt=Ct[mt];xe(gt[0]+Z*d,gt[1]+Z*d,gt[2]+Z*d)}}n.addGroup(lt,s.length/3-lt,0)}function Ft(){let lt=s.length/3,mt=0;St(Y,mt),mt+=Y.length;for(let gt=0,Rt=D.length;gt<Rt;gt++){let _t=D[gt];St(_t,mt),mt+=_t.length}n.addGroup(lt,s.length/3-lt,1)}function St(lt,mt){let gt=lt.length;for(;--gt>=0;){let Rt=gt,_t=gt-1;_t<0&&(_t=lt.length-1);for(let $t=0,Ot=d+x*2;$t<Ot;$t++){let Qt=Z*$t,te=Z*($t+1),he=mt+Rt+Qt,H=mt+_t+Qt,de=mt+_t+te,ee=mt+Rt+te;Gt(he,H,de,ee)}}}function kt(lt,mt,gt){l.push(lt),l.push(mt),l.push(gt)}function xe(lt,mt,gt){Ht(lt),Ht(mt),Ht(gt);let Rt=s.length/3,_t=M.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);Kt(_t[0]),Kt(_t[1]),Kt(_t[2])}function Gt(lt,mt,gt,Rt){Ht(lt),Ht(mt),Ht(Rt),Ht(mt),Ht(gt),Ht(Rt);let _t=s.length/3,$t=M.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);Kt($t[0]),Kt($t[1]),Kt($t[3]),Kt($t[1]),Kt($t[2]),Kt($t[3])}function Ht(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function Kt(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Dm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gc[s.type]().fromJSON(s)),new i(n,t.options)}},Lm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],d=t[s*3+1];return[new ft(r,a),new ft(o,l),new ft(c,d)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],d=t[n*3+1],p=t[n*3+2],f=t[s*3],m=t[s*3+1],_=t[s*3+2],b=t[r*3],x=t[r*3+1],g=t[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new ft(a,1-l),new ft(c,1-p),new ft(f,1-_),new ft(b,1-g)]:[new ft(o,1-l),new ft(d,1-p),new ft(m,1-_),new ft(x,1-g)]}};function Dm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pr=class i extends rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,p=t/o,f=e/l,m=[],_=[],b=[],x=[];for(let g=0;g<d;g++){let M=g*f-a;for(let S=0;S<c;S++){let w=S*p-r;_.push(w,-M,0),b.push(0,0,1),x.push(S/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let S=M+c*g,w=M+c*(g+1),C=M+1+c*(g+1),P=M+1+c*g;m.push(S,w,P),m.push(w,C,P)}this.setIndex(m),this.setAttribute("position",new Le(_,3)),this.setAttribute("normal",new Le(b,3)),this.setAttribute("uv",new Le(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Lu(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Xe(i){let t={};for(let e=0;e<i.length;e++){let n=Ji(i[e]);for(let s in n)t[s]=n[s]}return t}function Lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Nm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Id={clone:Ji,merge:Xe},Om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Om,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=Nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},go=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ir=class extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xo=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_o=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yo=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pc:r=t,o=2*e-n;break;case mc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pc:a=t,l=2*n-e;break;case mc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),b=_*_,x=b*_,g=-f*x+2*f*b-f*_,M=(1+f)*x+(-1.5-2*f)*b+(-.5+f)*_+1,S=(-1-m)*x+(1.5+m)*b+.5*_,w=m*x-m*b;for(let C=0;C!==o;++C)r[C]=g*a[d+C]+M*a[c+C]+S*a[l+C]+w*a[p+C];return r}},vo=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(n-e)/(s-e),p=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*d;return r}},Mo=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bo=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let _=(n-e)/(s-e),b=1-_;for(let x=0;x!==o;++x)r[x]=a[c+x]*b+a[l+x]*_;return r}let f=o*2,m=t-1;for(let _=0;_!==o;++_){let b=a[c+_],x=a[l+_],g=m*f+_*2,M=p[g],S=p[g+1],w=t*f+_*2,C=d[w],P=d[w+1],y=Bm(n,e,M,C,s);r[_]=Ld(y,b,S,P,x)}return r}};function Ld(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Fm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ld(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Fm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gs(e,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gs(t.times,Array),values:gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ka(t.settings)&&(n.settings={inTangents:gs(t.settings.inTangents,Array),outTangents:gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new bo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ur:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break;case dc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Va;case this.InterpolantFactoryMethodBezier:return dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ka(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ka(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Rp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Va,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,f=p-n,m=p+n;for(let _=0;_!==n;++_){let b=e[p+_];if(b!==e[f+_]||b!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,f=a*n;for(let m=0;m!==n;++m)e[f+m]=e[p+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Qa;var wi=class extends _n{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=ur;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};So.prototype.ValueTypeName="color";var Eo=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Eo.prototype.ValueTypeName="number";var To=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Lr=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new To(this.times,this.values,this.getValueSize(),t)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends _n{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=ur;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Ao.prototype.ValueTypeName="vector";var wo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,f=c.length;p<f;p+=2){let m=c[p],_=c[p+1];if(m.global&&(m.lastIndex=0),m.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dd=new wo,Ro=class{constructor(t){this.manager=t!==void 0?t:Dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Nr=class extends Dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uc=new ve,Ou=new W,Uu=new W,Co=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ou),Uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(uc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===bs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},za=new W,Ga=new mn,Gn=new W,Or=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(za,Ga,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ga,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(za,Ga,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ga,Gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new W,Fu=new ft,Bu=new ft,Je=class extends Or{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Es*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,Fu,Bu),e.subVectors(Bu,Fu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ys*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ur=class extends Or{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vc=class extends Co{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends Dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xs=-90,_s=1,Ls=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(xs,_s,t,e);s.layers=this.layers,this.add(s);let r=new Je(xs,_s,t,e);r.layers=this.layers,this.add(r);let a=new Je(xs,_s,t,e);a.layers=this.layers,this.add(a);let o=new Je(xs,_s,t,e);o.layers=this.layers,this.add(o);let l=new Je(xs,_s,t,e);l.layers=this.layers,this.add(l);let c=new Je(xs,_s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(p,f,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Po=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ih="\\[\\]\\.:\\/",km=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",zm="[^"+ih.replace("\\.","")+"]",Gm=/((?:WC+[\/:])*)/.source.replace("WC",sh),Vm=/(WCOD+)?/.source.replace("WCOD",zm),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),$m=new RegExp("^"+Gm+Vm+Hm+Wm+"$"),Xm=["material","materials","bones","map"],Mc=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(km,"")}static parseTrackName(t){let e=$m.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Mc;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uv=new Float32Array(1);var ku=new ve,Fr=class{constructor(t,e,n=0,s=1/0){this.ray=new Si(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new As,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Wt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ku.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ku),this}intersectObject(t,e=!0,n=[]){return bc(t,this,n,e),n.sort(zu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)bc(t[s],this,n,e);return n.sort(zu),n}};function zu(i,t){return i.distance-t.distance}function bc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)bc(r[a],t,e,!0)}}var Ds=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var hh=class hh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};hh.prototype.isMatrix2=!0;var Sc=hh;var Br=class extends Rs{constructor(t=10,e=10,n=4473924,s=8947848){n=new Zt(n),s=new Zt(s);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,m=0,_=-o;f<=e;f++,_+=a){l.push(-o,0,_,o,0,_),l.push(_,0,-o,_,0,o);let b=f===r?n:s;b.toArray(c,m),m+=3,b.toArray(c,m),m+=3,b.toArray(c,m),m+=3,b.toArray(c,m),m+=3}let d=new rn;d.setAttribute("position",new Le(l,3)),d.setAttribute("color",new Le(c,3));let p=new Hi({vertexColors:!0,toneMapped:!1});super(d,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var kr=class extends Ln{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function rh(i,t,e,n){let s=qm(n);switch(e){case Hc:return i*t;case $c:return i*t/s.components*s.byteLength;case Bo:return i*t/s.components*s.byteLength;case Li:return i*t*2/s.components*s.byteLength;case ko:return i*t*2/s.components*s.byteLength;case Wc:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case zo:return i*t*4/s.components*s.byteLength;case Vr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:case Wo:return Math.max(i,16)*Math.max(t,8)/4;case Go:case Ho:return Math.max(i,8)*Math.max(t,8)/2;case $o:case Xo:case Yo:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case Xr:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ul:case dl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qr:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qm(i){switch(i){case an:case kc:return{byteLength:1,components:1};case Fs:case zc:case Un:return{byteLength:2,components:1};case Uo:case Fo:return{byteLength:2,components:4};case Nn:case Oo:case On:return{byteLength:4,components:1};case Gc:case Vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ef(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jm(i){let t=new WeakMap;function e(o,l){let c=o.array,d=o.usage,p=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,d),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let d=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,d);else{p.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<p.length;m++){let _=p[f],b=p[m];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++f,p[f]=b)}p.length=f+1;for(let m=0,_=p.length;m<_;m++){let b=p[m];i.bufferSubData(c,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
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
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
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
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yg=`#define PI 3.141592653589793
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
} // validated`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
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
#endif`,qg=`uniform sampler2D dfgLUT;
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
}`,Yg=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r0=`#if defined( USE_POINTS_UV )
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
#endif`,a0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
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
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z0=`uniform sampler2D t2D;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform float backgroundBlurriness;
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`#include <common>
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
}`,nx=`#if DEPTH_PACKING == 3200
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
}`,ix=`#define DISTANCE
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
}`,sx=`#define DISTANCE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`uniform float scale;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#define LAMBERT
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
}`,dx=`#define LAMBERT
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
}`,fx=`#define MATCAP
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
}`,px=`#define MATCAP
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
}`,mx=`#define NORMAL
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
}`,gx=`#define NORMAL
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
}`,xx=`#define PHONG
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
}`,_x=`#define PHONG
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
}`,yx=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,Mx=`#define TOON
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
}`,bx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ax=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Zm,alphahash_pars_fragment:Jm,alphamap_fragment:Km,alphamap_pars_fragment:Qm,alphatest_fragment:tg,alphatest_pars_fragment:eg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:ag,beginnormal_vertex:og,bsdfs:lg,iridescence_fragment:cg,bumpmap_pars_fragment:hg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:dg,clipping_planes_pars_vertex:fg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:xg,color_vertex:_g,common:yg,defaultnormal_vertex:vg,displacementmap_pars_vertex:Mg,displacementmap_vertex:bg,emissivemap_fragment:Sg,emissivemap_pars_fragment:Eg,colorspace_fragment:Tg,colorspace_pars_fragment:Ag,envmap_fragment:wg,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Cg,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Gg,envmap_vertex:Ig,fog_vertex:Lg,fog_pars_vertex:Dg,fog_fragment:Ng,fog_pars_fragment:Og,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Fg,lights_lambert_fragment:Bg,lights_lambert_pars_fragment:kg,lights_pars_begin:zg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Wg,lights_phong_pars_fragment:$g,lights_physical_fragment:Xg,lights_physical_pars_fragment:qg,lights_fragment_begin:Yg,lights_fragment_maps:jg,lights_fragment_end:Zg,lightprobes_pars_fragment:Jg,logdepthbuf_fragment:Kg,logdepthbuf_pars_fragment:Qg,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:e0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:a0,metalnessmap_pars_fragment:o0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:d0,normal_fragment_begin:f0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:x0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:v0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:b0,opaque_fragment:S0,packing:E0,premultiplied_alpha_fragment:T0,project_vertex:A0,dithering_fragment:w0,dithering_pars_fragment:R0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:L0,shadowmap_vertex:D0,shadowmask_pars_fragment:N0,skinbase_vertex:O0,skinning_pars_vertex:U0,skinning_vertex:F0,skinnormal_vertex:B0,specularmap_fragment:k0,specularmap_pars_fragment:z0,tonemapping_fragment:G0,tonemapping_pars_fragment:V0,transmission_fragment:H0,transmission_pars_fragment:W0,uv_pars_fragment:$0,uv_pars_vertex:X0,uv_vertex:q0,worldpos_vertex:Y0,background_vert:j0,background_frag:Z0,backgroundCube_vert:J0,backgroundCube_frag:K0,cube_vert:Q0,cube_frag:tx,depth_vert:ex,depth_frag:nx,distance_vert:ix,distance_frag:sx,equirect_vert:rx,equirect_frag:ax,linedashed_vert:ox,linedashed_frag:lx,meshbasic_vert:cx,meshbasic_frag:hx,meshlambert_vert:ux,meshlambert_frag:dx,meshmatcap_vert:fx,meshmatcap_frag:px,meshnormal_vert:mx,meshnormal_frag:gx,meshphong_vert:xx,meshphong_frag:_x,meshphysical_vert:yx,meshphysical_frag:vx,meshtoon_vert:Mx,meshtoon_frag:bx,points_vert:Sx,points_frag:Ex,shadow_vert:Tx,shadow_frag:Ax,sprite_vert:wx,sprite_frag:Rx},Tt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Xn={basic:{uniforms:Xe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Xe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Xe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Xe([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Xe([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Xe([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Xe([Tt.points,Tt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Xe([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Xe([Tt.common,Tt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Xe([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Xe([Tt.sprite,Tt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Xe([Tt.common,Tt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Xe([Tt.lights,Tt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Xn.physical={uniforms:Xe([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var _l={r:0,b:0,g:0},Cx=new ve,nf=new Xt;nf.set(-1,0,0,0,1,0,0,0,1);function Px(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,d=null,p=0,f=null;function m(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let w=M.backgroundBlurriness>0;S=t.get(S,w)}return S}function _(M){let S=!1,w=m(M);w===null?x(a,o):w&&w.isColor&&(x(w,1),S=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(M,S){let w=m(S);w&&w.isCubeTexture?(c===void 0&&(c=new Tn(new hi(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Ji(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,P,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(S.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nf),c.material.toneMapped=re.getTransfer(w.colorSpace)!==ge,(d!==w||p!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=w,p=w.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Tn(new Pr(2,2),new Hn({name:"BackgroundMaterial",uniforms:Ji(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=re.getTransfer(w.colorSpace)!==ge,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||p!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=w,p=w.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function x(M,S){M.getRGB(_l,nh(i)),e.buffers.color.setClear(_l.r,_l.g,_l.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),o=S,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,x(a,o)},render:_,addToRenderList:b,dispose:g}}function Ix(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(D,$,et,L,Y){let j=!1,Z=p(D,L,et,$);r!==Z&&(r=Z,c(r.object)),j=m(D,L,et,Y),j&&_(D,L,et,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,w(D,$,et,L),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function d(D){return i.deleteVertexArray(D)}function p(D,$,et,L){let Y=L.wireframe===!0,j=n[$.id];j===void 0&&(j={},n[$.id]=j);let Z=D.isInstancedMesh===!0?D.id:0,ht=j[Z];ht===void 0&&(ht={},j[Z]=ht);let q=ht[et.id];q===void 0&&(q={},ht[et.id]=q);let tt=q[Y];return tt===void 0&&(tt=f(l()),q[Y]=tt),tt}function f(D){let $=[],et=[],L=[];for(let Y=0;Y<e;Y++)$[Y]=0,et[Y]=0,L[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:et,attributeDivisors:L,object:D,attributes:{},index:null}}function m(D,$,et,L){let Y=r.attributes,j=$.attributes,Z=0,ht=et.getAttributes();for(let q in ht)if(ht[q].location>=0){let at=Y[q],yt=j[q];if(yt===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(yt=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(yt=D.instanceColor)),at===void 0||at.attribute!==yt||yt&&at.data!==yt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==L}function _(D,$,et,L){let Y={},j=$.attributes,Z=0,ht=et.getAttributes();for(let q in ht)if(ht[q].location>=0){let at=j[q];at===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(at=D.instanceColor));let yt={};yt.attribute=at,at&&at.data&&(yt.data=at.data),Y[q]=yt,Z++}r.attributes=Y,r.attributesNum=Z,r.index=L}function b(){let D=r.newAttributes;for(let $=0,et=D.length;$<et;$++)D[$]=0}function x(D){g(D,0)}function g(D,$){let et=r.newAttributes,L=r.enabledAttributes,Y=r.attributeDivisors;et[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),Y[D]!==$&&(i.vertexAttribDivisor(D,$),Y[D]=$)}function M(){let D=r.newAttributes,$=r.enabledAttributes;for(let et=0,L=$.length;et<L;et++)$[et]!==D[et]&&(i.disableVertexAttribArray(et),$[et]=0)}function S(D,$,et,L,Y,j,Z){Z===!0?i.vertexAttribIPointer(D,$,et,Y,j):i.vertexAttribPointer(D,$,et,L,Y,j)}function w(D,$,et,L){b();let Y=L.attributes,j=et.getAttributes(),Z=$.defaultAttributeValues;for(let ht in j){let q=j[ht];if(q.location>=0){let tt=Y[ht];if(tt===void 0&&(ht==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),ht==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let at=tt.normalized,yt=tt.itemSize,Ct=t.get(tt);if(Ct===void 0)continue;let it=Ct.buffer,xt=Ct.type,At=Ct.bytesPerElement,Ft=xt===i.INT||xt===i.UNSIGNED_INT||tt.gpuType===Oo;if(tt.isInterleavedBufferAttribute){let St=tt.data,kt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,xe=tt.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Gt=0;Gt<q.locationSize;Gt++)g(q.location+Gt,St.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Gt=0;Gt<q.locationSize;Gt++)x(q.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Gt=0;Gt<q.locationSize;Gt++)S(q.location+Gt,yt/q.locationSize,xt,at,kt*At,(xe+yt/q.locationSize*Gt)*At,Ft)}else{if(tt.isInstancedBufferAttribute){for(let St=0;St<q.locationSize;St++)g(q.location+St,tt.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let St=0;St<q.locationSize;St++)x(q.location+St);i.bindBuffer(i.ARRAY_BUFFER,it);for(let St=0;St<q.locationSize;St++)S(q.location+St,yt/q.locationSize,xt,at,yt*At,yt/q.locationSize*St*At,Ft)}}else if(Z!==void 0){let at=Z[ht];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(q.location,at);break;case 3:i.vertexAttrib3fv(q.location,at);break;case 4:i.vertexAttrib4fv(q.location,at);break;default:i.vertexAttrib1fv(q.location,at)}}}}M()}function C(){X();for(let D in n){let $=n[D];for(let et in $){let L=$[et];for(let Y in L){let j=L[Y];for(let Z in j)d(j[Z].object),delete j[Z];delete L[Y]}}delete n[D]}}function P(D){if(n[D.id]===void 0)return;let $=n[D.id];for(let et in $){let L=$[et];for(let Y in L){let j=L[Y];for(let Z in j)d(j[Z].object),delete j[Z];delete L[Y]}}delete n[D.id]}function y(D){for(let $ in n){let et=n[$];for(let L in et){let Y=et[L];if(Y[D.id]===void 0)continue;let j=Y[D.id];for(let Z in j)d(j[Z].object),delete j[Z];delete Y[D.id]}}}function T(D){for(let $ in n){let et=n[$],L=D.isInstancedMesh===!0?D.id:0,Y=et[L];if(Y!==void 0){for(let j in Y){let Z=Y[j];for(let ht in Z)d(Z[ht].object),delete Z[ht];delete Y[j]}delete et[L],Object.keys(et).length===0&&delete n[$]}}}function X(){U(),a=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:X,resetDefaultState:U,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:x,disableUnusedAttributes:M}}function Lx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let f=0;for(let m=0;m<d;m++)f+=c[m];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Fn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==an&&y!==On&&!T&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Vt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:w,maxSamples:C,samples:P}}function Nx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new pn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let m=p.length!==0||f||n!==0||s;return s=f,n=p.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=d(p,f,0)},this.setState=function(p,f,m){let _=p.clippingPlanes,b=p.clipIntersection,x=p.clipShadows,g=i.get(p);if(!s||_===null||_.length===0||r&&!x)r?d(null):c();else{let M=r?0:n,S=M*4,w=g.clippingState||null;l.value=w,w=d(_,f,S,m);for(let C=0;C!==S;++C)w[C]=e[C];g.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(p,f,m,_){let b=p!==null?p.length:0,x=null;if(b!==0){if(x=l.value,_!==!0||x===null){let g=m+b*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<g)&&(x=new Float32Array(g));for(let S=0,w=m;S!==b;++S,w+=4)a.copy(p[S]).applyMatrix4(M,o),a.normal.toArray(x,w),x[w+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,x}}var Zr=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:Xi});r.uniforms.tEquirect.value=e;let a=new Tn(s,r),o=e.minFilter;return e.minFilter===di&&(e.minFilter=Ke),new Ls(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Nd=256,Ox=3,Ux=20,sf=256,rf=16,Fx=3,Bx=new W,kx=new Zt,vl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new Tn(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Bx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(kx));let x=new Ls(n,s,d);return x.position.copy(o),x.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=_,t.background=b,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nd,Kc(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===Us?this._setSize(t.image.length===0?Nd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Od(t,!1,!1),n=Math.log2(t)-Ox;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Od(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Yi||t.mapping===Us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ud()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zx(),this._integrationMaterial=Gx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Fx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(sf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Od(i,t,e){return new Zr(i,{minFilter:di,generateMipmaps:t,type:Un,colorSpace:dr,depthBuffer:e})}function Jr(i,t,e){return new Hn({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Qe,blending:Xi,depthTest:!1,depthWrite:!1})}function zx(){return Jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sf}u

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
	`)}function Gx(){return Jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rf}},`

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
	`)}function Vx(){return Jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ux}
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
	`)}function Ud(){return Jr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fd(){return Jr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===Lo||m===Do)if(t.has(f)){let _=t.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let b=new Zr(_.height);return b.fromEquirectangularTexture(i,f),t.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,_=m===Lo||m===Do,b=m===Yi||m===Us;if(_||b){let x=e.get(f),g=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new vl(i)),x=_?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let M=f.image;return _&&M&&M.height>0||b&&M&&l(M)?(n===null&&(n=new vl(i)),x=_?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",d),x.texture):null}}}return f}function o(f,m){return m===Lo?f.mapping=Yi:m===Do&&(f.mapping=Us),f}function l(f){let m=0,_=6;for(let b=0;b<_;b++)f[b]!==void 0&&m++;return m===_}function c(f){let m=f.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function d(f){let m=f.target;m.removeEventListener("dispose",d);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Wx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&or("WebGLRenderer: "+n+" extension not supported."),s}}}function $x(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let x in _.attributes)t.remove(_.attributes[x]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(t.remove(b),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function d(_){let b=_.attributes;for(let x in b)t.update(b[x],i.ARRAY_BUFFER)}function p(_){let b=_.index,x=_.attributes.position,g=0;if(x===void 0)return;let M=b!==null?b.array.length:x.array.length/3-1,S=x.count>=65535?_r:xr,w=new S(Math.ceil(M/3)*6,1),C=w.array;if(b!==null){let y=b.array;g=b.version;for(let T=0,X=0;T<M;T+=3){let U=y[T+0],D=y[T+1],$=y[T+2];C[X++]=U,C[X++]=D,C[X++]=D,C[X++]=$,C[X++]=$,C[X++]=U}}else{g=x.version;for(let y=0,T=0;y<M;y+=3){let X=y+0,U=y+1,D=y+2;C[T++]=X,C[T++]=U,C[T++]=U,C[T++]=D,C[T++]=D,C[T++]=X}}w.version=g;let P=r.get(_);P&&t.remove(P),r.set(_,w)}function f(_){let b=r.get(_);if(b){let x=_.index;x!==null&&b.version<x.version&&p(_)}else p(_);return r.get(_)}function m(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:d,getWireframeAttribute:f,dispose:m}}function Xx(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),e.update(f,n,1)}function c(p,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,p*a,m),e.update(f,n,m))}function d(p,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,m);let b=0;for(let x=0;x<m;x++)b+=f[x];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function qx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yx(i,t,e){let n=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,f=n.get(o);if(f===void 0||f.count!==p){let X=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",X)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;m===!0&&(S=1),_===!0&&(S=2),b===!0&&(S=3);let w=o.attributes.position.count*S,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let P=new Float32Array(w*C*4*p),y=new mr(P,w,C,p);y.type=On,y.needsUpdate=!0;let T=S*4;for(let U=0;U<p;U++){let D=x[U],$=g[U],et=M[U],L=w*C*4*U;for(let Y=0;Y<D.count;Y++){let j=Y*T;m===!0&&(s.fromBufferAttribute(D,Y),P[L+j+0]=s.x,P[L+j+1]=s.y,P[L+j+2]=s.z,P[L+j+3]=0),_===!0&&(s.fromBufferAttribute($,Y),P[L+j+4]=s.x,P[L+j+5]=s.y,P[L+j+6]=s.z,P[L+j+7]=0),b===!0&&(s.fromBufferAttribute(et,Y),P[L+j+8]=s.x,P[L+j+9]=s.y,P[L+j+10]=s.z,P[L+j+11]=et.itemSize===4?s.w:1)}}f={count:p,texture:y,size:new ft(w,C)},n.set(o,f),o.addEventListener("dispose",X)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function jx(i,t,e,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==d&&(t.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return f}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var Zx={[Ic]:"LINEAR_TONE_MAPPING",[Lc]:"REINHARD_TONE_MAPPING",[Dc]:"CINEON_TONE_MAPPING",[Nc]:"ACES_FILMIC_TONE_MAPPING",[Uc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function Jx(i,t,e,n,s,r){let a=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new rn;d.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Le([0,2,0,0,2,0],2));let p=new go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Tn(d,p),m=new Ur(-1,1,1,-1,0,1),_=null,b=null,x=!1,g,M=null,S=[],w=!1;this.setSize=function(C,P){a.setSize(C,P),o!==null&&o.setSize(C,P),l!==null&&l.setSize(C,P);for(let y=0;y<S.length;y++){let T=S[y];T.setSize&&T.setSize(C,P)}},this.setEffects=function(C){S=C,w=S.length>0&&S[0].isRenderPass===!0;let P=a.width,y=a.height;S.length>0&&o===null&&(o=new gn(P,y,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new gn(P,y,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(X=>X.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new ci(P,y),r===!0&&(c.format=fi,c.type=ji)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let X=0;X<S.length;X++){let U=S[X];U.setSize&&U.setSize(P,y),T&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(C,P){if(x||C.toneMapping===Wn&&S.length===0)return!1;if(M=P,P!==null){let y=P.width,T=P.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return w===!1&&C.setRenderTarget(a),g=C.toneMapping,C.toneMapping=Wn,!0},this.hasRenderPass=function(){return w},this.end=function(C,P){C.toneMapping=g,x=!0;let y=a,T=o;for(let X=0;X<S.length;X++){let U=S[X];U.enabled!==!1&&(U.render(C,T,y,P),U.needsSwap!==!1&&(y=T,T=T===o?l:o))}if(_!==C.outputColorSpace||b!==C.toneMapping){_=C.outputColorSpace,b=C.toneMapping,p.defines={},re.getTransfer(_)===ge&&(p.defines.SRGB_TRANSFER="");let X=Zx[b];X&&(p.defines[X]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,C.setRenderTarget(M),C.render(f,m),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),p.dispose()}}var af=new sn,of=new ci(1,1),lf=new vr(1),cf=new mr,hf=new no,uf=new yr,Bd=[],kd=[],zd=new Float32Array(16),Gd=new Float32Array(9),Vd=new Float32Array(4);function ks(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bd[s];if(r===void 0&&(r=new Float32Array(s),Bd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bl(i,t){let e=kd[t];e===void 0&&(e=new Int32Array(t),kd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function n_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Vd.set(n),i.uniformMatrix2fv(this.addr,!1,Vd),Ne(e,n)}}function i_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Gd.set(n),i.uniformMatrix3fv(this.addr,!1,Gd),Ne(e,n)}}function s_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;zd.set(n),i.uniformMatrix4fv(this.addr,!1,zd),Ne(e,n)}}function r_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function c_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function Sl(i){return i.version===0&&(i.compareFunction=Yc,i.needsUpdate=!0),i}function f_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sl(of):r=af,e.setTexture2D(t||r,s)}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hf,s)}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sl(lf):r=uf,e.setTextureCube(t||r,s)}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cf,s)}function x_(i){switch(i){case 5126:return Kx;case 35664:return Qx;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function __(i,t){i.uniform1fv(this.addr,t)}function y_(i,t){let e=ks(t,this.size,2);i.uniform2fv(this.addr,e)}function v_(i,t){let e=ks(t,this.size,3);i.uniform3fv(this.addr,e)}function M_(i,t){let e=ks(t,this.size,4);i.uniform4fv(this.addr,e)}function b_(i,t){let e=ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function S_(i,t){let e=ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function E_(i,t){let e=ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function T_(i,t){i.uniform1iv(this.addr,t)}function A_(i,t){i.uniform2iv(this.addr,t)}function w_(i,t){i.uniform3iv(this.addr,t)}function R_(i,t){i.uniform4iv(this.addr,t)}function C_(i,t){i.uniform1uiv(this.addr,t)}function P_(i,t){i.uniform2uiv(this.addr,t)}function I_(i,t){i.uniform3uiv(this.addr,t)}function L_(i,t){i.uniform4uiv(this.addr,t)}function D_(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Sl(of):a=af;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function N_(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hf,r[a])}function O_(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Sl(lf):a=uf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function U_(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cf,r[a])}function F_(i){switch(i){case 5126:return __;case 35664:return y_;case 35665:return v_;case 35666:return M_;case 35674:return b_;case 35675:return S_;case 35676:return E_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return w_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return U_}}var fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x_(e.type)}},ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F_(e.type)}},mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Hd(i,t){i.seq.push(t),i.map[t.id]=t}function B_(i,t,e){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),a=uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hd(e,c===void 0?new fh(o,i,t):new ph(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new mh(o),Hd(e,p)),e=p}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);B_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var k_=37297,z_=0;function G_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var $d=new Xt;function V_(i){re._getMatrix($d,re.workingColorSpace,i);let t=`mat3( ${$d.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case fr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+G_(i.getShaderSource(t),o)}else return r}function H_(i,t){let e=V_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W_={[Ic]:"Linear",[Lc]:"Reinhard",[Dc]:"Cineon",[Nc]:"ACESFilmic",[Uc]:"AgX",[Fc]:"Neutral",[Oc]:"Custom"};function $_(i,t){let e=W_[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yl=new W;function X_(){re.getLuminanceCoefficients(yl);let i=yl.x.toFixed(4),t=yl.y.toFixed(4),e=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function Y_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function jr(i){return i!==""}function qd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(i){return i.replace(Z_,J_)}function J_(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gh(e)}var K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(i){return i.replace(K_,Q_)}function Q_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ty={[zr]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function ey(i){return ty[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ny={[Us]:"ENVMAP_MODE_REFRACTION"};function iy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ny[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sy={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[ld]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};function ry(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sy[i.combine]||"ENVMAP_BLENDING_NONE"}function ay(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ey(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=iy(e),p=ry(e),f=q_(e),m=Y_(r),_=s.createProgram(),b,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(jr).join(`
`),b.length>0&&(b+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(jr).join(`
`),x.length>0&&(x+=`
`)):(b=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),x=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Wn?$_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,H_("linearToOutputTexel",e.outputColorSpace),X_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jr).join(`
`)),a=gh(a),a=qd(a,e),a=Yd(a,e),o=gh(o),o=qd(o,e),o=Yd(o,e),a=jd(a),o=jd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,x=["#define varying in",e.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=g+b+a,S=g+x+o,w=Wd(s,s.VERTEX_SHADER,M),C=Wd(s,s.FRAGMENT_SHADER,S);s.attachShader(_,w),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(U){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",$=s.getShaderInfoLog(w)||"",et=s.getShaderInfoLog(C)||"",L=D.trim(),Y=$.trim(),j=et.trim(),Z=!0,ht=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,C);else{let q=Xd(s,w,"vertex"),tt=Xd(s,C,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+L+`
`+q+`
`+tt)}else L!==""?Vt("WebGLProgram: Program Info Log:",L):(Y===""||j==="")&&(ht=!1);ht&&(U.diagnostics={runnable:Z,programLog:L,vertexShader:{log:Y,prefix:b},fragmentShader:{log:j,prefix:x}})}s.deleteShader(w),s.deleteShader(C),y=new Bs(s,_),T=j_(s,_)}let y;this.getUniforms=function(){return y===void 0&&P(this),y};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let X=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(_,k_)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=C,this}var oy=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _h(t),e.set(t,n)),n}},_h=class{constructor(t){this.id=oy++,this.code=t,this.usedTimes=0}};function ly(i){return i===Li||i===Xr||i===qr}function cy(i,t,e,n,s,r){let a=new As,o=new xh,l=new Set,c=[],d=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,T,X,U,D,$){let et=U.fog,L=D.geometry,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Z=t.get(y.envMap||Y,j),ht=f[y.type],q=n.precision;y.precision!==null&&(q=n.getMaxPrecision(y.precision),q!==y.precision&&Vt("WebGLProgram.getParameters:",y.precision,"not supported, using",q,"instead."));let tt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,at=tt!==void 0?tt.length:0,yt=0;L.morphAttributes.position!==void 0&&(yt=1),L.morphAttributes.normal!==void 0&&(yt=2),L.morphAttributes.color!==void 0&&(yt=3);let Ct,it,xt,At;if(ht){let pt=Xn[ht];Ct=pt.vertexShader,it=pt.fragmentShader}else{Ct=y.vertexShader,it=y.fragmentShader;let pt=o.getVertexShaderStage(y),Yt=o.getFragmentShaderStage(y);o.update(y,pt,Yt),xt=pt.id,At=Yt.id}let Ft=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),kt=D.isInstancedMesh===!0,xe=D.isBatchedMesh===!0,Gt=!!y.map,Ht=!!y.matcap,Kt=!!Z,lt=Kt&&Z.isPMREMTexture===!0,mt=!!y.aoMap,gt=!!y.lightMap,Rt=!!y.bumpMap&&y.wireframe===!1,_t=!!y.normalMap,$t=!!y.displacementMap,Ot=!!y.emissiveMap,Qt=!!y.metalnessMap,te=!!y.roughnessMap,he=y.anisotropy>0,H=y.clearcoat>0,de=y.diffuseRoughness>0,ee=y.dispersion>0,_e=y.retroreflectivity>0,vt=y.iridescence>0,Te=y.sheen>0,zt=y.transmission>0,k=he&&!!y.anisotropyMap,u=H&&!!y.clearcoatMap,h=H&&!!y.clearcoatNormalMap,v=H&&!!y.clearcoatRoughnessMap,I=de&&!!y.diffuseRoughnessMap,A=vt&&!!y.iridescenceMap,z=vt&&!!y.iridescenceThicknessMap,F=Te&&!!y.sheenColorMap,O=Te&&!!y.sheenRoughnessMap,N=!!y.specularMap,Q=!!y.specularColorMap,E=!!y.specularIntensityMap,B=zt&&!!y.transmissionMap,G=zt&&!!y.thicknessMap,ot=!!y.gradientMap,st=!!y.alphaMap,ct=y.alphaTest>0,dt=!!y.alphaHash,Pt=!!y.extensions,ut=Wn;y.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Et=lt?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Bt={shaderID:ht,shaderType:y.type,shaderName:y.name,vertexShader:Ct,fragmentShader:it,defines:y.defines,customVertexShaderID:xt,customFragmentShaderID:At,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:q,batching:xe,batchingColor:xe&&D._colorsTexture!==null,instancing:kt,instancingColor:kt&&D.instanceColor!==null,instancingMorph:kt&&D.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Gt,matcap:Ht,envMap:Kt,envMapMode:Kt&&Z.mapping,envMapPMREM:lt,envMapMaxLod:lt?Et.length-1:null,envMapSize:lt?Et[0].width:null,aoMap:mt,lightMap:gt,bumpMap:Rt,normalMap:_t,displacementMap:$t,emissiveMap:Ot,normalMapObjectSpace:_t&&y.normalMapType===dd,normalMapTangentSpace:_t&&y.normalMapType===xl,packedNormalMap:_t&&y.normalMapType===xl&&ly(y.normalMap.format),metalnessMap:Qt,roughnessMap:te,anisotropy:he,anisotropyMap:k,clearcoat:H,clearcoatMap:u,clearcoatNormalMap:h,clearcoatRoughnessMap:v,diffuseRoughness:de,diffuseRoughnessMap:I,dispersion:ee,retroreflection:_e,iridescence:vt,iridescenceMap:A,iridescenceThicknessMap:z,sheen:Te,sheenColorMap:F,sheenRoughnessMap:O,specularMap:N,specularColorMap:Q,specularIntensityMap:E,transmission:zt,transmissionMap:B,thicknessMap:G,gradientMap:ot,opaque:y.transparent===!1&&y.blending===Os&&y.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:dt,combine:y.combine,mapUv:Gt&&m(y.map.channel),aoMapUv:mt&&m(y.aoMap.channel),lightMapUv:gt&&m(y.lightMap.channel),bumpMapUv:Rt&&m(y.bumpMap.channel),normalMapUv:_t&&m(y.normalMap.channel),displacementMapUv:$t&&m(y.displacementMap.channel),emissiveMapUv:Ot&&m(y.emissiveMap.channel),metalnessMapUv:Qt&&m(y.metalnessMap.channel),roughnessMapUv:te&&m(y.roughnessMap.channel),anisotropyMapUv:k&&m(y.anisotropyMap.channel),clearcoatMapUv:u&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:h&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:v&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:A&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:z&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:F&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:O&&m(y.sheenRoughnessMap.channel),specularMapUv:N&&m(y.specularMap.channel),specularColorMapUv:Q&&m(y.specularColorMap.channel),specularIntensityMapUv:E&&m(y.specularIntensityMap.channel),transmissionMapUv:B&&m(y.transmissionMap.channel),thicknessMapUv:G&&m(y.thicknessMap.channel),alphaMapUv:st&&m(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(_t||he),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Gt||st),fog:!!et,useFog:y.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&_t===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:St,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:yt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:$.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Gt&&y.map.isVideoTexture===!0&&re.getTransfer(y.map.colorSpace)===ge,decodeVideoTextureEmissive:Ot&&y.emissiveMap.isVideoTexture===!0&&re.getTransfer(y.emissiveMap.colorSpace)===ge,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===An,flipSided:y.side===Qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Pt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&y.extensions.multiDraw===!0||xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function b(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let X in y.defines)T.push(X),T.push(y.defines[X]);return y.isRawShaderMaterial===!1&&(x(T,y),g(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function x(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function g(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let T=f[y.type],X;if(T){let U=Xn[T];X=Id.clone(U.uniforms)}else X=y.uniforms;return X}function S(y,T){let X=d.get(T);return X!==void 0?++X.usedTimes:(X=new ay(i,T,y,s),c.push(X),d.set(T,X)),X}function w(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),d.delete(y.cacheKey),y.destroy()}}function C(y){o.remove(y)}function P(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:M,acquireProgram:S,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:P}}function hy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function uy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Jd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,_,b,x,g){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:m,material:_,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:x,group:g},i[t]=M):(M.id=f.id,M.object=f,M.geometry=m,M.material=_,M.materialVariant=a(f),M.groupOrder=b,M.renderOrder=f.renderOrder,M.z=x,M.group=g),t++,M}function l(f,m,_,b,x,g,M){M.reversedDepth===!0&&(x=-x);let S=o(f,m,_,b,x,g);_.transmission>0?n.push(S):_.transparent===!0?s.push(S):e.push(S)}function c(f,m,_,b,x,g){let M=o(f,m,_,b,x,g);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function d(f,m){e.length>1&&e.sort(f||uy),n.length>1&&n.sort(m||Jd),s.length>1&&s.sort(m||Jd)}function p(){for(let f=t,m=i.length;f<m;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:d}}function dy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Kd,i.set(n,[a])):s>=r.length?(a=new Kd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Zt};break;case"SpotLight":e={position:new W,direction:new W,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function py(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var my=0;function gy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xy(i){let t=new fy,e=py(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new ve,a=new ve;function o(c){let d=0,p=0,f=0;for(let $=0;$<9;$++)n.probe[$].set(0,0,0);let m=0,_=0,b=0,x=0,g=0,M=0,S=0,w=0,C=0,P=0,y=0,T=0,X=0,U=0;c.sort(gy);for(let $=0,et=c.length;$<et;$++){let L=c[$],Y=L.color,j=L.intensity,Z=L.distance,ht=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Li?ht=L.shadow.map.texture:ht=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=Y.r*j,p+=Y.g*j,f+=Y.b*j;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],j);U++}else if(L.isSunLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let tt=L.shadow,at=e.get(L);at.shadowIntensity=tt.intensity,at.shadowBias=tt.bias,at.shadowNormalBias=tt.normalBias,at.shadowRadius=tt.radius,at.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[_]=at,n.sunShadowMap[_]=ht;let yt=tt.getViewportCount();for(let Ct=0;Ct<yt;Ct++)n.sunShadowMatrix[b+Ct]=tt.getMatrix(Ct),n.sunShadowCascade[b+Ct]=tt._cascadeData[Ct];b+=yt,_++}n.sun[m]=q,m++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let tt=L.shadow,at=e.get(L);at.shadowIntensity=tt.intensity,at.shadowBias=tt.bias,at.shadowNormalBias=tt.normalBias,at.shadowRadius=tt.radius,at.shadowMapSize=tt.mapSize,n.directionalShadow[x]=at,n.directionalShadowMap[x]=ht,n.directionalShadowMatrix[x]=L.shadow.matrix,C++}n.directional[x]=q,x++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(Y).multiplyScalar(j),q.distance=Z,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[M]=q;let tt=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,tt.updateMatrices(L),L.castShadow&&X++),n.spotLightMatrix[M]=tt.matrix,L.castShadow){let at=e.get(L);at.shadowIntensity=tt.intensity,at.shadowBias=tt.bias,at.shadowNormalBias=tt.normalBias,at.shadowRadius=tt.radius,at.shadowMapSize=tt.mapSize,n.spotShadow[M]=at,n.spotShadowMap[M]=ht,y++}M++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(Y).multiplyScalar(j),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=q,S++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let tt=L.shadow,at=e.get(L);at.shadowIntensity=tt.intensity,at.shadowBias=tt.bias,at.shadowNormalBias=tt.normalBias,at.shadowRadius=tt.radius,at.shadowMapSize=tt.mapSize,at.shadowCameraNear=tt.camera.near,at.shadowCameraFar=tt.camera.far,n.pointShadow[g]=at,n.pointShadowMap[g]=ht,n.pointShadowMatrix[g]=L.shadow.matrix,P++}n.point[g]=q,g++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(j),q.groundColor.copy(L.groundColor).multiplyScalar(j),n.hemi[w]=q,w++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=f;let D=n.hash;(D.sunLength!==m||D.directionalLength!==x||D.pointLength!==g||D.spotLength!==M||D.rectAreaLength!==S||D.hemiLength!==w||D.numSunShadows!==_||D.numDirectionalShadows!==C||D.numPointShadows!==P||D.numSpotShadows!==y||D.numSpotMaps!==T||D.numLightProbes!==U)&&(n.sun.length=m,n.directional.length=x,n.spot.length=M,n.rectArea.length=S,n.point.length=g,n.hemi.length=w,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-X,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=U,D.sunLength=m,D.directionalLength=x,D.pointLength=g,D.spotLength=M,D.rectAreaLength=S,D.hemiLength=w,D.numSunShadows=_,D.numDirectionalShadows=C,D.numPointShadows=P,D.numSpotShadows=y,D.numSpotMaps=T,D.numLightProbes=U,n.version=my++)}function l(c,d){let p=0,f=0,m=0,_=0,b=0,x=0,g=d.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let w=c[M];if(w.isSunLight){let C=n.sun[p];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),p++}else if(w.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),f++}else if(w.isSpotLight){let C=n.spot[_];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),_++}else if(w.isRectAreaLight){let C=n.rectArea[b];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),b++}else if(w.isPointLight){let C=n.point[m];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),m++}else if(w.isHemisphereLight){let C=n.hemi[x];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Qd(i){let t=new xy(i),e=[],n=[],s=[];function r(p){d.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function _y(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qd(i),t.set(s,[o])):r>=a.length?(o=new Qd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`,My=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],by=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],tf=new ve,Yr=new W,dh=new W;function Sy(i,t,e){let n=new Ei,s=new ft,r=new ft,a=new Se,o=new xo,l=new _o,c={},d=e.maxTextureSize,p={[Ii]:Qe,[Qe]:Ii,[An]:An},f=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:yy,fragmentShader:vy}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let _=new rn;_.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Tn(_,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let g=this.type;this.render=function(P,y,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||P.length===0)return;this.type===Hu&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr);let X=i.getRenderTarget(),U=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Xi),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let et=g!==this.type;et&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(Y=>Y.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,Y=P.length;L<Y;L++){let j=P[L],Z=j.shadow;if(Z===void 0){Vt("WebGLShadowMap:",j,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ht=Z.getFrameExtents();s.multiply(ht),r.copy(Z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ht.x),s.x=r.x*ht.x,Z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ht.y),s.y=r.y*ht.y,Z.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=q,Z.map===null||et===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Ns){if(j.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new gn(s.x,s.y,{format:Li,type:Un,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),Z.map.texture.name=j.name+".shadowMap",Z.map.depthTexture=new ci(s.x,s.y,On),Z.map.depthTexture.name=j.name+".shadowMapDepth",Z.map.depthTexture.format=ai,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Be,Z.map.depthTexture.magFilter=Be}else j.isPointLight?(Z.map=new Zr(s.x),Z.map.depthTexture=new vr(s.x,Nn)):(Z.map=new gn(s.x,s.y),Z.map.depthTexture=new ci(s.x,s.y,Nn)),Z.map.depthTexture.name=j.name+".shadowMap",Z.map.depthTexture.format=ai,this.type===zr?(Z.map.depthTexture.compareFunction=q?qc:Xc,Z.map.depthTexture.minFilter=Ke,Z.map.depthTexture.magFilter=Ke):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Be,Z.map.depthTexture.magFilter=Be);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let tt=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();j.isPointLight!==!0&&Z.updateMatrices(j,T);let at=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:T.layers;for(let yt=0;yt<tt;yt++){let Ct=Z.getCamera(yt);if(j.isPointLight){let it=Z.camera,xt=Z.matrix,At=j.distance||it.far;At!==it.far&&(it.far=At,it.updateProjectionMatrix()),Yr.setFromMatrixPosition(j.matrixWorld),it.position.copy(Yr),dh.copy(it.position),dh.add(My[yt]),it.up.copy(by[yt]),it.lookAt(dh),it.updateMatrixWorld(),xt.makeTranslation(-Yr.x,-Yr.y,-Yr.z),tf.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(tf,it.coordinateSystem,it.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(Z.map),i.clear());let it=Z.getViewport(yt);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),$.viewport(a)}n=Z.getFrustum(yt),w(y,T,Ct,j,at,this.type)}Z.isPointLightShadow!==!0&&this.type===Ns&&M(Z,T),Z.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(X,U,D)};function M(P,y){let T=t.update(b);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null?P.mapPass=new gn(s.x,s.y,{format:Li,type:Un}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),f.uniforms.shadow_pass.value=P.map.depthTexture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(y,null,T,f,b,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value.set(P.map.width,P.map.height),m.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(y,null,T,m,b,null)}function S(P,y,T,X){let U=null,D=T.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(D!==void 0)U=D;else if(U=T.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let $=U.uuid,et=y.uuid,L=c[$];L===void 0&&(L={},c[$]=L);let Y=L[et];Y===void 0&&(Y=U.clone(),L[et]=Y,y.addEventListener("dispose",C)),U=Y}if(U.visible=y.visible,U.wireframe=y.wireframe,X===Ns?U.side=y.shadowSide!==null?y.shadowSide:y.side:U.side=y.shadowSide!==null?y.shadowSide:p[y.side],U.alphaMap=y.alphaMap,U.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,U.map=y.map,U.clipShadows=y.clipShadows,U.clippingPlanes=y.clippingPlanes,U.clipIntersection=y.clipIntersection,U.displacementMap=y.displacementMap,U.displacementScale=y.displacementScale,U.displacementBias=y.displacementBias,U.wireframeLinewidth=y.wireframeLinewidth,U.linewidth=y.linewidth,T.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let $=i.properties.get(U);$.light=T}return U}function w(P,y,T,X,U,D){if(P.visible===!1)return;if(P.layers.test(U)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&D===Ns)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,P.matrixWorld);let L=t.update(P),Y=P.material;if(Array.isArray(Y)){let j=L.groups;for(let Z=0,ht=j.length;Z<ht;Z++){let q=j[Z],tt=Y[q.materialIndex];if(tt&&tt.visible){let at=S(P,tt,X,D);P.onBeforeShadow(i,P,y,T,L,at,q),i.renderBufferDirect(T,null,L,at,P,q),P.onAfterShadow(i,P,y,T,L,at,q)}}}else if(Y.visible){let j=S(P,Y,X,D);P.onBeforeShadow(i,P,y,T,L,j,null),i.renderBufferDirect(T,null,L,j,P,null),P.onAfterShadow(i,P,y,T,L,j,null)}}let et=P.children;for(let L=0,Y=et.length;L<Y;L++)w(et[L],y,T,X,U,D)}function C(P){P.target.removeEventListener("dispose",C);for(let T in c){let X=c[T],U=P.target.uuid;U in X&&(X[U].dispose(),delete X[U])}}}function Ey(i,t){function e(){let E=!1,B=new Se,G=null,ot=new Se(0,0,0,0);return{setMask:function(st){G!==st&&!E&&(i.colorMask(st,st,st,st),G=st)},setLocked:function(st){E=st},setClear:function(st,ct,dt,Pt,ut){ut===!0&&(st*=Pt,ct*=Pt,dt*=Pt),B.set(st,ct,dt,Pt),ot.equals(B)===!1&&(i.clearColor(st,ct,dt,Pt),ot.copy(B))},reset:function(){E=!1,G=null,ot.set(-1,0,0,0)}}}function n(){let E=!1,B=!1,G=null,ot=null,st=null;return{setReversed:function(ct){if(B!==ct){let dt=t.get("EXT_clip_control");ct?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),B=ct;let Pt=st;st=null,this.setClear(Pt)}},getReversed:function(){return B},setTest:function(ct){ct?St(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(ct){G!==ct&&!E&&(i.depthMask(ct),G=ct)},setFunc:function(ct){if(B&&(ct=Sd[ct]),ot!==ct){switch(ct){case Wa:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case ja:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=ct}},setLocked:function(ct){E=ct},setClear:function(ct){st!==ct&&(st=ct,B&&(ct=1-ct),i.clearDepth(ct))},reset:function(){E=!1,G=null,ot=null,st=null,B=!1}}}function s(){let E=!1,B=null,G=null,ot=null,st=null,ct=null,dt=null,Pt=null,ut=null;return{setTest:function(Et){E||(Et?St(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Et){B!==Et&&!E&&(i.stencilMask(Et),B=Et)},setFunc:function(Et,Bt,pt){(G!==Et||ot!==Bt||st!==pt)&&(i.stencilFunc(Et,Bt,pt),G=Et,ot=Bt,st=pt)},setOp:function(Et,Bt,pt){(ct!==Et||dt!==Bt||Pt!==pt)&&(i.stencilOp(Et,Bt,pt),ct=Et,dt=Bt,Pt=pt)},setLocked:function(Et){E=Et},setClear:function(Et){ut!==Et&&(i.clearStencil(Et),ut=Et)},reset:function(){E=!1,B=null,G=null,ot=null,st=null,ct=null,dt=null,Pt=null,ut=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,d={},p={},f={},m=new WeakMap,_=[],b=null,x=!1,g=null,M=null,S=null,w=null,C=null,P=null,y=null,T=new Zt(0,0,0),X=0,U=!1,D=null,$=null,et=null,L=null,Y=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ht=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(q)[1]),Z=ht>=1):q.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Z=ht>=2);let tt=null,at={},yt=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),it=new Se().fromArray(yt),xt=new Se().fromArray(Ct);function At(E,B,G,ot){let st=new Uint8Array(4),ct=i.createTexture();i.bindTexture(E,ct),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<G;dt++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(B,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(B+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return ct}let Ft={};Ft[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(Ms),Rt(!1),_t(Ec),St(i.CULL_FACE),mt(Xi);function St(E){d[E]!==!0&&(i.enable(E),d[E]=!0)}function kt(E){d[E]!==!1&&(i.disable(E),d[E]=!1)}function xe(E,B){return f[E]!==B?(i.bindFramebuffer(E,B),f[E]=B,E===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=B),E===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=B),!0):!1}function Gt(E,B){let G=_,ot=!1;if(E){G=m.get(B),G===void 0&&(G=[],m.set(B,G));let st=E.textures;if(G.length!==st.length||G[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,dt=st.length;ct<dt;ct++)G[ct]=i.COLOR_ATTACHMENT0+ct;G.length=st.length,ot=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,ot=!0);ot&&i.drawBuffers(G)}function Ht(E){return b!==E?(i.useProgram(E),b=E,!0):!1}let Kt={[qi]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};Kt[qu]=i.MIN,Kt[Yu]=i.MAX;let lt={[ju]:i.ZERO,[Zu]:i.ONE,[Ju]:i.SRC_COLOR,[Rc]:i.SRC_ALPHA,[id]:i.SRC_ALPHA_SATURATE,[ed]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[Ku]:i.ONE_MINUS_SRC_COLOR,[Cc]:i.ONE_MINUS_SRC_ALPHA,[nd]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[sd]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(E,B,G,ot,st,ct,dt,Pt,ut,Et){if(E===Xi){x===!0&&(kt(i.BLEND),x=!1);return}if(x===!1&&(St(i.BLEND),x=!0),E!==Wu){if(E!==g||Et!==U){if((M!==qi||C!==qi)&&(i.blendEquation(i.FUNC_ADD),M=qi,C=qi),Et)switch(E){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tc:i.blendFunc(i.ONE,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",E);break}else switch(E){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ac:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",E);break}S=null,w=null,P=null,y=null,T.set(0,0,0),X=0,g=E,U=Et}return}st=st||B,ct=ct||G,dt=dt||ot,(B!==M||st!==C)&&(i.blendEquationSeparate(Kt[B],Kt[st]),M=B,C=st),(G!==S||ot!==w||ct!==P||dt!==y)&&(i.blendFuncSeparate(lt[G],lt[ot],lt[ct],lt[dt]),S=G,w=ot,P=ct,y=dt),(Pt.equals(T)===!1||ut!==X)&&(i.blendColor(Pt.r,Pt.g,Pt.b,ut),T.copy(Pt),X=ut),g=E,U=!1}function gt(E,B){E.side===An?kt(i.CULL_FACE):St(i.CULL_FACE);let G=E.side===Qe;B&&(G=!G),Rt(G),E.blending===Os&&E.transparent===!1?mt(Xi):mt(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let ot=E.stencilWrite;o.setTest(ot),ot&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Ot(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(E){D!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),D=E)}function _t(E){E!==Gu?(St(i.CULL_FACE),E!==$&&(E===Ec?i.cullFace(i.BACK):E===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),$=E}function $t(E){E!==et&&(Z&&i.lineWidth(E),et=E)}function Ot(E,B,G){E?(St(i.POLYGON_OFFSET_FILL),(L!==B||Y!==G)&&(L=B,Y=G,a.getReversed()&&(B=-B,G=-G),i.polygonOffset(B,G))):kt(i.POLYGON_OFFSET_FILL)}function Qt(E){E?St(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function te(E){E===void 0&&(E=i.TEXTURE0+j-1),tt!==E&&(i.activeTexture(E),tt=E)}function he(E,B,G){G===void 0&&(tt===null?G=i.TEXTURE0+j-1:G=tt);let ot=at[G];ot===void 0&&(ot={type:void 0,texture:void 0},at[G]=ot),(ot.type!==E||ot.texture!==B)&&(tt!==G&&(i.activeTexture(G),tt=G),i.bindTexture(E,B||Ft[E]),ot.type=E,ot.texture=B)}function H(){let E=at[tt];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(E){Wt("WebGLState:",E)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(E){Wt("WebGLState:",E)}}function _e(){try{i.texSubImage2D(...arguments)}catch(E){Wt("WebGLState:",E)}}function vt(){try{i.texSubImage3D(...arguments)}catch(E){Wt("WebGLState:",E)}}function Te(){try{i.compressedTexSubImage2D(...arguments)}catch(E){Wt("WebGLState:",E)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(E){Wt("WebGLState:",E)}}function k(){try{i.texStorage2D(...arguments)}catch(E){Wt("WebGLState:",E)}}function u(){try{i.texStorage3D(...arguments)}catch(E){Wt("WebGLState:",E)}}function h(){try{i.texImage2D(...arguments)}catch(E){Wt("WebGLState:",E)}}function v(){try{i.texImage3D(...arguments)}catch(E){Wt("WebGLState:",E)}}function I(E){return p[E]!==void 0?p[E]:i.getParameter(E)}function A(E,B){p[E]!==B&&(i.pixelStorei(E,B),p[E]=B)}function z(E){it.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),it.copy(E))}function F(E){xt.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),xt.copy(E))}function O(E,B){let G=c.get(B);G===void 0&&(G=new WeakMap,c.set(B,G));let ot=G.get(E);ot===void 0&&(ot=i.getUniformBlockIndex(B,E.name),i.uniformBlockBinding(B,ot,ot),G.set(E,ot))}function N(E,B,G){let st=c.get(B).get(E);l[st]!==G&&(i.bindBufferBase(i.UNIFORM_BUFFER,st,G),l[st]=G)}function Q(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},p={},tt=null,at={},f={},l={},m=new WeakMap,_=[],b=null,x=!1,g=null,M=null,S=null,w=null,C=null,P=null,y=null,T=new Zt(0,0,0),X=0,U=!1,D=null,$=null,et=null,L=null,Y=null,it.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:kt,bindFramebuffer:xe,drawBuffers:Gt,useProgram:Ht,setBlending:mt,setMaterial:gt,setFlipSided:Rt,setCullFace:_t,setLineWidth:$t,setPolygonOffset:Ot,setScissorTest:Qt,activeTexture:te,bindTexture:he,unbindTexture:H,compressedTexImage2D:de,compressedTexImage3D:ee,texImage2D:h,texImage3D:v,pixelStorei:A,getParameter:I,updateUBOMapping:O,uniformBlockBinding:N,texStorage2D:k,texStorage3D:u,texSubImage2D:_e,texSubImage3D:vt,compressedTexSubImage2D:Te,compressedTexSubImage3D:zt,scissor:z,viewport:F,reset:Q}}function Ty(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,d=new WeakMap,p=new Set,f,m=new WeakMap,_=new Set,b=new FinalizationRegistry(u=>_.delete(u)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(u,h){return x?new OffscreenCanvas(u,h):pr("canvas")}function M(u,h,v){let I=1,A=k(u);if((A.width>v||A.height>v)&&(I=v/Math.max(A.width,A.height)),I<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){let z=Math.floor(I*A.width),F=Math.floor(I*A.height);f===void 0&&(f=g(z,F));let O=h?g(z,F):f;return O.width=z,O.height=F,O.getContext("2d").drawImage(u,0,0,z,F),Vt("WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+z+"x"+F+")."),O}else return"data"in u&&Vt("WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),u;return u}function S(u){return u.generateMipmaps}function w(u){i.generateMipmap(u)}function C(u){return u.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?i.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(u,h,v,I,A,z=!1){if(u!==null){if(i[u]!==void 0)return i[u];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let F;I&&(F=t.get("EXT_texture_norm16"),F||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=h;if(h===i.RED&&(v===i.FLOAT&&(O=i.R32F),v===i.HALF_FLOAT&&(O=i.R16F),v===i.UNSIGNED_BYTE&&(O=i.R8),v===i.UNSIGNED_SHORT&&F&&(O=F.R16_EXT),v===i.SHORT&&F&&(O=F.R16_SNORM_EXT)),h===i.RED_INTEGER&&(v===i.UNSIGNED_BYTE&&(O=i.R8UI),v===i.UNSIGNED_SHORT&&(O=i.R16UI),v===i.UNSIGNED_INT&&(O=i.R32UI),v===i.BYTE&&(O=i.R8I),v===i.SHORT&&(O=i.R16I),v===i.INT&&(O=i.R32I)),h===i.RG&&(v===i.FLOAT&&(O=i.RG32F),v===i.HALF_FLOAT&&(O=i.RG16F),v===i.UNSIGNED_BYTE&&(O=i.RG8),v===i.UNSIGNED_SHORT&&F&&(O=F.RG16_EXT),v===i.SHORT&&F&&(O=F.RG16_SNORM_EXT)),h===i.RG_INTEGER&&(v===i.UNSIGNED_BYTE&&(O=i.RG8UI),v===i.UNSIGNED_SHORT&&(O=i.RG16UI),v===i.UNSIGNED_INT&&(O=i.RG32UI),v===i.BYTE&&(O=i.RG8I),v===i.SHORT&&(O=i.RG16I),v===i.INT&&(O=i.RG32I)),h===i.RGB_INTEGER&&(v===i.UNSIGNED_BYTE&&(O=i.RGB8UI),v===i.UNSIGNED_SHORT&&(O=i.RGB16UI),v===i.UNSIGNED_INT&&(O=i.RGB32UI),v===i.BYTE&&(O=i.RGB8I),v===i.SHORT&&(O=i.RGB16I),v===i.INT&&(O=i.RGB32I)),h===i.RGBA_INTEGER&&(v===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),v===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),v===i.UNSIGNED_INT&&(O=i.RGBA32UI),v===i.BYTE&&(O=i.RGBA8I),v===i.SHORT&&(O=i.RGBA16I),v===i.INT&&(O=i.RGBA32I)),h===i.RGB&&(v===i.UNSIGNED_SHORT&&F&&(O=F.RGB16_EXT),v===i.SHORT&&F&&(O=F.RGB16_SNORM_EXT),v===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),v===i.UNSIGNED_INT_10F_11F_11F_REV&&(O=i.R11F_G11F_B10F)),h===i.RGBA){let N=z?fr:re.getTransfer(A);v===i.FLOAT&&(O=i.RGBA32F),v===i.HALF_FLOAT&&(O=i.RGBA16F),v===i.UNSIGNED_BYTE&&(O=N===ge?i.SRGB8_ALPHA8:i.RGBA8),v===i.UNSIGNED_SHORT&&F&&(O=F.RGBA16_EXT),v===i.SHORT&&F&&(O=F.RGBA16_SNORM_EXT),v===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),v===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return(O===i.R16F||O===i.R32F||O===i.RG16F||O===i.RG32F||O===i.RGBA16F||O===i.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function y(u,h){let v;return u?h===null||h===Nn||h===ji?v=i.DEPTH24_STENCIL8:h===On?v=i.DEPTH32F_STENCIL8:h===Fs&&(v=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===Nn||h===ji?v=i.DEPTH_COMPONENT24:h===On?v=i.DEPTH_COMPONENT32F:h===Fs&&(v=i.DEPTH_COMPONENT16),v}function T(u,h){return S(u)===!0||u.isFramebufferTexture&&u.minFilter!==Be&&u.minFilter!==Ke?Math.log2(Math.max(h.width,h.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?h.mipmaps.length:1}function X(u){let h=new WeakRef(u);n.get(u).__ref=h,_.add(h),b.register(u,h,h)}function U(u){let h=n.get(u).__ref;h!==void 0&&(_.delete(h),b.unregister(h))}function D(u){et(u.target)}function $(u){L(u.target)}function et(u){u.removeEventListener("dispose",D),U(u),j(u),u.isVideoTexture&&d.delete(u),u.isHTMLTexture&&p.delete(u)}function L(u){u.removeEventListener("dispose",$),U(u),ht(u)}function Y(){for(let u of _){let h=u.deref();h!==void 0&&(h.isRenderTarget===!0?L(h):et(h))}_.clear(),p.clear()}function j(u){let h=n.get(u);if(h.__webglInit===void 0)return;let v=u.source,I=m.get(v);if(I){let A=I[h.__cacheKey];A.usedTimes--,A.usedTimes===0&&Z(u),Object.keys(I).length===0&&m.delete(v)}n.remove(u)}function Z(u){let h=n.get(u);i.deleteTexture(h.__webglTexture);let v=u.source,I=m.get(v);delete I[h.__cacheKey],a.memory.textures--}function ht(u){let h=n.get(u);h.__depthDisposeCallback&&h.__depthDisposeCallback();let v=u.depthTexture;if(v&&v.renderTarget===u&&et(v),u.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(h.__webglFramebuffer[A]))for(let z=0;z<h.__webglFramebuffer[A].length;z++)i.deleteFramebuffer(h.__webglFramebuffer[A][z]);else i.deleteFramebuffer(h.__webglFramebuffer[A]);h.__webglDepthbuffer&&i.deleteRenderbuffer(h.__webglDepthbuffer[A])}else{if(Array.isArray(h.__webglFramebuffer))for(let A=0;A<h.__webglFramebuffer.length;A++)i.deleteFramebuffer(h.__webglFramebuffer[A]);else i.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&i.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&i.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let A=0;A<h.__webglColorRenderbuffer.length;A++)h.__webglColorRenderbuffer[A]&&i.deleteRenderbuffer(h.__webglColorRenderbuffer[A]);h.__webglDepthRenderbuffer&&i.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let I=u.textures;for(let A=0,z=I.length;A<z;A++){let F=n.get(I[A]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),a.memory.textures--),n.remove(I[A])}n.remove(u)}let q=0;function tt(){q=0}function at(){return q}function yt(u){q=u}function Ct(){let u=q;return u>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,u}function it(u){let h=[];return h.push(u.wrapS),h.push(u.wrapT),h.push(u.wrapR||0),h.push(u.magFilter),h.push(u.minFilter),h.push(u.anisotropy),h.push(u.internalFormat),h.push(u.format),h.push(u.type),h.push(u.generateMipmaps),h.push(u.mipmapsAutoUpdate),h.push(u.premultiplyAlpha),h.push(u.flipY),h.push(u.unpackAlignment),h.push(u.colorSpace),h.join()}function xt(u,h){let v=n.get(u);if(u.isVideoTexture&&Te(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&v.__version!==u.version){let I=u.image;if(I===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(I.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(v,u,h);return}}else u.isExternalTexture&&(v.__webglTexture=u.sourceTexture?u.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,v.__webglTexture,i.TEXTURE0+h)}function At(u,h){let v=n.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&v.__version!==u.version){gt(v,u,h);return}else u.isExternalTexture&&(v.__webglTexture=u.sourceTexture?u.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,v.__webglTexture,i.TEXTURE0+h)}function Ft(u,h){let v=n.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&v.__version!==u.version){gt(v,u,h);return}e.bindTexture(i.TEXTURE_3D,v.__webglTexture,i.TEXTURE0+h)}function St(u,h){let v=n.get(u);if(u.version>0&&v.__version!==u.version){Rt(v,u,h);return}e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+h)}let kt={[Ja]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},xe={[Be]:i.NEAREST,[hd]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[No]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},Gt={[pd]:i.NEVER,[Yc]:i.ALWAYS,[md]:i.LESS,[Xc]:i.LEQUAL,[gd]:i.EQUAL,[qc]:i.GEQUAL,[xd]:i.GREATER,[_d]:i.NOTEQUAL};function Ht(u,h){if(h.type===On&&t.has("OES_texture_float_linear")===!1&&(h.magFilter===Ke||h.magFilter===No||h.magFilter===Gr||h.magFilter===di||h.minFilter===Ke||h.minFilter===No||h.minFilter===Gr||h.minFilter===di)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(u,i.TEXTURE_WRAP_S,kt[h.wrapS]),i.texParameteri(u,i.TEXTURE_WRAP_T,kt[h.wrapT]),(u===i.TEXTURE_3D||u===i.TEXTURE_2D_ARRAY)&&i.texParameteri(u,i.TEXTURE_WRAP_R,kt[h.wrapR]),i.texParameteri(u,i.TEXTURE_MAG_FILTER,xe[h.magFilter]),i.texParameteri(u,i.TEXTURE_MIN_FILTER,xe[h.minFilter]),h.compareFunction&&(i.texParameteri(u,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(u,i.TEXTURE_COMPARE_FUNC,Gt[h.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===Be||h.minFilter!==Gr&&h.minFilter!==di||h.type===On&&t.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||n.get(h).__currentAnisotropy){let v=t.get("EXT_texture_filter_anisotropic");i.texParameterf(u,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,s.getMaxAnisotropy())),n.get(h).__currentAnisotropy=h.anisotropy}}}function Kt(u,h){let v=!1;u.__webglInit===void 0&&(u.__webglInit=!0,h.addEventListener("dispose",D),X(h));let I=h.source,A=m.get(I);A===void 0&&(A={},m.set(I,A));let z=it(h);if(z!==u.__cacheKey){A[z]===void 0&&(A[z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,v=!0),A[z].usedTimes++;let F=A[u.__cacheKey];F!==void 0&&(A[u.__cacheKey].usedTimes--,F.usedTimes===0&&Z(h)),u.__cacheKey=z,u.__webglTexture=A[z].texture}return v}function lt(u,h,v){return Math.floor(Math.floor(u/v)/h)}function mt(u,h,v,I){let z=u.updateRanges;if(z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,h.width,h.height,v,I,h.data);else{z.sort((E,B)=>E.start-B.start);let F=0;for(let E=1;E<z.length;E++){let B=z[F],G=z[E],ot=B.start+B.count,st=lt(G.start,h.width,4),ct=lt(B.start,h.width,4);G.start<=ot+1&&st===ct&&lt(G.start+G.count-1,h.width,4)===st?B.count=Math.max(B.count,G.start+G.count-B.start):(++F,z[F]=G)}z.length=F+1;let O=e.getParameter(i.UNPACK_ROW_LENGTH),N=e.getParameter(i.UNPACK_SKIP_PIXELS),Q=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,h.width);for(let E=0,B=z.length;E<B;E++){let G=z[E],ot=Math.floor(G.start/4),st=Math.ceil(G.count/4),ct=ot%h.width,dt=Math.floor(ot/h.width),Pt=st,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(i.TEXTURE_2D,0,ct,dt,Pt,ut,v,I,h.data)}u.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,O),e.pixelStorei(i.UNPACK_SKIP_PIXELS,N),e.pixelStorei(i.UNPACK_SKIP_ROWS,Q)}}function gt(u,h,v){let I=i.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(I=i.TEXTURE_2D_ARRAY),h.isData3DTexture&&(I=i.TEXTURE_3D);let A=Kt(u,h),z=h.source;e.bindTexture(I,u.__webglTexture,i.TEXTURE0+v);let F=n.get(z);if(z.version!==F.__version||A===!0){if(e.activeTexture(i.TEXTURE0+v),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let ut=re.getPrimaries(re.workingColorSpace),Et=h.colorSpace===pi?null:re.getPrimaries(h.colorSpace),Bt=h.colorSpace===pi||ut===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,h.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,h.unpackAlignment);let N=M(h.image,!1,s.maxTextureSize);N=zt(h,N);let Q=r.convert(h.format,h.colorSpace),E=r.convert(h.type),B=P(h.internalFormat,Q,E,h.normalized,h.colorSpace,h.isVideoTexture);Ht(I,h);let G,ot=h.mipmaps,st=h.isVideoTexture!==!0,ct=F.__version===void 0||A===!0,dt=z.dataReady,Pt=T(h,N);if(h.isDepthTexture)B=y(h.format===fi,h.type),ct&&(st?e.texStorage2D(i.TEXTURE_2D,1,B,N.width,N.height):e.texImage2D(i.TEXTURE_2D,0,B,N.width,N.height,0,Q,E,null));else if(h.isDataTexture)if(ot.length>0){st&&ct&&e.texStorage2D(i.TEXTURE_2D,Pt,B,ot[0].width,ot[0].height);for(let ut=0,Et=ot.length;ut<Et;ut++)G=ot[ut],st?dt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,G.width,G.height,Q,E,G.data):e.texImage2D(i.TEXTURE_2D,ut,B,G.width,G.height,0,Q,E,G.data);h.generateMipmaps=!1}else st?(ct&&e.texStorage2D(i.TEXTURE_2D,Pt,B,N.width,N.height),dt&&mt(h,N,Q,E)):e.texImage2D(i.TEXTURE_2D,0,B,N.width,N.height,0,Q,E,N.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){st&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,B,ot[0].width,ot[0].height,N.depth);for(let ut=0,Et=ot.length;ut<Et;ut++)if(G=ot[ut],h.format!==Fn)if(Q!==null)if(st){if(dt)if(h.layerUpdates.size>0){let Bt=rh(G.width,G.height,h.format,h.type);for(let pt of h.layerUpdates){let Yt=G.data.subarray(pt*Bt/G.data.BYTES_PER_ELEMENT,(pt+1)*Bt/G.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,pt,G.width,G.height,1,Q,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,G.width,G.height,N.depth,Q,G.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,B,G.width,G.height,N.depth,0,G.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,G.width,G.height,N.depth,Q,E,G.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,B,G.width,G.height,N.depth,0,Q,E,G.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{st&&ct&&e.texStorage2D(i.TEXTURE_2D,Pt,B,ot[0].width,ot[0].height);for(let ut=0,Et=ot.length;ut<Et;ut++)G=ot[ut],h.format!==Fn?Q!==null?st?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,G.width,G.height,Q,G.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,B,G.width,G.height,0,G.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?dt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,G.width,G.height,Q,E,G.data):e.texImage2D(i.TEXTURE_2D,ut,B,G.width,G.height,0,Q,E,G.data)}else if(h.isDataArrayTexture)if(st){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,B,N.width,N.height,N.depth),dt)if(h.layerUpdates.size>0){let ut=rh(N.width,N.height,h.format,h.type);for(let Et of h.layerUpdates){let Bt=N.data.subarray(Et*ut/N.data.BYTES_PER_ELEMENT,(Et+1)*ut/N.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Et,N.width,N.height,1,Q,E,Bt)}h.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,Q,E,N.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,N.width,N.height,N.depth,0,Q,E,N.data);else if(h.isData3DTexture)st?(ct&&e.texStorage3D(i.TEXTURE_3D,Pt,B,N.width,N.height,N.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,Q,E,N.data)):e.texImage3D(i.TEXTURE_3D,0,B,N.width,N.height,N.depth,0,Q,E,N.data);else if(h.isFramebufferTexture){if(ct)if(st)e.texStorage2D(i.TEXTURE_2D,Pt,B,N.width,N.height);else{let ut=N.width,Et=N.height;for(let Bt=0;Bt<Pt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,B,ut,Et,0,Q,E,null),ut>>=1,Et>>=1}}else if(h.isHTMLTexture){if("texElementImage2D"in i){let ut=i.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),N.parentNode!==ut){ut.appendChild(N),p.add(h),ut.onpaint=Et=>{let Bt=Et.changedElements;for(let pt of p)Bt.includes(pt.image)&&(pt.needsUpdate=!0)},ut.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,N);else{let Bt=i.RGBA,pt=i.RGBA,Yt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Bt,pt,Yt,N)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(st&&ct){let ut=k(ot[0]);e.texStorage2D(i.TEXTURE_2D,Pt,B,ut.width,ut.height)}for(let ut=0,Et=ot.length;ut<Et;ut++)G=ot[ut],st?dt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Q,E,G):e.texImage2D(i.TEXTURE_2D,ut,B,Q,E,G);h.generateMipmaps=!1}else if(st){if(ct){let ut=k(N);e.texStorage2D(i.TEXTURE_2D,Pt,B,ut.width,ut.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,E,N)}else e.texImage2D(i.TEXTURE_2D,0,B,Q,E,N);S(h)&&h.mipmapsAutoUpdate===!0&&w(I),F.__version=z.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function Rt(u,h,v){if(h.image.length!==6)return;let I=Kt(u,h),A=h.source;e.bindTexture(i.TEXTURE_CUBE_MAP,u.__webglTexture,i.TEXTURE0+v);let z=n.get(A);if(A.version!==z.__version||I===!0){e.activeTexture(i.TEXTURE0+v);let F=re.getPrimaries(re.workingColorSpace),O=h.colorSpace===pi?null:re.getPrimaries(h.colorSpace),N=h.colorSpace===pi||F===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,h.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,h.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let Q=h.isCompressedTexture||h.image[0].isCompressedTexture,E=h.image[0]&&h.image[0].isDataTexture,B=[];for(let pt=0;pt<6;pt++)!Q&&!E?B[pt]=M(h.image[pt],!0,s.maxCubemapSize):B[pt]=E?h.image[pt].image:h.image[pt],B[pt]=zt(h,B[pt]);let G=B[0],ot=r.convert(h.format,h.colorSpace),st=r.convert(h.type),ct=P(h.internalFormat,ot,st,h.normalized,h.colorSpace),dt=h.isVideoTexture!==!0,Pt=z.__version===void 0||I===!0,ut=A.dataReady,Et=T(h,G);Ht(i.TEXTURE_CUBE_MAP,h);let Bt;if(h.isDepthTexture){if(ct=y(h.format===fi,h.type),Pt)if(dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,G.width,G.height);else for(let pt=0;pt<6;pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ct,G.width,G.height,0,ot,st,null)}else if(Q){dt&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ct,G.width,G.height);for(let pt=0;pt<6;pt++){Bt=B[pt].mipmaps;for(let Yt=0;Yt<Bt.length;Yt++){let oe=Bt[Yt];h.format!==Fn?ot!==null?dt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,0,0,oe.width,oe.height,ot,oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,ct,oe.width,oe.height,0,oe.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,0,0,oe.width,oe.height,ot,st,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,ct,oe.width,oe.height,0,ot,st,oe.data)}}}else{if(Bt=h.mipmaps,dt&&Pt){Bt.length>0&&Et++;let pt=k(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ct,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(E){dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,B[pt].width,B[pt].height,ot,st,B[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ct,B[pt].width,B[pt].height,0,ot,st,B[pt].data);for(let Yt=0;Yt<Bt.length;Yt++){let Ce=Bt[Yt].image[pt].image;dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,0,0,Ce.width,Ce.height,ot,st,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,ct,Ce.width,Ce.height,0,ot,st,Ce.data)}}else{dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,ot,st,B[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ct,ot,st,B[pt]);for(let Yt=0;Yt<Bt.length;Yt++){let oe=Bt[Yt];dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,0,0,ot,st,oe.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,ct,ot,st,oe.image[pt])}}}S(h)&&h.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),z.__version=A.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function _t(u,h,v,I,A,z){let F=r.convert(v.format,v.colorSpace),O=r.convert(v.type),N=P(v.internalFormat,F,O,v.normalized,v.colorSpace),Q=n.get(h),E=n.get(v);if(E.__renderTarget=h,!Q.__hasExternalTextures){let B=Math.max(1,h.width>>z),G=Math.max(1,h.height>>z);A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?e.texImage3D(A,z,N,B,G,h.depth,0,F,O,null):e.texImage2D(A,z,N,B,G,0,F,O,null)}e.bindFramebuffer(i.FRAMEBUFFER,u),vt(h)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,I,A,E.__webglTexture,0,_e(h)):(A===i.TEXTURE_2D||A>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&A<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,I,A,E.__webglTexture,z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(u,h,v){if(i.bindRenderbuffer(i.RENDERBUFFER,u),h.depthBuffer){let I=h.depthTexture,A=I&&I.isDepthTexture?I.type:null,z=y(h.stencilBuffer,A),F=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(h)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(h),z,h.width,h.height):v?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(h),z,h.width,h.height):i.renderbufferStorage(i.RENDERBUFFER,z,h.width,h.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,u)}else{let I=h.textures;for(let A=0;A<I.length;A++){let z=I[A],F=r.convert(z.format,z.colorSpace),O=r.convert(z.type),N=P(z.internalFormat,F,O,z.normalized,z.colorSpace);vt(h)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(h),N,h.width,h.height):v?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(h),N,h.width,h.height):i.renderbufferStorage(i.RENDERBUFFER,N,h.width,h.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(u,h,v){let I=h.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,u),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let A=n.get(h.depthTexture);A.__renderTarget=h;let z=I?h.depthTexture.image[0]:h.depthTexture.image;(!A.__webglTexture||z.width!==h.width||z.height!==h.height)&&(z.width=h.width,z.height=h.height,h.depthTexture.needsUpdate=!0),I?St(h.depthTexture,0):xt(h.depthTexture,0);let F=A.__webglTexture,O=_e(h),N=I?i.TEXTURE_CUBE_MAP_POSITIVE_X+v:i.TEXTURE_2D,Q=h.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(h.depthTexture.format===ai)vt(h)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,N,F,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,Q,N,F,0);else if(h.depthTexture.format===fi)vt(h)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,N,F,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,Q,N,F,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(u){let h=n.get(u),v=u.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==u.depthTexture){let I=u.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),I){let A=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,I.removeEventListener("dispose",A)};I.addEventListener("dispose",A),h.__depthDisposeCallback=A}h.__boundDepthTexture=I}if(u.depthTexture&&!h.__autoAllocateDepthBuffer)if(v)for(let I=0;I<6;I++)Ot(h.__webglFramebuffer[I],u,I);else u.texture.mipmaps.length>0?Ot(h.__webglFramebuffer[0],u,0):Ot(h.__webglFramebuffer,u,0);else if(v){h.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(e.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer[I]),h.__webglDepthbuffer[I]===void 0)h.__webglDepthbuffer[I]=i.createRenderbuffer(),$t(h.__webglDepthbuffer[I],u,!1);else{let A=u.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=h.__webglDepthbuffer[I];i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,z)}}else if(u.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=i.createRenderbuffer(),$t(h.__webglDepthbuffer,u,!1);else{let A=u.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=h.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(u,h,v){let I=n.get(u);h!==void 0&&_t(I.__webglFramebuffer,u,u.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),v!==void 0&&Qt(u)}function he(u){let h=u.texture,v=n.get(u),I=n.get(h);u.addEventListener("dispose",$),X(u);let A=u.textures,z=u.isWebGLCubeRenderTarget===!0,F=A.length>1;if(F||(I.__webglTexture===void 0&&(I.__webglTexture=i.createTexture()),I.__version=h.version,a.memory.textures++),z){v.__webglFramebuffer=[];for(let O=0;O<6;O++)if(h.mipmaps.length>0){v.__webglFramebuffer[O]=[];for(let N=0;N<h.mipmaps.length;N++)v.__webglFramebuffer[O][N]=i.createFramebuffer()}else v.__webglFramebuffer[O]=i.createFramebuffer()}else{if(h.mipmaps.length>0){v.__webglFramebuffer=[];for(let O=0;O<h.mipmaps.length;O++)v.__webglFramebuffer[O]=i.createFramebuffer()}else v.__webglFramebuffer=i.createFramebuffer();if(F)for(let O=0,N=A.length;O<N;O++){let Q=n.get(A[O]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),a.memory.textures++)}if(u.samples>0&&vt(u)===!1){v.__webglMultisampledFramebuffer=i.createFramebuffer(),v.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let O=0;O<A.length;O++){let N=A[O];v.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,v.__webglColorRenderbuffer[O]);let Q=r.convert(N.format,N.colorSpace),E=r.convert(N.type),B=P(N.internalFormat,Q,E,N.normalized,N.colorSpace,u.isXRRenderTarget===!0),G=_e(u);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,B,u.width,u.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,v.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),u.depthBuffer&&(v.__webglDepthRenderbuffer=i.createRenderbuffer(),$t(v.__webglDepthRenderbuffer,u,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,h);for(let O=0;O<6;O++)if(h.mipmaps.length>0)for(let N=0;N<h.mipmaps.length;N++)_t(v.__webglFramebuffer[O][N],u,h,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,N);else _t(v.__webglFramebuffer[O],u,h,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);S(h)?w(i.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),e.unbindTexture()}else if(F){for(let O=0,N=A.length;O<N;O++){let Q=A[O],E=n.get(Q),B=i.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(B=u.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,E.__webglTexture),Ht(B,Q),_t(v.__webglFramebuffer,u,Q,i.COLOR_ATTACHMENT0+O,B,0),S(Q)&&w(B)}e.unbindTexture()}else{let O=i.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(O=u.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,I.__webglTexture),Ht(O,h),h.mipmaps.length>0)for(let N=0;N<h.mipmaps.length;N++)_t(v.__webglFramebuffer[N],u,h,i.COLOR_ATTACHMENT0,O,N);else _t(v.__webglFramebuffer,u,h,i.COLOR_ATTACHMENT0,O,0);S(h)?w(O):h.mipmaps.length>0&&i.texParameteri(O,i.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),e.unbindTexture()}u.depthBuffer&&Qt(u)}function H(u){let h=u.textures;for(let v=0,I=h.length;v<I;v++){let A=h[v];if(S(A)&&A.mipmapsAutoUpdate===!0){let z=C(u),F=n.get(A).__webglTexture;e.bindTexture(z,F),w(z),e.unbindTexture()}}}let de=[];function ee(u){if(u.samples>0){if(vt(u)===!1){let h=u.textures,v=u.width,I=u.height,A=i.COLOR_BUFFER_BIT,z=u.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=n.get(u),O=h.length>1;if(O)for(let Q=0;Q<h.length;Q++)e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let Q=0;Q<h.length;Q++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(A|=i.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(A|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,F.__webglColorRenderbuffer[Q]);let E=n.get(h[Q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,E,0)}i.blitFramebuffer(0,0,v,I,0,0,v,I,A,i.NEAREST),l===!0&&(de.length=0,de.push(i.COLOR_ATTACHMENT0+Q),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&de.push(z),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let Q=0;Q<h.length;Q++){e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,F.__webglColorRenderbuffer[Q]);let E=n.get(h[Q]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,E,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&l){let h=u.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[h])}}}function _e(u){return Math.min(s.maxSamples,u.samples)}function vt(u){let h=n.get(u);return u.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function Te(u){let h=a.render.frame;d.get(u)!==h&&(d.set(u,h),u.update())}function zt(u,h){let v=u.colorSpace,I=u.format,A=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||v!==dr&&v!==pi&&(re.getTransfer(v)===ge?(I!==Fn||A!==an)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",v)),h}function k(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(c.width=u.naturalWidth||u.width,c.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(c.width=u.displayWidth,c.height=u.displayHeight):(c.width=u.width,c.height=u.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=tt,this.getTextureUnits=at,this.setTextureUnits=yt,this.setTexture2D=xt,this.setTexture2DArray=At,this.setTexture3D=Ft,this.setTextureCube=St,this.rebindTextures=te,this.setupRenderTarget=he,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=vt,this.dispose=Y}function Ay(i,t){function e(n,s=pi){let r,a=re.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===Uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kc)return i.BYTE;if(n===zc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===Oo)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===Fn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===$c)return i.RED;if(n===Bo)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===ko)return i.RG_INTEGER;if(n===zo)return i.RGBA_INTEGER;if(n===Vr||n===Hr||n===Wr||n===$r)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Vo||n===Ho||n===Wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===Xo||n===qo||n===Yo||n===jo||n===Xr||n===Zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$o||n===Xo)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yo)return r.COMPRESSED_R11_EAC;if(n===jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xr)return r.COMPRESSED_RG11_EAC;if(n===Zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jo||n===Ko||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===al)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===dl||n===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===qr||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ry=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:wy,fragmentShader:Ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tn(new Pr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends Ln{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,p=null,f=null,m=null,_=null,b=typeof XRWebGLBinding<"u",x=new yh,g={},M=e.getContextAttributes(),S=null,w=null,C=[],P=[],y=new ft,T=null,X=null,U=new Je;U.viewport=new Se;let D=new Je;D.viewport=new Se;let $=[U,D],et=new Po,L=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let xt=C[it];return xt===void 0&&(xt=new ws,C[it]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(it){let xt=C[it];return xt===void 0&&(xt=new ws,C[it]=xt),xt.getGripSpace()},this.getHand=function(it){let xt=C[it];return xt===void 0&&(xt=new ws,C[it]=xt),xt.getHandSpace()};function j(it){let xt=P.indexOf(it.inputSource);if(xt===-1)return;let At=C[xt];At!==void 0&&(At.update(it.inputSource,it.frame,c||a),At.dispatchEvent({type:it.type,data:it.inputSource}))}function Z(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ht);for(let it=0;it<C.length;it++){let xt=P[it];xt!==null&&(P[it]=null,C[it].disconnect(xt))}L=null,Y=null,x.reset();for(let it in g)delete g[it];if(t.setRenderTarget(S),m=null,f=null,p=null,s=null,w=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),X!==null){let it=X.camera;it.fov=X.fov,it.zoom=X.zoom,it.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ht),M.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ft=null,St=null;M.depth&&(St=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=M.stencil?fi:ai,Ft=M.stencil?ji:Nn);let kt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new gn(f.textureWidth,f.textureHeight,{format:Fn,type:an,depthTexture:new ci(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new gn(m.framebufferWidth,m.framebufferHeight,{format:Fn,type:an,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ht(it){for(let xt=0;xt<it.removed.length;xt++){let At=it.removed[xt],Ft=P.indexOf(At);Ft>=0&&(P[Ft]=null,C[Ft].disconnect(At))}for(let xt=0;xt<it.added.length;xt++){let At=it.added[xt],Ft=P.indexOf(At);if(Ft===-1){for(let kt=0;kt<C.length;kt++)if(kt>=P.length){P.push(At),Ft=kt;break}else if(P[kt]===null){P[kt]=At,Ft=kt;break}if(Ft===-1)break}let St=C[Ft];St&&St.connect(At)}}function q(it,xt){xt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(xt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let xt=it.near,At=it.far;x.texture!==null&&(x.depthNear>0&&(xt=x.depthNear),x.depthFar>0&&(At=x.depthFar)),et.near=D.near=U.near=xt,et.far=D.far=U.far=At,(L!==et.near||Y!==et.far)&&(s.updateRenderState({depthNear:et.near,depthFar:et.far}),L=et.near,Y=et.far),et.layers.mask=it.layers.mask|6,U.layers.mask=et.layers.mask&-5,D.layers.mask=et.layers.mask&-3;let Ft=it.parent,St=et.cameras;q(et,Ft);for(let kt=0;kt<St.length;kt++)q(St[kt],Ft);et.projectionMatrix.copy(U.projectionMatrix),et.projectionMatrixInverse.copy(U.projectionMatrixInverse),X===null&&it.isPerspectiveCamera&&(X={camera:it,fov:it.fov,zoom:it.zoom}),tt(it,et,Ft)};function tt(it,xt,At){At===null?it.matrix.copy(xt.matrixWorld):(it.matrix.copy(At.matrixWorld),it.matrix.invert(),it.matrix.multiply(xt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(xt.projectionMatrix),it.projectionMatrixInverse.copy(xt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Es*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return et},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=it)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(et)},this.getCameraTexture=function(it){return g[it]};let at=null;function yt(it,xt){if(d=xt.getViewerPose(c||a),_=xt,d!==null){let At=d.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let Ft=!1;At.length!==et.cameras.length&&(et.cameras.length=0,Ft=!0);for(let Gt=0;Gt<At.length;Gt++){let Ht=At[Gt],Kt=null;if(m!==null)Kt=m.getViewport(Ht);else{let mt=p.getViewSubImage(f,Ht);Kt=mt.viewport,Gt===0&&(t.setRenderTargetTextures(w,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(w))}let lt=$[Gt];lt===void 0&&(lt=new Je,lt.layers.enable(Gt),lt.viewport=new Se,$[Gt]=lt),lt.matrix.fromArray(Ht.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Ht.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Gt===0&&(et.matrix.copy(lt.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale)),Ft===!0&&et.cameras.push(lt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=n.getBinding();let Gt=p.getDepthInformation(At[0]);Gt&&Gt.isValid&&Gt.texture&&x.init(Gt,s.renderState)}if(St&&St.includes("camera-access")&&b){t.state.unbindTexture(),p=n.getBinding();for(let Gt=0;Gt<At.length;Gt++){let Ht=At[Gt].camera;if(Ht){let Kt=g[Ht];Kt||(Kt=new Mr,g[Ht]=Kt);let lt=p.getCameraImage(Ht);Kt.sourceTexture=lt}}}}for(let At=0;At<C.length;At++){let Ft=P[At],St=C[At];Ft!==null&&St!==void 0&&St.update(Ft,xt,c||a)}at&&at(it,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),_=null}let Ct=new ef;Ct.setAnimationLoop(yt),this.setAnimationLoop=function(it){at=it},this.dispose=function(){}}},Cy=new ve,df=new Xt;df.set(-1,0,0,0,1,0,0,0,1);function Py(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,nh(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,M,S,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),p(x,g)):g.isMeshPhongMaterial?(r(x,g),d(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),f(x,g),g.isMeshPhysicalMaterial&&m(x,g,w)):g.isMeshMatcapMaterial?(r(x,g),_(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),b(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,M,S):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Qe&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Qe&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let M=t.get(g),S=M.envMap,w=M.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(df),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,M,S){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*M,x.scale.value=S*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function d(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function p(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function f(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function m(x,g,M){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qe&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,g){g.matcap&&(x.matcap.value=g.matcap)}function b(x,g){let M=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iy(i,t,e,n){let s={},r={};function a(M,S){let w=S.program;n.uniformBlockBinding(M,w,s[M.id])}function o(M,S){let w=s[M.id];w===void 0&&(_(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",x));let C=S.program;n.updateUBOMapping(M,C);let P=t.render.frame;r[M.id]!==P&&(c(M),r[M.id]=P)}function l(M){let S=i.createBuffer(),w=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],w=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let P=0,y=w.length;P<y;P++){let T=w[P];if(Array.isArray(T))for(let X=0,U=T.length;X<U;X++)d(T[X],P,X,C);else d(T,P,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,S,w,C){if(f(M,S,w,C)===!0){let P=M.__offset,y=M.value;if(Array.isArray(y)){let T=0;for(let X=0;X<y.length;X++){let U=y[X],D=b(U,!0);p(U,M.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,M.__data)}}function p(M,S,w){typeof M=="number"||typeof M=="boolean"?S[w]=M:M.isMatrix3?(S[w]=M.elements[0],S[w+1]=M.elements[1],S[w+2]=M.elements[2],S[w+3]=0,S[w+4]=M.elements[3],S[w+5]=M.elements[4],S[w+6]=M.elements[5],S[w+7]=0,S[w+8]=M.elements[6],S[w+9]=M.elements[7],S[w+10]=M.elements[8],S[w+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-w),w):M.toArray(S,w)}function f(M,S,w,C){let P=M.value,y=S+"_"+w;if(Array.isArray(P)){C[y]===void 0&&(C[y]=[]);let T=C[y],X=!1;for(let U=0;U<P.length;U++)m(P[U],T,U)===!0&&(X=!0);return X}return m(P,C,y)}function m(M,S,w){if(S[w]===void 0)return typeof M=="number"||typeof M=="boolean"?S[w]=M:ArrayBuffer.isView(M)?S[w]=M.slice():S[w]=M.clone(),!0;{let C=S[w];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return S[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function _(M){let S=M.uniforms,w=0,C=16;for(let y=0,T=S.length;y<T;y++){let X=Array.isArray(S[y])?S[y]:[S[y]];for(let U=0,D=X.length;U<D;U++){let $=X[U],et=Array.isArray($.value)?$.value:[$.value],L=Array.isArray(S[y])||Array.isArray($.value),Y=w;for(let Z=0,ht=et.length;Z<ht;Z++){let q=et[Z],tt=b(q,L),at=w%C,yt=at%tt.boundary,Ct=at+yt;w+=yt,Ct!==0&&C-Ct<tt.storage&&(w+=C-Ct),Z===0&&(Y=w),w+=tt.storage}let j=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new j((w-Y)/Float32Array.BYTES_PER_ELEMENT),$.__offset=Y}}let P=w%C;return P>0&&(w+=C-P),M.__size=w,M.__cache={},this}function b(M,S){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function x(M){let S=M.target;S.removeEventListener("dispose",x),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var Ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function Dy(){return $n===null&&($n=new so(Ly,16,16,Li,Un),$n.name="DFG_LUT",$n.minFilter=Ke,$n.magFilter=Ke,$n.wrapS=Vn,$n.wrapT=Vn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var Ml=class{constructor(t={}){let{canvas:e=vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:m=an}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let b=m,x=new Set([zo,ko,Bo]),g=new Set([an,Nn,Fs,ji,Uo,Fo]),M=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},C=null,P=null,y=[],T=[],X=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,D=!1,$=null,et=null,L=null,Y=null;this._outputColorSpace=fn;let j=0,Z=0,ht=null,q=-1,tt=null,at=new Se,yt=new Se,Ct=null,it=new Zt(0),xt=0,At=e.width,Ft=e.height,St=1,kt=null,xe=null,Gt=new Se(0,0,At,Ft),Ht=new Se(0,0,At,Ft),Kt=!1,lt=new Ei,mt=new ro,gt=!1,Rt=!1,_t=new ve,$t=new W,Ot=new Se,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function he(){return ht===null?St:1}let H=n;function de(R,V){return e.getContext(R,V)}let ee,_e,vt,Te,zt,k,u,h,v,I,A,z,F,O,N,Q,E,B,G,ot,st,ct,dt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),H===null){let V="webgl2";if(H=de(V,R),H===null)throw de(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(R){throw e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Wt("WebGLRenderer: "+R.message),R}function Pt(){ee=new Wx(H),ee.init(),st=new Ay(H,ee),_e=new Dx(H,ee,t,st),vt=new Ey(H,ee),_e.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),et=H.createFramebuffer(),L=H.createFramebuffer(),Y=H.createFramebuffer(),Te=new qx(H),zt=new hy,k=new Ty(H,ee,vt,zt,_e,st,Te),u=new Hx(U),h=new jm(H),ct=new Ix(H,h),v=new $x(H,h,Te,ct),I=new jx(H,v,h,ct,Te),B=new Yx(H,_e,k),N=new Nx(zt),A=new cy(U,u,ee,_e,ct,N),z=new Py(U,zt),F=new dy,O=new _y(ee),E=new Px(U,u,vt,I,_,l),Q=new Sy(U,I,_e),dt=new Iy(H,Te,_e,vt),G=new Lx(H,ee,Te),ot=new Xx(H,ee,Te),Te.programs=A.programs,U.capabilities=_e,U.extensions=ee,U.properties=zt,U.renderLists=F,U.shadowMap=Q,U.state=vt,U.info=Te}b!==an&&(X=new Jx(b,e.width,e.height,o,s,r));let ut=new vh(U,H);this.xr=ut,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=ee.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ee.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(R){R!==void 0&&(St=R,this.setSize(At,Ft,!1))},this.getSize=function(R){return R.set(At,Ft)},this.setSize=function(R,V,nt=!0){if(ut.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=R,Ft=V,e.width=Math.floor(R*St),e.height=Math.floor(V*St),nt===!0&&(e.style.width=R+"px",e.style.height=V+"px"),X!==null&&X.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(At*St,Ft*St).floor()},this.setDrawingBufferSize=function(R,V,nt){At=R,Ft=V,St=nt,e.width=Math.floor(R*nt),e.height=Math.floor(V*nt),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(b===an){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(at)},this.getViewport=function(R){return R.copy(Gt)},this.setViewport=function(R,V,nt,J){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,V,nt,J),vt.viewport(at.copy(Gt).multiplyScalar(he()).round())},this.getScissor=function(R){return R.copy(Ht)},this.setScissor=function(R,V,nt,J){R.isVector4?Ht.set(R.x,R.y,R.z,R.w):Ht.set(R,V,nt,J),vt.scissor(yt.copy(Ht).multiplyScalar(he()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(R){vt.setScissorTest(Kt=R)},this.setOpaqueSort=function(R){kt=R},this.setTransparentSort=function(R){xe=R},this.getClearColor=function(R){return R.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor(...arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,nt=!0){let J=0;if(R){let K=!1;if(ht!==null){let bt=ht.texture.format;K=x.has(bt)}if(K){let bt=ht.texture.type,It=g.has(bt),Mt=E.getClearColor(),wt=E.getClearAlpha(),Ut=Mt.r,qt=Mt.g,ie=Mt.b;It?(M[0]=Ut,M[1]=qt,M[2]=ie,M[3]=wt,H.clearBufferuiv(H.COLOR,0,M)):(S[0]=Ut,S[1]=qt,S[2]=ie,S[3]=wt,H.clearBufferiv(H.COLOR,0,S))}else J|=H.COLOR_BUFFER_BIT}V&&(J|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(J|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&H.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),$=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),E.dispose(),F.dispose(),O.dispose(),k.dispose(),zt.dispose(),u.dispose(),I.dispose(),v.dispose(),ct.dispose(),dt.dispose(),A.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Mn),ut.removeEventListener("sessionend",mi),jn.stop()};function Et(R){R.preventDefault(),Zc("WebGLRenderer: Context Lost."),D=!0}function Bt(){Zc("WebGLRenderer: Context Restored."),D=!1;let R=Te.autoReset,V=Q.enabled,nt=Q.autoUpdate,J=Q.needsUpdate,K=Q.type;Pt(),Te.autoReset=R,Q.enabled=V,Q.autoUpdate=nt,Q.needsUpdate=J,Q.type=K}function pt(R){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Yt(R){let V=R.target;V.removeEventListener("dispose",Yt),oe(V)}function oe(R){Ce(R),zt.remove(R)}function Ce(R){let V=zt.get(R).programs;V!==void 0&&(V.forEach(function(nt){A.releaseProgram(nt)}),R.isShaderMaterial&&A.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,nt,J,K,bt){V===null&&(V=Qt);let It=K.isMesh&&K.matrixWorld.determinantAffine()<0,Mt=ap(R,V,nt,J,K);vt.setMaterial(J,It);let wt=nt.index,Ut=1;if(J.wireframe===!0){if(wt=v.getWireframeAttribute(nt),wt===void 0)return;Ut=2}let qt=nt.drawRange,ie=nt.attributes.position,Dt=qt.start*Ut,se=(qt.start+qt.count)*Ut;bt!==null&&(Dt=Math.max(Dt,bt.start*Ut),se=Math.min(se,(bt.start+bt.count)*Ut)),wt!==null?(Dt=Math.max(Dt,0),se=Math.min(se,wt.count)):ie!=null&&(Dt=Math.max(Dt,0),se=Math.min(se,ie.count));let Pe=se-Dt;if(Pe<0||Pe===1/0)return;ct.setup(K,J,Mt,nt,wt);let Me,ye=G;if(wt!==null&&(Me=h.get(wt),ye=ot,ye.setIndex(Me)),K.isMesh)J.wireframe===!0?(vt.setLineWidth(J.wireframeLinewidth*he()),ye.setMode(H.LINES)):ye.setMode(H.TRIANGLES);else if(K.isLine){let Ve=J.linewidth;Ve===void 0&&(Ve=1),vt.setLineWidth(Ve*he()),K.isLineSegments?ye.setMode(H.LINES):K.isLineLoop?ye.setMode(H.LINE_LOOP):ye.setMode(H.LINE_STRIP)}else K.isPoints?ye.setMode(H.POINTS):K.isSprite&&ye.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))ye.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ve=K._multiDrawStarts,Nt=K._multiDrawCounts,je=K._multiDrawCount,pe=wt?h.get(wt).bytesPerElement:1,Ni=zt.get(J).currentProgram.getUniforms();for(let He=0;He<je;He++)Ni.setValue(H,"_gl_DrawID",He),ye.render(Ve[He]/pe,Nt[He])}else if(K.isInstancedMesh)ye.renderInstances(Dt,Pe,K.count);else if(nt.isInstancedBufferGeometry){let Ve=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Nt=Math.min(nt.instanceCount,Ve);ye.renderInstances(Dt,Pe,Nt)}else ye.render(Dt,Pe)};function en(R,V,nt,J){$!==null&&R.isNodeMaterial&&$.setObject(J,R),gt===!0&&N.setState(R,nt,!1),R.transparent===!0&&R.side===An&&R.forceSinglePass===!1?(R.side=Qe,R.needsUpdate=!0,Ys(R,V,J),R.side=Ii,R.needsUpdate=!0,Ys(R,V,J),R.side=An):Ys(R,V,J)}this.compile=function(R,V,nt=null){nt===null&&(nt=R),$!==null&&$.renderStart(R,V,nt),P=O.get(nt),P.init(V),T.push(P),nt.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(P.pushLight(K),K.castShadow&&P.pushShadow(K))}),R!==nt&&R.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(P.pushLight(K),K.castShadow&&P.pushShadow(K))}),P.setupLights(),$!==null&&$.updateLights(P.state.lightsArray),Rt=this.localClippingEnabled,gt=N.init(this.clippingPlanes,Rt),gt===!0&&N.setGlobalState(this.clippingPlanes,V),$!==null&&Q.render(P.state.shadowsArray,nt,V);let J=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let bt=K.material;if(bt)if(Array.isArray(bt))for(let It=0;It<bt.length;It++){let Mt=bt[It];en(Mt,nt,V,K),J.add(Mt)}else en(bt,nt,V,K),J.add(bt)}),P=T.pop(),$!==null&&$.renderEnd(),J},this.compileAsync=function(R,V,nt=null){let J=this.compile(R,V,nt);return new Promise(K=>{function bt(){if(J.forEach(function(It){let wt=zt.get(It).currentProgram;(wt===void 0||wt.isReady())&&J.delete(It)}),J.size===0){K(R);return}setTimeout(bt,10)}ee.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Ye=null;function hn(R){Ye&&Ye(R)}function Mn(){jn.stop()}function mi(){jn.start()}let jn=new ef;jn.setAnimationLoop(hn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(R){Ye=R,ut.setAnimationLoop(R),R===null?jn.stop():jn.start()},ut.addEventListener("sessionstart",Mn),ut.addEventListener("sessionend",mi),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;$!==null&&$.renderStart(R,V);let nt=ut.enabled===!0&&ut.isPresenting===!0,J=X!==null&&(ht===null||nt)&&X.begin(U,ht);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(V),V=ut.getCamera()),R.isScene===!0&&R.onBeforeRender(U,R,V,ht),P=O.get(R,T.length),P.init(V),P.state.textureUnits=k.getTextureUnits(),T.push(P),_t.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?mt.setFromArrayCamera(V):lt.setFromProjectionMatrix(_t,Sn,V.reversedDepth),Rt=this.localClippingEnabled,gt=N.init(this.clippingPlanes,Rt),C=F.get(R,y.length),C.init(),y.push(C),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let It=U.xr.getDepthSensingMesh();It!==null&&qs(It,V,-1/0,U.sortObjects)}qs(R,V,0,U.sortObjects),C.finish(),$!==null&&$.updateLights(P.state.lightsArray),U.sortObjects===!0&&C.sort(kt,xe),te=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,te&&E.addToRenderList(C,R),this.info.autoReset===!0&&this.info.reset(),gt===!0&&N.beginShadows();let K=P.state.shadowsArray;if(Q.render(K,R,V),gt===!0&&N.endShadows(),(J&&X.hasRenderPass())===!1){let It=C.opaque,Mt=C.transmissive;if(P.setupLights(),V.isArrayCamera){let wt=V.cameras;if(Mt.length>0)for(let Ut=0,qt=wt.length;Ut<qt;Ut++){let ie=wt[Ut];Bh(It,Mt,R,ie)}te&&E.render(R);for(let Ut=0,qt=wt.length;Ut<qt;Ut++){let ie=wt[Ut];ra(C,R,ie,ie.viewport)}}else Mt.length>0&&Bh(It,Mt,R,V),te&&E.render(R),ra(C,R,V)}ht!==null&&Z===0&&(k.updateMultisampleRenderTarget(ht),k.updateRenderTargetMipmap(ht)),J&&X.end(U),R.isScene===!0&&R.onAfterRender(U,R,V),ct.resetDefaultState(),q=-1,tt=null,T.pop(),T.length>0?(P=T[T.length-1],k.setTextureUnits(P.state.textureUnits),gt===!0&&N.setGlobalState(U.clippingPlanes,P.state.camera)):P=null,y.pop(),y.length>0?C=y[y.length-1]:C=null,$!==null&&$.renderEnd()};function qs(R,V,nt,J){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)nt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)P.pushLight(R),R.castShadow&&P.pushShadow(R);else if(R.isSprite){let It=V.isArrayCamera?mt:lt;if(!R.frustumCulled||R.intersectsFrustum(It)){J&&Ot.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_t);let Mt=I.update(R),wt=R.material;wt.visible&&C.push(R,Mt,wt,nt,Ot.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let It=V.isArrayCamera?mt:lt;if(!R.frustumCulled||R.intersectsFrustum(It)){let Mt=I.update(R),wt=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ot.copy(R.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ot.copy(Mt.boundingSphere.center)),Ot.applyMatrix4(R.matrixWorld).applyMatrix4(_t)),Array.isArray(wt)){let Ut=Mt.groups;for(let qt=0,ie=Ut.length;qt<ie;qt++){let Dt=Ut[qt],se=wt[Dt.materialIndex];se&&se.visible&&C.push(R,Mt,se,nt,Ot.z,Dt,V)}}else wt.visible&&C.push(R,Mt,wt,nt,Ot.z,null,V)}}}let bt=R.children;for(let It=0,Mt=bt.length;It<Mt;It++)qs(bt[It],V,nt,J)}function ra(R,V,nt,J){let{opaque:K,transmissive:bt,transparent:It}=R;P.setupLightsView(nt),gt===!0&&N.setGlobalState(U.clippingPlanes,nt),J&&vt.viewport(at.copy(J)),K.length>0&&aa(K,V,nt),bt.length>0&&aa(bt,V,nt),It.length>0&&aa(It,V,nt),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Bh(R,V,nt,J){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[J.id]===void 0){let Dt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[J.id]=new gn(1,1,{generateMipmaps:!0,type:Dt?Un:an,minFilter:di,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let bt=P.state.transmissionRenderTarget[J.id],It=J.viewport||at;bt.setSize(It.z*U.transmissionResolutionScale,It.w*U.transmissionResolutionScale);let Mt=U.getRenderTarget(),wt=U.getActiveCubeFace(),Ut=U.getActiveMipmapLevel();U.setRenderTarget(bt),U.getClearColor(it),xt=U.getClearAlpha(),xt<1&&U.setClearColor(16777215,.5),U.clear(),te&&E.render(nt);let qt=U.toneMapping;U.toneMapping=Wn;let ie=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),P.setupLightsView(J),gt===!0&&N.setGlobalState(U.clippingPlanes,J),aa(R,nt,J),k.updateMultisampleRenderTarget(bt),k.updateRenderTargetMipmap(bt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let se=0,Pe=V.length;se<Pe;se++){let Me=V[se],{object:ye,geometry:Ve,material:Nt,group:je}=Me;if(Nt.side===An&&ye.layers.test(J.layers)){let pe=Nt.side;Nt.side=Qe,Nt.needsUpdate=!0,kh(ye,nt,J,Ve,Nt,je),Nt.side=pe,Nt.needsUpdate=!0,Dt=!0}}Dt===!0&&(k.updateMultisampleRenderTarget(bt),k.updateRenderTargetMipmap(bt))}U.setRenderTarget(Mt,wt,Ut),U.setClearColor(it,xt),ie!==void 0&&(J.viewport=ie),U.toneMapping=qt}function aa(R,V,nt){let J=V.isScene===!0?V.overrideMaterial:null;for(let K=0,bt=R.length;K<bt;K++){let It=R[K],{object:Mt,geometry:wt,group:Ut}=It,qt=It.material;qt.allowOverride===!0&&J!==null&&(qt=J),Mt.layers.test(nt.layers)&&kh(Mt,V,nt,wt,qt,Ut)}}function kh(R,V,nt,J,K,bt){$!==null&&K.isNodeMaterial&&$.setObject(R,K),R.onBeforeRender(U,V,nt,J,K,bt),R.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(U,V,nt,J,R,bt),K.transparent===!0&&K.side===An&&K.forceSinglePass===!1?(K.side=Qe,K.needsUpdate=!0,U.renderBufferDirect(nt,V,J,K,R,bt),K.side=Ii,K.needsUpdate=!0,U.renderBufferDirect(nt,V,J,K,R,bt),K.side=An):U.renderBufferDirect(nt,V,J,K,R,bt),R.onAfterRender(U,V,nt,J,K,bt)}function zh(R){let V=0;for(let nt of R)nt.texture!==null&&V++;return V}function Ys(R,V,nt){V.isScene!==!0&&(V=Qt);let J=zt.get(R),K=P.state.lights,bt=P.state.shadowsArray,It=K.state.version,Mt=A.getParameters(R,K.state,bt,V,nt,P.state.lightProbeGridArray),wt=A.getProgramCacheKey(Mt),Ut=J.programs;J.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,J.fog=V.fog;let qt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;J.envMap=u.get(R.envMap||J.environment,qt),J.envMapRotation=J.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Ut===void 0&&(R.addEventListener("dispose",Yt),Ut=new Map,J.programs=Ut,J.programVariants=new Map);let ie=Ut.get(wt);if(ie!==void 0){if(J.currentProgram===ie&&J.lightsStateVersion===It)return Vh(R,Mt),ie}else Mt.uniforms=A.getUniforms(R),$!==null&&R.isNodeMaterial&&$.build(R,nt,Mt),R.onBeforeCompile(Mt,U),ie=A.acquireProgram(Mt,wt),Ut.set(wt,ie),J.uniforms=Mt.uniforms;let Dt=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Dt.clippingPlanes=N.uniform),Vh(R,Mt),J.needsLights=lp(R),J.lightsStateVersion=It,J.needsLights&&(Dt.ambientLightColor.value=K.state.ambient,Dt.lightProbe.value=K.state.probe,Dt.sunLights.value=K.state.sun,Dt.sunLightShadows.value=K.state.sunShadow,Dt.directionalLights.value=K.state.directional,Dt.directionalLightShadows.value=K.state.directionalShadow,Dt.spotLights.value=K.state.spot,Dt.spotLightShadows.value=K.state.spotShadow,Dt.rectAreaLights.value=K.state.rectArea,Dt.ltc_1.value=K.state.rectAreaLTC1,Dt.ltc_2.value=K.state.rectAreaLTC2,Dt.pointLights.value=K.state.point,Dt.pointLightShadows.value=K.state.pointShadow,Dt.hemisphereLights.value=K.state.hemi,Dt.sunShadowMatrix.value=K.state.sunShadowMatrix,Dt.sunShadowCascade.value=K.state.sunShadowCascade,Dt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Dt.spotLightMatrix.value=K.state.spotLightMatrix,Dt.spotLightMap.value=K.state.spotLightMap,Dt.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=zh(P.state.lightProbeGridArray),J.currentProgram=ie,J.uniformsList=null,ie}function rp(R,V,nt,J,K){let bt=zt.get(R),It=bt.currentProgram.id+","+J+","+K,Mt=bt.programVariants.get(It);return Mt===void 0?(Mt=Ys(R,V,nt),bt.programVariants.set(It,Mt)):(bt.currentProgram=Mt,bt.uniformsList=null,bt.outputColorSpace=J,bt.toneMapping=K),Mt}function Gh(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=Bs.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Vh(R,V){let nt=zt.get(R);nt.outputColorSpace=V.outputColorSpace,nt.batching=V.batching,nt.batchingColor=V.batchingColor,nt.instancing=V.instancing,nt.instancingColor=V.instancingColor,nt.instancingMorph=V.instancingMorph,nt.skinning=V.skinning,nt.morphTargets=V.morphTargets,nt.morphNormals=V.morphNormals,nt.morphColors=V.morphColors,nt.morphTargetsCount=V.morphTargetsCount,nt.numClippingPlanes=V.numClippingPlanes,nt.numIntersection=V.numClipIntersection,nt.vertexAlphas=V.vertexAlphas,nt.vertexTangents=V.vertexTangents,nt.toneMapping=V.toneMapping}function ap(R,V,nt,J,K){V.isScene!==!0&&(V=Qt),k.resetTextureUnits();let bt=V.fog,It=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?V.environment:null,Mt=ht===null?U.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:re.workingColorSpace,wt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ut=u.get(J.envMap||It,wt),qt=J.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ie=!!nt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Dt=!!nt.morphAttributes.position,se=!!nt.morphAttributes.normal,Pe=!!nt.morphAttributes.color,Me=Wn;J.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Me=U.toneMapping);let ye=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Ve=ye!==void 0?ye.length:0,Nt=zt.get(J),je=P.state.lights;if(gt===!0&&(Rt===!0||R!==tt)){let Ae=R===tt&&J.id===q;N.setState(J,R,Ae)}let pe=!1,Ni=!1;J.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==je.state.version||K.isBatchedMesh&&Nt.batching===!1||!K.isBatchedMesh&&Nt.batching===!0||K.isBatchedMesh&&Nt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Nt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Nt.instancing===!1||!K.isInstancedMesh&&Nt.instancing===!0||K.isSkinnedMesh&&Nt.skinning===!1||!K.isSkinnedMesh&&Nt.skinning===!0||K.isInstancedMesh&&Nt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Nt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Nt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Nt.instancingMorph===!1&&K.morphTexture!==null||Nt.envMap!==Ut||J.fog===!0&&Nt.fog!==bt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==N.numPlanes||Nt.numIntersection!==N.numIntersection)||Nt.vertexAlphas!==qt||Nt.vertexTangents!==ie||Nt.morphTargets!==Dt||Nt.morphNormals!==se||Nt.morphColors!==Pe||Nt.morphTargetsCount!==Ve||Nt.numLightProbeGrids!==zh(P.state.lightProbeGridArray)?pe=!0:(Nt.outputColorSpace!==Mt||Nt.toneMapping!==Me)&&(Ni=!0):(pe=!0,Nt.__version=J.version);let He=Nt.currentProgram;(pe===!0||Ni===!0)&&(He=Ni===!0?rp(J,V,K,Mt,Me):Ys(J,V,K),$&&J.isNodeMaterial&&$.onUpdateProgram(J,He,Nt));let oa=!1,gi=!1,Oi=!1,ue=He.getUniforms(),ke=Nt.uniforms;if(vt.useProgram(He.program)&&(oa=!0,gi=!0,Oi=!0),J.id!==q&&(q=J.id,gi=!0),oa||tt!==R){vt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ue.setValue(H,"projectionMatrix",R.projectionMatrix),ue.setValue(H,"viewMatrix",R.matrixWorldInverse);let Ue=ue.map.cameraPosition;Ue!==void 0&&Ue.setValue(H,$t.setFromMatrixPosition(R.matrixWorld)),_e.logarithmicDepthBuffer&&ue.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ue.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),tt!==R&&(tt=R,gi=!0,Oi=!0)}if(Nt.needsLights&&(je.state.sunShadowMap.length>0&&ue.setValue(H,"sunShadowMap",je.state.sunShadowMap,k),je.state.directionalShadowMap.length>0&&ue.setValue(H,"directionalShadowMap",je.state.directionalShadowMap,k),je.state.spotShadowMap.length>0&&ue.setValue(H,"spotShadowMap",je.state.spotShadowMap,k),je.state.pointShadowMap.length>0&&ue.setValue(H,"pointShadowMap",je.state.pointShadowMap,k)),K.isSkinnedMesh){ue.setOptional(H,K,"bindMatrix"),ue.setOptional(H,K,"bindMatrixInverse");let Ae=K.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ue.setValue(H,"boneTexture",Ae.boneTexture,k))}K.isBatchedMesh&&(ue.setOptional(H,K,"batchingTexture"),ue.setValue(H,"batchingTexture",K._matricesTexture,k),ue.setOptional(H,K,"batchingIdTexture"),ue.setValue(H,"batchingIdTexture",K._indirectTexture,k),ue.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&ue.setValue(H,"batchingColorTexture",K._colorsTexture,k));let wn=nt.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&B.update(K,nt,He),(gi||Nt.receiveShadow!==K.receiveShadow)&&(Nt.receiveShadow=K.receiveShadow,ue.setValue(H,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&V.environment!==null&&(ke.envMapIntensity.value=V.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=Dy()),gi){if(ue.setValue(H,"toneMappingExposure",U.toneMappingExposure),Nt.needsLights&&op(ke,Oi),bt&&J.fog===!0&&z.refreshFogUniforms(ke,bt),z.refreshMaterialUniforms(ke,J,St,Ft,P.state.transmissionRenderTarget[R.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Ae=w,Ue=0;for(let Zn of P.state.lightProbeGridArray)Zn.texture!==null&&(Ae.textures[Ue]=Zn.texture,Ae.min[Ue]=Zn.boundingBox.min,Ae.max[Ue]=Zn.boundingBox.max,Ae.resolution[Ue]=Zn.resolution,Ue++);for(let Zn in Ae)Ae[Zn].length=Ue;ke.probesSH.value=Ae.textures,ke.probesMin.value=Ae.min,ke.probesMax.value=Ae.max,ke.probesResolution.value=Ae.resolution}Bs.upload(H,Gh(Nt),ke,k)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Bs.upload(H,Gh(Nt),ke,k),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ue.setValue(H,"center",K.center),ue.setValue(H,"modelViewMatrix",K.modelViewMatrix),ue.setValue(H,"normalMatrix",K.normalMatrix),ue.setValue(H,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let Ae=J.uniformsGroups;for(let Ue=0,Zn=Ae.length;Ue<Zn;Ue++){let Wh=Ae[Ue];dt.update(Wh,He),dt.bind(Wh,He)}}return He}function op(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function lp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(R,V,nt){let J=zt.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),zt.get(R.texture).__webglTexture=V,zt.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:nt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let nt=zt.get(R);nt.__webglFramebuffer=V,nt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,nt=0){ht=R,j=V,Z=nt;let J=null,K=!1,bt=!1;if(R){let Mt=zt.get(R);if(Mt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(H.FRAMEBUFFER,Mt.__webglFramebuffer),at.copy(R.viewport),yt.copy(R.scissor),Ct=R.scissorTest,vt.viewport(at),vt.scissor(yt),vt.setScissorTest(Ct),q=-1;return}else if(Mt.__webglFramebuffer===void 0)k.setupRenderTarget(R);else if(Mt.__hasExternalTextures)k.rebindTextures(R,zt.get(R.texture).__webglTexture,zt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let qt=R.depthTexture;if(Mt.__boundDepthTexture!==qt){if(qt!==null&&zt.has(qt)&&(R.width!==qt.image.width||R.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(R)}}let wt=R.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(bt=!0);let Ut=zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ut[V])?J=Ut[V][nt]:J=Ut[V],K=!0):R.samples>0&&k.useMultisampledRTT(R)===!1?J=zt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ut)?J=Ut[nt]:J=Ut,at.copy(R.viewport),yt.copy(R.scissor),Ct=R.scissorTest}else at.copy(Gt).multiplyScalar(St).floor(),yt.copy(Ht).multiplyScalar(St).floor(),Ct=Kt;if(nt!==0&&(J=et),vt.bindFramebuffer(H.FRAMEBUFFER,J)&&vt.drawBuffers(R,J),vt.viewport(at),vt.scissor(yt),vt.setScissorTest(Ct),K){let Mt=zt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,Mt.__webglTexture,nt)}else if(bt){let Mt=V;for(let wt=0;wt<R.textures.length;wt++){let Ut=zt.get(R.textures[wt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+wt,Ut.__webglTexture,nt,Mt)}}else if(R!==null&&nt!==0){let Mt=zt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Mt.__webglTexture,nt)}q=-1};function Hh(R){let V=zt.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=_e.textureFormatReadable(R.format),V.__typeReadable=_e.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,nt,J,K,bt,It,Mt=0){if(!(R&&R.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It],Array.isArray(wt)&&(wt=wt[0])),wt){vt.bindFramebuffer(H.FRAMEBUFFER,wt);try{let Ut=R.textures[Mt],qt=Ut.format,ie=Ut.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Mt);let Dt=Hh(Ut);if(Dt.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-J&&nt>=0&&nt<=R.height-K&&H.readPixels(V,nt,J,K,st.convert(qt),st.convert(ie),bt)}finally{let Ut=ht!==null?zt.get(ht).__webglFramebuffer:null;vt.bindFramebuffer(H.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(R,V,nt,J,K,bt,It,Mt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It],Array.isArray(wt)&&(wt=wt[0])),wt)if(V>=0&&V<=R.width-J&&nt>=0&&nt<=R.height-K){vt.bindFramebuffer(H.FRAMEBUFFER,wt);let Ut=R.textures[Mt],qt=Ut.format,ie=Ut.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Mt);let Dt=Hh(Ut);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,se),H.bufferData(H.PIXEL_PACK_BUFFER,bt.byteLength,H.STREAM_READ),H.readPixels(V,nt,J,K,st.convert(qt),st.convert(ie),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Pe=ht!==null?zt.get(ht).__webglFramebuffer:null;vt.bindFramebuffer(H.FRAMEBUFFER,Pe);let Me=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await bd(H,Me,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,se),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,bt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(se),H.deleteSync(Me),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,nt=0){let J=Math.pow(2,-nt),K=Math.floor(R.image.width*J),bt=Math.floor(R.image.height*J),It=V!==null?V.x:0,Mt=V!==null?V.y:0;k.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,nt,0,0,It,Mt,K,bt),vt.unbindTexture()},this.copyTextureToTexture=function(R,V,nt=null,J=null,K=0,bt=0){let It,Mt,wt,Ut,qt,ie,Dt,se,Pe,Me=R.isCompressedTexture?R.mipmaps[bt]:R.image;if(nt!==null)It=nt.max.x-nt.min.x,Mt=nt.max.y-nt.min.y,wt=nt.isBox3?nt.max.z-nt.min.z:1,Ut=nt.min.x,qt=nt.min.y,ie=nt.isBox3?nt.min.z:0;else{let ue=Math.pow(2,-K);It=Math.floor(Me.width*ue),Mt=Math.floor(Me.height*ue),R.isDataArrayTexture?wt=Me.depth:R.isData3DTexture?wt=Math.floor(Me.depth*ue):wt=1,Ut=0,qt=0,ie=0}J!==null?(Dt=J.x,se=J.y,Pe=J.z):(Dt=0,se=0,Pe=0);let ye=st.convert(V.format),Ve=st.convert(V.type),Nt;V.isData3DTexture?(k.setTexture3D(V,0),Nt=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(k.setTexture2DArray(V,0),Nt=H.TEXTURE_2D_ARRAY):(k.setTexture2D(V,0),Nt=H.TEXTURE_2D),vt.activeTexture(H.TEXTURE0),vt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),vt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),vt.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let je=vt.getParameter(H.UNPACK_ROW_LENGTH),pe=vt.getParameter(H.UNPACK_IMAGE_HEIGHT),Ni=vt.getParameter(H.UNPACK_SKIP_PIXELS),He=vt.getParameter(H.UNPACK_SKIP_ROWS),oa=vt.getParameter(H.UNPACK_SKIP_IMAGES);vt.pixelStorei(H.UNPACK_ROW_LENGTH,Me.width),vt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Me.height),vt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ut),vt.pixelStorei(H.UNPACK_SKIP_ROWS,qt),vt.pixelStorei(H.UNPACK_SKIP_IMAGES,ie);let gi=R.isDataArrayTexture||R.isData3DTexture,Oi=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let ue=zt.get(R),ke=zt.get(V),wn=zt.get(ue.__renderTarget),Ae=zt.get(ke.__renderTarget);vt.bindFramebuffer(H.READ_FRAMEBUFFER,wn.__webglFramebuffer),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ue=0;Ue<wt;Ue++)gi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,zt.get(R).__webglTexture,K,ie+Ue),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,zt.get(V).__webglTexture,bt,Pe+Ue)),H.blitFramebuffer(Ut,qt,Ut+It,qt+Mt,Dt,se,Dt+It,se+Mt,H.DEPTH_BUFFER_BIT,H.NEAREST);vt.bindFramebuffer(H.READ_FRAMEBUFFER,null),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||zt.has(R)){let ue=zt.get(R),ke=zt.get(V);vt.bindFramebuffer(H.READ_FRAMEBUFFER,L),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Y);for(let wn=0;wn<wt;wn++)gi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ue.__webglTexture,K,ie+wn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ue.__webglTexture,K),Oi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ke.__webglTexture,bt,Pe+wn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ke.__webglTexture,bt),K!==0?H.blitFramebuffer(Ut,qt,Ut+It,qt+Mt,Dt,se,Dt+It,se+Mt,H.COLOR_BUFFER_BIT,H.NEAREST):Oi?H.copyTexSubImage3D(Nt,bt,Dt,se,Pe+wn,Ut,qt,It,Mt):H.copyTexSubImage2D(Nt,bt,Dt,se,Ut,qt,It,Mt);vt.bindFramebuffer(H.READ_FRAMEBUFFER,null),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Oi?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Nt,bt,Dt,se,Pe,It,Mt,wt,ye,Ve,Me.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Nt,bt,Dt,se,Pe,It,Mt,wt,ye,Me.data):H.texSubImage3D(Nt,bt,Dt,se,Pe,It,Mt,wt,ye,Ve,Me):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,bt,Dt,se,It,Mt,ye,Ve,Me.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,bt,Dt,se,Me.width,Me.height,ye,Me.data):H.texSubImage2D(H.TEXTURE_2D,bt,Dt,se,It,Mt,ye,Ve,Me);vt.pixelStorei(H.UNPACK_ROW_LENGTH,je),vt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,pe),vt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ni),vt.pixelStorei(H.UNPACK_SKIP_ROWS,He),vt.pixelStorei(H.UNPACK_SKIP_IMAGES,oa),bt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Nt),vt.unbindTexture()},this.initRenderTarget=function(R){zt.get(R).__webglFramebuffer===void 0&&k.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?k.setTextureCube(R,0):R.isData3DTexture?k.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?k.setTexture2DArray(R,0):k.setTexture2D(R,0),vt.unbindTexture()},this.resetState=function(){j=0,Z=0,ht=null,vt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var Ny=i=>i.map(t=>{let e=new Ti(t[0].map(n=>new ft(n[0],n[1])));return t.slice(1).forEach(n=>e.holes.push(new ui(n.map(s=>new ft(s[0],s[1]))))),e});function Oy(i){let t=i(0,0,0),e=i(1,0,0),n=i(0,1,0),s=i(0,0,1),r=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],o=[s[0]-t[0],s[1]-t[1],s[2]-t[2]];return Math.sign(r[0]*(a[1]*o[2]-a[2]*o[1])-r[1]*(a[0]*o[2]-a[2]*o[0])+r[2]*(a[0]*o[1]-a[1]*o[0]))}function Mh(i,t,e,n=1){let s=i.attributes.position,r=new Float32Array(s.count*3);for(let o=0;o<s.count;o++){let l=t(...e(s.getX(o),s.getY(o),s.getZ(o)));r[3*o]=l[0],r[3*o+1]=l[1],r[3*o+2]=l[2]}if(Oy(t)*n<0)for(let o=0;o<r.length;o+=9)for(let l=0;l<3;l++){let c=r[o+3+l];r[o+3+l]=r[o+6+l],r[o+6+l]=c}let a=new rn;return a.setAttribute("position",new En(r,3)),a.computeVertexNormals(),i.dispose(),a}function Sh(i,t,{ingleteIni:e=!0,ingleteFin:n=!0},s){let r=new $i(Ny(i),{depth:1,bevelEnabled:!1,steps:1,curveSegments:6});return Mh(r,s,(a,o,l)=>[a,o,l<.5?e?-o:0:t+(n?o:0)])}function ff(i,t,e){let n=i.ranura;return n.cara==="exterior"?[i.P-e,n.centro+t]:[n.centro+t,i.S-e]}function bh(i,t,e,n,s,r,a=!0){let o=i.ranura.cara==="exterior"?-1:1,l=t.llaveAncho/2,c=t.llave,d=t.taladro/2,p=t.casquillo/2,f=a?Math.max(t.colaFondo||t.llaveAncho,t.llaveAncho)/2:l,m=new Ti([new ft(-l,0),new ft(l,0),new ft(l,e),new ft(-l,e)]);for(let g of n){let M=new ui;M.absarc(0,g,d,0,Math.PI*2,!0),m.holes.push(M)}let _=(g,M)=>Math.abs(Math.abs(g)-l)<1e-6?Math.sign(g)*(l+(f-l)*M/c):g,b=[Mh(new $i(m,{depth:c,bevelEnabled:!1,curveSegments:20}),r,(g,M,S)=>{let[w,C]=ff(i,_(g,S),S);return[w,C,s&&M<1e-6?-C:M]},o)],x=i.ranura.lig-t.precompresion;if(x>.5)for(let g of n){let M=new Ti;M.absarc(0,g,p,0,Math.PI*2,!1);let S=new ui;S.absarc(0,g,d,0,Math.PI*2,!0),M.holes.push(S),b.push(Mh(new $i(M,{depth:x+.2,bevelEnabled:!1,curveSegments:20}),r,(w,C,P)=>{let[y,T]=ff(i,w,c-.2+P);return[y,T,C]},o))}return b}function Eh(i,t,e){let n=t.brazo,s=[n-Math.max(12,t.casquillo)];return[...bh(i,t,n,s,!0,e.a,!0),...bh(i,t,n,s,!0,e.b,!1)]}function Th(i,t,e){return bh(i,t,t.ancho,[t.ancho/2],!1,e)}var pf={a:(i,t,e)=>[e,t,i],b:(i,t,e)=>[-t,-e,i]};function Kr(i,t=i.ac||Ui){let e=i.ranura.centro-Math.max(t.colaFondo||t.llaveAncho,t.llaveAncho)/2,n=i.ranura.cara==="exterior"?([s,r,a])=>[s,r,i.P-a]:([s,r,a])=>[s,r,a-e];return Eh(i,t,{a:(s,r,a)=>n(pf.a(s,r,a)),b:(s,r,a)=>n(pf.b(s,r,a))})}var Uy=i=>i.ranura.cara==="exterior"?([t,e,n])=>[t,e,i.P-n]:([t,e,n])=>[t,n,i.S-e];function Qr(i,t=i.ac||Ui){let e=Uy(i);return Th(i,t,(n,s,r)=>e([r,s,n]))}function mf(i){let t=0;for(let e of i){let n=e.attributes.position.array;for(let s=0;s<n.length;s+=9)t+=(n[s]*(n[s+4]*n[s+8]-n[s+5]*n[s+7])-n[s+1]*(n[s+3]*n[s+8]-n[s+5]*n[s+6])+n[s+2]*(n[s+3]*n[s+7]-n[s+4]*n[s+6]))/6}return t}function Fy(i){let t=[1/0,1/0,1/0],e=[-1/0,-1/0,-1/0];for(let n of i){let s=n.attributes.position.array;for(let r=0;r<s.length;r++)t[r%3]=Math.min(t[r%3],s[r]),e[r%3]=Math.max(e[r%3],s[r])}return{min:t,max:e}}function gf(i,t="AISLANTECH"){let e=Fy(i),n=[-e.min[0],-e.min[1],-e.min[2]],s=i.reduce((l,c)=>l+c.attributes.position.count/3,0),r=new ArrayBuffer(84+50*s),a=new DataView(r);for(let l=0;l<Math.min(80,t.length);l++)a.setUint8(l,t.charCodeAt(l)&127);a.setUint32(80,s,!0);let o=84;for(let l of i){let c=l.attributes.position.array;for(let d=0;d<c.length;d+=9){let p=[0,3,6].map(M=>[c[d+M]+n[0],c[d+M+1]+n[1],c[d+M+2]+n[2]]),f=[p[1][0]-p[0][0],p[1][1]-p[0][1],p[1][2]-p[0][2]],m=[p[2][0]-p[0][0],p[2][1]-p[0][1],p[2][2]-p[0][2]],_=f[1]*m[2]-f[2]*m[1],b=f[2]*m[0]-f[0]*m[2],x=f[0]*m[1]-f[1]*m[0],g=Math.hypot(_,b,x)||1;a.setFloat32(o,_/g,!0),a.setFloat32(o+4,b/g,!0),a.setFloat32(o+8,x/g,!0),o+=12;for(let M of p)a.setFloat32(o,M[0],!0),a.setFloat32(o+4,M[1],!0),a.setFloat32(o+8,M[2],!0),o+=12;a.setUint16(o,0,!0),o+=2}}return new Uint8Array(r)}var xf={type:"change"},wh={type:"start"},yf={type:"end"},El=new Si,_f=new pn,By=Math.cos(70*th.DEG2RAD),Oe=new W,on=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ah=1e-6,Tl=class extends kr{constructor(t,e=null){super(t,e),this.state=me.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ci.ROTATE,MIDDLE:Ci.DOLLY,RIGHT:Ci.PAN},this.touches={ONE:Pi.ROTATE,TWO:Pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new mn,this._lastTargetPosition=new W,this._quat=new mn().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ds,this._sphericalDelta=new Ds,this._scale=1,this._panOffset=new W,this._rotateStart=new ft,this._rotateEnd=new ft,this._rotateDelta=new ft,this._panStart=new ft,this._panEnd=new ft,this._panDelta=new ft,this._dollyStart=new ft,this._dollyEnd=new ft,this._dollyDelta=new ft,this._dollyDirection=new W,this._mouse=new ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zy.bind(this),this._onPointerDown=ky.bind(this),this._onPointerUp=Gy.bind(this),this._onContextMenu=Yy.bind(this),this._onMouseWheel=Wy.bind(this),this._onKeyDown=$y.bind(this),this._onTouchStart=Xy.bind(this),this._onTouchMove=qy.bind(this),this._onMouseDown=Vy.bind(this),this._onMouseMove=Hy.bind(this),this._interceptControlDown=jy.bind(this),this._interceptControlUp=Zy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=me.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xf),this.update(),this.state=me.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Oe.copy(e).sub(this.target),Oe.applyQuaternion(this._quat),this._spherical.setFromVector3(Oe),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=on:n>Math.PI&&(n-=on),s<-Math.PI?s+=on:s>Math.PI&&(s-=on),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Oe.setFromSpherical(this._spherical),Oe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Oe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Oe.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new W(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new W(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Oe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(El.origin.copy(this.object.position),El.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(El.direction))<By?this.object.lookAt(this.target):(_f.setFromNormalAndCoplanarPoint(this.object.up,this.target),El.intersectPlane(_f,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ah||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ah||this._lastTargetPosition.distanceToSquared(this.target)>Ah?(this.dispatchEvent(xf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?on/60*this.autoRotateSpeed*t:on/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Oe.setFromMatrixColumn(e,0),Oe.multiplyScalar(-t),this._panOffset.add(Oe)}_panUp(t,e){this.screenSpacePanning===!0?Oe.setFromMatrixColumn(e,1):(Oe.setFromMatrixColumn(e,0),Oe.crossVectors(this.object.up,Oe)),Oe.multiplyScalar(t),this._panOffset.add(Oe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Oe.copy(s).sub(this.target);let r=Oe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(on*this._rotateDelta.x/e.clientHeight),this._rotateUp(on*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(on*this._rotateDelta.x/e.clientHeight),this._rotateUp(on*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ky(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function zy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Gy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yf),this.state=me.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Vy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ci.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=me.DOLLY;break;case Ci.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}break;case Ci.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(wh)}function Hy(i){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Wy(i){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(i.preventDefault(),this.dispatchEvent(wh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(yf))}function $y(i){this.enabled!==!1&&this._handleKeyDown(i)}function Xy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Pi.ROTATE:if(this.enableRotate===!1){this.state=me.NONE;break}this._handleTouchStartRotate(i),this.state=me.TOUCH_ROTATE;break;case Pi.PAN:if(this.enablePan===!1){this.state=me.NONE;break}this._handleTouchStartPan(i),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case Pi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=me.TOUCH_DOLLY_PAN;break;case Pi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(wh)}function qy(i){switch(this._trackPointer(i),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=me.NONE}}function Yy(i){this.enabled!==!1&&i.preventDefault()}function jy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Jy={ACERO:{color:9279910,roughness:.4,metalness:.55},EPS:{color:15001578,roughness:.95,metalness:0},EPS_G:{color:7041143,roughness:.95,metalness:0},ACC:{color:13208149,roughness:.55,metalness:0},MURO:{color:11902854,roughness:1,metalness:0,transparent:!0,opacity:.18,depthWrite:!1},PYL:{color:15854816,roughness:1,metalness:0,transparent:!0,opacity:.55,depthWrite:!1}};function Ky(i,t,e,n=4,s="funda"){let r=(l,c,d,p,f,m,_=!0,b=!0)=>({id:l,nombre:c,L:m,ini:_,fin:b,map:(x,g,M)=>[d[0]+M*p[0]+g*f[0],d[1]+M*p[1]+g*f[1],x]}),a=Number(n)===3,o=a?[r("jambaIzq","Jamba izquierda",[e,0],[0,1],[-1,0],t-e,!1,!0),r("dintel","Dintel",[e,t-e],[1,0],[0,1],i-2*e),r("jambaDer","Jamba derecha",[i-e,t-e],[0,-1],[1,0],t-e,!0,!1)]:[r("jambaIzq","Jamba izquierda",[e,e],[0,1],[-1,0],t-2*e),r("dintel","Dintel",[e,t-e],[1,0],[0,1],i-2*e),r("jambaDer","Jamba derecha",[i-e,t-e],[0,-1],[1,0],t-2*e),r("alfeizar","Alf\xE9izar",[i-e,e],[-1,0],[0,-1],i-2*e)];for(let l of o)l.funda={L:l.L,ini:l.ini,fin:l.fin,map:l.map};if(s==="cajon"){let l=o[0],c=o[2],d=o[1];d.funda=null,l.funda={L:l.L+e,ini:l.ini,fin:!1,map:l.map};let p=a?0:e;c.funda={L:t-p,ini:!1,fin:c.fin,map:(f,m,_)=>[i-e+m,t-_,f]}}return o}var Al=class{constructor(t,e){this.el=t,this.tip=e,this.renderer=new Ml({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setClearColor(16251130),t.appendChild(this.renderer.domElement),this.scene=new gr,this.camera=new Je(32,1,1,1e5),this.controls=new Tl(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.scene.add(new Nr(16777215,9080726,1.6));let n=new Is(16777215,1.5);n.position.set(-1500,2500,-1800),this.scene.add(n);let s=new Is(16777215,.6);s.position.set(1500,800,2e3),this.scene.add(s),this.grupo=new si,this.scene.add(this.grupo),this.mats=Object.fromEntries(Object.entries(Jy).map(([a,o])=>[a,new Ir({...o,side:An,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})])),this.matArista=new Hi({color:4079166,transparent:!0,opacity:.35}),this.ray=new Fr,this.ptr=new ft,this.renderer.domElement.addEventListener("pointermove",a=>this.hover(a)),this.renderer.domElement.addEventListener("pointerleave",()=>{this.tip&&(this.tip.style.display="none")}),new ResizeObserver(()=>this.redimensionar()).observe(t),this.redimensionar();let r=()=>{this.controls.update(),this.renderer.render(this.scene,this.camera),requestAnimationFrame(r)};r()}redimensionar(){let t=this.el.clientWidth,e=this.el.clientHeight||400;this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}limpiar(){this.grupo.traverse(t=>{t.geometry&&t.geometry.dispose()}),this.grupo.clear()}malla(t,e,n,s=!1){let r=new Tn(t,this.mats[e]);if(r.userData.info=n,this.grupo.add(r),s){let a=new Rs(new br(t,30),this.matArista);a.raycast=()=>{},this.grupo.add(a)}return r}construir(t,e,{vista:n="esquina",ac:s,muro:r,verMuro:a=!0,transparente:o=!1,grafitado:l=!0,accesorios:c=!0,reencuadrar:d=!1}){this.limpiar();let p=t.perfil,f=t.H,m=l?"EPS_G":"EPS";this.mats.EPS.transparent=this.mats.EPS_G.transparent=o,this.mats.EPS.opacity=this.mats.EPS_G.opacity=o?.45:1,this.mats.EPS.depthWrite=this.mats.EPS_G.depthWrite=!o;let _=(e.relleno===!1?zn(t.funda):t.funda).map(C=>C.map(P=>P.slice(0,-1))),b=[[p.exterior,...p.huecos]];if(n==="escuadra"||n==="fijacion"){let C=n==="escuadra"?Kr(t,s):Qr(t,s);for(let U of C)this.malla(U,"ACC",n==="escuadra"?"Escuadra \xB7 orientaci\xF3n de impresi\xF3n":"Fijaci\xF3n lateral \xB7 orientaci\xF3n de impresi\xF3n",!0);let P=new Dn().setFromObject(this.grupo),y=P.getCenter(new W),T=P.getSize(new W),X=new Br(Math.ceil(Math.max(T.x,T.y)*1.6/10)*10,Math.ceil(Math.max(T.x,T.y)*1.6/10),10066329,14540253);X.rotation.x=Math.PI/2,X.position.set(y.x,y.y,-.05),this.grupo.add(X),this.camera.up.set(0,0,1),this.vista=n,(d||this.vistaPrev!==n)&&this.encuadrar(new W(.9,-1.2,.9)),this.vistaPrev=n;return}this.camera.up.set(0,1,0);let x=e.ancho,g=e.alto,M=Ky(x,g,f,e.lados,e.remate),S=Math.max(220,t.S*4),w=(C,P)=>{if(n!=="esquina")return P;if(C.id==="jambaIzq"){let y=Math.max(0,C.L-S);return{L:P.L-y,ini:!1,fin:P.fin,map:(T,X,U)=>P.map(T,X,U+y),w0:y}}return C.id==="dintel"?{...P,L:Math.min(P.L,S),fin:!1}:null};for(let C of M){let P=w(C,C),y=C.funda&&w(C,C.funda);P&&this.malla(Sh(b,P.L,{ingleteIni:P.ini,ingleteFin:P.fin},P.map),"ACERO",`Premarco \xB7 ${C.nombre}`),y&&this.malla(Sh(_,y.L,{ingleteIni:y.ini,ingleteFin:y.fin},y.map),m,`Funda de EPS \xB7 ${C.nombre} \xB7 ${Math.round(C.funda.L+(C.funda.ini?t.S:0)+(C.funda.fin?t.S:0))} mm (arista de obra)`,!o)}if(c&&t.ranura){for(let C=0;C<M.length;C++){let P=M[C].funda,y=M[(C+1)%M.length].funda;if(!(!P||!y||!P.fin||!y.ini)&&!(n==="esquina"&&!(M[C].id==="jambaIzq"&&M[(C+1)%M.length].id==="dintel")))for(let T of Eh(t,s,{a:y.map,b:(X,U,D)=>P.map(X,U,P.L-D)}))this.malla(T,"ACC","Escuadra impresa en 3D",!0)}for(let C of M){let P=C.funda;if(!P||n==="esquina"&&C.id!=="jambaIzq"&&C.id!=="dintel")continue;let y=P.L+(P.ini?f:0)+(P.fin?f:0),T=da(y,s),X=P.ini?-f:0,U=T===1?[y/2]:Array.from({length:T},(D,$)=>s.aExtremo+$*(y-2*s.aExtremo)/(T-1));for(let D of U){let $=X+D-s.ancho/2;if(!(n==="esquina"&&!(C.id==="dintel"?$<Math.min(P.L,S)-s.ancho:$>P.L-S)))for(let et of Th(t,s,(L,Y,j)=>P.map(L,Y,j+$)))this.malla(et,"ACC","Fijaci\xF3n lateral impresa en 3D",!0)}}}if(a&&r){let C=t.e,P=r.retranqueo||0,y=r.espesor,T=250,X=-C,U=x+C,D=Number(e.lados)===3?0:-C,$=g+C,et=(Number(r.pylCapas)||0)*(Number(r.pylEspesor)||0),L=(j,Z,ht,q,tt)=>{let at=new hi(ht-j,q-Z,y);if(at.translate((j+ht)/2,(Z+q)/2,y/2-P),this.malla(at,"MURO",tt),et>0){let yt=new hi(ht-j,q-Z,et);yt.translate((j+ht)/2,(Z+q)/2,-P-et/2),this.malla(yt,"PYL",`Placa de yeso ${r.pylCapas} \xD7 ${r.pylEspesor} mm`)}},Y=n==="esquina"?[X-T,Math.max(D,$-S-60),Math.min(U,X+S+60),$+T]:[X-T,D-T,U+T,$+T];L(Y[0],$,Y[2],Y[3],`Muro de referencia \xB7 ${y} mm (solo visual)`),L(Y[0],Y[1],X,$,`Muro de referencia \xB7 ${y} mm (solo visual)`),n!=="esquina"&&(L(U,Y[1],Y[2],$,"Muro de referencia"),Number(e.lados)!==3&&L(X,Y[1],U,D,"Muro de referencia"))}(d||this.vistaPrev!==n)&&this.encuadrar(n==="esquina"?new W(.55,-.35,1):new W(.35,-.25,1)),this.vistaPrev=n}encuadrar(t){this.dir=t||this.dir||new W(.55,-.35,1);let e=new Dn;if(this.grupo.children.forEach(a=>{!a.isGridHelper&&a.material!==this.mats.MURO&&e.expandByObject(a)}),e.isEmpty())return;let n=e.getCenter(new W),r=e.getSize(new W).length()/2/Math.sin(this.camera.fov*Math.PI/360)*1.05;this.camera.position.copy(n).add(this.dir.clone().normalize().multiplyScalar(r)),this.camera.near=Math.max(.1,r/100),this.camera.far=r*50,this.camera.updateProjectionMatrix(),this.controls.target.copy(n),this.controls.update()}hover(t){if(!this.tip)return;let e=this.renderer.domElement.getBoundingClientRect();this.ptr.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.ray.setFromCamera(this.ptr,this.camera);let n=this.ray.intersectObjects(this.grupo.children.filter(s=>s.isMesh),!1)[0];if(!n||!n.object.userData.info){this.tip.style.display="none";return}this.tip.textContent=n.object.userData.info,this.tip.style.display="block",this.tip.style.left=t.clientX+14+"px",this.tip.style.top=t.clientY+12+"px"}};var Rh=`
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

`;var l1=Math.PI/180;function Mf(i,{res:t=600,ti:e=20,te:n=0,mallado:s=!0}={}){let r=Object.keys(i.materiales),a=1/0,o=-1/0,l=1/0,c=-1/0;i.polys.forEach(f=>f.pts.forEach(m=>{a=Math.min(a,m.x),o=Math.max(o,m.x),l=Math.min(l,m.y),c=Math.max(c,m.y)}));let d=(o-a)*.05,p=(c-l)*.05;return{polygons:i.polys.map(f=>({pts:f.pts,matIdx:r.indexOf(f.comp)})),materials:r.map(f=>({k:i.materiales[f].k,kind:i.materiales[f].kind})),boundaryEdges:i.bordes,bounds:{minX:a-d,maxX:o+d,minY:l-p,maxY:c+p},res:Math.round(t*(i.escalaMalla||1)),te:n,ti:e,emiss:.9,flowDir:"h",dTcav:10,lp:i.lp/1e3,meshCheck:s,RsU:{vent:.13},RsF:{vent:.13}}}var Ch=null;function tv(){return Ch||(Ch=URL.createObjectURL(new Blob([Rh+`
self.onmessage = function (e) { const m = e.data; try {
  if (m.modo === 'analizar') { const r = AT_analyze(m.params, pr => self.postMessage({ tipo: 'progreso', valor: pr }));
    self.postMessage({ tipo: 'ok', id: m.id, r }, [r.T.buffer, r.TF.buffer, r.kGrid.buffer]); }
  else if (m.modo === 'verificar') { self.postMessage({ tipo: 'ok', id: m.id, r: AT_runVerification() }); }
} catch (err) { self.postMessage({ tipo: 'error', id: m.id, mensaje: (err && err.message) || String(err) }); } };`],{type:"application/javascript"}))),new Worker(Ch)}var vf=Promise.resolve();function Ph(i,t){let e=()=>new Promise((s,r)=>{let a=tv();a.onmessage=o=>{let l=o.data;if(l.tipo==="progreso"){t&&t(l.valor);return}a.terminate(),l.tipo==="ok"?s(l.r):r(new Error(l.mensaje))},a.onerror=o=>{a.terminate(),r(new Error(o.message||"Error en el c\xE1lculo"))},a.postMessage({modo:"analizar",params:i,id:1})}),n=vf.then(e,e);return vf=n.catch(()=>{}),n}var ta=(Rh.match(/AT_VERSION\s*=\s*'([^']+)'/)||[])[1]||"?";function bf(i,{ti:t,te:e,fRsiMin:n=.7}){return{U:i.U,L2D:i.L2D,fRsi:i.fRsi,tsiMin:i.tsiMin,tsiMinX:i.tsiMinX,tsiMinY:i.tsiMinY,ti:t,te:e,fRsiMin:n,cumpleFRsi:i.fRsi>=n-1e-12,convergido:i.conv.U.ok&&i.conv.F.ok,malla:i.mesh?i.mesh.change:null,res:i.grid?Math.round(Math.max(i.grid.nx,i.grid.ny)):null,version:i.version,fecha:new Date().toISOString()}}var ev=[["\u2014 Sin asignar \u2014",0,"#e0e0e0","unassigned"],["Cavidad aire NO ventilada (\u03BBeq ISO 10077-2)",0,"#ecf0f1","cav_unvent"],["Cavidad aire ligeramente ventilada (2\xB7\u03BBeq)",0,"#d5dbdb","cav_slight"],["Cavidad aire BIEN ventilada (= exterior)",0,"#b3e5fc","cav_vent"],["Aluminio",160,"#95a5a6","solid"],["Acero (Carbono)",50,"#546e7a","solid"],["Acero Inoxidable",17,"#b0bec5","solid"],["Poliamida 25% FV",.3,"#d35400","solid"],["PVC R\xEDgido",.17,"#9b59b6","solid"],["EPDM / Juntas",.25,"#2c3e50","solid"],["Silicona",.35,"#00bcd4","solid"],["Madera Blanda",.13,"#d3a36a","solid"],["Madera Dura",.18,"#8d6e63","solid"],["Tablero OSB",.13,"#c9a227","solid"],["Vidrio S\xF3dico",1,"#81d4fa","solid"],["Ladrillo Macizo (CTE)",.87,"#d84315","solid"],["Aislante XPS (CTE)",.034,"#f1c40f","solid"],["Aislante EPS (CTE)",.039,"#ffee58","solid"],["Poliuretano PUR (CTE)",.028,"#f39c12","solid"],["Lana Mineral MW (CTE)",.035,"#a1887f","solid"]].map(([i,t,e,n])=>({name:i,k:t,color:e,kind:n}));function Sf(i){let t=ev.map(s=>({...s})),e=(s,r,a,o)=>{let l=t.findIndex(c=>c.kind===a&&(a!=="solid"||Math.abs(c.k-r)<1e-9&&c.name===s));return l<0&&(t.push({name:s,k:r,color:o,kind:a}),l=t.length-1),l},n=i.map(({nombre:s,modelo:r,ti:a=20,te:o=0})=>{let l={};for(let[x,g]of Object.entries(r.materiales))l[x]=g.kind==="solid"?e(`${g.nombre} (\u03BB ${g.k})`,g.k,"solid",g.color):e(null,0,g.kind);let c=r.polys.map(x=>{let g=0;return x.pts.forEach((M,S)=>{let w=x.pts[(S+1)%x.pts.length];g+=M.x*w.y-w.x*M.y}),{pts:x.pts,signedArea:g/2,area:Math.abs(g/2),matIdx:l[x.comp]}}),d=r.bordes.map(x=>({p1:x.p1,p2:x.p2,type:x.type})),p=d.map(()=>[]);for(let x=0;x<d.length;x++)for(let g=x+1;g<d.length;g++){let M=d[x],S=d[g],w=(C,P)=>Math.hypot(C.x-P.x,C.y-P.y);Math.min(w(M.p1,S.p1),w(M.p1,S.p2),w(M.p2,S.p1),w(M.p2,S.p2))<.2&&(p[x].push(g),p[g].push(x))}let f=1/0,m=-1/0,_=1/0,b=-1/0;return c.forEach(x=>x.pts.forEach(g=>{f=Math.min(f,g.x),m=Math.max(m,g.x),_=Math.min(_,g.y),b=Math.max(b,g.y)})),{name:s,polygons:c,boundaryEdges:d,boundaryAdj:p,minX:f,maxX:m,minY:_,maxY:b,cropRect:null,calcBounds:null,zoomLevel:1,offsetX:0,offsetY:0,baseScale:1,T:null,kGrid:null,TF:null,showThermalMap:!1,showIsotherms:!1,lastU:0,lastFlux:0,lastL2D:0,lastFRsi:0,lastTsiMin:0,lastTsiMinX:null,lastTsiMinY:null,lastAlgo:"FDM \xB7 gradiente conjugado (v2)",results:null,settings:{tol:.1,Lp:r.lp,tExt:o,tInt:a,res:Math.round(600*(r.escalaMalla||1)),emiss:.9,flowDir:"h",dTcav:10,rsVent:.13,fRsiMin:.7,meshCheck:!0,psi:[]}}});return{format:"aislantherm",version:ta,origen:"Presupuestador caj\xF3n t\xFAnel \xB7 AISLANTECH",materials:t,workspaces:n}}var nv=50,Ih=300,iv=.13,sv=.04,wl=i=>(i[0][0]===i[i.length-1][0]&&i[0][1]===i[i.length-1][1]?i.slice(0,-1):i).map(([t,e])=>({x:t,y:e})),Ef=(i,t,e,n)=>[{x:i,y:t},{x:e,y:t},{x:e,y:n},{x:i,y:n}],Ki=(i,t,e,n,s)=>({p1:{x:i,y:t},p2:{x:e,y:n},type:s}),Tf=.25,Af=i=>(Number(i.pylCapas)||0)*(Number(i.pylEspesor)||0);function wf(i,t,{mat:e,muro:n,conFunda:s=!0,lambdaAcero:r=nv}){let{D:a,H:o}=i,l=t.e,c=s?t.P:a,d=s?o+l:o,p=o+l+Ih,f=Number(n.retranqueo)||0,m=n.espesor,_=Af(n),b=-f,x=b-_,g=m-f,M=[];if(M.push({pts:Ef(b,d,g,p),comp:"muro",nombre:n.nombre||"Muro"}),_>0&&M.push({pts:Ef(x,d,b,p),comp:"pyl",nombre:`Placa de yeso ${n.pylCapas} \xD7 ${String(n.pylEspesor).replace(".",",")} mm`}),s){let P=ua(i,t),y=t.relleno===!1?zn(P.funda):P.funda;for(let T of y)M.push({pts:wl(T[0]),comp:"eps",nombre:"Funda de EPS"});for(let T of P.holguraZona)M.push({pts:wl(T[0]),comp:"holgura",nombre:"Holgura de montaje"})}M.push({pts:wl(i.exterior),comp:"acero",nombre:"Premarco de acero"}),i.huecos.forEach(P=>M.push({pts:wl(P),comp:"tubo",nombre:"C\xE1mara del tubo"}));let S=(P,y,T,X)=>Math.abs(y-P)>1e-9?[Ki(Math.min(P,y),T,Math.max(P,y),T,X)]:[],w=[Ki(0,0,c,0,3),Ki(0,0,0,d,2),...S(x,0,d,2),Ki(x,d,x,p,2),Ki(c,0,c,d,1),...S(c,g,d,1),Ki(g,d,g,p,1),Ki(x,p,g,p,3)],C={eps:{nombre:e.nombre,k:e.lambda,kind:"solid",color:"#e4e7ea"},acero:{nombre:"Acero (premarco)",k:r,kind:"solid",color:"#546e7a"},tubo:{nombre:"C\xE1mara del tubo \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#ecf0f1"},holgura:{nombre:"Holgura de montaje \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#f5f5f5"},muro:{nombre:`${n.nombre||"Muro"} (\u03BB equivalente)`,k:n.lambda,kind:"solid",color:"#c8b49c"},pyl:{nombre:"Placa de yeso laminado",k:Tf,kind:"solid",color:"#f3efe6"}};return s||(delete C.eps,delete C.holgura),s&&!M.some(P=>P.comp==="holgura")&&delete C.holgura,i.huecos.length||delete C.tubo,_>0||delete C.pyl,{polys:M,materiales:C,bordes:w,lp:p,lRef:p,conFunda:s,muro:{...n,Vc:p},escalaMalla:1}}var zs=i=>1/(iv+i.espesor/1e3/i.lambda+Af(i)/1e3/Tf+sv);function Rf(i,{res:t=450,ti:e=20,te:n=0}={}){let s=Mf(i,{res:t,ti:e,te:n,mallado:!1});return s.psiRefs=[{U:zs(i.muro),l_mm:i.lRef}],s}function Cf(i,{ti:t,te:e,fRsiMin:n=.7},s){let r=bf(i,{ti:t,te:e,fRsiMin:n}),a=zs(s.muro);return{...r,U:void 0,Umuro:a,psi:Number.isFinite(i.psi)?i.psi:i.L2D-a*s.lRef/1e3,lRef:s.lRef,conFunda:s.conFunda}}function Pf(i){let t=Sf(i);return t.origen="Presupuestador funda de premarco \xB7 AISLANTECH",t}function Lh(i,t,e,{ti:n,te:s},r=45){let a=i.getContext("2d"),o=i.width,l=i.height,c=e.polys.filter(L=>L.comp!=="muro"&&L.comp!=="pyl"),d=1/0,p=-1/0,f=1/0,m=-1/0;c.forEach(L=>L.pts.forEach(Y=>{d=Math.min(d,Y.x),p=Math.max(p,Y.x),f=Math.min(f,Y.y),m=Math.max(m,Y.y)})),d=Math.min(d,-(e.muro.retranqueo||0))-r*.4,p+=r,f-=8,m+=r;let _=Math.min((o-40)/(p-d),(l-90)/(m-f)),b=(o-(p-d)*_)/2-d*_,x=40+(m-f)*_+f*_,g=L=>b+L*_,M=L=>x-L*_;a.fillStyle="#fff",a.fillRect(0,0,o,l),a.save(),a.beginPath(),a.rect(g(d),M(m),(p-d)*_,(m-f)*_),a.clip();let S=t.grid,w=t.TF,C=t.kGrid,P=S.h*_,y=Math.max(0,Math.floor((d-S.x0)/S.h)),T=Math.min(S.nx-1,Math.ceil((p-S.x0)/S.h)),X=Math.max(0,Math.floor((f-S.y0)/S.h)),U=Math.min(S.ny-1,Math.ceil((m-S.y0)/S.h));for(let L=X;L<=U;L++)for(let Y=y;Y<=T;Y++){let j=L*S.nx+Y;if(!(C[j]>0))continue;let Z=Math.max(0,Math.min(1,(w[j]-s)/(n-s)));a.fillStyle=`hsl(${(1-Z)*240},75%,50%)`,a.fillRect(g(S.x0+Y*S.h),M(S.y0+(L+1)*S.h),P+.6,P+.6)}a.fillStyle="rgba(160,0,0,0.95)";for(let L=X;L<=U;L++)for(let Y=y;Y<=T;Y++){let j=L*S.nx+Y;C[j]>0&&(Y<S.nx-1&&C[j+1]>0&&(w[j]-13)*(w[j+1]-13)<0&&a.fillRect(g(S.x0+(Y+1)*S.h)-1,M(S.y0+(L+.5)*S.h)-1,2,2),L<S.ny-1&&C[j+S.nx]>0&&(w[j]-13)*(w[j+S.nx]-13)<0&&a.fillRect(g(S.x0+(Y+.5)*S.h)-1,M(S.y0+(L+1)*S.h)-1,2,2))}for(let L of e.polys)a.beginPath(),L.pts.forEach((Y,j)=>j?a.lineTo(g(Y.x),M(Y.y)):a.moveTo(g(Y.x),M(Y.y))),a.closePath(),a.strokeStyle=L.comp==="acero"?"rgba(0,0,0,0.85)":"rgba(0,0,0,0.45)",a.lineWidth=L.comp==="acero"?1.2:.8,a.stroke();a.lineWidth=4;for(let L of e.bordes)a.strokeStyle=L.type===2?"#d32f2f":L.type===1?"#1976d2":"#9e9e9e",a.setLineDash(L.type===3?[6,4]:[]),a.beginPath(),a.moveTo(g(L.p1.x),M(L.p1.y)),a.lineTo(g(L.p2.x),M(L.p2.y)),a.stroke();if(a.setLineDash([]),a.restore(),a.font="bold 13px Montserrat, sans-serif",a.fillStyle="#d32f2f",a.textAlign="left",a.fillText("INTERIOR",g(d)+2,26),a.fillStyle="#1976d2",a.textAlign="right",a.fillText("EXTERIOR",g(p)-2,26),a.fillStyle="#666",a.textAlign="center",a.font="11px Open Sans, sans-serif",a.fillText(e.conFunda?"CON FUNDA":"SIN FUNDA",o/2,26),a.fillText("carpinter\xEDa (adiab\xE1tico)",g(Math.min(20,(p+d)/2)),Math.min(l-34,M(f)+14)),a.textAlign="left",t.tsiMinX!==null&&t.tsiMinX!==void 0){let L=g(t.tsiMinX),Y=M(t.tsiMinY);a.beginPath(),a.arc(L,Y,8,0,7),a.strokeStyle="#fff",a.lineWidth=4,a.stroke(),a.strokeStyle="#d32f2f",a.lineWidth=2,a.stroke();let j=`\u03B8si,min ${t.tsiMin.toFixed(1).replace(".",",")} \xB0C`;a.font="bold 12px Montserrat, sans-serif";let Z=a.measureText(j).width,ht=Math.min(L+12,o-Z-12);a.fillStyle="rgba(255,255,255,.9)",a.fillRect(ht-4,Y+10,Z+8,17),a.fillStyle="#d32f2f",a.fillText(j,ht,Y+23)}let D=l-16,$=30,et=o-60;for(let L=0;L<et;L++)a.fillStyle=`hsl(${(1-L/et)*240},75%,50%)`,a.fillRect($+L,D,1,8);a.fillStyle="#555",a.font="11px Open Sans, sans-serif",a.fillText(`${s} \xB0C`,$,D-4),a.textAlign="right",a.fillText(`${n} \xB0C`,$+et,D-4),a.textAlign="center",a.fillText("campo de temperaturas (Rsi 0,25) \xB7 rojo: isoterma 13 \xB0C \xB7 vista parcial del muro",o/2,D-4),a.textAlign="left"}var le=window.AISLANTECH_TARIFAS;if(!le)throw new Error("Falta config/tarifas.js");var qe=Object.assign({ti:20,te:0,fRsiMin:.7,resolucion:450},le.termico||{}),Qi={...Ui,...le.accesorios||{}},Vs=null,Dh=!1,qn={...Ol,...le.limites||{}},Rl=le.muros&&le.muros.length?le.muros:[{id:"eq015",nombre:"Muro con aislamiento (\u03BBeq 0,15)",espesor:250,lambda:.15}],rt=i=>document.getElementById(i),tn=i=>i.toLocaleString("es-ES",{style:"currency",currency:le.moneda||"EUR"}),Lt=(i,t=0)=>i.toLocaleString("es-ES",{minimumFractionDigits:t,maximumFractionDigits:t}),Ee=(i,t)=>i==null||!isFinite(i)?"\u2014":Lt(i,t),fe=i=>String(i??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Df=new URLSearchParams(location.search).get("modo")==="interno",Nf="aislantech.presupuestador.premarco.v1",Of="aislantech.presupuestador.premarco.perfiles",Oh="aislantech.presupuestador.premarco.muro",rv="aislantech.aislantherm.importar",av="../Aislantherm%20v2.html?importar=presupuestador",Uf=()=>new Date().toLocaleDateString("es-ES"),ts={leer:(i,t)=>{try{return JSON.parse(localStorage.getItem(i))??t}catch{return t}},escribir:(i,t)=>{try{return localStorage.setItem(i,JSON.stringify(t)),!0}catch{return!1}}},Ff=["perfil","ladoInt","ladoCarp","unidades","P","e","holgura","relleno","caraRanura","posRanura","colaBoca","colaFondo","colaProf","material","ancho","alto","lados","remate","cantidad","referencia"],ov=["relleno"],lv=["perfil","ladoInt","ladoCarp","unidades","material","referencia","caraRanura","remate"],$s=()=>({...le.porDefecto,referencia:""}),yn=ts.leer(Of,{}),Ge={...le.muroPorDefecto||{muro:Rl[0].id,retranqueo:0},...ts.leer(Oh,{})},ne=cv()||$s(),ce=ts.leer(Nf,{}).lineas||[],vn=null,ae=null,ln=new Map,Hs=()=>ts.escribir(Nf,{lineas:ce}),Uh=()=>{let i=new Set([ne.perfil,...ce.map(t=>t.cfg.perfil)]);for(let t of Object.keys(yn))!i.has(t)&&Object.keys(yn).length>12&&delete yn[t];ts.escribir(Of,yn)||Re("No se pudo guardar el perfil en este navegador (almacenamiento lleno o privado).")},es=i=>Pl(i)||yn[i]||null,Di=()=>({...Rl.find(t=>t.id===Ge.muro)||Rl[0],retranqueo:Number(Ge.retranqueo)||0,pylCapas:Number(Ge.pylCapas)||0,pylEspesor:Number(Ge.pylEspesor)||12.5}),Bf=i=>i.retranqueo>0?`retranqueado ${Lt(i.retranqueo)} mm hacia el exterior`:i.retranqueo<0?`sobresale ${Lt(-i.retranqueo)} mm hacia el interior`:"enrasado con la cara del muro",kf=i=>i.pylCapas?`${i.pylCapas} \xD7 ${Lt(i.pylEspesor,1)} mm`:"sin placa";function cv(){if(!location.hash.slice(1))return null;let i=new URLSearchParams(location.hash.slice(1)),t=$s();for(let e of Ff)i.has(e)&&(t[e]=ov.includes(e)?i.get(e)==="1":lv.includes(e)?i.get(e):Number(i.get(e)));return t}function hv(){let i=new URLSearchParams;for(let t of Ff)i.set(t,typeof ne[t]=="boolean"?ne[t]?"1":"0":ne[t]);history.replaceState(null,"","#"+i.toString())}var uv=i=>({...Qi,...Number.isFinite(i.colaBoca)?{llaveAncho:i.colaBoca}:{},...Number.isFinite(i.colaFondo)?{colaFondo:i.colaFondo}:{},...Number.isFinite(i.colaProf)?{llave:i.colaProf}:{}}),Nh=i=>({...i,ac:uv(i),ranura:i.caraRanura!=="no",caraRanura:i.caraRanura==="no"?"auto":i.caraRanura||"auto",posRanura:Number.isFinite(i.posRanura)?i.posRanura:void 0});function zf(i){let t=es(i.perfil);if(!t)return{err:["El perfil de esta l\xEDnea no est\xE1 en este navegador: vuelve a subir su DXF o abre el presupuesto (.json) que lo contiene."]};let e;try{e=Ks(t,i)}catch(s){return{perfil:t,err:["Perfil no v\xE1lido: "+s.message]}}let n=Zh(e,Nh(i));if(n.length)return{perfil:t,po:e,err:n};try{return{perfil:t,po:e,sec:ua(e,Nh(i)),err:[]}}catch(s){return{perfil:t,po:e,err:[s.message]}}}function ns(i){let t=zf(i),e=[...t.err,...tu(i,qn)];return e.length||!t.sec?{...t,err:e}:{...t,err:e,pre:Qh(t.sec,i,le,{perfilCatalogo:t.perfil.origen==="catalogo"})}}rt("material").innerHTML=(le.materiales||[]).map(i=>`<option value="${fe(i.id)}">${fe(i.nombre)} \xB7 \u03BB ${Lt(i.lambda,3)}</option>`).join("");rt("muro").innerHTML=Rl.map(i=>`<option value="${fe(i.id)}">${fe(i.nombre)} \xB7 ${i.espesor} mm</option>`).join("");function Gf(){let i=Object.values(yn);rt("perfil").innerHTML=`<optgroup label="Cat\xE1logo">${la.map(t=>`<option value="${t.id}">${fe(t.nombre)}</option>`).join("")}</optgroup>`+(i.length?`<optgroup label="Subidos (DXF)">${i.map(t=>`<option value="${t.id}">${fe(t.nombre)}</option>`).join("")}</optgroup>`:"")}function ea(){Gf(),es(ne.perfil)||(Re("El perfil del enlace no est\xE1 en este navegador: se usa el de cat\xE1logo."),ne.perfil=la[0].id);for(let i of["perfil","ladoInt","ladoCarp","unidades","P","e","holgura","caraRanura","posRanura","colaBoca","colaFondo","colaProf","remate","material","ancho","alto","cantidad","referencia"])rt(i).value=ne[i]??"";rt("relleno").checked=ne.relleno!==!1,document.querySelectorAll('input[name="lados"]').forEach(i=>{i.checked=Number(i.value)===Number(ne.lados)}),rt("muro").value=Ge.muro,rt("retranqueo").value=Ge.retranqueo,rt("pylCapas").value=String(Ge.pylCapas||0),rt("pylEspesor").value=String(Ge.pylEspesor||12.5)}function dv(){let i=e=>{let n=rt(e).value.trim();return n===""?NaN:Number(n)};ne={perfil:rt("perfil").value,ladoInt:rt("ladoInt").value,ladoCarp:rt("ladoCarp").value,unidades:rt("unidades").value,P:i("P"),e:i("e"),holgura:i("holgura"),relleno:rt("relleno").checked,caraRanura:rt("caraRanura").value,posRanura:i("posRanura"),colaBoca:i("colaBoca"),colaFondo:i("colaFondo"),colaProf:i("colaProf"),material:rt("material").value,ancho:i("ancho"),alto:i("alto"),lados:Number(document.querySelector('input[name="lados"]:checked').value),remate:rt("remate").value||"funda",cantidad:i("cantidad"),referencia:rt("referencia").value.trim()};let t=i("retranqueo");Ge={muro:rt("muro").value,retranqueo:Number.isFinite(t)&&t>=-60&&t<=200?t:Ge.retranqueo,pylCapas:Number(rt("pylCapas").value)||0,pylEspesor:Number(rt("pylEspesor").value)||12.5},ts.escribir(Oh,Ge)}function Vf(){let i=es(rt("perfil").value);if(!i)return;let t=i.orientacion||{ladoInt:"L",ladoCarp:"B"};rt("ladoInt").value=t.ladoInt,rt("ladoCarp").value=t.ladoCarp,rt("unidades").value="auto",Hf(!0)}function Hf(i){let t=es(rt("perfil").value);if(t)try{let e=Ks(t,{ladoInt:rt("ladoInt").value,ladoCarp:rt("ladoCarp").value,unidades:rt("unidades").value});(i||!(Number(rt("P").value)>=e.D))&&(rt("P").value=Math.ceil(e.D)+20)}catch{}}var Wf=i=>xi(le,i.material).lambda;function Bn(i,t=!0){let e=Di();return[i.perfil,i.ladoInt,i.ladoCarp,i.unidades,...t?["F",i.P,i.e,i.holgura,i.relleno!==!1?1:0,i.caraRanura||"auto",i.posRanura??"",i.colaBoca??"",i.colaFondo??"",i.colaProf??"",Wf(i)]:["S",i.e],e.espesor,e.lambda,e.retranqueo,e.pylCapas,e.pylCapas?e.pylEspesor:0,qe.ti,qe.te,qe.resolucion,ta].join("|")}function $f(i,t){let{po:e}=zf(i),n=xi(le,i.material);return wf(e,Nh(i),{mat:{nombre:n.nombre,lambda:n.lambda},muro:Di(),conFunda:t})}async function If(i,t,e){let n=Bn(i,t);if(ln.has(n))return ln.get(n);let s=$f(i,t),r=await Ph(Rf(s,{res:qe.resolucion,ti:qe.ti,te:qe.te}),e),a={r,modelo:s,resumen:Cf(r,qe,s)};for(ln.set(n,a);ln.size>10;)ln.delete(ln.keys().next().value);return a}async function na(i,t){let e=o=>l=>t&&t({...l,caso:o}),n=await If(i,!0,e("con funda")),s=await If(i,!1,e("sin funda")),r=Bn(i),a=!1;for(let o of ce)Bn(o.cfg)===r&&(o.termico={clave:r,con:n.resumen,sin:s.resumen},a=!0);return a&&(Hs(),Yn()),{con:n,sin:s}}function ia(i){let t=Bn(i),e=Bn(i,!1);if(ln.has(t)&&ln.has(e))return{con:ln.get(t).resumen,sin:ln.get(e).resumen};let n=ce.find(s=>s.termico&&s.termico.clave===t);return n?n.termico:null}var fv=i=>i&&i.stage?`${i.caso?i.caso+" \xB7 ":""}${i.stage==="U"?"flujo de calor (Rsi 0,13)":i.stage==="fRsi"?"fRsi (Rsi 0,25)":"malla"} \xB7 iteraci\xF3n ${i.iter??""}`:"Calculando\u2026";async function pv(){if(!ae)return;let i={...ae.cfg};rt("btnTermico").disabled=!0,rt("termEstado").textContent="Calculando con Aislantherm v2 (con y sin funda)\u2026";try{await na(i,t=>{rt("termEstado").textContent=fv(t)})}catch(t){rt("termEstado").innerHTML=`<span class="ko">Error en el c\xE1lculo: ${fe(t.message)}</span>`}finally{rt("btnTermico").disabled=!1,Ws()}}var Xf=i=>i&&i.sin&&i.con&&i.sin.psi>0?1-i.con.psi/i.sin.psi:null;function qf(i){if(!i)return"";let{con:t,sin:e}=i,n=[];(!t.convergido||!e.convergido)&&n.push('<div class="errbox">C\xE1lculo no convergido: no uses estos valores.</div>');let s=Xf(i);return`${n.join("")}
    <div class="kpi"><div class="kpi-l">\u03A8 con funda</div><div class="kpi-v">${Ee(t.psi,3)} <small>W/(m\xB7K)</small></div><div class="kpi-s">sin funda ${Ee(e.psi,3)}</div></div>
    <div class="kpi ${s>0?"ok":""}"><div class="kpi-l">Reducci\xF3n de \u03A8</div><div class="kpi-v">${s===null?"\u2014":Ee(s*100,0)+" %"}</div><div class="kpi-s">por metro de premarco</div></div>
    <div class="kpi ${t.cumpleFRsi?"ok":"bad"}"><div class="kpi-l">f<sub>Rsi</sub> con funda</div><div class="kpi-v">${Ee(t.fRsi,3)}</div><div class="kpi-s">${t.cumpleFRsi?"\u2714 cumple":"\u2718 no cumple"} \u2265 ${Ee(t.fRsiMin,2)} \xB7 sin funda ${Ee(e.fRsi,3)}</div></div>
    <div class="kpi"><div class="kpi-l">\u03B8<sub>si,min</sub> con funda</div><div class="kpi-v">${Ee(t.tsiMin,1)} <small>\xB0C</small></div><div class="kpi-s">sin funda ${Ee(e.tsiMin,1)} \xB0C \xB7 ${t.ti} / ${t.te} \xB0C</div></div>`}function Ws(){let i=!!ae;if(rt("btnTermico").disabled=!i,!i){rt("termKpis").innerHTML="",rt("campo").hidden=!0,rt("campoSel").hidden=!0,["btnInforme","btnAislantherm","btnProyecto"].forEach(r=>{rt(r).disabled=!0});return}let t=ae.cfg,e=ia(t);rt("termKpis").innerHTML=qf(e),rt("btnInforme").disabled=!e,rt("btnAislantherm").disabled=rt("btnProyecto").disabled=!1;let n=document.querySelector('input[name="campoVer"]:checked').value,s=ln.get(Bn(t,n==="con"));rt("campoSel").hidden=!(ln.has(Bn(t))&&ln.has(Bn(t,!1))),s&&s.r?(rt("campo").hidden=!1,Lh(rt("campo"),s.r,s.modelo,qe)):rt("campo").hidden=!0,rt("btnTermico").disabled||(rt("termEstado").innerHTML=e?`N\xFAcleo Aislantherm ${fe(e.con.version)} \xB7 encuentro premarco + funda + muro ${fe(Di().nombre)} \xB7 \u03BB funda ${Lt(Wf(t),3)} \xB7 \u03A8 referido a U<sub>muro</sub> ${Ee(e.con.Umuro,3)} W/(m\xB2K)`:"Sin calcular para esta configuraci\xF3n. Son dos c\xE1lculos (con y sin funda) de unos segundos cada uno.")}var Yf=new Al(rt("visor"),rt("tip"));function jf(i=!1){ae&&Yf.construir(ae.sec,ae.cfg,{vista:rt("vista3d").value,ac:ae.sec.ac,muro:Di(),verMuro:rt("verMuro").checked,transparente:rt("transp").checked,grafitado:ae.cfg.material==="eps_g",accesorios:rt("verAcc").checked,reencuadrar:i})}function cn({reencuadrar:i=!1}={}){dv();let t=es(ne.perfil);rt("perfilVista").innerHTML=t?eu(t,ne):"";let e=ns(ne),n=e.po?[...e.po.avisos]:[];t&&t.ignorado&&Object.keys(t.ignorado).length&&n.push("Entidades del DXF no usadas: "+Object.entries(t.ignorado).map(([o,l])=>`${o} \xD7 ${l}`).join(", ")+(t.ignorado.INSERT?" (descomp\xF3n los bloques antes de exportar).":".")),rt("perfilAvisos").hidden=!n.length,rt("perfilAvisos").innerHTML=n.map(fe).join("<br>"),rt("perfilInfo").innerHTML=e.po?`${fe(t.nombre)} \xB7 <b>${Lt(e.po.D,1)} \xD7 ${Lt(e.po.H,1)} mm</b> (profundidad \xD7 altura de montaje) \xB7 secci\xF3n de acero ${Lt(e.po.areaAcero,1)} mm\xB2${e.po.huecos.length?` \xB7 ${e.po.huecos.length} c\xE1mara(s) cerrada(s)`:""}${t.origen==="dxf"?' \xB7 <span class="badge">DXF del cliente</span> requiere revisi\xF3n t\xE9cnica':""}`:"",rt("fundaNota").innerHTML=e.po?`Recubrimiento exterior = profundidad \u2212 perfil = <b>${Lt(ne.P-e.po.D,1)} mm</b> (0 o \u2265 ${qn.recExt} mm). Grosor en obra ${qn.e[0]}\u2013${qn.e[1]} mm. ${e.sec?`Secci\xF3n de EPS ${Lt(e.sec.area,0)} mm\xB2${e.sec.funda.length>1?` en ${e.sec.funda.length} piezas (principal + ${e.sec.funda.length-1} relleno${e.sec.funda.length>2?"s":""})`:""}.`:""}`:"";let s=e.sec&&e.sec.ranura;rt("ranuraNota").innerHTML=s?`Ranura ${Lt(s.ancho,1)} \xD7 ${Lt(s.prof,1)} mm en la cara <b>${s.cara==="exterior"?"exterior":"de obra"}</b>, eje a ${Lt(s.centro,1)} mm (${s.cara==="exterior"?"desde la carpinter\xEDa":"desde la cara interior"}) \xB7 EPS bajo la llave ${Lt(s.lig,1)} mm, precomprimido ${Lt(Qi.precompresion,1)} mm \xB7 tornillo \xD8${Qi.tornilloDiam} \xD7 ${s.tornillo} mm`+(s.avisos.length?`<br><span style="color:#b3261e">${s.avisos.map(fe).join("<br>")}</span>`:""):ne.caraRanura==="no"?"Sin ranura: escuadras y fijaciones no se pueden colocar (solo para pegar la funda).":"",["btnStlEsc","btnStlFij"].forEach(o=>{rt(o)&&(rt(o).disabled=!s)}),rt("huecoNota").textContent=(ne.remate==="cajon"?"Remate superior con caj\xF3n t\xFAnel: sin dintel de funda; las jambas suben con corte recto hasta la cara superior del premarco. Presupuesta el caj\xF3n en el presupuestador de caj\xF3n con \xABApoyo sobre premarco\xBB y el mismo perfil. ":"")+(ne.remate==="cajon"?Number(ne.lados)===3?"Dos jambas con corte recto arriba y abajo: sin escuadras.":"Dos jambas y alf\xE9izar; 2 escuadras (esquinas inferiores).":Number(ne.lados)===3?"Dintel y dos jambas; las jambas llegan al suelo con corte recto. 2 escuadras por hueco.":"Dintel, dos jambas y alf\xE9izar, todo a inglete. 4 escuadras por hueco.");let r=Di();rt("muroNota").innerHTML=`Premarco ${Bf(r)} \xB7 cara acabada ${r.pylCapas?`con placa ${kf(r)}`:"sin placa"}${r.pylCapas&&Math.abs(r.retranqueo+r.pylCapas*r.pylEspesor)<.01?" (enrasado con la placa)":""}. Para enrasar el premarco con la placa usa ${Lt(-(r.pylCapas*r.pylEspesor||0),1)} mm.<br>\u03BB equivalente ${Lt(r.lambda,2)} W/(m\xB7K), U<sub>muro</sub> ${Ee(zs(r),3)} W/(m\xB2K). Muro homog\xE9neo de referencia para comparar con y sin funda; no es el muro real de la obra.`,rt("errores").hidden=!e.err.length,rt("errores").innerHTML=e.err.length?"<b>Revisa:</b><ul>"+e.err.map(o=>`<li>${fe(o)}</li>`).join("")+"</ul>":"",document.body.classList.toggle("invalido",e.err.length>0);for(let o of["btnDxf","btnStlEsc","btnStlFij","btnAnadir"])rt(o).disabled=e.err.length>0||o.startsWith("btnStl")&&!(e.sec&&e.sec.ranura);if(e.err.length){ae=null,rt("precioLinea").textContent="",Vs||(rt("seccion").innerHTML=""),Lf(null),Ws(),rt("datos").innerHTML="";return}ae={...e,cfg:{...ne}};let a=`${ne.perfil}|${ne.ladoInt}|${ne.ladoCarp}|${ne.ancho}|${ne.alto}|${ne.lados}`;a!==cn.clave&&(i=!0,cn.clave=a),jf(i),rt("seccion").innerHTML=kl(e.sec,{accesorios:e.sec.ac,relleno:ne.relleno!==!1,muro:Di(),editable:!0}),rt("precioLinea").innerHTML=`${t.origen==="dxf"?'<span class="badge">Perfil DXF</span> ':""}Precio de esta l\xEDnea: <b>${tn(e.pre.unidad)}</b> /hueco \xD7 ${e.pre.cantidad} = <b>${tn(e.pre.base)}</b> + IVA`,Lf(e.pre),mv(e),Ws(),hv()}var Cl=(()=>{let i=new Map;return(t,e)=>{let n=`${e}|${t.P}|${t.S}|${t.ext>0}|${t.ranura?t.ranura.cara+t.ranura.lig:""}|${t.ac.llave}|${t.ac.llaveAncho}|${t.ac.colaFondo}`;return i.has(n)||i.set(n,mf(e==="esc"?Kr(t,t.ac):Qr(t,t.ac))/1e3*(Qi.densidad||1.24)),i.get(n)}})();function Lf(i){if(!i){rt("planKpis").innerHTML=rt("planBarras").innerHTML=rt("planPiezas").innerHTML="",rt("planResumen").textContent="";return}let t=i.medidas,e=ae.sec;rt("planResumen").textContent=`${t.cantidad} hueco${t.cantidad>1?"s":""}`,rt("planKpis").innerHTML=[[t.barras,`barras de ${Lt(t.barra/1e3,1)} m`],[Lt(t.metros,2),"m de funda colocada"],[Lt(t.plan.aprovechamiento*100,0)+" %","aprovechamiento"],[t.escuadras,`escuadras \xB7 ${Lt(Cl(e,"esc"),0)} g/ud`],[t.fijaciones,`fijaciones \xB7 ${Lt(Cl(e,"fij"),1)} g/ud`],[t.empalmes,"empalmes"]].map(([r,a])=>`<div class="kpi"><div class="kpi-v">${r}</div><div class="kpi-s">${a}</div></div>`).join("");let n=30,s=t.plan.barras;rt("planBarras").innerHTML=s.slice(0,n).map((r,a)=>`<div class="barra-fila"><span>Barra ${a+1}</span><div class="barra">${r.tramos.map(o=>`<span class="${o.empalme?"empalme":""}" style="width:${(o.L/t.barra*100).toFixed(2)}%" title="${fe(o.etiqueta)} \xB7 ${Lt(o.L)} mm${o.empalme?" (tramo de empalme)":""}">${fe(o.etiqueta)} ${Lt(o.L)}</span>`).join("")}</div></div>`).join("")+(s.length>n?`<p class="note">\u2026 y ${s.length-n} barras m\xE1s.</p>`:"")+`<p class="note">D = dintel, A = alf\xE9izar, J = jamba. ${le.kerf??3} mm de p\xE9rdida por corte. Longitudes en la arista de obra del inglete. Las piezas m\xE1s largas que la barra se dividen (empalme, en naranja).</p>`,rt("planPiezas").innerHTML="<tr><th>Pieza</th><th>Longitud</th><th>Uds.</th><th>Cortes</th></tr>"+t.piezas.map(r=>`<tr><td>${r.nombre}</td><td>${Lt(r.L)} mm</td><td>${r.n}</td><td>${r.corte}</td></tr>`).join("")}function mv(i){let{po:t,sec:e,pre:n,perfil:s}=i,r=ne,a=xi(le,r.material),o=n.medidas,l=[["Perfil",`${fe(s.nombre)} \xB7 ${Lt(t.D,1)} \xD7 ${Lt(t.H,1)} mm${s.origen==="dxf"?" \xB7 DXF del cliente (requiere revisi\xF3n t\xE9cnica)":" \xB7 cat\xE1logo"}`],["Funda",`profundidad ${Lt(e.P,1)} mm \xB7 grosor en obra ${Lt(e.e,1)} mm \xB7 recubrimiento exterior ${Lt(e.ext,1)} mm \xB7 holgura ${Lt(e.holgura,1)} mm`],["Secci\xF3n de EPS",`${Lt(o.areaSeccion,0)} mm\xB2 \xB7 ${Lt(o.areaSeccion/1e3,3)} m\xB3 por km de barra${e.funda.length>1?` \xB7 ${r.relleno!==!1?`${e.funda.length} piezas (con rellenos)`:"solo la pieza principal"}`:""}`],["Material",`${fe(a.nombre)} \xB7 \u03BB ${Lt(a.lambda,3)} W/(m\xB7K)`],["Hueco",`${Lt(r.ancho)} \xD7 ${Lt(r.alto)} mm (exterior del premarco) \xB7 ${r.lados} lados${r.remate==="cajon"?" \xB7 remate con caj\xF3n t\xFAnel":""} \xB7 ${o.cantidad} ud.`],["Barras",`${o.barras} \xD7 ${o.barra} mm \xB7 ${Lt(o.volBarras,4)} m\xB3 fabricados \xB7 ${Lt(o.volPiezas,4)} m\xB3 colocados`],["Accesorios impresos",`${o.escuadras} escuadras (brazo ${Qi.brazo} mm, \u2248 ${Lt(Cl(e,"esc"),0)} g) \xB7 ${o.fijaciones} fijaciones laterales (${Qi.ancho} mm, \u2248 ${Lt(Cl(e,"fij"),1)} g) \xB7 llave en cola de milano ${e.ac.llaveAncho} \u2192 ${e.ac.colaFondo} \xD7 ${e.ac.llave} mm \xB7 ${o.tornillos} tornillos${o.largoTornillo?` \xD8${Qi.tornilloDiam} \xD7 ${o.largoTornillo} mm`:""}`]];Df&&l.push(["Desglose de coste (interno)",'<table class="t">'+n.lineas.map(c=>`<tr><td>${fe(c.concepto)}</td><td class="r">${Lt(c.cant,c.ud==="barra"||c.ud==="ud"||c.ud==="corte"?0:3)} ${c.ud}</td><td class="r">${tn(c.precio)}</td><td class="r">${tn(c.importe)}</td></tr>`).join("")+`<tr><th colspan="3">Coste</th><td class="r">${tn(n.coste)}</td></tr></table>`]),rt("datos").innerHTML=l.map(([c,d])=>`<tr><th>${c}</th><td>${d}</td></tr>`).join("")}function Zf(i){let t=es(i.perfil),e=xi(le,i.material);return`${t&&t.origen==="dxf"?'<span class="badge">Perfil DXF</span> ':""}${fe(t?t.nombre:i.perfil)} \xB7 P ${Lt(i.P,1)} \xB7 e ${Lt(i.e,1)} mm<br>
    <small>Hueco ${Lt(i.ancho)} \xD7 ${Lt(i.alto)} mm \xB7 ${i.lados} lados${i.remate==="cajon"?" \xB7 bajo caj\xF3n t\xFAnel":""} \xB7 ${fe(e.nombre)}</small>`}function Yn(){if(rt("nLineas").textContent=ce.length?`${ce.length} l\xEDnea${ce.length>1?"s":""}`:"",["btnTermTodas","btnDxfTodas","btnAislanthermTodas","btnImprimir","btnExportar","btnVaciar"].forEach(n=>{rt(n).disabled=!ce.length}),!ce.length){rt("lineas").innerHTML='<p class="note">Todav\xEDa no hay l\xEDneas. Configura un hueco y pulsa \xABA\xF1adir al presupuesto\xBB. A\xF1ade una l\xEDnea por cada tipo de hueco de la obra.</p>';return}let i=[],t='<div class="tabla-scroll"><table class="t lineas"><tr><th>#</th><th>Referencia</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th><th></th></tr>';ce.forEach((n,s)=>{let{pre:r,err:a}=ns(n.cfg);r&&!a.length&&i.push(r.base);let o=n.termico&&n.termico.clave===Bn(n.cfg)?n.termico:ia(n.cfg),l=o?`<span class="${o.con.cumpleFRsi?"":"ko"}">\u03A8 ${Ee(o.con.psi,3)} (\u2212${Ee(Xf(o)*100,0)} %)<br>f<sub>Rsi</sub> ${Ee(o.con.fRsi,3)}</span>`:`<button class="btn btn-out btn-xs" data-acc="term" data-i="${s}" type="button"${a.length?" disabled":""}>Calcular</button>`;t+=`<tr class="${vn===s?"editando":""}"><td>${s+1}</td><td>${fe(n.cfg.referencia)||"\u2014"}</td><td>${Zf(n.cfg)}${a.length?`<div class="ko">${fe(a.join(" \xB7 "))}</div>`:""}</td>
      <td class="term">${l}</td><td class="r">${n.cfg.cantidad}</td><td class="r">${r?tn(r.unidad):"\u2014"}</td><td class="r"><b>${r?tn(r.base):"\u2014"}</b></td>
      <td class="acc"><button class="btn btn-out btn-xs" data-acc="editar" data-i="${s}" type="button">Editar</button><button class="btn btn-out btn-xs" data-acc="dup" data-i="${s}" type="button">Duplicar</button>${r?`<button class="btn btn-out btn-xs" data-acc="dxf" data-i="${s}" type="button">DXF</button>`:""}${o?`<button class="btn btn-out btn-xs" data-acc="informe" data-i="${s}" type="button">Informe</button>`:""}<button class="btn btn-out btn-xs" data-acc="borrar" data-i="${s}" type="button" aria-label="Eliminar l\xEDnea ${s+1}">\u2715</button></td></tr>`});let e=Bl(i,le);t+=`<tr class="subt"><td colspan="6">Base imponible</td><td class="r">${tn(e.base)}</td><td></td></tr>
        <tr class="subt"><td colspan="6">IVA ${Lt(le.iva*100)} %</td><td class="r">${tn(e.iva)}</td><td></td></tr>
        <tr class="total"><td colspan="6">TOTAL</td><td class="r">${tn(e.total)}</td><td></td></tr></table></div>`,rt("lineas").innerHTML=t}function gv(){if(!ae)return;let i=ia(ae.cfg),t={cfg:{...ae.cfg},termico:i?{...i,clave:Bn(ae.cfg)}:null};vn!==null?(ce[vn]={...ce[vn],...t},Re(`L\xEDnea ${vn+1} actualizada`),Xs()):(ce.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),...t}),Re(`L\xEDnea ${ce.length} a\xF1adida al presupuesto`),rt("referencia").value=""),Hs(),Uh(),Yn(),cn()}function xv(i){vn=i,ne={...$s(),...ce[i].cfg},ea(),rt("modoEdicion").hidden=!1,rt("modoEdicion").innerHTML=`Editando la <b>l\xEDnea ${i+1}</b>${ce[i].cfg.referencia?" \xB7 "+fe(ce[i].cfg.referencia):""}`,rt("btnAnadir").textContent=`Guardar cambios en la l\xEDnea ${i+1}`,rt("btnCancelar").hidden=!1,cn({reencuadrar:!0}),Yn(),window.scrollTo({top:0,behavior:"smooth"})}function Xs(){vn=null,rt("modoEdicion").hidden=!0,rt("btnAnadir").textContent="A\xF1adir al presupuesto",rt("btnCancelar").hidden=!0,Yn()}rt("lineas").addEventListener("click",async i=>{let t=i.target.closest("button[data-acc]");if(!t)return;let e=Number(t.dataset.i),n=ce[e];if(t.dataset.acc==="editar")xv(e);else if(t.dataset.acc==="dup")ce.splice(e+1,0,{...JSON.parse(JSON.stringify(n)),id:Date.now().toString(36)}),Hs(),Yn(),Re(`L\xEDnea ${e+1} duplicada`);else if(t.dataset.acc==="borrar"){if(!confirm(`\xBFEliminar la l\xEDnea ${e+1}${n.cfg.referencia?" ("+n.cfg.referencia+")":""}?`))return;ce.splice(e,1),vn===e?Xs():vn!==null&&vn>e&&vn--,Hs(),Yn()}else if(t.dataset.acc==="dxf")Fh([{cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}]);else if(t.dataset.acc==="term"){t.disabled=!0,t.textContent="\u2026";try{await na(n.cfg)}catch(s){Re("Error: "+s.message)}Yn(),Ws()}else t.dataset.acc==="informe"&&sp(n.cfg,`L\xEDnea ${e+1}`)});async function _v(){let i=rt("btnTermTodas");i.disabled=!0;try{for(let t=0;t<ce.length;t++)if(!(ia(ce[t].cfg)||ns(ce[t].cfg).err.length)){i.textContent=`Calculando ${t+1}/${ce.length}\u2026`;try{await na(ce[t].cfg)}catch(e){Re(`L\xEDnea ${t+1}: ${e.message}`)}}}finally{i.textContent="Calcular t\xE9rmica de todas",i.disabled=!1,Yn(),Ws()}}function sa(i,t,e){let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([t],{type:e})),n.download=i,document.body.appendChild(n),n.click(),setTimeout(()=>{URL.revokeObjectURL(n.href),n.remove()},1e3)}var Jf=i=>(i||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w-]+/g,"_").slice(0,30),Kf=(i,t)=>`funda_${Jf(t.perfil.nombre.split(" ")[0])}_P${Math.round(i.P)}_e${Math.round(i.e)}`;function Fh(i){let t=i.map(({cfg:n,titulo:s})=>{let r=ns(n);if(!r.sec)return null;let a=xi(le,n.material);return{sec:r.sec,llave:fa(r.sec),relleno:n.relleno!==!1,lineas:[`AISLANTECH - Funda de EPS para premarco - SECCI\xD3N${s?" - "+s:""}`,`Perfil ${r.perfil.nombre} (${Lt(r.po.D,1)} x ${Lt(r.po.H,1)}) \xB7 P ${Lt(n.P,1)} \xB7 e ${Lt(n.e,1)} \xB7 holgura ${Lt(n.holgura,1)} mm \xB7 ${a.nombre}`,`Hueco ${n.ancho} x ${n.alto} mm \xB7 ${n.lados} lados${n.remate==="cajon"?" \xB7 remate caj\xF3n":""} \xB7 ${n.cantidad} ud.${n.referencia?" \xB7 Ref.: "+n.referencia:""} \xB7 Unidades: mm \xB7 ${Uf()}`],g:r}}).filter(Boolean);if(!t.length)return;let e=t.length===1?`${Kf(i[0].cfg,t[0].g)}${i[0].cfg.referencia?"_"+Jf(i[0].cfg.referencia):""}.dxf`:`presupuesto_funda_premarco_${t.length}_lineas.dxf`;sa(e,iu(su(t)),"application/dxf"),Re(`DXF descargado: ${e}`)}function Qf(i){if(!ae)return;let t=i==="esc"?Kr(ae.sec,ae.sec.ac):Qr(ae.sec,ae.sec.ac),e=`${i==="esc"?"escuadra":"fijacion"}_${Kf(ae.cfg,ae)}.stl`;sa(e,gf(t,`AISLANTECH ${e}`),"model/stl"),Re(`STL descargado: ${e} (mm, orientaci\xF3n de impresi\xF3n)`)}function tp(i){let t=[];for(let{cfg:n,titulo:s}of i){if(ns(n).err.length)continue;let r=es(n.perfil),a=`${s?s+" \xB7 ":""}${n.referencia?n.referencia+" \xB7 ":""}${r.nombre.split(" ")[0]} P${n.P} e${n.e}`;for(let o of[!0,!1])t.push({nombre:`${a} \xB7 ${o?"con":"sin"} funda`,modelo:$f(n,o),ti:qe.ti,te:qe.te})}let e=Pf(t);return e.workspaces.forEach((n,s)=>{let r=t[s].modelo;Object.assign(n.settings,{res:qe.resolucion,meshCheck:!1,psi:[{U:+zs(r.muro).toFixed(4),l_mm:r.lRef}]})}),e}function ep(i){let t=JSON.stringify(tp(i));try{localStorage.setItem(rv,t)}catch{sa("Aislantherm_v2_funda_premarco.json",t,"application/json"),Re("No se pudo pasar directamente: abre el .json descargado en Aislantherm v2");return}window.open(av,"_blank")}function np(i,t){rt("impresion").className="impresion "+t,rt("impresion").innerHTML=i,setTimeout(()=>window.print(),60)}var ip=i=>`<div class="f-cab"><span class="logo">AISLAN<b>TECH</b></span><div><b>${i}</b><br>${Uf()}</div></div>`;async function sp(i,t=""){Re("Preparando el informe t\xE9rmico\u2026");let e;try{e=await na(i)}catch(c){Re("Error en el c\xE1lculo: "+c.message);return}let n=ns(i),s={con:e.con.resumen,sin:e.sin.resumen},r=Di(),a=xi(le,i.material),o=c=>{let d=document.createElement("canvas");return d.width=1e3,d.height=860,Lh(d,c.r,c.modelo,qe),d.toDataURL("image/png")},l=Object.values(e.con.modelo.materiales);np(`${ip("Informe t\xE9rmico \xB7 funda de EPS para premarco")}
  <h3>${fe(t)}${i.referencia?" \xB7 "+fe(i.referencia):""}</h3>
  <p>Perfil ${fe(n.perfil.nombre)} (${Lt(n.po.D,1)} \xD7 ${Lt(n.po.H,1)} mm${n.perfil.origen==="dxf"?", DXF del cliente: <b>pendiente de revisi\xF3n t\xE9cnica</b>":""}) con funda de ${fe(a.nombre)} de profundidad ${Lt(i.P,1)} mm, grosor en obra ${Lt(i.e,1)} mm y recubrimiento exterior ${Lt(n.sec.ext,1)} mm.</p>
  <div class="kpis imp">${qf(s)}</div>
  <div class="f-g"><div><b>Con funda</b><img src="${o(e.con)}" alt="Campo de temperaturas con funda"></div><div><b>Sin funda</b><img src="${o(e.sin)}" alt="Campo de temperaturas sin funda"></div></div>
  <table class="t comparativa"><tr><th></th><th class="r">L<sup>2D</sup> W/(m\xB7K)</th><th class="r">\u03A8 W/(m\xB7K)</th><th class="r">f<sub>Rsi</sub></th><th class="r">\u03B8<sub>si,min</sub> \xB0C</th></tr>
    <tr><th>Sin funda</th><td class="r">${Ee(s.sin.L2D,4)}</td><td class="r">${Ee(s.sin.psi,4)}</td><td class="r">${Ee(s.sin.fRsi,3)}</td><td class="r">${Ee(s.sin.tsiMin,1)}</td></tr>
    <tr><th>Con funda</th><td class="r">${Ee(s.con.L2D,4)}</td><td class="r">${Ee(s.con.psi,4)}</td><td class="r">${Ee(s.con.fRsi,3)}</td><td class="r">${Ee(s.con.tsiMin,1)}</td></tr></table>
  <h3>Materiales</h3>
  <table class="t">${[...l,...Object.values(e.sin.modelo.materiales).filter(c=>!l.some(d=>d.nombre===c.nombre))].map(c=>`<tr><th>${fe(c.nombre)}</th><td>${c.kind==="solid"?"\u03BB = "+Lt(c.k,3)+" W/(m\xB7K)":"\u03BBeq seg\xFAn ISO 10077-2 (calculada por el n\xFAcleo)"}</td></tr>`).join("")}</table>
  <h3>Condiciones y m\xE9todo</h3>
  <table class="t">
    <tr><th>Temperaturas</th><td>\u03B8i = ${qe.ti} \xB0C \xB7 \u03B8e = ${qe.te} \xB0C</td></tr>
    <tr><th>Encuentro modelado</th><td>Premarco + funda + ${fe(r.nombre)}: muro homog\xE9neo de ${r.espesor} mm, \u03BB ${Lt(r.lambda,2)} (U = ${Ee(zs(r),3)} W/(m\xB2K)), premarco ${Bf(r)}, placa de yeso ${kf(r)} (\u03BB 0,25), franja de ${Ih} mm desde la cara de obra del premarco con corte adiab\xE1tico. La carpinter\xEDa no se modela: su plano de apoyo es adiab\xE1tico.</td></tr>
    <tr><th>\u03A8</th><td>\u03A8 = L<sup>2D</sup> \u2212 U<sub>muro</sub> \xB7 l, con l = ${Lt(e.con.modelo.lRef,1)} mm (de la cara de la carpinter\xEDa al corte del muro). Valor <b>comparativo</b> con la ventana adiab\xE1tica; no sustituye al \u03A8 de instalaci\xF3n de ISO 10211 / ISO 10077-2 con la carpinter\xEDa real.</td></tr>
    <tr><th>f<sub>Rsi</sub> (ISO 13788)</th><td>Rsi = 0,25 m\xB2K/W en todas las caras interiores \xB7 criterio f<sub>Rsi</sub> \u2265 ${Lt(qe.fRsiMin,2)}. Flujo con Rsi 0,13 / Rse 0,04.</td></tr>
    <tr><th>C\xE1lculo</th><td>Diferencias finitas 2D, gradiente conjugado \xB7 resoluci\xF3n ${qe.resolucion} \xB7 convergencia ${s.con.convergido&&s.sin.convergido?"OK":"NO"} \xB7 estudio de malla con el COR-1710 (res 400\u20131200): L<sup>2D</sup> \xB11 %.</td></tr>
    <tr><th>Software</th><td>N\xFAcleo Aislantherm ${fe(ta)} (el mismo de Aislantherm v2 y del presupuestador del caj\xF3n t\xFAnel).</td></tr>
  </table>
  <p class="note"><b>Alcance.</b> Comparaci\xF3n con y sin funda en un muro de referencia. Para el \u03A8 real de la obra hay que modelar el muro, el aislamiento y la carpinter\xEDa reales (bot\xF3n \xABAbrir en Aislantherm v2\xBB).</p>`,"informe")}function yv(){let i=[],t="";ce.forEach((n,s)=>{let r=ns(n.cfg);if(!r.pre)return;i.push(r.pre.base);let a=ia(n.cfg)||(n.termico&&n.termico.clave===Bn(n.cfg)?n.termico:null),o=r.pre.medidas;t+=`<tr><td>${s+1}</td><td class="mini">${kl(r.sec,{mini:!0,relleno:n.cfg.relleno!==!1})}</td><td><b>${fe(n.cfg.referencia)||"\u2014"}</b><br>${Zf(n.cfg)}<br><small>${o.barras} barras \xB7 ${o.escuadras} escuadras \xB7 ${o.fijaciones} fijaciones</small></td>
      <td>${a?`\u03A8 ${Ee(a.con.psi,3)}<br>fRsi ${Ee(a.con.fRsi,3)}`:"\u2014"}</td><td class="r">${n.cfg.cantidad}</td><td class="r">${tn(r.pre.unidad)}</td><td class="r">${tn(r.pre.base)}</td></tr>`});let e=Bl(i,le);np(`${ip("Presupuesto \xB7 funda de EPS para premarco")}
    <table class="t lineas"><tr><th>#</th><th>Secci\xF3n</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th></tr>${t}
    <tr class="subt"><td colspan="6">Base imponible</td><td class="r">${tn(e.base)}</td></tr><tr class="subt"><td colspan="6">IVA ${Lt(le.iva*100)} %</td><td class="r">${tn(e.iva)}</td></tr>
    <tr class="total"><td colspan="6">TOTAL</td><td class="r">${tn(e.total)}</td></tr></table>
    <p class="note">${le.ejemplo?"<b>TARIFA DE EJEMPLO, sin validez comercial.</b> ":""}Precio orientativo sujeto a revisi\xF3n t\xE9cnica. Incluye barras de ${le.barra||2e3} mm cortadas a inglete, escuadras y fijaciones impresas en 3D. \u03A8 y fRsi: comparaci\xF3n con un muro de referencia (${fe(Di().nombre)}), c\xE1lculo Aislantherm v2.</p>`,"presupuesto")}function vv(){let i={};for(let t of ce)yn[t.cfg.perfil]&&(i[t.cfg.perfil]=yn[t.cfg.perfil]);sa(`presupuesto_funda_premarco_${new Date().toISOString().slice(0,10)}.json`,JSON.stringify({formato:"aislantech-presupuesto-premarco",version:1,fecha:new Date().toISOString(),muro:Ge,perfiles:i,lineas:ce},null,1),"application/json")}function Mv(i){let t=new FileReader;t.onload=()=>{try{let e=JSON.parse(t.result);if(e.formato!=="aislantech-presupuesto-premarco"||!Array.isArray(e.lineas))throw new Error("no es un presupuesto de funda de premarco");let n=e.lineas.filter(s=>s&&s.cfg).map(s=>({id:s.id||Date.now().toString(36),cfg:{...$s(),...s.cfg},termico:s.termico||null}));if(ce.length&&!confirm(`\xBFSustituir las ${ce.length} l\xEDneas actuales por las ${n.length} del archivo?`))return;Object.assign(yn,e.perfiles||{}),Uh(),e.muro&&(Ge={...Ge,...e.muro},ts.escribir(Oh,Ge)),ce=n,Xs(),Hs(),ea(),cn(),Re(`${n.length} l\xEDneas cargadas`)}catch(e){Re("Archivo no v\xE1lido: "+e.message)}},t.readAsText(i)}function bv(i){let t=new FileReader;t.onload=()=>{try{let e=qh(String(t.result),i.name),n=Ks(e,{ladoInt:"L",ladoCarp:"B",unidades:"auto"});yn[e.id]=e,Uh(),Gf(),rt("perfil").value=e.id,Vf(),cn({reencuadrar:!0}),Re(`Perfil cargado: ${e.loops.length} contorno(s), ${Lt(n.D,1)} \xD7 ${Lt(n.H,1)} mm. Comprueba la cara interior (rojo) y la de la carpinter\xEDa (azul).`)}catch(e){Re("No se pudo leer el DXF: "+e.message)}},t.readAsText(i)}function Re(i){let t=rt("toast");t.textContent=i,t.classList.add("on"),clearTimeout(Re._t),Re._t=setTimeout(()=>t.classList.remove("on"),3600)}var Gs=i=>Math.round(i*2)/2;rt("seccion").addEventListener("pointerdown",i=>{let t=i.target.closest("[data-drag]");if(!t||!ae)return;let e=t.ownerSVGElement||t.closest("svg"),n=e.getScreenCTM();if(!n)return;let s=ae.sec.ranura;Vs={tipo:t.dataset.drag,x0:i.clientX,y0:i.clientY,mm:1/n.a,off0:Number(Ge.retranqueo)||0,P0:ne.P,e0:ne.e,c0:s?s.centro:0,cara:s?s.cara:null,D:ae.po.D,H:ae.po.H,wr:s?s.ancho:0},document.body.classList.add("arrastrando"),i.preventDefault()});window.addEventListener("pointermove",i=>{if(!Vs)return;let t=Vs,e=(i.clientX-t.x0)*t.mm,n=-(i.clientY-t.y0)*t.mm;if(t.tipo==="premarco")rt("retranqueo").value=Math.min(200,Math.max(-60,Gs(t.off0+e)));else if(t.tipo==="muro")rt("retranqueo").value=Math.min(200,Math.max(-60,Gs(t.off0-e)));else if(t.tipo==="P"){let s=Gs(t.P0+e),r=s-t.D;r<qn.recExt&&(s=r<qn.recExt/2?Math.ceil(t.D*10)/10:Gs(t.D+qn.recExt+.25)),rt("P").value=Math.min(qn.Pmax,s)}else if(t.tipo==="e")rt("e").value=Math.min(qn.e[1],Math.max(qn.e[0],Gs(t.e0+n)));else if(t.tipo==="ranura"){let s=t.cara==="exterior"?t.H+ne.e:ne.P,r=Gs(t.c0+(t.cara==="exterior"?n:e));rt("posRanura").value=Math.min(s-t.wr/2-1,Math.max(t.wr/2+1,r))}Dh||(Dh=!0,requestAnimationFrame(()=>{Dh=!1,cn()}))});window.addEventListener("pointerup",()=>{Vs&&(Vs=null,document.body.classList.remove("arrastrando"),cn())});rt("form").addEventListener("input",i=>{["perfil","fichDxf"].includes(i.target.id)||cn()});rt("form").addEventListener("change",i=>{i.target.id!=="fichDxf"&&(i.target.id==="perfil"&&Vf(),["ladoInt","ladoCarp","unidades"].includes(i.target.id)&&Hf(!1),cn())});rt("form").addEventListener("submit",i=>i.preventDefault());rt("fichDxf").addEventListener("change",i=>{i.target.files[0]&&bv(i.target.files[0]),i.target.value=""});rt("btnAnadir").addEventListener("click",gv);rt("btnCancelar").addEventListener("click",()=>{Xs(),ne=$s(),ea(),cn({reencuadrar:!0})});rt("btnDxf").addEventListener("click",()=>ae&&Fh([{cfg:ae.cfg}]));rt("btnStlEsc").addEventListener("click",()=>Qf("esc"));rt("btnStlFij").addEventListener("click",()=>Qf("fij"));rt("btnTermico").addEventListener("click",pv);document.querySelectorAll('input[name="campoVer"]').forEach(i=>i.addEventListener("change",Ws));rt("btnInforme").addEventListener("click",()=>ae&&sp(ae.cfg,vn!==null?`L\xEDnea ${vn+1}`:"Configuraci\xF3n en edici\xF3n"));rt("btnAislantherm").addEventListener("click",()=>ae&&ep([{cfg:ae.cfg}]));rt("btnProyecto").addEventListener("click",()=>ae&&sa("Aislantherm_v2_funda_premarco.json",JSON.stringify(tp([{cfg:ae.cfg}])),"application/json"));rt("btnTermTodas").addEventListener("click",_v);rt("btnDxfTodas").addEventListener("click",()=>Fh(ce.map((i,t)=>({cfg:i.cfg,titulo:`L\xEDnea ${t+1}`}))));rt("btnAislanthermTodas").addEventListener("click",()=>ep(ce.map((i,t)=>({cfg:i.cfg,titulo:`L\xEDnea ${t+1}`}))));rt("btnImprimir").addEventListener("click",yv);rt("btnExportar").addEventListener("click",vv);rt("fichImportar").addEventListener("change",i=>{i.target.files[0]&&Mv(i.target.files[0]),i.target.value=""});rt("btnVaciar").addEventListener("click",()=>{confirm("\xBFVaciar el presupuesto? Se eliminan todas las l\xEDneas.")&&(ce=[],Xs(),Hs(),Yn())});for(let i of["vista3d","verAcc","verMuro","transp"])rt(i).addEventListener("change",()=>jf(i==="vista3d"));rt("btnEncuadrar").addEventListener("click",()=>Yf.encuadrar());rt("btnReiniciar").addEventListener("click",()=>{Xs(),ne=$s(),Ge={...le.muroPorDefecto||{}},ea(),cn({reencuadrar:!0})});rt("btnEnlace").addEventListener("click",async()=>{yn[ne.perfil]&&Re("Ojo: el enlace no lleva el DXF subido; quien lo abra ver\xE1 el perfil de cat\xE1logo. Env\xEDa el presupuesto (.json).");try{await navigator.clipboard.writeText(location.href),yn[ne.perfil]||Re("Enlace copiado: abre esta misma configuraci\xF3n")}catch{Re("No se pudo copiar; copia la direcci\xF3n de la barra del navegador")}});async function Sv(){if(!le.servidorPrecios)return;let i=new AbortController,t=setTimeout(()=>i.abort(),4e3);try{let e=await fetch(le.servidorPrecios,{cache:"no-store",signal:i.signal});if(!e.ok)throw new Error("HTTP "+e.status);let n=await e.json();if(n.origen!=="panel")return;let s=a=>typeof a=="number"&&Number.isFinite(a)?a:void 0,r={eps_g:s(n.eps_g_m3),eps:s(n.eps_m3)};for(let a of le.materiales||[])r[a.id]!==void 0&&(a.precio_m3=r[a.id]);for(let a of["corteBarra","corteInglete","escuadra_ud","fijacion_ud","empalme_ud","fijoLinea","coeficienteVenta","recargoPerfilDXF"])s(n[a])!==void 0&&(le[a]=n[a]);le.ejemplo=!1,le.origenPrecios="Tarifa vigente"+(n.actualizado?` (actualizada el ${new Date(n.actualizado).toLocaleDateString("es-ES")}).`:".")}catch(e){console.warn("Precios del servidor no disponibles; se usa config/tarifas.js:",e.message)}finally{clearTimeout(t)}}Df&&document.body.classList.add("interno");var Ev=(async()=>{await Sv(),rt("avisoTarifa").hidden=!le.ejemplo,rt("origenPrecios").textContent=le.origenPrecios||"",ea(),cn({reencuadrar:!0}),Yn()})();window.PRESUPUESTADOR={estado:()=>ae,lineas:()=>ce,actualizar:cn,termica:na,cache:ln,listo:Ev,tarifa:le,perfiles:()=>yn};})();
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
