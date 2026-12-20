(()=>{var Xi={P:[210,250,270],L:[25,35,45],testero:[15,9]},vp=[{P:210,L:35},{P:210,L:45}],dn=Math.PI/180,sn={lado:25,e:.5,pliegue:5},oe={y1:11.9226,y2:10.7679,prof:10,rLabio:3,rFondo:1,holgura:.5},Be=class{constructor(t,e){this.segs=[],this.x=t,this.y=e,this.x0=t,this.y0=e}L(t,e){return Math.hypot(t-this.x,e-this.y)>1e-9&&this.segs.push({t:"L",x0:this.x,y0:this.y,x1:t,y1:e}),this.x=t,this.y=e,this}A(t,e,i,s,r){let a=Math.atan2(this.y-e,this.x-t);if(Math.abs(Math.hypot(this.x-t,this.y-e)-i)>1e-6)throw new Error("Arco: el punto inicial no est\xE1 sobre la circunferencia");return this.segs.push({t:"A",cx:t,cy:e,r:i,a0:a,a1:s,ccw:r}),this.x=t+i*Math.cos(s),this.y=e+i*Math.sin(s),this}S(t){for(let e of t){let i=ru(e);Math.hypot(i[0]-this.x,i[1]-this.y)>1e-6&&this.L(i[0],i[1]),this.segs.push(e);let s=au(e);this.x=s[0],this.y=s[1]}return this}cerrar(){return this.L(this.x0,this.y0),this.segs}};function ru(n){return n.t==="L"?[n.x0,n.y0]:[n.cx+n.r*Math.cos(n.a0),n.cy+n.r*Math.sin(n.a0)]}function au(n){return n.t==="L"?[n.x1,n.y1]:[n.cx+n.r*Math.cos(n.a1),n.cy+n.r*Math.sin(n.a1)]}function xa(n){let t=2*Math.PI;if(n.ccw){let i=(n.a1-n.a0)%t;return i<=1e-12&&(i+=t),i}let e=(n.a0-n.a1)%t;return e<=1e-12&&(e+=t),-e}function _a(n,t,e){let i=a=>a.t==="L"?{t:"L",x0:2*t-a.x0,y0:a.y0,x1:2*t-a.x1,y1:a.y1}:{t:"A",cx:2*t-a.cx,cy:a.cy,r:a.r,a0:Math.PI-a.a0,a1:Math.PI-a.a1,ccw:!a.ccw},s=a=>a.t==="L"?{t:"L",x0:a.x1,y0:a.y1,x1:a.x0,y1:a.y0}:{...a,a0:a.a1,a1:a.a0,ccw:!a.ccw},r=n.map(i);return e?r.reverse().map(s):r}function Wi(n,t,e,i){return new Be(n,t).L(e,t).L(e,i).L(n,i).cerrar()}function qi(n,t){return!vp.some(e=>e.P===n&&e.L===t)}function ou({P:n,L:t,H:e=230}){return Xi.P.includes(n)&&Xi.L.includes(t)&&e===230&&qi(n,t)}var jl={P:[180,300],L:[20,100],H:[200,300]},su=2;function Zl({P:n,L:t,H:e=230,lamina:i=0}){let s=[],r=jl;for(let[d,u,f]of[["P",n,"Profundidad"],["L",t,"Pared interior"],["H",e,"Altura"]])(!Number.isFinite(u)||u<r[d][0]||u>r[d][1])&&s.push(`${f}: entre ${r[d][0]} y ${r[d][1]} mm`);if(s.length)return s;let a=(n-t-15)/2,o=t+9,c=t+a,l=e-22-a;if(a<50)s.push(`C\xE1mara del rollo demasiado peque\xF1a: \xD8 ${2*a} mm (m\xEDnimo 100 mm). Aumenta la profundidad o reduce la pared interior.`);else{let d=Math.hypot(o-c,20-l);if(d<=a+1)s.push("La c\xE1mara del rollo invade el arranque de las paredes: aumenta la altura o reduce el \xD8 de la c\xE1mara.");else{let u=Math.atan2(20-l,o-c)-Math.acos(a/d);l+a*Math.sin(u)<=21&&s.push("Geometr\xEDa no v\xE1lida: la cara de la pared no sube hacia la c\xE1mara. Aumenta la altura.")}}let h=Number(i)||0;return h>0&&o-h-24<su&&s.push(`L\xE1mina ac\xFAstica de ${h} mm: con pared interior de ${t} mm no queda EPS junto al perfil T. Usa una pared interior \u2265 ${15+h+su} mm o una l\xE1mina m\xE1s fina.`),s}var ya=[3,4,5],Sp=4,va=["paredInt","tapa","perfilTInt","laminaAcustica"],bi={claves:["recSup","recInt","recExt"],min:10,max:200},Yl=n=>Number.isFinite(Number(n))&&Number(n)>0?Number(n):0;function Ei({P:n,L:t,H:e=230,lamina:i=0,recSup:s=0,recInt:r=0,recExt:a=0}){let o=Zl({P:n,L:t,H:e,lamina:i}),c=ya.includes(Number(i))?Number(i):0;if(o.length)throw new Error(o.join(" \xB7 "));let l=t+9,h=n-24,d=(n-t-15)/2,u=t+d,f=e-22-d,g=e-20,x=e-40,m=l,p=20,y=m-u,E=p-f,M=Math.hypot(y,E),T=Math.atan2(E,y)-Math.acos(d/M),w=Math.acos((l-u)/d),_=new Be(l,20);_.L(u+d*Math.cos(T),f+d*Math.sin(T)),_.A(u,f,d,w,!1),_.L(l,g-oe.y1);let S=_.segs.length;_.A(l-oe.rLabio,g-oe.y1,oe.rLabio,120*dn,!0),_.L(l-9+oe.rFondo*Math.cos(-60*dn),g-oe.y2+oe.rFondo*Math.sin(-60*dn)),_.A(l-9,g-oe.y2,oe.rFondo,-180*dn,!1),_.L(l-oe.prof,g+oe.y2),_.A(l-9,g+oe.y2,oe.rFondo,60*dn,!1),_.L(l-oe.rLabio+oe.rLabio*Math.cos(240*dn),g+oe.y1+oe.rLabio*Math.sin(240*dn)),_.A(l-oe.rLabio,g+oe.y1,oe.rLabio,0,!0);let C=_.segs,R=C.slice(S),D=oe.holgura,O=oe.rLabio+D,H=oe.rFondo-D,P=new Be(l+D,g+oe.y1);P.A(l-oe.rLabio,g+oe.y1,O,240*dn,!1),P.L(l-9+H*Math.cos(60*dn),g+oe.y2+H*Math.sin(60*dn)),P.A(l-9,g+oe.y2,H,180*dn,!0),P.L(l-9-H,g-oe.y2),P.A(l-9,g-oe.y2,H,300*dn,!0),P.L(l-oe.rLabio+O*Math.cos(120*dn),g-oe.y1+O*Math.sin(120*dn)),P.A(l-oe.rLabio,g-oe.y1,O,0,!1);let F=P.segs,$=ht=>{let Pt=[[0,0],[24,0],[24,1],[13.3,1],[13.3,28.1],[15.65,28.1],[15.65,39.5],[8.35,39.5],[8.35,28.1],[10.7,28.1],[10.7,1],[0,1]].map(([rt,qt])=>[ht(rt),qt]),Xt=new Be(...Pt[0]);return Pt.slice(1).forEach(rt=>Xt.L(...rt)),Xt.cerrar()},k=ht=>[[10.7,1],[10.7,28.1],[8.35,28.1],[8.35,39.5],[15.65,39.5],[15.65,28.1],[13.3,28.1],[13.3,1]].map(([Pt,Xt])=>[ht(Pt),Xt]),st=null,W=null,tt=0,et=x+Sp;if(c>0){let ht=Math.cos(T-Math.PI/2),Pt=Math.sin(T-Math.PI/2),Xt=[u+(d+c)*Math.cos(T),f+(d+c)*Math.sin(T)],rt=(l-c-Xt[0])/ht,qt=[l-c,Xt[1]+rt*Pt],vt=Math.acos((l-c-u)/(d+c)),Ot=f+(d+c)*Math.sin(vt),A=f+d*Math.sin(w);if(!(qt[1]>0&&qt[1]<Xt[1]&&Ot<x&&A<x&&et<g-oe.y1-1))throw new Error("L\xE1mina ac\xFAstica: geometr\xEDa no v\xE1lida para esta secci\xF3n");st=new Be(l-c,0).L(l,0).L(l,20).L(u+d*Math.cos(T),f+d*Math.sin(T)).A(u,f,d,w,!1).L(l,et).L(l-c,et).L(l-c,Ot).A(u,f,d+c,T,!0).L(...qt).cerrar(),tt=20+Math.hypot(u+d*Math.cos(T)-l,f+d*Math.sin(T)-20)+d*Math.abs(xa({t:"A",a0:T,a1:w,ccw:!1}))+(et-A),W=new Be(l-c,0).L(...qt).L(...Xt).A(u,f,d+c,vt,!1).L(l-c,et).L(l,et).L(l,g-oe.y1).segs}let At=new Be(0,e-40.5).L(0,1);k(ht=>ht).forEach(ht=>At.L(...ht)),At.L(24,1).L(24,0),c>0?At.S(W).S(R):At.L(l,0).L(l,20).S(C),At.L(l,e).L(9.5,e).L(9.5,e-40.5);let Ut=At.cerrar(),Y=_a(C,u,!0),yt=new Be(n,1).L(n,e-30).L(n-1,e-30).L(n-1,e-1).L(h,e-1).L(h,g+oe.y1).S(Y).L(h,1);k(ht=>n-ht).reverse().forEach(ht=>yt.L(...ht));let Rt=yt.cerrar(),Ft=Math.sqrt(d*d-(x-f)**2),ut=new Be(l+D,x).L(u-Ft,x);ut.A(u,f,d,Math.atan2(x-f,Ft),!1),ut.L(h-D,x).L(h-D,g-oe.y1).S(_a(F,u,!0)).L(h-D,e-1).L(h-6,e-1).L(h-6,e).L(l+D,e).L(l+D,g+oe.y1).S(F);let Dt=ut.cerrar(),{lado:ee,e:Tt,pliegue:jt}=sn,ne=new Be(n-ee,e).L(n,e).L(n,e-ee).L(n-2*Tt,e-ee).L(n-2*Tt,e-ee+jt).L(n-Tt,e-ee+jt).L(n-Tt,e-Tt).L(n-ee+jt,e-Tt).L(n-ee+jt,e-2*Tt).L(n-ee,e-2*Tt).cerrar(),mt=new Be(0,0).L(h,0).L(h,20).S(_a(C,u,!1)).L(h,e).L(9.5,e).L(9.5,e-40.5).L(0,e-40.5).cerrar(),pt=[{id:"paredInt",nombre:"Pared interior",material:"EPS",capa:"EPS_PARED_INTERIOR",contorno:Ut},{id:"paredExt",nombre:"Pared exterior",material:"EPS",capa:"EPS_PARED_EXTERIOR",contorno:Rt},{id:"tapa",nombre:"Tapa superior",material:"EPS",capa:"EPS_TAPA",contorno:Dt},{id:"inserto",nombre:"Inserto superior OSB 9 \xD7 40",material:"OSB",capa:"OSB_INSERTO",contorno:Wi(0,e-40,9,e)},{id:"perfilTInt",nombre:"Perfil T acero galvanizado 0,5 mm \xB7 lado interior",material:"ACERO",capa:"ACERO_PERFIL_T",contorno:$(ht=>ht),islas:[Wi(9,28.75,15,38.85)],alojamiento:!0},{id:"perfilTExt",nombre:"Perfil T acero galvanizado 0,5 mm \xB7 lado exterior",material:"ACERO",capa:"ACERO_PERFIL_T",contorno:$(ht=>n-ht),islas:[Wi(n-15,28.75,n-9,38.85)],alojamiento:!0},...st?[{id:"laminaAcustica",nombre:`L\xE1mina ac\xFAstica de alta densidad ${c} mm`,material:"ACUSTICA",capa:"LAMINA_ACUSTICA",contorno:st,espesor:c}]:[],{id:"angulo",nombre:`\xC1ngulo de refuerzo ${sn.lado} \xD7 ${sn.lado} acero galvanizado ${sn.e} mm`,material:"ACERO",capa:"ACERO_ANGULO",contorno:ne}],It=Math.atan2(x-f,Ft),Kt=new Be(l,0).L(h,0).L(h,20).L(2*u-(u+d*Math.cos(T)),f+d*Math.sin(T)).A(u,f,d,Math.PI-w,!0).L(h,x).L(u+Ft,x).A(u,f,d,Math.PI-It,!0).L(l,x).L(l,f+d*Math.sin(w)).A(u,f,d,T,!0).L(l,20).cerrar(),Bt=ht=>new Be(l,x).L(l,g-oe.y1).S(R).L(l,ht).L(l+D,ht).L(l+D,g+oe.y1).S(F).L(l+D,x).cerrar(),re=[Bt(e),_a(Bt(e-1),u,!0),Wi(h-6,e-1,n-ee,e),new Be(n-ee+jt,e-Tt).L(n-Tt,e-Tt).L(n-Tt,e-ee+jt).L(n-2*Tt,e-ee+jt).L(n-2*Tt,e-2*Tt).L(n-ee+jt,e-2*Tt).cerrar(),Wi(n-1,e-30,n,e-ee),Wi(9,e-40.5,9.5,e),Wi(0,e-40.5,9,e-40)],kt={sup:Yl(s),int:Yl(r),ext:Yl(a)},lt=e+kt.sup;if(kt.sup||kt.int||kt.ext){let ht=[];for(let qt of[...pt.flatMap(vt=>[vt.contorno,...vt.islas||[]]),Kt,...re])for(let vt of qt)ht.push(ru(vt),au(vt));let Pt=(qt,vt,Ot,A)=>[...new Set(ht.filter(v=>Math.abs(v[qt]-vt)<1e-9).map(v=>v[1-qt]).filter(v=>v>Ot+1e-9&&v<A-1e-9))].sort((v,z)=>v-z),Xt=[];if(kt.sup){let qt=new Be(0,e);Pt(1,e,0,n).forEach(vt=>qt.L(vt,e)),Xt.push({id:"recSup",nombre:`Recrecido superior \xB7 taco EPS grafitado ${kt.sup} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"sup",espesor:kt.sup,contorno:qt.L(n,e).L(n,lt).L(0,lt).cerrar()})}let rt=qt=>{let vt=Pt(0,qt,0,lt);return kt.sup&&!vt.includes(e)&&vt.push(e),vt.sort((Ot,A)=>Ot-A)};if(kt.int){let qt=new Be(-kt.int,0).L(0,0);rt(0).forEach(vt=>qt.L(0,vt)),Xt.push({id:"recInt",nombre:`Recrecido interior \xB7 taco EPS grafitado ${kt.int} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"int",espesor:kt.int,contorno:qt.L(0,lt).L(-kt.int,lt).cerrar()})}if(kt.ext){let qt=new Be(n,0).L(n+kt.ext,0).L(n+kt.ext,lt).L(n,lt);rt(n).reverse().forEach(vt=>qt.L(n,vt)),Xt.push({id:"recExt",nombre:`Recrecido exterior \xB7 taco EPS grafitado ${kt.ext} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"ext",espesor:kt.ext,contorno:qt.cerrar()})}pt.push(...Xt)}let I={x0:kt.int?-kt.int:0,x1:n+kt.ext,y0:0,y1:lt,ancho:n+kt.int+kt.ext,alto:lt};return{P:n,L:t,H:e,a:l,b:h,rollo:{cx:u,cy:f,r:d,D:2*d},piezas:pt,testero:mt,abertura:{x0:l,x1:h},aire:{camara:Kt,holguras:re},lamina:{espesor:c,desarrollo:tt,yMax:c?et:0},rec:kt,envolvente:I,catalogo:ou({P:n,L:t,H:e})}}function xn(n,t=.5){let e=[];for(let i of n){if(i.t==="L"){e.push([i.x0,i.y0]);continue}let s=xa(i),r=Math.max(2,Math.ceil(Math.abs(s)*i.r/t));for(let a=0;a<r;a++){let o=i.a0+s*a/r;e.push([i.cx+i.r*Math.cos(o),i.cy+i.r*Math.sin(o)])}}return e}function Jl(n){let t=0;for(let e=0;e<n.length;e++){let[i,s]=n[e],[r,a]=n[(e+1)%n.length];t+=i*a-r*s}return t/2}function Sa(n,t=.2){return Math.abs(Jl(xn(n.contorno,t)))}var Kl=[12.5,15],Ql=[1,2],Ma={estandar:{nombre:"Placa de yeso laminado est\xE1ndar (tipo A)",corto:"est\xE1ndar",lambda:.25,masa:{12.5:8.6,15:10.5}},acustica:{nombre:"Placa de yeso ac\xFAstica de alta densidad",corto:"ac\xFAstica alta densidad",lambda:.27,masa:{12.5:12.8,15:15.5}}},Mp=n=>String(n).replace(".",",");function Yi(n,t={}){if(!n||!n.pyl)return null;let e={...Ma};for(let[c,l]of Object.entries(t||{}))e[c]={...e[c]||{},...l,masa:{...(e[c]||{}).masa||{},...(l||{}).masa||{}}};let i=e[n.pylTipo]?n.pylTipo:"estandar",s=e[i],r=Kl.includes(Number(n.pylEspesor))?Number(n.pylEspesor):12.5,a=Ql.includes(Number(n.pylCapas))?Number(n.pylCapas):1,o=(s.masa||{})[r]??0;return{tipo:i,capas:a,espesor:r,lambda:s.lambda,nombre:s.nombre,masa:a*o,masaPlaca:o,espesorTotal:a*r,texto:`${a===2?"2 \xD7 ":""}${Mp(r)} mm ${s.corto||s.nombre}`,clave:`${i}:${a}x${r}:${s.lambda}`}}var lu=[["EPS_PARED_INTERIOR",1,"CONTINUOUS"],["EPS_PARED_EXTERIOR",5,"CONTINUOUS"],["EPS_TAPA",3,"CONTINUOUS"],["OSB_INSERTO",30,"CONTINUOUS"],["ACERO_PERFIL_T",6,"CONTINUOUS"],["ACERO_ANGULO",6,"CONTINUOUS"],["LAMINA_ACUSTICA",14,"CONTINUOUS"],["EPS_RECRECIDO",8,"CONTINUOUS"],["PYL_OBRA",8,"CONTINUOUS"],["EJE_ROLLO",4,"DASHED"],["COTAS",2,"CONTINUOUS"],["TEXTO",7,"CONTINUOUS"]],Ce=n=>(Math.abs(n)<1e-9?0:n).toFixed(4),cu=n=>{let t=n*180/Math.PI%360;return t<0&&(t+=360),t},ba=class{constructor(){this.e=[],this.min=[1/0,1/0],this.max=[-1/0,-1/0],this.ox=0}ext(t,e){this.min=[Math.min(this.min[0],t),Math.min(this.min[1],e)],this.max=[Math.max(this.max[0],t),Math.max(this.max[1],e)]}linea(t,e,i,s,r){e+=this.ox,s+=this.ox,this.ext(e,i),this.ext(s,r),this.e.push("0","LINE","8",t,"10",Ce(e),"20",Ce(i),"30","0.0","11",Ce(s),"21",Ce(r),"31","0.0")}arco(t,e,i,s,r,a){e+=this.ox,this.ext(e-s,i-s),this.ext(e+s,i+s),this.e.push("0","ARC","8",t,"10",Ce(e),"20",Ce(i),"30","0.0","40",Ce(s),"50",cu(r).toFixed(6),"51",cu(a).toFixed(6))}circulo(t,e,i,s){e+=this.ox,this.ext(e-s,i-s),this.ext(e+s,i+s),this.e.push("0","CIRCLE","8",t,"10",Ce(e),"20",Ce(i),"30","0.0","40",Ce(s))}texto(t,e,i,s,r,a=!1,o=0){e+=this.ox,this.ext(e,i);let c=["0","TEXT","8",t,"10",Ce(e),"20",Ce(i),"30","0.0","40",Ce(s),"1",r];o&&c.push("50",o.toFixed(3)),a&&c.push("72","1","11",Ce(e),"21",Ce(i),"31","0.0"),this.e.push(...c)}contorno(t,e){for(let i of e)i.t==="L"?this.linea(t,i.x0,i.y0,i.x1,i.y1):xa(i)>0?this.arco(t,i.cx,i.cy,i.r,i.a0,i.a1):this.arco(t,i.cx,i.cy,i.r,i.a1,i.a0)}cota(t,e,i,s,r,a=3.5){let o="COTAS";if(r==="h"){let l=i,[h,d]=t,[u,f]=e;this.linea(o,h,d,h,l+Math.sign(l-d)*2),this.linea(o,u,f,u,l+Math.sign(l-f)*2),this.linea(o,h,l,u,l),this.linea(o,h-2/2,l-2/2,h+2/2,l+2/2),this.linea(o,u-2/2,l-2/2,u+2/2,l+2/2),this.texto(o,(h+u)/2,l+1.5,a,s,!0)}else{let l=i,[h,d]=t,[u,f]=e;this.linea(o,h,d,l+Math.sign(l-h)*2,d),this.linea(o,u,f,l+Math.sign(l-u)*2,f),this.linea(o,l,d,l,f),this.linea(o,l-2/2,d-2/2,l+2/2,d+2/2),this.linea(o,l-2/2,f-2/2,l+2/2,f+2/2),this.texto(o,l-1.5,(d+f)/2,a,s,!0,90)}}documento(){let e=this.min.map(a=>a-5),i=this.max.map(a=>a+5),s=["0","SECTION","2","HEADER","9","$ACADVER","1","AC1009","9","$DWGCODEPAGE","3","ANSI_1252","9","$INSBASE","10","0.0","20","0.0","30","0.0","9","$EXTMIN","10",Ce(e[0]),"20",Ce(e[1]),"30","0.0","9","$EXTMAX","10",Ce(i[0]),"20",Ce(i[1]),"30","0.0","9","$LIMMIN","10",Ce(e[0]),"20",Ce(e[1]),"9","$LIMMAX","10",Ce(i[0]),"20",Ce(i[1]),"9","$LTSCALE","40","5.0","0","ENDSEC"],r=["0","SECTION","2","TABLES","0","TABLE","2","LTYPE","70","2","0","LTYPE","2","CONTINUOUS","70","0","3","Solid line","72","65","73","0","40","0.0","0","LTYPE","2","DASHED","70","0","3","__ __ __","72","65","73","2","40","0.75","49","0.5","49","-0.25","0","ENDTAB","0","TABLE","2","LAYER","70",String(lu.length+1),"0","LAYER","2","0","70","0","62","7","6","CONTINUOUS",...lu.flatMap(([a,o,c])=>["0","LAYER","2",a,"70","0","62",String(o),"6",c]),"0","ENDTAB","0","TABLE","2","STYLE","70","1","0","STYLE","2","STANDARD","70","0","40","0.0","41","1.0","50","0.0","71","0","42","2.5","3","txt","4","","0","ENDTAB","0","ENDSEC"];return[...s,...r,"0","SECTION","2","ENTITIES",...this.e,"0","ENDSEC","0","EOF"].join(`\r
`)+`\r
`}};function hu(n){let t=new Uint8Array(n.length);for(let e=0;e<n.length;e++){let i=n.charCodeAt(e);t[e]=i<256?i:63}return t}function uu(n,t,e={}){let i=new ba;return du(i,n,t,e),i.documento()}function tc(n,t={}){let e=new ba,i=0;for(let{sec:s,cfg:r,titulo:a}of n){let o=s.envolvente||{x0:0,x1:s.P};e.ox=i+20-o.x0,du(e,s,r,{...t,titulo:a}),i+=o.x1-o.x0+20+330}return e.documento()}function du(n,t,e,{cotas:i=!0,pyl:s=!0,titulo:r=""}={}){for(let m of t.piezas){n.contorno(m.capa,m.contorno);for(let p of m.islas||[])n.contorno(m.capa,p)}let a=s?Yi(e,e.catalogoPlacas):null,o=t.envolvente||{x0:0,x1:t.P,y1:t.H},c=t.rec||{},l=o.y1;if(a){for(let m=0;m<a.capas;m++){let p=o.x0-m*a.espesor,y=o.x0-(m+1)*a.espesor;n.linea("PYL_OBRA",p,0,y,0),n.linea("PYL_OBRA",y,0,y,l),n.linea("PYL_OBRA",y,l,p,l)}n.texto("TEXTO",o.x0-a.espesorTotal/2,l/2,3,`PYL ${a.texto} (obra, solo c\xE1lculo)`,!0,90)}let{cx:h,cy:d,r:u}=t.rollo;if(n.circulo("EJE_ROLLO",h,d,u),n.linea("EJE_ROLLO",h-6,d,h+6,d),n.linea("EJE_ROLLO",h,d-6,h,d+6),n.texto("TEXTO",h,d-14,4,`\xD8 c\xE1mara rollo ${On(2*u)}`,!0),i){let{P:m,H:p,L:y}=t;n.cota([0,0],[m,0],-22,`${On(m)}`,"h"),n.cota([o.x1,0],[o.x1,p],o.x1+22,`${On(p)}`,"v"),(c.sup||c.int||c.ext)&&(n.cota([o.x0,0],[o.x1,0],-34,`total ${On(o.x1-o.x0)}`,"h"),n.cota([o.x1,0],[o.x1,l],o.x1+36,`total ${On(l)}`,"v"),c.sup&&n.cota([o.x1,p],[o.x1,l],o.x1+22,`${On(c.sup)}`,"v",3)),n.cota([0,d],[y,d],d+16,`${On(y)}`,"h",3),n.cota([m-15,d],[m,d],d+16,"15","h",3),n.cota([t.a,0],[t.b,0],-10,`abertura ${On(t.b-t.a)}`,"h",3)}n.texto("TEXTO",o.x0+2,l+10,5,"INTERIOR"),n.texto("TEXTO",o.x1-28,l+10,5,"EXTERIOR");let f=e.ancho+e.apoyoIzq+e.apoyoDer,g=[`AISLANTECH - Caj\xF3n t\xFAnel a medida - SECCI\xD3N TRANSVERSAL${r?" - "+r:""}`,`Profundidad ${t.P} mm \xB7 Pared interior ${t.L} mm \xB7 Altura ${t.H} mm \xB7 \xD8 c\xE1mara ${On(2*u)} mm`,`Longitud ${f} mm (hueco ${e.ancho} + apoyos ${e.apoyoIzq} / ${e.apoyoDer}) \xB7 Testeros OSB ${e.testero} mm`,`${e.referencia?"Ref.: "+e.referencia+" \xB7 ":""}Unidades: mm \xB7 Escala 1:1 \xB7 ${e.fecha||""}`];(c.sup||c.int||c.ext)&&g.splice(3,0,`Recrecidos EPS grafitado: superior ${c.sup||0} \xB7 interior ${c.int||0} \xB7 exterior ${c.ext||0} mm \xB7 secci\xF3n total ${On(o.x1-o.x0)} \xD7 ${On(l)} mm`),t.lamina&&t.lamina.espesor&&g.splice(3,0,`L\xE1mina ac\xFAstica de alta densidad ${t.lamina.espesor} mm en la cara de la pared interior (lado del rollo)`),t.catalogo||g.push("CONFIGURACI\xD3N PERSONALIZADA - pendiente de revisi\xF3n t\xE9cnica");let x=c.sup||c.int||c.ext?-46:-40;g.forEach((m,p)=>n.texto("TEXTO",o.x0,x-p*7,4,m))}function On(n){return Number.isInteger(n)?String(n):n.toFixed(1).replace(".",",")}var bp="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";function Je(){let n=new Uint8Array(16);globalThis.crypto.getRandomValues(n),n[6]=n[6]&15|64,n[8]=n[8]&63|128;let t=0n;for(let i of n)t=t<<8n|BigInt(i);let e="";for(let i=0;i<22;i++)e=bp[Number(t&63n)]+e,t>>=6n;return e}function Le(n){if(n==null)return"$";let t="";for(let e of String(n)){let i=e.codePointAt(0);e==="'"?t+="''":e==="\\"?t+="\\\\":i>=32&&i<=126?t+=e:i<=65535?t+="\\X2\\"+i.toString(16).toUpperCase().padStart(4,"0")+"\\X0\\":t+="\\X4\\"+i.toString(16).toUpperCase().padStart(8,"0")+"\\X0\\"}return`'${t}'`}function xe(n){if(!Number.isFinite(n))throw new Error("IFC: n\xFAmero no v\xE1lido");let t=(Math.abs(n)<1e-9?0:n).toPrecision(12).replace(/0+$/,"").replace(/\.$/,".");return!t.includes(".")&&!t.includes("e")&&(t+="."),t.replace("e","E").replace(/\.E/,".E")}var ec=class{constructor(){this.l=[]}add(t){return this.l.push(t),`#${this.l.length}`}texto(t){return["ISO-10303-21;","HEADER;",...t,"ENDSEC;","DATA;",...this.l.map((e,i)=>`#${i+1}=${e};`),"ENDSEC;","END-ISO-10303-21;",""].join(`
`)}},Ep={EPS:[.894,.906,.918],OSB:[.788,.635,.153],ACERO:[.663,.702,.741],ACUSTICA:[.365,.251,.216],NEOPOR:[.655,.678,.706]},Ap={EPS:".INSULATION.",OSB:".USERDEFINED.",ACERO:".USERDEFINED.",ACUSTICA:".USERDEFINED.",NEOPOR:".INSULATION."},Tp={EPS:"$",OSB:"'Tablero OSB'",ACERO:"'Pieza de acero galvanizado'",ACUSTICA:"'L\xE1mina ac\xFAstica'",NEOPOR:"'Recrecido'"};function fu(n,t={}){let e=new ec,i=t.lambdaFijos||{OSB:.13,ACERO:50},s=t.fecha||new Date,r=Math.floor(s.getTime()/1e3),a=(lt,I,ht)=>e.add(`IFCCARTESIANPOINT((${xe(lt)},${xe(I)},${xe(ht)}))`),o=(lt,I)=>e.add(`IFCCARTESIANPOINT((${xe(lt)},${xe(I)}))`),c=(lt,I,ht)=>e.add(`IFCDIRECTION((${xe(lt)},${xe(I)},${xe(ht)}))`),l=a(0,0,0),h=c(0,0,1),d=c(1,0,0),u=c(0,-1,0),f=(lt=l,I="$",ht="$")=>e.add(`IFCAXIS2PLACEMENT3D(${lt},${I},${ht})`),g=e.add("IFCORGANIZATION($,'AISLANTECH',$,$,$)"),x=e.add(`IFCPERSON($,${Le("Presupuestador web")},$,$,$,$,$,$)`),m=e.add(`IFCPERSONANDORGANIZATION(${x},${g},$)`),p=e.add(`IFCAPPLICATION(${g},'2',${Le("Presupuestador caj\xF3n t\xFAnel AISLANTECH")},'aislantech-cajon')`),y=e.add(`IFCOWNERHISTORY(${m},${p},$,.ADDED.,${r},$,$,${r})`),E=e.add("IFCSIUNIT(*,.LENGTHUNIT.,.MILLI.,.METRE.)"),M=e.add("IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.)"),T=e.add("IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.)"),w=e.add("IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.)"),_=e.add("IFCSIUNIT(*,.MASSUNIT.,.KILO.,.GRAM.)"),S=e.add("IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.DEGREE_CELSIUS.)"),C=e.add("IFCSIUNIT(*,.POWERUNIT.,$,.WATT.)"),R=e.add("IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)"),D=e.add("IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.KELVIN.)"),O=(lt,I)=>e.add(`IFCDERIVEDUNITELEMENT(${lt},${I})`),H=e.add(`IFCDERIVEDUNIT((${O(C,1)},${O(R,-1)},${O(D,-1)}),.THERMALCONDUCTANCEUNIT.,$)`),P=e.add(`IFCDERIVEDUNIT((${O(C,1)},${O(R,-2)},${O(D,-1)}),.THERMALTRANSMITTANCEUNIT.,$)`),F=e.add("IFCSIUNIT(*,.PRESSUREUNIT.,$,.PASCAL.)"),$=e.add("IFCSIUNIT(*,.TIMEUNIT.,$,.SECOND.)"),k=e.add(`IFCDERIVEDUNIT((${O(R,1)},${O($,-1)}),.LINEARVELOCITYUNIT.,$)`),st=e.add("IFCMONETARYUNIT('EUR')"),W=e.add(`IFCUNITASSIGNMENT((${[E,M,T,w,_,S,H,P,F,$,k,st].join(",")}))`),tt=e.add(`IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,${f()},$)`),et=e.add(`IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,${tt},$,.MODEL_VIEW.,$)`),At=e.add(`IFCPROJECT('${Je()}',${y},${Le(t.nombreProyecto||"Presupuesto caj\xF3n t\xFAnel")},${Le("Generado por el presupuestador de caj\xF3n t\xFAnel a medida de AISLANTECH")},$,$,$,(${tt}),${W})`),Ut=e.add(`IFCLOCALPLACEMENT($,${f()})`),Y=e.add(`IFCSITE('${Je()}',${y},'Emplazamiento',$,$,${Ut},$,$,.ELEMENT.,$,$,$,$,$)`),yt=e.add(`IFCLOCALPLACEMENT(${Ut},${f()})`),Rt=e.add(`IFCBUILDING('${Je()}',${y},'Edificio',$,$,${yt},$,$,.ELEMENT.,$,$,$)`),Ft=e.add(`IFCLOCALPLACEMENT(${yt},${f()})`),ut=e.add(`IFCBUILDINGSTOREY('${Je()}',${y},'Planta',$,$,${Ft},$,$,.ELEMENT.,0.)`);e.add(`IFCRELAGGREGATES('${Je()}',${y},$,$,${At},(${Y}))`),e.add(`IFCRELAGGREGATES('${Je()}',${y},$,$,${Y},(${Rt}))`),e.add(`IFCRELAGGREGATES('${Je()}',${y},$,$,${Rt},(${ut}))`);let Dt=new Map,ee=new Map,Tt=(lt,I,ht,Pt,Xt)=>{let rt=`${lt}|${I}|${ht}`;if(Dt.has(rt))return Dt.get(rt);let qt=e.add(`IFCMATERIAL(${Le(I)},$,${Le(Pt)})`),vt=[`IFCPROPERTYSINGLEVALUE('ThermalConductivity',$,IFCTHERMALCONDUCTIVITYMEASURE(${xe(ht)}),$)`].map(A=>e.add(A));e.add(`IFCMATERIALPROPERTIES('Pset_MaterialThermal',$,(${vt.join(",")}),${qt})`),Xt&&e.add(`IFCMATERIALPROPERTIES('Pset_MaterialCommon',$,(${e.add(`IFCPROPERTYSINGLEVALUE('MassDensity',$,IFCMASSDENSITYMEASURE(${xe(Xt)}),$)`)}),${qt})`);let Ot={m:qt,piezas:[],clave:lt};return Dt.set(rt,Ot),Ot},jt=lt=>{if(ee.has(lt))return ee.get(lt);let[I,ht,Pt]=Ep[lt]||[.7,.7,.7],Xt=e.add(`IFCSURFACESTYLE(${Le(lt)},.BOTH.,(${e.add(`IFCSURFACESTYLESHADING(${e.add(`IFCCOLOURRGB($,${xe(I)},${xe(ht)},${xe(Pt)})`)},0.)`)}))`);return ee.set(lt,Xt),Xt},ne=lt=>{let ht=xn(lt,.5).map(([Pt,Xt])=>o(Pt,Xt));return ht.push(ht[0]),e.add(`IFCPOLYLINE((${ht.join(",")}))`)},nt=(lt,I,ht,Pt)=>e.add(`IFCPOLYLINE((${[o(lt,I),o(ht,I),o(ht,Pt),o(lt,Pt),o(lt,I)].join(",")}))`),mt=(lt,I,ht)=>e.add(`IFCEXTRUDEDAREASOLID(${lt},${f(a(0,ht,0),u,d)},${c(0,0,1)},${xe(ht-I)})`),pt=(lt,I,ht)=>I&&I.length?e.add(`IFCARBITRARYPROFILEDEFWITHVOIDS(.AREA.,${Le(ht)},${ne(lt)},(${I.map(ne).join(",")}))`):e.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,${Le(ht)},${ne(lt)})`),It=(lt,I)=>{for(let ht of lt)e.add(`IFCSTYLEDITEM(${ht},(${jt(I)}),$)`);return e.add(`IFCPRODUCTDEFINITIONSHAPE($,$,(${e.add(`IFCSHAPEREPRESENTATION(${et},'Body','SweptSolid',(${lt.join(",")}))`)}))`)},Z=(lt,I,ht)=>e.add(`IFCPROPERTYSINGLEVALUE(${Le(lt)},${ht?Le(ht):"$"},${I},$)`),Kt=(lt,I,ht)=>{let Pt=e.add(`IFCPROPERTYSET('${Je()}',${y},${Le(lt)},$,(${ht.join(",")}))`);e.add(`IFCRELDEFINESBYPROPERTIES('${Je()}',${y},$,$,(${I.join(",")}),${Pt})`)},Bt=[],re=0;n.forEach((lt,I)=>{let{sec:ht,cfg:Pt,pre:Xt,termico:rt}=lt,qt=Pt.ancho+Pt.apoyoIzq+Pt.apoyoDer,vt=Pt.testero,Ot=0,A=qt,v=["Caj\xF3n t\xFAnel",lt.titulo,Pt.referencia].filter(Boolean).join(" \xB7 "),z=e.add(`IFCLOCALPLACEMENT(${Ft},${f(a(re,0,0))})`),at=ht.envolvente||{x0:0,x1:ht.P,y1:ht.H},J=ht.rec||{},gt=!!(J.sup||J.int||J.ext);re+=at.x1-at.x0+600;let St=`P ${ht.P} \xD7 H ${ht.H} \xD7 L ${qt} mm \xB7 pared interior ${ht.L} mm \xB7 \xD8 c\xE1mara ${+ht.rollo.D.toFixed(1)} mm${gt?` \xB7 recrecidos sup. ${J.sup||0} / int. ${J.int||0} / ext. ${J.ext||0} mm (total ${at.x1-at.x0} \xD7 ${at.y1})`:""}`,j=e.add(`IFCELEMENTASSEMBLY('${Je()}',${y},${Le(v)},${Le(St)},${Le("Caj\xF3n t\xFAnel de persiana")},${z},$,${Le(Pt.referencia||null)},.FACTORY.,.USERDEFINED.)`);Bt.push(j);let K=[],_t=(ot,Jt,be,Fe,_n=null)=>{let wn=e.add(`IFCLOCALPLACEMENT(${z},${f()})`),un=e.add(`IFCBUILDINGELEMENTPART('${Je()}',${y},${Le(ot)},${Le(_n)},${Tp[Jt]},${wn},${It(Fe,Jt)},$,${Ap[Jt]})`);return K.push(un),be.piezas.push(un),un},L=lt.lamina||{};for(let ot of ht.piezas){let Jt=va.includes(ot.id),be=[mt(pt(ot.contorno,ot.islas,ot.nombre),Jt?Ot+vt:Ot,Jt?A-vt:A)],Fe;if(ot.material==="EPS")Fe=Tt("EPS",lt.matEPS.nombre,lt.matEPS.lambda,"Aislamiento",lt.matEPS.densidad);else if(ot.material==="NEOPOR"){let _n=lt.matRec||lt.matEPS;Fe=Tt("NEOPOR",_n.nombre,_n.lambda,"Aislamiento",_n.densidad)}else ot.material==="OSB"?Fe=Tt("OSB","Tablero OSB",i.OSB,"Madera"):ot.material==="ACUSTICA"?Fe=Tt("ACUSTICA",`${L.nombre||"L\xE1mina ac\xFAstica de alta densidad"} (\u03BB provisional)`,L.lambda??.25,"Ac\xFAstico"):Fe=Tt("ACERO","Acero galvanizado",i.ACERO,"Acero",7850);if(ot.id==="angulo"){let{lado:_n,e:wn}=sn,un=ht.P,da=ht.H,Gi=(ii,nr,fa,pa)=>e.add(`IFCEXTRUDEDAREASOLID(${e.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,${nt(ii,nr,fa,pa)})`)},${f()},${h},${xe(da)})`);be.push(Gi(un,Ot,un+wn,Ot+_n),Gi(un-_n,Ot-wn,un+wn,Ot),Gi(un,A-_n,un+wn,A),Gi(un-_n,A,un+wn,A+wn))}_t(ot.nombre,ot.material,Fe,be,ot.alojamiento?"Geometr\xEDa del alojamiento del perfil; la chapa de 0,5 mm va plegada dentro":null)}let Q=Tt("OSB","Tablero OSB",i.OSB,"Madera"),q=()=>e.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,'Testero',${ne(ht.testero)})`);_t(`Testero izquierdo OSB ${vt} mm`,"OSB",Q,[mt(q(),Ot,Ot+vt)]),_t(`Testero derecho OSB ${vt} mm`,"OSB",Q,[mt(q(),A-vt,A)]),e.add(`IFCRELAGGREGATES('${Je()}',${y},$,$,${j},(${K.join(",")}))`);let ct=ot=>`IFCPOSITIVELENGTHMEASURE(${xe(ot)})`,it=ot=>`IFCLABEL(${Le(ot)})`,xt=ot=>`IFCTEXT(${Le(ot)})`,Ht=[Z("Fabricante",it("AISLANTECH")),Z("Producto",it("Caj\xF3n t\xFAnel a medida")),Z("Referencia",it(Pt.referencia||"\u2014")),Z("TipoSeccion",it(ht.catalogo?"Cat\xE1logo":"Personalizada (requiere revisi\xF3n t\xE9cnica)")),Z("Profundidad",ct(ht.P)),Z("Altura",ct(ht.H)),Z("ParedInterior",ct(ht.L),"Espesor m\xEDnimo de la pared interior frente al rollo"),Z("ParedExterior",ct(15),"Espesor m\xEDnimo de la pared exterior frente al rollo"),Z("Longitud",ct(qt)),Z("AnchoHueco",ct(Pt.ancho)),Z("ApoyoIzquierdo",ct(Pt.apoyoIzq)),Z("ApoyoDerecho",ct(Pt.apoyoDer)),Z("DiametroCamaraRollo",ct(ht.rollo.D)),Z("AberturaInferior",ct(ht.b-ht.a)),Z("Testeros",it(`2 \xD7 OSB ${vt} mm`)),Z("MaterialAislante",it(lt.matEPS.nombre)),Z("LambdaAislante",`IFCTHERMALCONDUCTIVITYMEASURE(${xe(lt.matEPS.lambda)})`),Z("PerfilesT",it("2 \xD7 perfil T de acero galvanizado plegado 0,5 mm")),Z("AnguloRefuerzo",it(`${sn.lado} \xD7 ${sn.lado} mm acero galvanizado ${sn.e} mm con pliegues de ${sn.pliegue} mm`)),Z("LaminaAcustica",it(ht.lamina&&ht.lamina.espesor?`${L.nombre||"L\xE1mina ac\xFAstica de alta densidad"} ${ht.lamina.espesor} mm (cara del rollo, pared interior)`:"Sin l\xE1mina")),Z("Recrecidos",it(gt?`${(lt.matRec||lt.matEPS).nombre}: superior ${J.sup||0} \xB7 interior ${J.int||0} \xB7 exterior ${J.ext||0} mm`:"Sin recrecidos"),"Tacos pegados al caj\xF3n en toda su longitud"),...gt?[Z("AnchoTotalSeccion",ct(at.x1-at.x0),"Profundidad con recrecidos"),Z("AltoTotalSeccion",ct(at.y1),"Altura con recrecido superior")]:[],Z("PlacaYesoEnCalculo",`IFCBOOLEAN(${lt.placa?".T.":".F."})`,"Placa de yeso de obra considerada solo en el c\xE1lculo; no se suministra"),...lt.placa?[Z("PlacaYeso",it(`${lt.placa.texto} \xB7 ${lt.placa.masa} kg/m\xB2 \xB7 \u03BB ${lt.placa.lambda}`),"Obra; no forma parte del suministro")]:[],Z("Cantidad",`IFCCOUNTMEASURE(${Math.max(1,Math.floor(Pt.cantidad||1))})`)];Xt&&Ht.push(Z("PrecioUnitarioSinIVA",`IFCMONETARYMEASURE(${xe(Xt.unidad)})`,"Orientativo, sujeto a revisi\xF3n t\xE9cnica")),Kt("Pset_AislantechCajonTunel",[j],Ht);let ae=t.condiciones||{},ft=rt?[Z("ThermalTransmittance",`IFCTHERMALTRANSMITTANCEMEASURE(${xe(+rt.U.toFixed(3))})`,"Usb del caj\xF3n aislado (EN ISO 10077-2)"),Z("L2D",`IFCREAL(${xe(+rt.L2D.toFixed(4))})`,"Coeficiente de acoplamiento t\xE9rmico 2D, W/(m\xB7K)"),Z("fRsi",`IFCPOSITIVERATIOMEASURE(${xe(+rt.fRsi.toFixed(3))})`,`EN ISO 13788 \xB7 Rsi 0,25 \xB7 criterio \u2265 ${rt.fRsiMin??ae.fRsiMin??.7}`),Z("CumpleFRsi",`IFCBOOLEAN(${rt.cumpleFRsi?".T.":".F."})`),Z("TsiMin",`IFCTHERMODYNAMICTEMPERATUREMEASURE(${xe(+rt.tsiMin.toFixed(2))})`,`\u03B8i ${rt.ti} \xB0C / \u03B8e ${rt.te} \xB0C`),Z("Metodo",xt(`Diferencias finitas 2D, n\xFAcleo Aislantherm ${rt.version||t.nucleo||""}; caj\xF3n aislado, base y coronaci\xF3n adiab\xE1ticas`))]:[Z("Estado",it("Sin calcular"),"Calcula la t\xE9rmica en el presupuestador antes de exportar")];Kt("Pset_AislantechCajonTermico",[j],ft);let Nt=lt.persiana;if(Nt){let ot=Fe=>`IFCBOOLEAN(${Fe?".T.":".F."})`,Jt=Nt.viento,be=[Z("AltoHueco",ct(Nt.alto)),Z("SistemaLama",it(Nt.sistema)),Z("DiametroEje",ct(Nt.eje)),Z("DiametroRollo",ct(+Nt.D.toFixed(1)),"Persiana subida, \u221A(eje\xB2 + k \xB7 alto); estimaci\xF3n"),Z("RolloCabeEnCamara",ot(Nt.cabe)),Z("Estado",it({ok:"Cumple",panos:`Necesita ${Jt&&Jt.panos} pa\xF1os`,consultar:"Fuera de la tabla ensayada: consultar","no-cabe":"El rollo no cabe en la c\xE1mara"}[Nt.estado]))];Jt&&be.push(Z("ZonaEolica",it(Jt.zona),"CTE DB-SE-AE, Anejo D, Figura D.1"),Z("VelocidadBasica",`IFCLINEARVELOCITYMEASURE(${xe(Jt.vb)})`),Z("GradoAspereza",it(Jt.entorno)),Z("AlturaReferencia",ct(Jt.altura*1e3),"Altura del hueco m\xE1s alto de la obra"),Z("PresionViento",`IFCPRESSUREMEASURE(${xe(Math.round(Jt.pa))})`,`p = \xBD\xB71,25\xB7vb\xB2\xB7ce\xB7Cp, Cp ${lt.cp??.18}`),Z("ClaseVientoRequerida",it(Jt.clase||"< V2"),"UNE-EN 13659"),...Jt.fuera?[]:[Z("AnchoMaximoPano",ct(Math.round(Jt.anchoMax))),Z("NumeroPanos",`IFCCOUNTMEASURE(${Jt.panos})`)]),Nt.estado!=="ok"&&Nt.alternativa&&be.push(Z("SistemaAlternativo",it(`${Nt.alternativa.sistema} \xB7 eje \xD8 ${Nt.alternativa.eje}`))),Kt("Pset_AislantechPersiana",[j],be)}let Zt=Xt&&Xt.medidas;if(Zt){let ot=[e.add(`IFCQUANTITYLENGTH('Longitud',$,$,${xe(qt)},$)`),e.add(`IFCQUANTITYVOLUME('VolumenAislante',$,$,${xe(Zt.volEPS)},$)`),e.add(`IFCQUANTITYAREA('SuperficieTesteros',$,$,${xe(Zt.m2Testeros)},$)`),e.add(`IFCQUANTITYLENGTH('LongitudPerfilesT',$,$,${xe(Zt.mlPerfiles*1e3)},$)`),e.add(`IFCQUANTITYLENGTH('LongitudAngulo',$,$,${xe(Zt.mlAngulo*1e3)},$)`)];Zt.m2Lamina>0&&ot.push(e.add(`IFCQUANTITYAREA('SuperficieLaminaAcustica',$,$,${xe(Zt.m2Lamina)},$)`)),Zt.volRecrecido>0&&ot.push(e.add(`IFCQUANTITYVOLUME('VolumenRecrecidos',$,$,${xe(Zt.volRecrecido)},$)`));let Jt=e.add(`IFCELEMENTQUANTITY('${Je()}',${y},'Qto_AislantechCajonTunel',$,$,(${ot.join(",")}))`);e.add(`IFCRELDEFINESBYPROPERTIES('${Je()}',${y},$,$,(${j}),${Jt})`)}}),e.add(`IFCRELCONTAINEDINSPATIALSTRUCTURE('${Je()}',${y},$,$,(${Bt.join(",")}),${ut})`);for(let{m:lt,piezas:I}of Dt.values())I.length&&e.add(`IFCRELASSOCIATESMATERIAL('${Je()}',${y},$,$,(${I.join(",")}),${lt})`);let kt=s.toISOString().slice(0,19);return e.texto(["FILE_DESCRIPTION(('ViewDefinition [ReferenceView_V1.2]'),'2;1');",`FILE_NAME(${Le(t.nombreArchivo||"cajon_tunel.ifc")},'${kt}',(''),('AISLANTECH'),'Presupuestador cajon tunel','Presupuestador cajon tunel AISLANTECH','');`,"FILE_SCHEMA(('IFC4'));"])}var wp={densidadEPS:20,densidadOSB:600,pyl_kg_m2:8.6,densidadLamina:1600,A0:10,masaMinimaFiable:5},pu=n=>Math.max(0,n<=150?16.6*Math.log10(n)+5:36.5*Math.log10(n)-38.5);function Ea(n,t,e={}){let i={...wp,...e},s=n.H,r=s-40,a=n.piezas.find(T=>T.id==="paredInt"),o=Sa(a)/s,c=n.rec&&n.rec.int||0,l=(i.densidadRecrecido??i.densidadEPS)*c/1e3,h=i.densidadEPS*o/1e3+l,d=t.pyl?i.masaPlaca??i.pyl_kg_m2:0,u=n.lamina&&n.lamina.espesor||0,f=i.densidadLamina*u/1e3,g=h+f+d,x=h+i.densidadOSB*9/1e3+d,m=(u&&n.lamina.yMax?n.lamina.yMax:r)/s,p=pu(g),y=pu(x),E=-10*Math.log10(m*10**(-p/10)+(1-m)*10**(-y/10)),M=s*(t.ancho+t.apoyoIzq+t.apoyoDer)/1e6;return{RA:E,rInf:p,rSup:y,mInf:g,mSup:x,S:M,Dne:E+10*Math.log10(i.A0/M),fiable:g>=i.masaMinimaFiable,lamina:u,pyl:!!t.pyl,mPyl:d,mRec:l}}var mu="Valor orientativo, calculado por inferencia: ley de masa emp\xEDrica del DB-HR (RA = 16,6\xB7log m + 5) sobre la pared interior del caj\xF3n y normalizaci\xF3n a 10 m\xB2 para elementos peque\xF1os. No es un ensayo: no sustituye al Dn,e,w (C; Ctr) medido seg\xFAn UNE-EN ISO 10140-2 y UNE-EN ISO 717-1, ni sirve para justificar el DB-HR, que pide el Dn,e,Atr de ensayo. No tiene en cuenta rendijas, juntas, testeros, transmisiones por la obra ni la rigidez del EPS. En la pr\xE1ctica, la estanqueidad de las juntas suele decidir el aislamiento real.";function Un(n,t){return(n.materiales||[]).find(e=>e.id===t)||(n.materiales||[])[0]}function nc(n){return Un(n,(n.recrecido||{}).material||"eps_g")}function Rp(n,t){let e=t.ancho+t.apoyoIzq+t.apoyoDer,i=t.testero,s={};for(let l of n.piezas)s[l.id]=Sa(l);let r=n.piezas.filter(l=>l.recrecido),a=Math.abs(Jl(xn(n.testero,.2))),o=e-2*i,c=l=>l/1e9;return{longitud:e,volEPS:c(s.paredExt*e+(s.paredInt+s.tapa)*o),mlInserto:e/1e3,mlPerfiles:(e+o)/1e3,mlAngulo:(e+2*n.H)/1e3,m2Testeros:2*a/1e6,volRecrecido:c(r.reduce((l,h)=>l+s[h.id],0)*e),mlRecrecido:r.length*e/1e3,m2Lamina:n.lamina&&n.lamina.espesor?n.lamina.desarrollo*o/1e6:0,areaSeccion:{...s,testero:a}}}function Ta(n,t,e){let i=Rp(n,t),s=Un(e,t.material),r=Math.max(1,Math.floor(t.cantidad||1)),a=[],o=(u,f,g,x)=>a.push({concepto:u,cant:f,ud:g,precio:x,importe:f*x});if(o(`${s.nombre} (paredes y tapa)`,i.volEPS,"m\xB3",s.precio_m3??e.eps_m3),o("Inserto OSB 9 \xD7 40 mm",i.mlInserto,"m",e.osbInserto_ml),o("Perfiles T acero galvanizado 0,5 mm (2 uds.)",i.mlPerfiles,"m",e.perfilT_ml??e.pvcPerfil_ml),o(`\xC1ngulo de refuerzo ${sn.lado} \xD7 ${sn.lado} acero galvanizado`,i.mlAngulo,"m",e.angulo_ml??0),o(`Testeros OSB ${t.testero} mm (2 uds.)`,i.m2Testeros,"m\xB2",e.testero_m2[t.testero]),o("Corte CNC y montaje",i.longitud/1e3,"m",e.manoObra_ml),o("Preparaci\xF3n de pedido",1,"ud",e.fijoUnidad),i.m2Lamina>0){let u=e.laminaAcustica||{},f=n.lamina.espesor;o(`${u.nombre||"L\xE1mina ac\xFAstica de alta densidad"} ${f} mm`,i.m2Lamina,"m\xB2",(u.precio_m2||{})[f]??0)}if(i.volRecrecido>0){let u=nc(e),f=n.rec,g=[f.sup&&`sup. ${f.sup}`,f.int&&`int. ${f.int}`,f.ext&&`ext. ${f.ext}`].filter(Boolean).join(" \xB7 ");o(`Recrecidos ${u.nombre} (${g} mm)`,i.volRecrecido,"m\xB3",u.precio_m3??e.eps_m3),o("Corte y pegado de recrecidos",i.mlRecrecido,"m",e.recrecido_ml??0)}let c=a.reduce((u,f)=>u+f.importe,0),l=!n.catalogo&&e.recargoPersonalizada>0?e.recargoPersonalizada:0,h=sr(c*e.coeficienteVenta*(1+l)),d=sr(h*r);return{medidas:i,lineas:a,coste:c,recargo:l,unidad:h,cantidad:r,base:d,moneda:e.moneda}}function ic(n,t){let e=sr(n.reduce((s,r)=>s+r,0)),i=sr(e*t.iva);return{base:e,iva:i,total:sr(e+i)}}var sr=n=>Math.round(n*100)/100;function sc(n,t){let e=[],i=(o,c,l,h)=>{(!Number.isFinite(o)||o<l||o>h)&&e.push(`${c}: entre ${l} y ${h} mm`)};i(n.ancho,"Ancho del hueco",t.anchoMin,t.anchoMax),i(n.apoyoIzq,"Apoyo izquierdo",t.apoyoMin,t.apoyoMax),i(n.apoyoDer,"Apoyo derecho",t.apoyoMin,t.apoyoMax);let s=n.ancho+n.apoyoIzq+n.apoyoDer;Number.isFinite(s)&&s>t.longitudMax&&e.push(`Longitud total ${s} mm: supera el m\xE1ximo de fabricaci\xF3n (${t.longitudMax} mm)`);let r=t.recrecidoMin??bi.min,a=t.recrecidoMax??bi.max;for(let[o,c]of[["recSup","Recrecido superior"],["recInt","Recrecido interior"],["recExt","Recrecido exterior"]]){let l=n[o]??0;l===0||Number.isFinite(l)&&l>=r&&l<=a||e.push(`${c}: 0 (sin recrecido) o entre ${r} y ${a} mm`)}return n.personalizada?e.push(...Zl(n)):qi(n.P,n.L)||e.push(`Profundidad ${n.P} mm con pared interior ${n.L} mm: combinaci\xF3n no disponible en cat\xE1logo`),n.cantidad>=1&&n.cantidad<=t.cantidadMax||e.push(`Cantidad: entre 1 y ${t.cantidadMax}`),e}var Cp={EPS:"#e4e7ea",OSB:"#d8b43a",ACERO:"#6f7b86",ACUSTICA:"#5d4037",NEOPOR:"#b0b6bd"},Ai=n=>(Number.isInteger(n)?n:+n.toFixed(1)).toString().replace(".",",");function wa(n,t,e){let i=Yi(t,e),s=i?i.espesorTotal:0,{P:r,H:a}=n,o=n.envolvente||{x0:0,x1:r,y1:a},c=n.rec||{},l=!!(c.sup||c.int||c.ext),h=42,d=i?s+2:0,u=l?22:0,f=o.y1,g=[o.x0-h-d,-h,o.x1-o.x0+2*h+d+u,f+2*h+8+u],x=_=>f-_,m=_=>"M"+xn(_,.4).map(([S,C])=>`${S.toFixed(2)},${x(C).toFixed(2)}`).join("L")+"Z",p=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${g.join(" ")}" class="svg-seccion" role="img" aria-label="Secci\xF3n transversal del caj\xF3n">`;if(p+='<defs><pattern id="tramaPyl" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="#bbb" stroke-width="1"/></pattern></defs>',i)for(let _=0;_<i.capas;_++)p+=`<rect x="${o.x0-(_+1)*i.espesor}" y="0" width="${i.espesor}" height="${f}" fill="url(#tramaPyl)" stroke="#999" stroke-width=".5"><title>Placa de yeso ${i.texto} (obra; solo c\xE1lculo, no se suministra)</title></rect>`;let{cx:y,cy:E,r:M}=n.rollo;for(let _ of n.piezas){p+=`<path d="${m(_.contorno)}" fill="${Cp[_.material]}" stroke="#333" stroke-width=".45"><title>${_.nombre} (${_.material})</title></path>`;for(let S of _.islas||[])p+=`<path d="${m(S)}" fill="none" stroke="#333" stroke-width=".3"/>`}p+=`<circle cx="${y}" cy="${x(E)}" r="${M}" fill="none" stroke="#1976d2" stroke-width=".5" stroke-dasharray="4 2"/>`,p+=`<text x="${y}" y="${x(E)+4}" class="t-diam" text-anchor="middle">\xD8 ${Ai(2*M)}</text>`;let T=(_,S,C,R)=>`<g class="cota"><line x1="${_}" y1="${C}" x2="${S}" y2="${C}"/><line x1="${_}" y1="${C-4}" x2="${_}" y2="${C+4}"/><line x1="${S}" y1="${C-4}" x2="${S}" y2="${C+4}"/><text x="${(_+S)/2}" y="${C-3}" text-anchor="middle">${R}</text></g>`,w=(_,S,C,R)=>`<g class="cota"><line x1="${C}" y1="${_}" x2="${C}" y2="${S}"/><line x1="${C-4}" y1="${_}" x2="${C+4}" y2="${_}"/><line x1="${C-4}" y1="${S}" x2="${C+4}" y2="${S}"/><text x="${C+5}" y="${(_+S)/2}" transform="rotate(90 ${C+5} ${(_+S)/2})" text-anchor="middle">${R}</text></g>`;return p+=T(0,r,x(0)+26,Ai(r)),p+=w(x(a),x(0),o.x1+18,Ai(a)),l&&(p+=T(o.x0,o.x1,x(0)+46,"total "+Ai(o.x1-o.x0)),p+=w(x(f),x(0),o.x1+40,"total "+Ai(f)),c.sup&&(p+=w(x(f),x(a),o.x1+18,Ai(c.sup)))),p+=T(0,n.L,x(E)-8,Ai(n.L)),p+=T(n.a,n.b,x(0)+12,"abertura "+Ai(n.b-n.a)),p+=`<text x="${o.x0}" y="${-h+16}" class="t-lado int">INTERIOR</text><text x="${o.x1}" y="${-h+16}" text-anchor="end" class="t-lado ext">EXTERIOR</text>`,p+"</svg>"}var Fi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ku=0,Gc=1,Qu=2;var jr=1,td=2,Hs=3,zi=0,cn=1,Pn=2,ss=0,$s=1,Hc=2,$c=3,Wc=4,ed=5;var rs=100,nd=101,id=102,sd=103,rd=104,ad=200,od=201,ld=202,cd=203,Xc=204,qc=205,hd=206,ud=207,dd=208,fd=209,pd=210,md=211,gd=212,_d=213,xd=214,io=0,so=1,ro=2,Is=3,ao=4,oo=5,lo=6,co=7,Yc=0,yd=1,vd=2,Qn=0,jc=1,Zc=2,Jc=3,Kc=4,Qc=5,th=6,eh=7;var nh=300,as=301,Ws=302,Ho=303,$o=304,ho=1e3,Yn=1001,uo=1002,We=1003,Sd=1004;var Zr=1005;var on=1006,Wo=1007;var _i=1008;var pn=1009,ih=1010,sh=1011,Xs=1012,Xo=1013,Vn=1014,Gn=1015,Hn=1016,qo=1017,Yo=1018,os=1020,rh=35902,ah=35899,oh=1021,lh=1022,$n=1023,fi=1026,xi=1027,ch=1028,jo=1029,ki=1030,Zo=1031;var Jo=1033,Jr=33776,Kr=33777,Qr=33778,ta=33779,Ko=35840,Qo=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37488,al=37489,ea=37490,ol=37491,ll=37808,cl=37809,hl=37810,ul=37811,dl=37812,fl=37813,pl=37814,ml=37815,gl=37816,_l=37817,xl=37818,yl=37819,vl=37820,Sl=37821,Ml=36492,bl=36494,El=36495,Al=36283,Tl=36284,na=36285,wl=36286;var mr=2300,fo=2301,eo=2302,Ic=2303,Pc=2400,Lc=2401,Dc=2402;var Md=3200;var Rl=0,bd=1,yi="",Sn="srgb",gr="srgb-linear",_r="linear",ve="srgb";var no=7680;var Ed=519,Ad=512,Td=513,wd=514,hh=515,Rd=516,Cd=517,uh=518,dh=519,Id=35044;var fh="300 es",Cn=2e3,Ps=2001;function Ip(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Pp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pd(){let n=xr("canvas");return n.style.display="block",n}var gu={},Ls=null;function ph(...n){let t="THREE."+n.shift();Ls?Ls("log",t,...n):console.log(t,...n)}function Ld(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Yt(...n){n=Ld(n);let t="THREE."+n.shift();if(Ls)Ls("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Qt(...n){n=Ld(n);let t="THREE."+n.shift();if(Ls)Ls("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ur(...n){let t=n.join(" ");t in gu||(gu[t]=!0,Yt(...n))}function Dd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Nd={[io]:io,[ro]:lo,[ao]:ao,[Is]:oo,[so]:so,[lo]:ro,[co]:co,[oo]:Is},kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_u=1234567,Rs=Math.PI/180,Ds=180/Math.PI;function ls(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function mh(n,t){return(n%t+t)%t}function Lp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Dp(n,t,e){return n!==t?(e-n)/(t-n):0}function dr(n,t,e){return(1-e)*n+e*t}function Np(n,t,e,i){return dr(n,t,1-Math.exp(-e*i))}function Op(n,t=1){return t-Math.abs(mh(n,t*2)-t)}function Up(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Fp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Bp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function zp(n,t){return n+Math.random()*(t-n)}function kp(n){return n*(.5-Math.random())}function Vp(n){n!==void 0&&(_u=n);let t=_u+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gp(n){return n*Rs}function Hp(n){return n*Ds}function $p(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Wp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xp(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*h,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*h,o*l);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _h(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Od(n,t){if(t.constructor===Float32Array)return n;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ud(n,t){if(t.constructor===Float32Array)return n;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ia={DEG2RAD:Rs,RAD2DEG:Ds,generateUUID:ls,clamp:le,euclideanModulo:mh,mapLinear:Lp,inverseLerp:Dp,lerp:dr,damp:Np,pingpong:Op,smoothstep:Up,smootherstep:Fp,randInt:Bp,randFloat:zp,randFloatSpread:kp,seededRandom:Vp,degToRad:Gp,radToDeg:Hp,isPowerOfTwo:$p,ceilPowerOfTwo:Wp,floorPowerOfTwo:gh,setQuaternionFromProperEuler:Xp,normalize:Ud,denormalize:Od},bh=class bh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bh.prototype.isVector2=!0;var dt=bh,Mn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||c!==u||l!==f||h!==g){let m=c*u+l*f+h*g+d*x;m<0&&(u=-u,f=-f,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let y=Math.acos(m),E=Math.sin(y);p=Math.sin(p*y)/E,o=Math.sin(o*y)/E,c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+x*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+x*o;let y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=y,l*=y,h*=y,d*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-o*f,t[e+2]=l*g+h*f+o*u-c*d,t[e+3]=h*g-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),u=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Eh=class Eh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Eh.prototype.isVector3=!0;var U=Eh,rc=new U,xu=new Mn,Ah=class Ah{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],y=s[1],E=s[4],M=s[7],T=s[2],w=s[5],_=s[8];return r[0]=a*x+o*y+c*T,r[3]=a*m+o*E+c*w,r[6]=a*p+o*M+c*_,r[1]=l*x+h*y+d*T,r[4]=l*m+h*E+d*w,r[7]=l*p+h*M+d*_,r[2]=u*x+f*y+g*T,r[5]=u*m+f*E+g*w,r[8]=u*p+f*M+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*l-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(t,e)),this}rotate(t){return ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ah.prototype.isMatrix3=!0;var ie=Ah,ac=new ie,yu=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qp(){let n={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gr]:{primaries:t,whitePoint:i,transfer:_r,toXYZ:yu,fromXYZ:vu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:yu,fromXYZ:vu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var pe=qp();function di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ms,po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ms===void 0&&(ms=xr("canvas")),ms.width=t.width,ms.height=t.height;let s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ms}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(di(e[i]/255)*255):e[i]=di(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yp=0,Ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function oc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?po.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var jp=0,lc=new U,fn=class n extends kn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Yn,s=Yn,r=on,a=_i,o=$n,c=pn,l=n.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=ls(),this.name="",this.source=new Ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ho:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ho:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=nh;fn.DEFAULT_ANISOTROPY=1;var Th=class Th{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,M=(f+1)/2,T=(p+1)/2,w=(h+u)/4,_=(d+x)/4,S=(g+m)/4;return E>M&&E>T?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=w/i,r=_/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=_/r,s=S/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Th.prototype.isVector4=!0;var we=Th,mo=class extends kn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ns(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends mo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},yr=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Go=class Go{constructor(t,e,i,s,r,a,o,c,l,h,d,u,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,d,u,f,g,x,m)}set(t,e,i,s,r,a,o,c,l,h,d,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Go().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),a=1/gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,g=l*h,x=l*d;e[0]=u+x*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,g=l*h,x=l*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zp,t,Jp)}lookAt(t,e,i){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ti.crossVectors(i,yn),Ti.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ti.crossVectors(i,yn)),Ti.normalize(),Ra.crossVectors(yn,Ti),s[0]=Ti.x,s[4]=Ra.x,s[8]=yn.x,s[1]=Ti.y,s[5]=Ra.y,s[9]=yn.y,s[2]=Ti.z,s[6]=Ra.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],E=i[7],M=i[11],T=i[15],w=s[0],_=s[4],S=s[8],C=s[12],R=s[1],D=s[5],O=s[9],H=s[13],P=s[2],F=s[6],$=s[10],k=s[14],st=s[3],W=s[7],tt=s[11],et=s[15];return r[0]=a*w+o*R+c*P+l*st,r[4]=a*_+o*D+c*F+l*W,r[8]=a*S+o*O+c*$+l*tt,r[12]=a*C+o*H+c*k+l*et,r[1]=h*w+d*R+u*P+f*st,r[5]=h*_+d*D+u*F+f*W,r[9]=h*S+d*O+u*$+f*tt,r[13]=h*C+d*H+u*k+f*et,r[2]=g*w+x*R+m*P+p*st,r[6]=g*_+x*D+m*F+p*W,r[10]=g*S+x*O+m*$+p*tt,r[14]=g*C+x*H+m*k+p*et,r[3]=y*w+E*R+M*P+T*st,r[7]=y*_+E*D+M*F+T*W,r[11]=y*S+E*O+M*$+T*tt,r[15]=y*C+E*H+M*k+T*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15],y=c*f-l*u,E=o*f-l*d,M=o*u-c*d,T=a*f-l*h,w=a*u-c*h,_=a*d-o*h;return e*(x*y-m*E+p*M)-i*(g*y-m*T+p*w)+s*(g*E-x*T+p*_)-r*(g*M-x*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=e*o-i*a,E=e*c-s*a,M=e*l-r*a,T=i*c-s*o,w=i*l-r*o,_=s*l-r*c,S=h*x-d*g,C=h*m-u*g,R=h*p-f*g,D=d*m-u*x,O=d*p-f*x,H=u*p-f*m,P=y*H-E*O+M*D+T*R-w*C+_*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return t[0]=(o*H-c*O+l*D)*F,t[1]=(s*O-i*H-r*D)*F,t[2]=(x*_-m*w+p*T)*F,t[3]=(u*w-d*_-f*T)*F,t[4]=(c*R-a*H-l*C)*F,t[5]=(e*H-s*R+r*C)*F,t[6]=(m*M-g*_-p*E)*F,t[7]=(h*_-u*M+f*E)*F,t[8]=(a*O-o*R+l*S)*F,t[9]=(i*R-e*O-r*S)*F,t[10]=(g*w-x*M+p*y)*F,t[11]=(d*M-h*w-f*y)*F,t[12]=(o*C-a*D-c*S)*F,t[13]=(e*D-i*C+s*S)*F,t[14]=(x*E-g*T-m*y)*F,t[15]=(h*T-d*E+u*y)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,x=a*h,m=a*d,p=o*d,y=c*l,E=c*h,M=c*d,T=i.x,w=i.y,_=i.z;return s[0]=(1-(x+p))*T,s[1]=(f+M)*T,s[2]=(g-E)*T,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(u+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+E)*_,s[9]=(m-y)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),c=gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let l=1/a,h=1/o,d=1/c;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=d,Fn.elements[9]*=d,Fn.elements[10]*=d,e.setFromRotationMatrix(Fn),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=Cn,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Cn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ps)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Cn,c=!1){let l=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Cn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ps)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Go.prototype.isMatrix4=!0;var Se=Go,gs=new U,Fn=new Se,Zp=new U(0,0,0),Jp=new U(1,1,1),Ti=new U,Ra=new U,yn=new U,Su=new Se,Mu=new Mn,pi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Su,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kp=0,bu=new U,_s=new Mn,ri=new Se,Ca=new U,rr=new U,Qp=new U,tm=new Mn,Eu=new U(1,0,0),Au=new U(0,1,0),Tu=new U(0,0,1),wu={type:"added"},em={type:"removed"},xs={type:"childadded",child:null},cc={type:"childremoved",child:null},ze=class n extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new pi,i=new Mn,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new ie}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(Eu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(Tu,t)}translateOnAxis(t,e){return bu.copy(t).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(Tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ca.copy(t):Ca.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(rr,Ca,this.up):ri.lookAt(Ca,rr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(ri),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wu),xs.child=t,this.dispatchEvent(xs),xs.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(em),cc.child=t,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wu),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,Qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ze.DEFAULT_UP=new U(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},nm={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ui;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function hc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ce=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=mh(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=hc(a,r,t+1/3),this.g=hc(a,r,t),this.b=hc(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let i=Fd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return pe.workingToColorSpace(Qe.copy(this),t),Math.round(le(Qe.r*255,0,255))*65536+Math.round(le(Qe.g*255,0,255))*256+Math.round(le(Qe.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Sn){pe.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(Ia);let i=dr(wi.h,Ia.h,e),s=dr(wi.s,Ia.s,e),r=dr(wi.l,Ia.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new ce;ce.NAMES=Fd;var vr=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new U,ai=new U,uc=new U,oi=new U,ys=new U,vs=new U,Ru=new U,dc=new U,fc=new U,pc=new U,mc=new we,gc=new we,_c=new we,hi=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),ai.subVectors(i,e),uc.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(ai),c=Bn.dot(uc),l=ai.dot(ai),h=ai.dot(uc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(a,oi.y),c.addScaledVector(o,oi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return mc.setScalar(0),gc.setScalar(0),_c.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,i),_c.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mc,r.x),a.addScaledVector(gc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),ai.subVectors(t,e),Bn.cross(ai).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Bn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,i),vs.subVectors(r,i),dc.subVectors(t,i);let c=ys.dot(dc),l=vs.dot(dc);if(c<=0&&l<=0)return e.copy(i);fc.subVectors(t,s);let h=ys.dot(fc),d=vs.dot(fc);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(ys,a);pc.subVectors(t,r);let f=ys.dot(pc),g=vs.dot(pc);if(g>=0&&f<=g)return e.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(vs,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Ru.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Ru,o);let p=1/(m+x+u);return a=x*p,o=u*p,e.copy(i).addScaledVector(ys,a).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pa.copy(i.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),La.subVectors(this.max,ar),Ss.subVectors(t.a,ar),Ms.subVectors(t.b,ar),bs.subVectors(t.c,ar),Ri.subVectors(Ms,Ss),Ci.subVectors(bs,Ms),ji.subVectors(Ss,bs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-ji.z,ji.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,ji.z,0,-ji.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-ji.y,ji.x,0];return!xc(e,Ss,Ms,bs,La)||(e=[1,0,0,0,1,0,0,0,1],!xc(e,Ss,Ms,bs,La))?!1:(Da.crossVectors(Ri,Ci),e=[Da.x,Da.y,Da.z],xc(e,Ss,Ms,bs,La))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new U,new U,new U,new U,new U,new U,new U,new U],zn=new U,Pa=new Jn,Ss=new U,Ms=new U,bs=new U,Ri=new U,Ci=new U,ji=new U,ar=new U,La=new U,Da=new U,Zi=new U;function xc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Zi.fromArray(n,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),c=t.dot(Zi),l=e.dot(Zi),h=i.dot(Zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Oe=new U,Na=new dt,im=0,Zn=class extends kn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Id,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?_h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Na.fromBufferAttribute(this,e),Na.applyMatrix3(t),this.setXY(e,Na.x,Na.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Od(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ud(t,this.array)}};var Sr=class extends Zn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Mr=class extends Zn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Pe=class extends Zn{constructor(t,e,i){super(new Float32Array(t),e,i)}},sm=new Jn,or=new U,yc=new U,Qi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(or,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(yc)),this.expandByPoint(or.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rm=0,Rn=new Se,vc=new ze,Es=new U,vn=new Jn,lr=new Jn,$e=new U,ln=class n extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ip(t)?Mr:Sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,i){return Rn.makeTranslation(t,e,i),this.applyMatrix4(Rn),this}scale(t,e,i){return Rn.makeScale(t,e,i),this.applyMatrix4(Rn),this}lookAt(t){return vc.lookAt(t),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(vn.min,lr.min),vn.expandByPoint($e),$e.addVectors(vn.max,lr.max),vn.expandByPoint($e)):(vn.expandByPoint(lr.min),vn.expandByPoint(lr.max))}vn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared($e));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)$e.fromBufferAttribute(o,l),c&&(Es.fromBufferAttribute(t,l),$e.add(Es)),s=Math.max(s,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Zn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new U,c[C]=new U;let h=new U,d=new U,u=new U,f=new dt,g=new dt,x=new dt,m=new U,p=new U;function y(C,R,D){l[C]=l[R]=l[D]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,D),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),d.sub(h),u.sub(h),g.sub(f),x.sub(f);let O=1/(g.x*x.y-x.x*g.y);isFinite(O)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(O),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(O),o[C].add(m),o[R].add(m),o[D].add(m),c[C].add(p),c[R].add(p),c[D].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,R=E.length;C<R;++C){let D=E[C],O=D.start,H=D.count;for(let P=O,F=O+H;P<F;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new U,T=new U,w=new U,_=new U;function S(C){w.fromBufferAttribute(s,C),_.copy(w);let R=o[C];M.copy(R),M.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(_,R);let O=T.dot(c[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,O)}for(let C=0,R=i.count;C<R;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Zn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new Zn(u,h,d)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sc=new U,am=new U,om=new ie,rn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Sc.subVectors(i,e).cross(am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||om.getNormalMatrix(t),s=this.coplanarPoint(Sc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lm=0,mi=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=$s,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=qc,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=no,this.stencilZFail=no,this.stencilZPass=no,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new rn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ci=new U,Mc=new U,Oa=new U,Ua=new U,Pi=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Mc.copy(t).add(e).multiplyScalar(.5),Oa.copy(e).sub(t).normalize(),Ua.copy(this.origin).sub(Mc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Oa),o=Ua.dot(this.direction),c=-Ua.dot(Oa),l=Ua.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Mc).addScaledVector(Oa,u),f}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let i=ci.dot(this.direction),s=ci.dot(ci)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,x=e.y-a.y,m=e.z-a.z,p=i.x-a.x,y=i.y-a.y,E=i.z-a.z,M=Math.abs(c),T=Math.abs(l),w=Math.abs(h),_,S,C,R,D,O,H,P,F,$,k,st;if(M>=T&&M>=w?(C=c,O=d,F=g,st=p,c>=0?(_=l,S=h,R=u,D=f,H=x,P=m,$=y,k=E):(_=h,S=l,R=f,D=u,H=m,P=x,$=E,k=y)):T>=w?(C=l,O=u,F=x,st=y,l>=0?(_=h,S=c,R=f,D=d,H=m,P=g,$=E,k=p):(_=c,S=h,R=d,D=f,H=g,P=m,$=p,k=E)):(C=h,O=f,F=m,st=E,h>=0?(_=c,S=l,R=d,D=u,H=g,P=x,$=p,k=y):(_=l,S=c,R=u,D=d,H=x,P=g,$=y,k=p)),C===0)return null;let W=_/C,tt=S/C,et=1/C,At=R-W*O,Ut=D-tt*O,Y=H-W*F,yt=P-tt*F,Rt=$-W*st,Ft=k-tt*st,ut=Rt*yt-Ft*Y,Dt=At*Ft-Ut*Rt,ee=Y*Ut-yt*At;if(s){if(ut<0||Dt<0||ee<0)return null}else if((ut<0||Dt<0||ee<0)&&(ut>0||Dt>0||ee>0))return null;let Tt=ut+Dt+ee;if(Tt===0)return null;let jt=et*(ut*O+Dt*F+ee*st);return(Tt>0?jt<0:jt>0)?null:this.at(jt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fs=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Cu=new Se,Ji=new Pi,Fa=new Qi,Iu=new U,Ba=new U,za=new U,ka=new U,bc=new U,Va=new U,Pu=new U,Ga=new U,In=class extends ze{constructor(t=new ln,e=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(bc.fromBufferAttribute(d,t),a?Va.addScaledVector(bc,h):Va.addScaledVector(bc.sub(e),h))}e.add(Va)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(Fa.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Fa,Iu)===null||Ji.origin.distanceToSquared(Iu)>(t.far-t.near)**2))&&(Cu.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(Cu),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,T=E;M<T;M+=3){let w=o.getX(M),_=o.getX(M+1),S=o.getX(M+2);s=Ha(this,p,t,i,l,h,d,w,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=o.getX(m),E=o.getX(m+1),M=o.getX(m+2);s=Ha(this,a,t,i,l,h,d,y,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,T=E;M<T;M+=3){let w=M,_=M+1,S=M+2;s=Ha(this,p,t,i,l,h,d,w,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,E=m+1,M=m+2;s=Ha(this,a,t,i,l,h,d,y,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function cm(n,t,e,i,s,r,a,o){let c;if(t.side===cn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===zi,o),c===null)return null;Ga.copy(o),Ga.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ga);return l<e.near||l>e.far?null:{distance:l,point:Ga.clone(),object:n}}function Ha(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Ba),n.getVertexPosition(c,za),n.getVertexPosition(l,ka);let h=cm(n,t,e,i,Ba,za,ka,Pu);if(h){let d=new U;hi.getBarycoord(Pu,Ba,za,ka,d),s&&(h.uv=hi.getInterpolatedAttribute(s,o,c,l,d,new dt)),r&&(h.uv1=hi.getInterpolatedAttribute(r,o,c,l,d,new dt)),a&&(h.normal=hi.getInterpolatedAttribute(a,o,c,l,d,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new U,materialIndex:0};hi.getNormal(Ba,za,ka,u.normal),h.face=u,h.barycoord=d}return h}var _o=class extends fn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=We,h=We,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=new Qi,hm=new dt(.5,.5),$a=new U,Li=class{constructor(t=new rn,e=new rn,i=new rn,s=new rn,r=new rn,a=new rn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Cn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],E=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-a,f-h,p-g,T-y).normalize(),s[1].setComponents(l+a,f+h,p+g,T+y).normalize(),s[2].setComponents(l+o,f+d,p+x,T+E).normalize(),s[3].setComponents(l-o,f-d,p-x,T-E).normalize(),i)s[4].setComponents(c,u,m,M).normalize(),s[5].setComponents(l-c,f-u,p-m,T-M).normalize();else if(s[4].setComponents(l-c,f-u,p-m,T-M).normalize(),e===Cn)s[5].setComponents(l+c,f+u,p+m,T+M).normalize();else if(e===Ps)s[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=hm.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if($a.x=s.normal.x>0?t.max.x:t.min.x,$a.y=s.normal.y>0?t.max.y:t.min.y,$a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=new Se,xo=class n{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Li),i[s].setFromProjectionMatrix(Lu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Li),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Bs=class extends mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},yo=new U,vo=new U,Du=new Se,cr=new Pi,Wa=new Qi,Ec=new U,Nu=new U,ts=class extends ze{constructor(t=new ln,e=new Bs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)yo.fromBufferAttribute(e,s-1),vo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=yo.distanceTo(vo);t.setAttribute("lineDistance",new Pe(i,1))}else Yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,t.ray.intersectsSphere(Wa)===!1)return;Du.copy(s).invert(),cr.copy(t.ray).applyMatrix4(Du);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=l){let p=h.getX(x),y=h.getX(x+1),E=Xa(this,t,cr,c,p,y,x);E&&e.push(E)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Xa(this,t,cr,c,x,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=l){let p=Xa(this,t,cr,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Xa(this,t,cr,c,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xa(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(yo.fromBufferAttribute(o,s),vo.fromBufferAttribute(o,r),e.distanceSqToSegment(yo,vo,Ec,Nu)>i)return;Ec.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ec);if(!(l<t.near||l>t.far))return{distance:l,point:Nu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Ou=new U,Uu=new U,br=class extends ts{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ou.fromBufferAttribute(e,s),Uu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ou.distanceTo(Uu);t.setAttribute("lineDistance",new Pe(i,1))}else Yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Er=class extends ts{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}};var Ar=class extends fn{constructor(t=[],e=as,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var gi=class extends fn{constructor(t,e,i=Vn,s,r,a,o=We,c=We,l,h=fi,d=1){if(h!==fi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Tr=class extends gi{constructor(t,e=Vn,i=as,s,r,a=We,o=We,c,l=fi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wr=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Di=class n extends ln{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(d,2));function g(x,m,p,y,E,M,T,w,_,S,C){let R=M/_,D=T/S,O=M/2,H=T/2,P=w/2,F=_+1,$=S+1,k=0,st=0,W=new U;for(let tt=0;tt<$;tt++){let et=tt*D-H;for(let At=0;At<F;At++){let Ut=At*R-O;W[x]=Ut*y,W[m]=et*E,W[p]=P,l.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[p]=w>0?1:-1,h.push(W.x,W.y,W.z),d.push(At/_),d.push(1-tt/S),k+=1}}for(let tt=0;tt<S;tt++)for(let et=0;et<_;et++){let At=u+et+F*tt,Ut=u+et+F*(tt+1),Y=u+(et+1)+F*(tt+1),yt=u+(et+1)+F*tt;c.push(At,Ut,yt),c.push(Ut,Y,yt),st+=6}o.addGroup(f,st,C),f+=st,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Rr=class n extends ln{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],m=i/2,p=0;y(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Pe(d,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(f,2));function y(){let M=new U,T=new U,w=0,_=(e-t)/i;for(let S=0;S<=r;S++){let C=[],R=S/r,D=R*(e-t)+t;for(let O=0;O<=s;O++){let H=O/s,P=H*c+o,F=Math.sin(P),$=Math.cos(P);T.x=D*F,T.y=-R*i+m,T.z=D*$,d.push(T.x,T.y,T.z),M.set(F,_,$).normalize(),u.push(M.x,M.y,M.z),f.push(H,1-R),C.push(g++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let R=x[C][S],D=x[C+1][S],O=x[C+1][S+1],H=x[C][S+1];(t>0||C!==0)&&(h.push(R,D,H),w+=3),(e>0||C!==r-1)&&(h.push(D,O,H),w+=3)}l.addGroup(p,w,0),p+=w}function E(M){let T=g,w=new dt,_=new U,S=0,C=M===!0?t:e,R=M===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let P=O/s*c+o,F=Math.cos(P),$=Math.sin(P);_.x=C*$,_.y=m*R,_.z=C*F,d.push(_.x,_.y,_.z),u.push(0,R,0),w.x=F*.5+.5,w.y=$*.5*R+.5,f.push(w.x,w.y),g++}for(let O=0;O<s;O++){let H=T+O,P=D+O;M===!0?h.push(P,P+1,H):h.push(P+1,P,H),S+=3}l.addGroup(p,S,M===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qa=new U,Ya=new U,Ac=new U,ja=new hi,Cr=class extends ln{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Rs*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:m,c:p}=ja;if(x.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),ja.getNormal(Ac),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){let E=(y+1)%3,M=d[y],T=d[E],w=ja[h[y]],_=ja[h[E]],S=`${M}_${T}`,C=`${T}_${M}`,R=u.get(C);R?(Ac.dot(R.normal)<=r&&(f.push(w.x,w.y,w.z),f.push(_.x,_.y,_.z)),u.set(C,null)):u.has(S)||u.set(S,{index0:l[y],index1:l[E],normal:Ac.clone()})}}for(let g of u.values())if(g){let{index0:x,index1:m}=g;qa.fromBufferAttribute(o,x),Ya.fromBufferAttribute(o,m),f.push(qa.x,qa.y,qa.z),f.push(Ya.x,Ya.y,Ya.z)}this.setAttribute("position",new Pe(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new dt:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,s=[],r=[],a=[],o=new U,c=new Se;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zs=class extends En{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},So=class extends zs{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Fu=new U,Bu=new U,Tc=new xh,wc=new xh,Rc=new xh,Mo=class extends En{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Bu.subVectors(s[0],s[1]).add(s[0]),l=Bu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Fu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Tc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,x,m),wc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,x,m),Rc.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),wc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Rc.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(Tc.calc(c),wc.calc(c),Rc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function um(n,t){let e=1-n;return e*e*t}function dm(n,t){return 2*(1-n)*n*t}function fm(n,t){return n*n*t}function fr(n,t,e,i){return um(n,t)+dm(n,e)+fm(n,i)}function pm(n,t){let e=1-n;return e*e*e*t}function mm(n,t){let e=1-n;return 3*e*e*n*t}function gm(n,t){return 3*(1-n)*n*n*t}function _m(n,t){return n*n*n*t}function pr(n,t,e,i,s){return pm(n,t)+mm(n,e)+gm(n,i)+_m(n,s)}var Ir=class extends En{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(pr(t,s.x,r.x,a.x,o.x),pr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bo=class extends En{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(pr(t,s.x,r.x,a.x,o.x),pr(t,s.y,r.y,a.y,o.y),pr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pr=class extends En{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends En{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends En{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends En{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y),fr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(zu(o,c.x,l.x,h.x,d.x),zu(o,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Nc=Object.freeze({__proto__:null,ArcCurve:So,CatmullRomCurve3:Mo,CubicBezierCurve:Ir,CubicBezierCurve3:bo,EllipseCurve:zs,LineCurve:Pr,LineCurve3:Eo,QuadraticBezierCurve:Lr,QuadraticBezierCurve3:Ao,SplineCurve:Dr}),To=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Nc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},es=class extends To{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Pr(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Lr(this.currentPoint.clone(),new dt(t,e),new dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Ir(this.currentPoint.clone(),new dt(t,e),new dt(i,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Dr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){let l=new zs(t,e,i,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ns=class extends es{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new es().fromJSON(s))}return this}};function xm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Bd(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=bm(n,t,r,e)),n.length>80*e){o=n[0],c=n[1];let h=o,d=c;for(let u=e;u<s;u+=e){let f=n[u],g=n[u+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>d&&(d=g)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return Nr(r,a,e,o,c,l,0),a}function Bd(n,t,e,i,s){let r;if(s===Nm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=ku(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=ku(a/i|0,n[a],n[a+1],r);return r&&ks(r,r.next)&&(Ur(r),r=r.next),r}function is(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ks(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Ur(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Nr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Rm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?vm(n,i,s,r):ym(n)){t.push(c.i,n.i,l.i),Ur(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Sm(is(n),t),Nr(n,t,e,i,s,r,2)):a===2&&Mm(n,t,e,i,s,r):Nr(is(n),t,e,i,s,r,1);break}}}function ym(n){let t=n.prev,e=n,i=n.next;if(Ie(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),f=Math.max(o,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&hr(s,o,r,c,a,l,g.x,g.y)&&Ie(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vm(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ie(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,c,l),g=Math.min(h,d,u),x=Math.max(o,c,l),m=Math.max(h,d,u),p=Oc(f,g,t,e,i),y=Oc(x,m,t,e,i),E=n.prevZ,M=n.nextZ;for(;E&&E.z>=p&&M&&M.z<=y;){if(E.x>=f&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&hr(o,h,c,d,l,u,E.x,E.y)&&Ie(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&hr(o,h,c,d,l,u,M.x,M.y)&&Ie(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&hr(o,h,c,d,l,u,E.x,E.y)&&Ie(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&hr(o,h,c,d,l,u,M.x,M.y)&&Ie(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Sm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ks(i,s)&&kd(i,e,e.next,s)&&Or(i,s)&&Or(s,i)&&(t.push(i.i,e.i,s.i),Ur(e),Ur(e.next),e=n=s),e=e.next}while(e!==n);return is(e)}function Mm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Pm(a,o)){let c=Vd(a,o);a=is(a,a.next),c=is(c,c.next),Nr(a,t,e,i,s,r,0),Nr(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function bm(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=Bd(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Im(l))}s.sort(Em);for(let r=0;r<s.length;r++)e=Am(s[r],e);return e}function Em(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Am(n,t){let e=Tm(n,t);if(!e)return t;let i=Vd(e,n);return is(i,i.next),is(e,e.next)}function Tm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(ks(n,e))return e;do{if(ks(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&zd(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);Or(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&wm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function wm(n,t){return Ie(n.prev,n,t.prev)<0&&Ie(t.next,n,n.next)<0}function Rm(n,t,e,i){let s=n;do s.z===0&&(s.z=Oc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Cm(s)}function Cm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Oc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Im(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function zd(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function hr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&zd(n,t,e,i,s,r,a,o)}function Pm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Lm(n,t)&&(Or(n,t)&&Or(t,n)&&Dm(n,t)&&(Ie(n.prev,n,t.prev)||Ie(n,t.prev,t))||ks(n,t)&&Ie(n.prev,n,n.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ks(n,t){return n.x===t.x&&n.y===t.y}function kd(n,t,e,i){let s=Ja(Ie(n,t,e)),r=Ja(Ie(n,t,i)),a=Ja(Ie(e,i,n)),o=Ja(Ie(e,i,t));return!!(s!==r&&a!==o||s===0&&Za(n,e,t)||r===0&&Za(n,i,t)||a===0&&Za(e,n,i)||o===0&&Za(e,t,i))}function Za(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ja(n){return n>0?1:n<0?-1:0}function Lm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&kd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Or(n,t){return Ie(n.prev,n,n.next)<0?Ie(n,t,n.next)>=0&&Ie(n,n.prev,t)>=0:Ie(n,t,n.prev)<0||Ie(n,n.next,t)<0}function Dm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Vd(n,t){let e=Uc(n.i,n.x,n.y),i=Uc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ku(n,t,e,i){let s=Uc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ur(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Fc=class{static triangulate(t,e,i=2){return xm(t,e,i)}},jn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Vu(t),Gu(i,t);let a=t.length;e.forEach(Vu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Gu(i,e[c]);let o=Fc.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Vu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Gu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Fr=class n extends ln{constructor(t=new ns([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Om,E,M=!1,T,w,_,S;if(p){E=p.getSpacedPoints(h),M=!0,u=!1;let nt=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(h,nt),w=new U,_=new U,S=new U}u||(m=0,f=0,g=0,x=0);let C=o.extractPoints(l),R=C.shape,D=C.holes;if(!jn.isClockWise(R)){R=R.reverse();for(let nt=0,mt=D.length;nt<mt;nt++){let pt=D[nt];jn.isClockWise(pt)&&(D[nt]=pt.reverse())}}function H(nt){let pt=10000000000000001e-36,It=nt[0];for(let Z=1;Z<=nt.length;Z++){let Kt=Z%nt.length,Bt=nt[Kt],re=Bt.x-It.x,kt=Bt.y-It.y,lt=re*re+kt*kt,I=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(It.x),Math.abs(It.y)),ht=pt*I*I;if(lt<=ht){nt.splice(Kt,1),Z--;continue}It=Bt}}H(R),D.forEach(H);let P=D.length,F=R;for(let nt=0;nt<P;nt++){let mt=D[nt];R=R.concat(mt)}function $(nt,mt,pt){return mt||Qt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(mt,pt)}let k=R.length;function st(nt,mt,pt){let It,Z,Kt,Bt=nt.x-mt.x,re=nt.y-mt.y,kt=pt.x-nt.x,lt=pt.y-nt.y,I=Bt*Bt+re*re,ht=Bt*lt-re*kt;if(Math.abs(ht)>Number.EPSILON){let Pt=Math.sqrt(I),Xt=Math.sqrt(kt*kt+lt*lt),rt=mt.x-re/Pt,qt=mt.y+Bt/Pt,vt=pt.x-lt/Xt,Ot=pt.y+kt/Xt,A=((vt-rt)*lt-(Ot-qt)*kt)/(Bt*lt-re*kt);It=rt+Bt*A-nt.x,Z=qt+re*A-nt.y;let v=It*It+Z*Z;if(v<=2)return new dt(It,Z);Kt=Math.sqrt(v/2)}else{let Pt=!1;Bt>Number.EPSILON?kt>Number.EPSILON&&(Pt=!0):Bt<-Number.EPSILON?kt<-Number.EPSILON&&(Pt=!0):Math.sign(re)===Math.sign(lt)&&(Pt=!0),Pt?(It=-re,Z=Bt,Kt=Math.sqrt(I)):(It=Bt,Z=re,Kt=Math.sqrt(I/2))}return new dt(It/Kt,Z/Kt)}let W=[];for(let nt=0,mt=F.length,pt=mt-1,It=nt+1;nt<mt;nt++,pt++,It++)pt===mt&&(pt=0),It===mt&&(It=0),W[nt]=st(F[nt],F[pt],F[It]);let tt=[],et,At=W.concat();for(let nt=0,mt=P;nt<mt;nt++){let pt=D[nt];et=[];for(let It=0,Z=pt.length,Kt=Z-1,Bt=It+1;It<Z;It++,Kt++,Bt++)Kt===Z&&(Kt=0),Bt===Z&&(Bt=0),et[It]=st(pt[It],pt[Kt],pt[Bt]);tt.push(et),At=At.concat(et)}let Ut;if(m===0)Ut=jn.triangulateShape(F,D);else{let nt=[],mt=[];for(let pt=0;pt<m;pt++){let It=pt/m,Z=f*Math.cos(It*Math.PI/2),Kt=g*Math.sin(It*Math.PI/2)+x;for(let Bt=0,re=F.length;Bt<re;Bt++){let kt=$(F[Bt],W[Bt],Kt);Dt(kt.x,kt.y,-Z),It===0&&nt.push(kt)}for(let Bt=0,re=P;Bt<re;Bt++){let kt=D[Bt];et=tt[Bt];let lt=[];for(let I=0,ht=kt.length;I<ht;I++){let Pt=$(kt[I],et[I],Kt);Dt(Pt.x,Pt.y,-Z),It===0&&lt.push(Pt)}It===0&&mt.push(lt)}}Ut=jn.triangulateShape(nt,mt)}let Y=Ut.length,yt=g+x;for(let nt=0;nt<k;nt++){let mt=u?$(R[nt],At[nt],yt):R[nt];M?(_.copy(T.normals[0]).multiplyScalar(mt.x),w.copy(T.binormals[0]).multiplyScalar(mt.y),S.copy(E[0]).add(_).add(w),Dt(S.x,S.y,S.z)):Dt(mt.x,mt.y,0)}for(let nt=1;nt<=h;nt++)for(let mt=0;mt<k;mt++){let pt=u?$(R[mt],At[mt],yt):R[mt];M?(_.copy(T.normals[nt]).multiplyScalar(pt.x),w.copy(T.binormals[nt]).multiplyScalar(pt.y),S.copy(E[nt]).add(_).add(w),Dt(S.x,S.y,S.z)):Dt(pt.x,pt.y,d/h*nt)}for(let nt=m-1;nt>=0;nt--){let mt=nt/m,pt=f*Math.cos(mt*Math.PI/2),It=g*Math.sin(mt*Math.PI/2)+x;for(let Z=0,Kt=F.length;Z<Kt;Z++){let Bt=$(F[Z],W[Z],It);Dt(Bt.x,Bt.y,d+pt)}for(let Z=0,Kt=D.length;Z<Kt;Z++){let Bt=D[Z];et=tt[Z];for(let re=0,kt=Bt.length;re<kt;re++){let lt=$(Bt[re],et[re],It);M?Dt(lt.x,lt.y+E[h-1].y,E[h-1].x+pt):Dt(lt.x,lt.y,d+pt)}}}Rt(),Ft();function Rt(){let nt=s.length/3;if(u){let mt=0,pt=k*mt;for(let It=0;It<Y;It++){let Z=Ut[It];ee(Z[2]+pt,Z[1]+pt,Z[0]+pt)}mt=h+m*2,pt=k*mt;for(let It=0;It<Y;It++){let Z=Ut[It];ee(Z[0]+pt,Z[1]+pt,Z[2]+pt)}}else{for(let mt=0;mt<Y;mt++){let pt=Ut[mt];ee(pt[2],pt[1],pt[0])}for(let mt=0;mt<Y;mt++){let pt=Ut[mt];ee(pt[0]+k*h,pt[1]+k*h,pt[2]+k*h)}}i.addGroup(nt,s.length/3-nt,0)}function Ft(){let nt=s.length/3,mt=0;ut(F,mt),mt+=F.length;for(let pt=0,It=D.length;pt<It;pt++){let Z=D[pt];ut(Z,mt),mt+=Z.length}i.addGroup(nt,s.length/3-nt,1)}function ut(nt,mt){let pt=nt.length;for(;--pt>=0;){let It=pt,Z=pt-1;Z<0&&(Z=nt.length-1);for(let Kt=0,Bt=h+m*2;Kt<Bt;Kt++){let re=k*Kt,kt=k*(Kt+1),lt=mt+It+re,I=mt+Z+re,ht=mt+Z+kt,Pt=mt+It+kt;Tt(lt,I,ht,Pt)}}}function Dt(nt,mt,pt){c.push(nt),c.push(mt),c.push(pt)}function ee(nt,mt,pt){jt(nt),jt(mt),jt(pt);let It=s.length/3,Z=y.generateTopUV(i,s,It-3,It-2,It-1);ne(Z[0]),ne(Z[1]),ne(Z[2])}function Tt(nt,mt,pt,It){jt(nt),jt(mt),jt(It),jt(mt),jt(pt),jt(It);let Z=s.length/3,Kt=y.generateSideWallUV(i,s,Z-6,Z-3,Z-2,Z-1);ne(Kt[0]),ne(Kt[1]),ne(Kt[3]),ne(Kt[1]),ne(Kt[2]),ne(Kt[3])}function jt(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function ne(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Um(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nc[s.type]().fromJSON(s)),new n(i,t.options)}},Om={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,c),new dt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new dt(a,1-c),new dt(l,1-d),new dt(u,1-g),new dt(x,1-p)]:[new dt(o,1-c),new dt(h,1-d),new dt(f,1-g),new dt(m,1-p)]}};function Um(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Br=class n extends ln{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*u-a;for(let E=0;E<l;E++){let M=E*d-r;g.push(M,-y,0),x.push(0,0,1),m.push(E/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let E=y+l*p,M=y+l*(p+1),T=y+1+l*(p+1),w=y+1+l*p;f.push(E,M,w),f.push(M,T,w)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var zr=class n extends ln{constructor(t=new ns([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(a,2));function l(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,g=u.holes;jn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];jn.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=jn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){let y=x[m],E=y[0]+d,M=y[1]+d,T=y[2]+d;i.push(E,M,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Fm(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function Fm(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}function cs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Hu(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Hu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function tn(n){let t={};for(let e=0;e<n.length;e++){let i=cs(n[e]);for(let s in i)t[s]=i[s]}return t}function Hu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Bm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function yh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Gd={clone:cs,merge:tn},zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ce().setHex(s.value);break;case"v2":this.uniforms[i].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new we().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wo=class extends Kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kr=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ro=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Co=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function As(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ka(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ni=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Io=class extends Ni{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:r=t,o=2*e-i;break;case Dc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Lc:a=t,c=2*i-e;break;case Dc:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,E=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+y*a[l+T]+E*a[c+T]+M*a[d+T];return r}},Po=class extends Ni{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Lo=class extends Ni{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Do=class extends Ni{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(s-e),x=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let x=a[l+g],m=a[c+g],p=f*u+g*2,y=d[p],E=d[p+1],M=t*u+g*2,T=h[M],w=h[M+1],_=Gm(i,e,y,T,s);r[g]=Hd(_,x,E,w,m)}return r}};function Hd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Vm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Gm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Hd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Vm(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var An=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=As(e,this.TimeBufferType),this.values=As(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:As(t.times,Array),values:As(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ka(t.settings)&&(i.settings={inTangents:As(t.settings.inTangents,Array),outTangents:As(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Do(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mr:e=this.InterpolantFactoryMethodDiscrete;break;case fo:e=this.InterpolantFactoryMethodLinear;break;case eo:e=this.InterpolantFactoryMethodSmooth;break;case Ic:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return eo;case this.InterpolantFactoryMethodBezier:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ka(this.settings)&&($u(this.settings.inTangents,t),$u(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ka(this.settings)&&(Wu(this.settings.inTangents,t),Wu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Qt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Pp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===eo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $u(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Wu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=fo;var Oi=class extends An{constructor(t,e,i){super(t,e,i)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=mr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends An{constructor(t,e,i,s){super(t,e,i,s)}};No.prototype.ValueTypeName="color";var Oo=class extends An{constructor(t,e,i,s){super(t,e,i,s)}};Oo.prototype.ValueTypeName="number";var Uo=class extends Ni{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Mn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Vr=class extends An{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends An{constructor(t,e,i){super(t,e,i)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=mr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends An{constructor(t,e,i,s){super(t,e,i,s)}};Fo.prototype.ValueTypeName="vector";var Bo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$d=new Bo,zo=class{constructor(t){this.manager=t!==void 0?t:$d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Hr=class extends Gr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cc=new Se,Xu=new U,qu=new U,ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xu),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Cc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Qa=new U,to=new Mn,qn=new U,$r=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qa,to,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,to,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Qa,to,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,to,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ii=new U,Yu=new dt,ju=new dt,an=class extends $r{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,Yu,ju),e.subVectors(ju,Yu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wr=class extends $r{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bc=class extends ko{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends Gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Bc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ts=-90,ws=1,Vs=class extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Ts,ws,t,e);s.layers=this.layers,this.add(s);let r=new an(Ts,ws,t,e);r.layers=this.layers,this.add(r);let a=new an(Ts,ws,t,e);a.layers=this.layers,this.add(a);let o=new an(Ts,ws,t,e);o.layers=this.layers,this.add(o);let c=new an(Ts,ws,t,e);c.layers=this.layers,this.add(c);let l=new an(Ts,ws,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Cn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ps)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Vo=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vh="\\[\\]\\.:\\/",Hm=new RegExp("["+vh+"]","g"),Sh="[^"+vh+"]",$m="[^"+vh.replace("\\.","")+"]",Wm=/((?:WC+[\/:])*)/.source.replace("WC",Sh),Xm=/(WCOD+)?/.source.replace("WCOD",$m),qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),Ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),jm=new RegExp("^"+Wm+Xm+qm+Ym+"$"),Zm=["material","materials","bones","map"],zc=class{constructor(t,e,i){let s=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hm,"")}static parseTrackName(t){let e=jm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=zc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jv=new Float32Array(1);var Zu=new Se,qr=class{constructor(t,e,i=0,s=1/0){this.ray=new Pi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zu),this}intersectObject(t,e=!0,i=[]){return kc(t,this,i,e),i.sort(Ju),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)kc(t[s],this,i,e);return i.sort(Ju),i}};function Ju(n,t){return n.distance-t.distance}function kc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)kc(r[a],t,e,!0)}}var Gs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wh=class wh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};wh.prototype.isMatrix2=!0;var Vc=wh;var Yr=class extends kn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Mh(n,t,e,i){let s=Jm(i);switch(e){case oh:return n*t;case ch:return n*t/s.components*s.byteLength;case jo:return n*t/s.components*s.byteLength;case ki:return n*t*2/s.components*s.byteLength;case Zo:return n*t*2/s.components*s.byteLength;case lh:return n*t*3/s.components*s.byteLength;case $n:return n*t*4/s.components*s.byteLength;case Jo:return n*t*4/s.components*s.byteLength;case Jr:case Kr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qr:case ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qo:case el:return Math.max(n,16)*Math.max(t,8)/4;case Ko:case tl:return Math.max(n,8)*Math.max(t,8)/2;case nl:case il:case rl:case al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sl:case ea:case ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ml:case bl:case El:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Al:case Tl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case na:case wl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jm(n){switch(n){case pn:case ih:return{byteLength:1,components:1};case Xs:case sh:case Hn:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case Vn:case Xo:case Gn:return{byteLength:4,components:1};case rh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ff(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Qm(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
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
#endif`,ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ag=`#ifdef USE_AOMAP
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
#endif`,og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lg=`#ifdef USE_BATCHING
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
#endif`,cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fg=`#ifdef USE_IRIDESCENCE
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
#endif`,pg=`#ifdef USE_BUMPMAP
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bg=`#define PI 3.141592653589793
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
} // validated`,Eg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kg=`#ifdef USE_GRADIENTMAP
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
}`,Vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$g=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,Jg=`uniform sampler2D dfgLUT;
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
}`,Kg=`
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c0=`#if defined( USE_POINTS_UV )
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
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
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
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,g0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M0=`#ifdef USE_NORMALMAP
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
#endif`,b0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B0=`float getShadowMask() {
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
}`,z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,V0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t_=`uniform sampler2D t2D;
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`uniform float backgroundBlurriness;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`#include <common>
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
}`,a_=`#if DEPTH_PACKING == 3200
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
}`,o_=`#define DISTANCE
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
}`,l_=`#define DISTANCE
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`uniform float scale;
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define LAMBERT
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
}`,__=`#define MATCAP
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
}`,x_=`#define MATCAP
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
}`,y_=`#define NORMAL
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
}`,v_=`#define NORMAL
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
}`,S_=`#define PHONG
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
}`,M_=`#define PHONG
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
}`,b_=`#define STANDARD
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
}`,E_=`#define STANDARD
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
}`,A_=`#define TOON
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
}`,T_=`#define TOON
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
}`,w_=`uniform float size;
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,I_=`uniform vec3 color;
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
}`,P_=`uniform float rotation;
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
}`,L_=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:tg,alphahash_pars_fragment:eg,alphamap_fragment:ng,alphamap_pars_fragment:ig,alphatest_fragment:sg,alphatest_pars_fragment:rg,aomap_fragment:ag,aomap_pars_fragment:og,batching_pars_vertex:lg,batching_vertex:cg,begin_vertex:hg,beginnormal_vertex:ug,bsdfs:dg,iridescence_fragment:fg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:gg,clipping_planes_pars_vertex:_g,clipping_planes_vertex:xg,color_fragment:yg,color_pars_fragment:vg,color_pars_vertex:Sg,color_vertex:Mg,common:bg,defaultnormal_vertex:Eg,displacementmap_pars_vertex:Ag,displacementmap_vertex:Tg,emissivemap_fragment:wg,emissivemap_pars_fragment:Rg,colorspace_fragment:Cg,colorspace_pars_fragment:Ig,envmap_fragment:Pg,envmap_common_pars_fragment:Lg,envmap_pars_fragment:Dg,envmap_pars_vertex:Ng,envmap_physical_pars_fragment:Wg,envmap_vertex:Og,fog_vertex:Ug,fog_pars_vertex:Fg,fog_fragment:Bg,fog_pars_fragment:zg,gradientmap_pars_fragment:kg,lightmap_pars_fragment:Vg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:Hg,lights_pars_begin:$g,lights_toon_fragment:Xg,lights_toon_pars_fragment:qg,lights_phong_fragment:Yg,lights_phong_pars_fragment:jg,lights_physical_fragment:Zg,lights_physical_pars_fragment:Jg,lights_fragment_begin:Kg,lights_fragment_maps:Qg,lights_fragment_end:t0,lightprobes_pars_fragment:e0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:a0,map_pars_fragment:o0,map_particle_fragment:l0,map_particle_pars_fragment:c0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:u0,morphinstance_vertex:d0,morphcolor_vertex:f0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:g0,normal_fragment_begin:_0,normal_fragment_maps:x0,normal_pars_fragment:y0,normal_pars_vertex:v0,normal_vertex:S0,normalmap_pars_fragment:M0,clearcoat_normal_fragment_begin:b0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:T0,opaque_fragment:w0,packing:R0,premultiplied_alpha_fragment:C0,project_vertex:I0,dithering_fragment:P0,dithering_pars_fragment:L0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:O0,shadowmap_pars_vertex:U0,shadowmap_vertex:F0,shadowmask_pars_fragment:B0,skinbase_vertex:z0,skinning_pars_vertex:k0,skinning_vertex:V0,skinnormal_vertex:G0,specularmap_fragment:H0,specularmap_pars_fragment:$0,tonemapping_fragment:W0,tonemapping_pars_fragment:X0,transmission_fragment:q0,transmission_pars_fragment:Y0,uv_pars_fragment:j0,uv_pars_vertex:Z0,uv_vertex:J0,worldpos_vertex:K0,background_vert:Q0,background_frag:t_,backgroundCube_vert:e_,backgroundCube_frag:n_,cube_vert:i_,cube_frag:s_,depth_vert:r_,depth_frag:a_,distance_vert:o_,distance_frag:l_,equirect_vert:c_,equirect_frag:h_,linedashed_vert:u_,linedashed_frag:d_,meshbasic_vert:f_,meshbasic_frag:p_,meshlambert_vert:m_,meshlambert_frag:g_,meshmatcap_vert:__,meshmatcap_frag:x_,meshnormal_vert:y_,meshnormal_frag:v_,meshphong_vert:S_,meshphong_frag:M_,meshphysical_vert:b_,meshphysical_frag:E_,meshtoon_vert:A_,meshtoon_frag:T_,points_vert:w_,points_frag:R_,shadow_vert:C_,shadow_frag:I_,sprite_vert:P_,sprite_frag:L_},wt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},ei={basic:{uniforms:tn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:tn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:tn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:tn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:tn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ce(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:tn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:tn([wt.points,wt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:tn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:tn([wt.common,wt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:tn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:tn([wt.sprite,wt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:tn([wt.common,wt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:tn([wt.lights,wt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ei.physical={uniforms:tn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Cl={r:0,b:0,g:0},D_=new Se,pf=new ie;pf.set(-1,0,0,0,1,0,0,0,1);function N_(n,t,e,i,s,r){let a=new ce(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let M=y.backgroundBlurriness>0;E=t.get(E,M)}return E}function g(y){let E=!1,M=f(y);M===null?m(a,o):M&&M.isColor&&(m(M,1),E=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,E){let M=f(E);M&&M.isCubeTexture?(l===void 0&&(l=new In(new Di(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:cs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(D_.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pf),l.material.toneMapped=pe.getTransfer(M.colorSpace)!==ve,(h!==M||d!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new In(new Br(2,2),new Kn({name:"BackgroundMaterial",uniforms:cs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=pe.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,E){y.getRGB(Cl,yh(n)),e.buffers.color.setClear(Cl.r,Cl.g,Cl.b,E,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:x,dispose:p}}function O_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,O,H,P,F){let $=!1,k=d(D,P,H,O);r!==k&&(r=k,l(r.object)),$=f(D,P,H,F),$&&g(D,P,H,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(D,O,H,P),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function d(D,O,H,P){let F=P.wireframe===!0,$=i[O.id];$===void 0&&($={},i[O.id]=$);let k=D.isInstancedMesh===!0?D.id:0,st=$[k];st===void 0&&(st={},$[k]=st);let W=st[H.id];W===void 0&&(W={},st[H.id]=W);let tt=W[F];return tt===void 0&&(tt=u(c()),W[F]=tt),tt}function u(D){let O=[],H=[],P=[];for(let F=0;F<e;F++)O[F]=0,H[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:P,object:D,attributes:{},index:null}}function f(D,O,H,P){let F=r.attributes,$=O.attributes,k=0,st=H.getAttributes();for(let W in st)if(st[W].location>=0){let et=F[W],At=$[W];if(At===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(At=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(At=D.instanceColor)),et===void 0||et.attribute!==At||At&&et.data!==At.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function g(D,O,H,P){let F={},$=O.attributes,k=0,st=H.getAttributes();for(let W in st)if(st[W].location>=0){let et=$[W];et===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(et=D.instanceColor));let At={};At.attribute=et,et&&et.data&&(At.data=et.data),F[W]=At,k++}r.attributes=F,r.attributesNum=k,r.index=P}function x(){let D=r.newAttributes;for(let O=0,H=D.length;O<H;O++)D[O]=0}function m(D){p(D,0)}function p(D,O){let H=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;H[D]=1,P[D]===0&&(n.enableVertexAttribArray(D),P[D]=1),F[D]!==O&&(n.vertexAttribDivisor(D,O),F[D]=O)}function y(){let D=r.newAttributes,O=r.enabledAttributes;for(let H=0,P=O.length;H<P;H++)O[H]!==D[H]&&(n.disableVertexAttribArray(H),O[H]=0)}function E(D,O,H,P,F,$,k){k===!0?n.vertexAttribIPointer(D,O,H,F,$):n.vertexAttribPointer(D,O,H,P,F,$)}function M(D,O,H,P){x();let F=P.attributes,$=H.getAttributes(),k=O.defaultAttributeValues;for(let st in $){let W=$[st];if(W.location>=0){let tt=F[st];if(tt===void 0&&(st==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),st==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let et=tt.normalized,At=tt.itemSize,Ut=t.get(tt);if(Ut===void 0)continue;let Y=Ut.buffer,yt=Ut.type,Rt=Ut.bytesPerElement,Ft=yt===n.INT||yt===n.UNSIGNED_INT||tt.gpuType===Xo;if(tt.isInterleavedBufferAttribute){let ut=tt.data,Dt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,ee=tt.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Tt=0;Tt<W.locationSize;Tt++)p(W.location+Tt,ut.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Tt=0;Tt<W.locationSize;Tt++)m(W.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Tt=0;Tt<W.locationSize;Tt++)E(W.location+Tt,At/W.locationSize,yt,et,Dt*Rt,(ee+At/W.locationSize*Tt)*Rt,Ft)}else{if(tt.isInstancedBufferAttribute){for(let ut=0;ut<W.locationSize;ut++)p(W.location+ut,tt.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ut=0;ut<W.locationSize;ut++)m(W.location+ut);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ut=0;ut<W.locationSize;ut++)E(W.location+ut,At/W.locationSize,yt,et,At*Rt,At/W.locationSize*ut*Rt,Ft)}}else if(k!==void 0){let et=k[st];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(W.location,et);break;case 3:n.vertexAttrib3fv(W.location,et);break;case 4:n.vertexAttrib4fv(W.location,et);break;default:n.vertexAttrib1fv(W.location,et)}}}}y()}function T(){C();for(let D in i){let O=i[D];for(let H in O){let P=O[H];for(let F in P){let $=P[F];for(let k in $)h($[k].object),delete $[k];delete P[F]}}delete i[D]}}function w(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let H in O){let P=O[H];for(let F in P){let $=P[F];for(let k in $)h($[k].object),delete $[k];delete P[F]}}delete i[D.id]}function _(D){for(let O in i){let H=i[O];for(let P in H){let F=H[P];if(F[D.id]===void 0)continue;let $=F[D.id];for(let k in $)h($[k].object),delete $[k];delete F[D.id]}}}function S(D){for(let O in i){let H=i[O],P=D.isInstancedMesh===!0?D.id:0,F=H[P];if(F!==void 0){for(let $ in F){let k=F[$];for(let st in k)h(k[st].object),delete k[st];delete F[$]}delete H[P],Object.keys(H).length===0&&delete i[O]}}}function C(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function U_(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function F_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==$n&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==pn&&_!==Gn&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Yt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,maxSamples:T,samples:w}}function B_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new rn,o=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:i,E=y*4,M=p.clippingState||null;c.value=M,M=h(g,u,E,f);for(let T=0;T!==E;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,M=f;E!==x;++E,M+=4)a.copy(d[E]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var aa=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:ss});r.uniforms.tEquirect.value=e;let a=new In(s,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=on),new Vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Wd=256,z_=3,k_=20,mf=256,gf=16,V_=3,G_=new U,H_=new ce,Pl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new In(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=G_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(H_));let m=new Vs(i,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wd,gh(t))}_fromTexture(t,e){t.mapping===as||t.mapping===Ws?this._setSize(t.image.length===0?Wd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Xd(t,!1,!1),i=Math.log2(t)-z_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Xd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===as||t.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$_(),this._integrationMaterial=W_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-V_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(mf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=X_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Xd(n,t,e){return new aa(n,{minFilter:_i,generateMipmaps:t,type:Hn,colorSpace:gr,depthBuffer:e})}function oa(n,t,e){return new Kn({name:n,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:cn,blending:ss,depthTest:!1,depthWrite:!1})}function $_(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mf}u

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
	`)}function W_(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gf}},`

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
	`)}function X_(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${k_}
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
	`)}function qd(){return oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yd(){return oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function q_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ho||f===$o)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new aa(g.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Ho||f===$o,x=f===as||f===Ws;if(g||x){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Pl(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return g&&y&&y.height>0||x&&y&&c(y)?(i===null&&(i=new Pl(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Ho?u.mapping=as:f===$o&&(u.mapping=Ws),u}function c(u){let f=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Y_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ur("WebGLRenderer: "+i+" extension not supported."),s}}}function j_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,E=m.count>=65535?Mr:Sr,M=new E(Math.ceil(y/3)*6,1),T=M.array;if(x!==null){let _=x.array;p=x.version;for(let S=0,C=0;S<y;S+=3){let R=_[S+0],D=_[S+1],O=_[S+2];T[C++]=R,T[C++]=D,T[C++]=D,T[C++]=O,T[C++]=O,T[C++]=R}}else{p=m.version;for(let _=0,S=0;_<y;_+=3){let C=_+0,R=_+1,D=_+2;T[S++]=C,T[S++]=R,T[S++]=R,T[S++]=D,T[S++]=D,T[S++]=C}}M.version=p;let w=r.get(g);w&&t.remove(w),r.set(g,M)}function u(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function Z_(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function l(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function J_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function K_(n,t,e){let i=new WeakMap,s=new we;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let M=o.attributes.position.count*E,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*T*4*d),_=new yr(w,M,T,d);_.type=Gn,_.needsUpdate=!0;let S=E*4;for(let R=0;R<d;R++){let D=m[R],O=p[R],H=y[R],P=M*T*4*R;for(let F=0;F<D.count;F++){let $=F*S;f===!0&&(s.fromBufferAttribute(D,F),w[P+$+0]=s.x,w[P+$+1]=s.y,w[P+$+2]=s.z,w[P+$+3]=0),g===!0&&(s.fromBufferAttribute(O,F),w[P+$+4]=s.x,w[P+$+5]=s.y,w[P+$+6]=s.z,w[P+$+7]=0),x===!0&&(s.fromBufferAttribute(H,F),w[P+$+8]=s.x,w[P+$+9]=s.y,w[P+$+10]=s.z,w[P+$+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new dt(M,T)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Q_(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var tx={[jc]:"LINEAR_TONE_MAPPING",[Zc]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[Qc]:"CUSTOM_TONE_MAPPING"};function ex(n,t,e,i,s,r){let a=new bn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ln;h.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let d=new wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new In(h,d),f=new Wr(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,y=null,E=[],M=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),c!==null&&c.setSize(T,w);for(let _=0;_<E.length;_++){let S=E[_];S.setSize&&S.setSize(T,w)}},this.setEffects=function(T){E=T,M=E.length>0&&E[0].isRenderPass===!0;let w=a.width,_=a.height;E.length>0&&o===null&&(o=new bn(w,_,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),c=new bn(w,_,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&E.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new gi(w,_),r===!0&&(l.format=xi,l.type=os)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<E.length;C++){let R=E[C];R.setSize&&R.setSize(w,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(T,w){if(m||T.toneMapping===Qn&&E.length===0)return!1;if(y=w,w!==null){let _=w.width,S=w.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return M===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Qn,!0},this.hasRenderPass=function(){return M},this.end=function(T,w){T.toneMapping=p,m=!0;let _=a,S=o;for(let C=0;C<E.length;C++){let R=E[C];R.enabled!==!1&&(R.render(T,S,_,w),R.needsSwap!==!1&&(_=S,S=S===o?c:o))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,d.defines={},pe.getTransfer(g)===ve&&(d.defines.SRGB_TRANSFER="");let C=tx[x];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(y),T.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var _f=new fn,xf=new gi(1,1),yf=new Tr(1),vf=new yr,Sf=new go,Mf=new Ar,jd=[],Zd=[],Jd=new Float32Array(16),Kd=new Float32Array(9),Qd=new Float32Array(4);function Ys(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=jd[s];if(r===void 0&&(r=new Float32Array(s),jd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Dl(n,t){let e=Zd[t];e===void 0&&(e=new Int32Array(t),Zd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function nx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function ax(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,i))return;Qd.set(i),n.uniformMatrix2fv(this.addr,!1,Qd),Ve(e,i)}}function ox(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,i))return;Kd.set(i),n.uniformMatrix3fv(this.addr,!1,Kd),Ve(e,i)}}function lx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,i))return;Jd.set(i),n.uniformMatrix4fv(this.addr,!1,Jd),Ve(e,i)}}function cx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function fx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function Nl(n){return n.version===0&&(n.compareFunction=dh,n.needsUpdate=!0),n}function _x(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Nl(xf):r=_f,e.setTexture2D(t||r,s)}function xx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Sf,s)}function yx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Nl(yf):r=Mf,e.setTextureCube(t||r,s)}function vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||vf,s)}function Sx(n){switch(n){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ax;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return vx}}function Mx(n,t){n.uniform1fv(this.addr,t)}function bx(n,t){let e=Ys(t,this.size,2);n.uniform2fv(this.addr,e)}function Ex(n,t){let e=Ys(t,this.size,3);n.uniform3fv(this.addr,e)}function Ax(n,t){let e=Ys(t,this.size,4);n.uniform4fv(this.addr,e)}function Tx(n,t){let e=Ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function wx(n,t){let e=Ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Rx(n,t){let e=Ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Cx(n,t){n.uniform1iv(this.addr,t)}function Ix(n,t){n.uniform2iv(this.addr,t)}function Px(n,t){n.uniform3iv(this.addr,t)}function Lx(n,t){n.uniform4iv(this.addr,t)}function Dx(n,t){n.uniform1uiv(this.addr,t)}function Nx(n,t){n.uniform2uiv(this.addr,t)}function Ox(n,t){n.uniform3uiv(this.addr,t)}function Ux(n,t){n.uniform4uiv(this.addr,t)}function Fx(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Nl(xf):a=_f;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Bx(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Sf,r[a])}function zx(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Nl(yf):a=Mf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function kx(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||vf,r[a])}function Vx(n){switch(n){case 5126:return Mx;case 35664:return bx;case 35665:return Ex;case 35666:return Ax;case 35674:return Tx;case 35675:return wx;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Ix;case 35668:case 35672:return Px;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Nx;case 36295:return Ox;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return kx}}var Ih=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Sx(e.type)}},Ph=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vx(e.type)}},Lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function tf(n,t){n.seq.push(t),n.map[t.id]=t}function Gx(n,t,e){let i=n.name,s=i.length;for(Rh.lastIndex=0;;){let r=Rh.exec(i),a=Rh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){tf(e,l===void 0?new Ih(o,n,t):new Ph(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Lh(o),tf(e,d)),e=d}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Gx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function ef(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Hx=37297,$x=0;function Wx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var nf=new ie;function Xx(n){pe._getMatrix(nf,pe.workingColorSpace,n);let t=`mat3( ${nf.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case _r:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Wx(n.getShaderSource(t),o)}else return r}function qx(n,t){let e=Xx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yx={[jc]:"Linear",[Zc]:"Reinhard",[Jc]:"Cineon",[Kc]:"ACESFilmic",[th]:"AgX",[eh]:"Neutral",[Qc]:"Custom"};function jx(n,t){let e=Yx[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Il=new U;function Zx(){pe.getLuminanceCoefficients(Il);let n=Il.x.toFixed(4),t=Il.y.toFixed(4),e=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function Kx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Qx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ra(n){return n!==""}function rf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function af(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(n){return n.replace(ty,ey)}function ey(n,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dh(e)}var ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(n){return n.replace(ny,iy)}function iy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var sy={[jr]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function ry(n){return sy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ay={[Ws]:"ENVMAP_MODE_REFRACTION"};function oy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ay[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ly={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[yd]:"ENVMAP_BLENDING_MIX",[vd]:"ENVMAP_BLENDING_ADD"};function cy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ly[n.combine]||"ENVMAP_BLENDING_NONE"}function hy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=ry(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=oy(e),d=cy(e),u=Jx(e),f=Kx(r),g=s.createProgram(),x,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ra).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ra).join(`
`),m.length>0&&(m+=`
`)):(x=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),m=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?he.tonemapping_pars_fragment:"",e.toneMapping!==Qn?jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,qx("linearToOutputTexel",e.outputColorSpace),Zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),a=Dh(a),a=rf(a,e),a=af(a,e),o=Dh(o),o=rf(o,e),o=af(o,e),a=of(a),o=of(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+x+a,E=p+m+o,M=ef(s,s.VERTEX_SHADER,y),T=ef(s,s.FRAGMENT_SHADER,E);s.attachShader(g,M),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(M)||"",H=s.getShaderInfoLog(T)||"",P=D.trim(),F=O.trim(),$=H.trim(),k=!0,st=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,T);else{let W=sf(s,M,"vertex"),tt=sf(s,T,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+W+`
`+tt)}else P!==""?Yt("WebGLProgram: Program Info Log:",P):(F===""||$==="")&&(st=!1);st&&(R.diagnostics={runnable:k,programLog:P,vertexShader:{log:F,prefix:x},fragmentShader:{log:$,prefix:m}})}s.deleteShader(M),s.deleteShader(T),_=new qs(s,g),S=Qx(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,Hx)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$x++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var uy=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Oh(t),e.set(t,i)),i}},Oh=class{constructor(t){this.id=uy++,this.code=t,this.usedTimes=0}};function dy(n){return n===ki||n===ea||n===na}function fy(n,t,e,i,s,r){let a=new Os,o=new Nh,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,S,C,R,D,O){let H=R.fog,P=D.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||F,$),st=u[_.type],W=i.precision;_.precision!==null&&(W=i.getMaxPrecision(_.precision),W!==_.precision&&Yt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let tt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,et=tt!==void 0?tt.length:0,At=0;P.morphAttributes.position!==void 0&&(At=1),P.morphAttributes.normal!==void 0&&(At=2),P.morphAttributes.color!==void 0&&(At=3);let Ut,Y,yt,Rt;if(st){let ot=ei[st];Ut=ot.vertexShader,Y=ot.fragmentShader}else{Ut=_.vertexShader,Y=_.fragmentShader;let ot=o.getVertexShaderStage(_),Jt=o.getFragmentShaderStage(_);o.update(_,ot,Jt),yt=ot.id,Rt=Jt.id}let Ft=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),Dt=D.isInstancedMesh===!0,ee=D.isBatchedMesh===!0,Tt=!!_.map,jt=!!_.matcap,ne=!!k,nt=ne&&k.isPMREMTexture===!0,mt=!!_.aoMap,pt=!!_.lightMap,It=!!_.bumpMap&&_.wireframe===!1,Z=!!_.normalMap,Kt=!!_.displacementMap,Bt=!!_.emissiveMap,re=!!_.metalnessMap,kt=!!_.roughnessMap,lt=_.anisotropy>0,I=_.clearcoat>0,ht=_.diffuseRoughness>0,Pt=_.dispersion>0,Xt=_.retroreflectivity>0,rt=_.iridescence>0,qt=_.sheen>0,vt=_.transmission>0,Ot=lt&&!!_.anisotropyMap,A=I&&!!_.clearcoatMap,v=I&&!!_.clearcoatNormalMap,z=I&&!!_.clearcoatRoughnessMap,at=ht&&!!_.diffuseRoughnessMap,J=rt&&!!_.iridescenceMap,gt=rt&&!!_.iridescenceThicknessMap,St=qt&&!!_.sheenColorMap,j=qt&&!!_.sheenRoughnessMap,K=!!_.specularMap,_t=!!_.specularColorMap,L=!!_.specularIntensityMap,Q=vt&&!!_.transmissionMap,q=vt&&!!_.thicknessMap,ct=!!_.gradientMap,it=!!_.alphaMap,xt=_.alphaTest>0,Ht=!!_.alphaHash,ae=!!_.extensions,ft=Qn;_.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ft=n.toneMapping);let Nt=nt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Zt={shaderID:st,shaderType:_.type,shaderName:_.name,vertexShader:Ut,fragmentShader:Y,defines:_.defines,customVertexShaderID:yt,customFragmentShaderID:Rt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:ee,batchingColor:ee&&D._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&D.instanceColor!==null,instancingMorph:Dt&&D.morphTexture!==null,outputColorSpace:Ft===null?n.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Tt,matcap:jt,envMap:ne,envMapMode:ne&&k.mapping,envMapPMREM:nt,envMapMaxLod:nt?Nt.length-1:null,envMapSize:nt?Nt[0].width:null,aoMap:mt,lightMap:pt,bumpMap:It,normalMap:Z,displacementMap:Kt,emissiveMap:Bt,normalMapObjectSpace:Z&&_.normalMapType===bd,normalMapTangentSpace:Z&&_.normalMapType===Rl,packedNormalMap:Z&&_.normalMapType===Rl&&dy(_.normalMap.format),metalnessMap:re,roughnessMap:kt,anisotropy:lt,anisotropyMap:Ot,clearcoat:I,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:ht,diffuseRoughnessMap:at,dispersion:Pt,retroreflection:Xt,iridescence:rt,iridescenceMap:J,iridescenceThicknessMap:gt,sheen:qt,sheenColorMap:St,sheenRoughnessMap:j,specularMap:K,specularColorMap:_t,specularIntensityMap:L,transmission:vt,transmissionMap:Q,thicknessMap:q,gradientMap:ct,opaque:_.transparent===!1&&_.blending===$s&&_.alphaToCoverage===!1,alphaMap:it,alphaTest:xt,alphaHash:Ht,combine:_.combine,mapUv:Tt&&f(_.map.channel),aoMapUv:mt&&f(_.aoMap.channel),lightMapUv:pt&&f(_.lightMap.channel),bumpMapUv:It&&f(_.bumpMap.channel),normalMapUv:Z&&f(_.normalMap.channel),displacementMapUv:Kt&&f(_.displacementMap.channel),emissiveMapUv:Bt&&f(_.emissiveMap.channel),metalnessMapUv:re&&f(_.metalnessMap.channel),roughnessMapUv:kt&&f(_.roughnessMap.channel),anisotropyMapUv:Ot&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(_.sheenRoughnessMap.channel),specularMapUv:K&&f(_.specularMap.channel),specularColorMapUv:_t&&f(_.specularColorMap.channel),specularIntensityMapUv:L&&f(_.specularIntensityMap.channel),transmissionMapUv:Q&&f(_.transmissionMap.channel),thicknessMapUv:q&&f(_.thicknessMap.channel),alphaMapUv:it&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Z||lt),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Tt||it),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Z===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:At,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(ot=>ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:Tt&&_.map.isVideoTexture===!0&&pe.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:Bt&&_.emissiveMap.isVideoTexture===!0&&pe.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pn,flipSided:_.side===cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(S,_),p(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function p(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let S=u[_.type],C;if(S){let R=ei[S];C=Gd.clone(R.uniforms)}else C=_.uniforms;return C}function E(_,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new hy(n,S,_,s),l.push(C),h.set(S,C)),C}function M(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:w}}function py(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function my(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function cf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,x,m,p){let y=n[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:p},n[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=m,y.group=p),t++,y}function c(u,f,g,x,m,p,y){y.reversedDepth===!0&&(m=-m);let E=o(u,f,g,x,m,p);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):e.push(E)}function l(u,f,g,x,m,p){let y=o(u,f,g,x,m,p);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||my),i.length>1&&i.sort(f||cf),s.length>1&&s.sort(f||cf)}function d(){for(let u=t,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function gy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new hf,n.set(i,[a])):s>=r.length?(a=new hf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function _y(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new ce};break;case"SpotLight":e={position:new U,direction:new U,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function xy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var yy=0;function vy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Sy(n){let t=new _y,e=xy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new Se,a=new Se;function o(l){let h=0,d=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,E=0,M=0,T=0,w=0,_=0,S=0,C=0,R=0;l.sort(vy);for(let O=0,H=l.length;O<H;O++){let P=l[O],F=P.color,$=P.intensity,k=P.distance,st=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ki?st=P.shadow.map.texture:st=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*$,d+=F.g*$,u+=F.b*$;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],$);R++}else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let tt=P.shadow,et=e.get(P);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[g]=et,i.sunShadowMap[g]=st;let At=tt.getViewportCount();for(let Ut=0;Ut<At;Ut++)i.sunShadowMatrix[x+Ut]=tt.getMatrix(Ut),i.sunShadowCascade[x+Ut]=tt._cascadeData[Ut];x+=At,g++}i.sun[f]=W,f++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let tt=P.shadow,et=e.get(P);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,i.directionalShadow[m]=et,i.directionalShadowMap[m]=st,i.directionalShadowMatrix[m]=P.shadow.matrix,T++}i.directional[m]=W,m++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(F).multiplyScalar($),W.distance=k,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[y]=W;let tt=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,tt.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[y]=tt.matrix,P.castShadow){let et=e.get(P);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,i.spotShadow[y]=et,i.spotShadowMap[y]=st,_++}y++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(F).multiplyScalar($),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[E]=W,E++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let tt=P.shadow,et=e.get(P);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,et.shadowCameraNear=tt.camera.near,et.shadowCameraFar=tt.camera.far,i.pointShadow[p]=et,i.pointShadowMap[p]=st,i.pointShadowMatrix[p]=P.shadow.matrix,w++}i.point[p]=W,p++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar($),W.groundColor.copy(P.groundColor).multiplyScalar($),i.hemi[M]=W,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let D=i.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==y||D.rectAreaLength!==E||D.hemiLength!==M||D.numSunShadows!==g||D.numDirectionalShadows!==T||D.numPointShadows!==w||D.numSpotShadows!==_||D.numSpotMaps!==S||D.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=E,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=y,D.rectAreaLength=E,D.hemiLength=M,D.numSunShadows=g,D.numDirectionalShadows=T,D.numPointShadows=w,D.numSpotShadows=_,D.numSpotMaps=S,D.numLightProbes=R,i.version=yy++)}function c(l,h){let d=0,u=0,f=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let y=0,E=l.length;y<E;y++){let M=l[y];if(M.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(M.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function uf(n){let t=new Sy(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function My(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new uf(n),t.set(s,[o])):r>=a.length?(o=new uf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var by=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ey=`uniform sampler2D shadow_pass;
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
}`,Ay=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ty=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],df=new Se,sa=new U,Ch=new U;function wy(n,t,e){let i=new Li,s=new dt,r=new dt,a=new we,o=new Ro,c=new Co,l={},h=e.maxTextureSize,d={[zi]:cn,[cn]:zi,[Pn]:Pn},u=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:by,fragmentShader:Ey}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new ln;g.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new In(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let p=this.type;this.render=function(w,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===td&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jr);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ss),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=p!==this.type;H&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=w.length;P<F;P++){let $=w[P],k=$.shadow;if(k===void 0){Yt("WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let st=k.getFrameExtents();s.multiply(st),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,k.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||H===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Hs){if($.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new bn(s.x,s.y,{format:ki,type:Hn,minFilter:on,magFilter:on,generateMipmaps:!1}),k.map.texture.name=$.name+".shadowMap",k.map.depthTexture=new gi(s.x,s.y,Gn),k.map.depthTexture.name=$.name+".shadowMapDepth",k.map.depthTexture.format=fi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=We,k.map.depthTexture.magFilter=We}else $.isPointLight?(k.map=new aa(s.x),k.map.depthTexture=new Tr(s.x,Vn)):(k.map=new bn(s.x,s.y),k.map.depthTexture=new gi(s.x,s.y,Vn)),k.map.depthTexture.name=$.name+".shadowMap",k.map.depthTexture.format=fi,this.type===jr?(k.map.depthTexture.compareFunction=W?uh:hh,k.map.depthTexture.minFilter=on,k.map.depthTexture.magFilter=on):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=We,k.map.depthTexture.magFilter=We);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let tt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();$.isPointLight!==!0&&k.updateMatrices($,S);let et=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let At=0;At<tt;At++){let Ut=k.getCamera(At);if($.isPointLight){let Y=k.camera,yt=k.matrix,Rt=$.distance||Y.far;Rt!==Y.far&&(Y.far=Rt,Y.updateProjectionMatrix()),sa.setFromMatrixPosition($.matrixWorld),Y.position.copy(sa),Ch.copy(Y.position),Ch.add(Ay[At]),Y.up.copy(Ty[At]),Y.lookAt(Ch),Y.updateMatrixWorld(),yt.makeTranslation(-sa.x,-sa.y,-sa.z),df.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(df,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,At),n.clear();else{At===0&&(n.setRenderTarget(k.map),n.clear());let Y=k.getViewport(At);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}i=k.getFrustum(At),M(_,S,Ut,$,et,this.type)}k.isPointLightShadow!==!0&&this.type===Hs&&y(k,S),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(C,R,D)};function y(w,_){let S=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new bn(s.x,s.y,{format:ki,type:Hn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,S,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,S,f,x,null)}function E(w,_,S,C){let R=null,D=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=R.uuid,H=_.uuid,P=l[O];P===void 0&&(P={},l[O]=P);let F=P[H];F===void 0&&(F=R.clone(),P[H]=F,_.addEventListener("dispose",T)),R=F}if(R.visible=_.visible,R.wireframe=_.wireframe,C===Hs?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=S}return R}function M(w,_,S,C,R,D){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Hs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let P=t.update(w),F=w.material;if(Array.isArray(F)){let $=P.groups;for(let k=0,st=$.length;k<st;k++){let W=$[k],tt=F[W.materialIndex];if(tt&&tt.visible){let et=E(w,tt,C,D);w.onBeforeShadow(n,w,_,S,P,et,W),n.renderBufferDirect(S,null,P,et,w,W),w.onAfterShadow(n,w,_,S,P,et,W)}}}else if(F.visible){let $=E(w,F,C,D);w.onBeforeShadow(n,w,_,S,P,$,null),n.renderBufferDirect(S,null,P,$,w,null),w.onAfterShadow(n,w,_,S,P,$,null)}}let H=w.children;for(let P=0,F=H.length;P<F;P++)M(H[P],_,S,C,R,D)}function T(w){w.target.removeEventListener("dispose",T);for(let S in l){let C=l[S],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Ry(n,t){function e(){let L=!1,Q=new we,q=null,ct=new we(0,0,0,0);return{setMask:function(it){q!==it&&!L&&(n.colorMask(it,it,it,it),q=it)},setLocked:function(it){L=it},setClear:function(it,xt,Ht,ae,ft){ft===!0&&(it*=ae,xt*=ae,Ht*=ae),Q.set(it,xt,Ht,ae),ct.equals(Q)===!1&&(n.clearColor(it,xt,Ht,ae),ct.copy(Q))},reset:function(){L=!1,q=null,ct.set(-1,0,0,0)}}}function i(){let L=!1,Q=!1,q=null,ct=null,it=null;return{setReversed:function(xt){if(Q!==xt){let Ht=t.get("EXT_clip_control");xt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Q=xt;let ae=it;it=null,this.setClear(ae)}},getReversed:function(){return Q},setTest:function(xt){xt?ut(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(xt){q!==xt&&!L&&(n.depthMask(xt),q=xt)},setFunc:function(xt){if(Q&&(xt=Nd[xt]),ct!==xt){switch(xt){case io:n.depthFunc(n.NEVER);break;case so:n.depthFunc(n.ALWAYS);break;case ro:n.depthFunc(n.LESS);break;case Is:n.depthFunc(n.LEQUAL);break;case ao:n.depthFunc(n.EQUAL);break;case oo:n.depthFunc(n.GEQUAL);break;case lo:n.depthFunc(n.GREATER);break;case co:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=xt}},setLocked:function(xt){L=xt},setClear:function(xt){it!==xt&&(it=xt,Q&&(xt=1-xt),n.clearDepth(xt))},reset:function(){L=!1,q=null,ct=null,it=null,Q=!1}}}function s(){let L=!1,Q=null,q=null,ct=null,it=null,xt=null,Ht=null,ae=null,ft=null;return{setTest:function(Nt){L||(Nt?ut(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(Nt){Q!==Nt&&!L&&(n.stencilMask(Nt),Q=Nt)},setFunc:function(Nt,Zt,ot){(q!==Nt||ct!==Zt||it!==ot)&&(n.stencilFunc(Nt,Zt,ot),q=Nt,ct=Zt,it=ot)},setOp:function(Nt,Zt,ot){(xt!==Nt||Ht!==Zt||ae!==ot)&&(n.stencilOp(Nt,Zt,ot),xt=Nt,Ht=Zt,ae=ot)},setLocked:function(Nt){L=Nt},setClear:function(Nt){ft!==Nt&&(n.clearStencil(Nt),ft=Nt)},reset:function(){L=!1,Q=null,q=null,ct=null,it=null,xt=null,Ht=null,ae=null,ft=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],x=null,m=!1,p=null,y=null,E=null,M=null,T=null,w=null,_=null,S=new ce(0,0,0),C=0,R=!1,D=null,O=null,H=null,P=null,F=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,st=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=st>=1):W.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=st>=2);let tt=null,et={},At=n.getParameter(n.SCISSOR_BOX),Ut=n.getParameter(n.VIEWPORT),Y=new we().fromArray(At),yt=new we().fromArray(Ut);function Rt(L,Q,q,ct){let it=new Uint8Array(4),xt=n.createTexture();n.bindTexture(L,xt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<q;Ht++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,it):n.texImage2D(Q+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,it);return xt}let Ft={};Ft[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ft[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ft[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(n.DEPTH_TEST),a.setFunc(Is),It(!1),Z(Gc),ut(n.CULL_FACE),mt(ss);function ut(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Dt(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function ee(L,Q){return u[L]!==Q?(n.bindFramebuffer(L,Q),u[L]=Q,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Q),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function Tt(L,Q){let q=g,ct=!1;if(L){q=f.get(Q),q===void 0&&(q=[],f.set(Q,q));let it=L.textures;if(q.length!==it.length||q[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,Ht=it.length;xt<Ht;xt++)q[xt]=n.COLOR_ATTACHMENT0+xt;q.length=it.length,ct=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,ct=!0);ct&&n.drawBuffers(q)}function jt(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let ne={[rs]:n.FUNC_ADD,[nd]:n.FUNC_SUBTRACT,[id]:n.FUNC_REVERSE_SUBTRACT};ne[sd]=n.MIN,ne[rd]=n.MAX;let nt={[ad]:n.ZERO,[od]:n.ONE,[ld]:n.SRC_COLOR,[Xc]:n.SRC_ALPHA,[pd]:n.SRC_ALPHA_SATURATE,[dd]:n.DST_COLOR,[hd]:n.DST_ALPHA,[cd]:n.ONE_MINUS_SRC_COLOR,[qc]:n.ONE_MINUS_SRC_ALPHA,[fd]:n.ONE_MINUS_DST_COLOR,[ud]:n.ONE_MINUS_DST_ALPHA,[md]:n.CONSTANT_COLOR,[gd]:n.ONE_MINUS_CONSTANT_COLOR,[_d]:n.CONSTANT_ALPHA,[xd]:n.ONE_MINUS_CONSTANT_ALPHA};function mt(L,Q,q,ct,it,xt,Ht,ae,ft,Nt){if(L===ss){m===!0&&(Dt(n.BLEND),m=!1);return}if(m===!1&&(ut(n.BLEND),m=!0),L!==ed){if(L!==p||Nt!==R){if((y!==rs||T!==rs)&&(n.blendEquation(n.FUNC_ADD),y=rs,T=rs),Nt)switch(L){case $s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hc:n.blendFunc(n.ONE,n.ONE);break;case $c:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qt("WebGLState: Invalid blending: ",L);break}else switch(L){case $s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $c:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",L);break}E=null,M=null,w=null,_=null,S.set(0,0,0),C=0,p=L,R=Nt}return}it=it||Q,xt=xt||q,Ht=Ht||ct,(Q!==y||it!==T)&&(n.blendEquationSeparate(ne[Q],ne[it]),y=Q,T=it),(q!==E||ct!==M||xt!==w||Ht!==_)&&(n.blendFuncSeparate(nt[q],nt[ct],nt[xt],nt[Ht]),E=q,M=ct,w=xt,_=Ht),(ae.equals(S)===!1||ft!==C)&&(n.blendColor(ae.r,ae.g,ae.b,ft),S.copy(ae),C=ft),p=L,R=!1}function pt(L,Q){L.side===Pn?Dt(n.CULL_FACE):ut(n.CULL_FACE);let q=L.side===cn;Q&&(q=!q),It(q),L.blending===$s&&L.transparent===!1?mt(ss):mt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ct=L.stencilWrite;o.setTest(ct),ct&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Bt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(L){D!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),D=L)}function Z(L){L!==Ku?(ut(n.CULL_FACE),L!==O&&(L===Gc?n.cullFace(n.BACK):L===Qu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),O=L}function Kt(L){L!==H&&(k&&n.lineWidth(L),H=L)}function Bt(L,Q,q){L?(ut(n.POLYGON_OFFSET_FILL),(P!==Q||F!==q)&&(P=Q,F=q,a.getReversed()&&(Q=-Q,q=-q),n.polygonOffset(Q,q))):Dt(n.POLYGON_OFFSET_FILL)}function re(L){L?ut(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function kt(L){L===void 0&&(L=n.TEXTURE0+$-1),tt!==L&&(n.activeTexture(L),tt=L)}function lt(L,Q,q){q===void 0&&(tt===null?q=n.TEXTURE0+$-1:q=tt);let ct=et[q];ct===void 0&&(ct={type:void 0,texture:void 0},et[q]=ct),(ct.type!==L||ct.texture!==Q)&&(tt!==q&&(n.activeTexture(q),tt=q),n.bindTexture(L,Q||Ft[L]),ct.type=L,ct.texture=Q)}function I(){let L=et[tt];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ht(){try{n.compressedTexImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function Pt(){try{n.compressedTexImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function Xt(){try{n.texSubImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function rt(){try{n.texSubImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function qt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function vt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function Ot(){try{n.texStorage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function A(){try{n.texStorage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function v(){try{n.texImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function z(){try{n.texImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function at(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function J(L,Q){d[L]!==Q&&(n.pixelStorei(L,Q),d[L]=Q)}function gt(L){Y.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function St(L){yt.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),yt.copy(L))}function j(L,Q){let q=l.get(Q);q===void 0&&(q=new WeakMap,l.set(Q,q));let ct=q.get(L);ct===void 0&&(ct=n.getUniformBlockIndex(Q,L.name),n.uniformBlockBinding(Q,ct,ct),q.set(L,ct))}function K(L,Q,q){let it=l.get(Q).get(L);c[it]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,it,q),c[it]=q)}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,et={},u={},c={},f=new WeakMap,g=[],x=null,m=!1,p=null,y=null,E=null,M=null,T=null,w=null,_=null,S=new ce(0,0,0),C=0,R=!1,D=null,O=null,H=null,P=null,F=null,Y.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Dt,bindFramebuffer:ee,drawBuffers:Tt,useProgram:jt,setBlending:mt,setMaterial:pt,setFlipSided:It,setCullFace:Z,setLineWidth:Kt,setPolygonOffset:Bt,setScissorTest:re,activeTexture:kt,bindTexture:lt,unbindTexture:I,compressedTexImage2D:ht,compressedTexImage3D:Pt,texImage2D:v,texImage3D:z,pixelStorei:J,getParameter:at,updateUBOMapping:j,uniformBlockBinding:K,texStorage2D:Ot,texStorage3D:A,texSubImage2D:Xt,texSubImage3D:rt,compressedTexSubImage2D:qt,compressedTexSubImage3D:vt,scissor:gt,viewport:St,reset:_t}}function Cy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,v){return m?new OffscreenCanvas(A,v):xr("canvas")}function y(A,v,z){let at=1,J=Ot(A);if((J.width>z||J.height>z)&&(at=z/Math.max(J.width,J.height)),at<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let gt=Math.floor(at*J.width),St=Math.floor(at*J.height);u===void 0&&(u=p(gt,St));let j=v?p(gt,St):u;return j.width=gt,j.height=St,j.getContext("2d").drawImage(A,0,0,gt,St),Yt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+gt+"x"+St+")."),j}else return"data"in A&&Yt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function E(A){return A.generateMipmaps}function M(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,v,z,at,J,gt=!1){if(A!==null){if(n[A]!==void 0)return n[A];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let St;at&&(St=t.get("EXT_texture_norm16"),St||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=v;if(v===n.RED&&(z===n.FLOAT&&(j=n.R32F),z===n.HALF_FLOAT&&(j=n.R16F),z===n.UNSIGNED_BYTE&&(j=n.R8),z===n.UNSIGNED_SHORT&&St&&(j=St.R16_EXT),z===n.SHORT&&St&&(j=St.R16_SNORM_EXT)),v===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.R8UI),z===n.UNSIGNED_SHORT&&(j=n.R16UI),z===n.UNSIGNED_INT&&(j=n.R32UI),z===n.BYTE&&(j=n.R8I),z===n.SHORT&&(j=n.R16I),z===n.INT&&(j=n.R32I)),v===n.RG&&(z===n.FLOAT&&(j=n.RG32F),z===n.HALF_FLOAT&&(j=n.RG16F),z===n.UNSIGNED_BYTE&&(j=n.RG8),z===n.UNSIGNED_SHORT&&St&&(j=St.RG16_EXT),z===n.SHORT&&St&&(j=St.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RG8UI),z===n.UNSIGNED_SHORT&&(j=n.RG16UI),z===n.UNSIGNED_INT&&(j=n.RG32UI),z===n.BYTE&&(j=n.RG8I),z===n.SHORT&&(j=n.RG16I),z===n.INT&&(j=n.RG32I)),v===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGB8UI),z===n.UNSIGNED_SHORT&&(j=n.RGB16UI),z===n.UNSIGNED_INT&&(j=n.RGB32UI),z===n.BYTE&&(j=n.RGB8I),z===n.SHORT&&(j=n.RGB16I),z===n.INT&&(j=n.RGB32I)),v===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),z===n.UNSIGNED_INT&&(j=n.RGBA32UI),z===n.BYTE&&(j=n.RGBA8I),z===n.SHORT&&(j=n.RGBA16I),z===n.INT&&(j=n.RGBA32I)),v===n.RGB&&(z===n.UNSIGNED_SHORT&&St&&(j=St.RGB16_EXT),z===n.SHORT&&St&&(j=St.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),v===n.RGBA){let K=gt?_r:pe.getTransfer(J);z===n.FLOAT&&(j=n.RGBA32F),z===n.HALF_FLOAT&&(j=n.RGBA16F),z===n.UNSIGNED_BYTE&&(j=K===ve?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&St&&(j=St.RGBA16_EXT),z===n.SHORT&&St&&(j=St.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(A,v){let z;return A?v===null||v===Vn||v===os?z=n.DEPTH24_STENCIL8:v===Gn?z=n.DEPTH32F_STENCIL8:v===Xs&&(z=n.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Vn||v===os?z=n.DEPTH_COMPONENT24:v===Gn?z=n.DEPTH_COMPONENT32F:v===Xs&&(z=n.DEPTH_COMPONENT16),z}function S(A,v){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==We&&A.minFilter!==on?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function C(A){let v=new WeakRef(A);i.get(A).__ref=v,g.add(v),x.register(A,v,v)}function R(A){let v=i.get(A).__ref;v!==void 0&&(g.delete(v),x.unregister(v))}function D(A){H(A.target)}function O(A){P(A.target)}function H(A){A.removeEventListener("dispose",D),R(A),$(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function P(A){A.removeEventListener("dispose",O),R(A),st(A)}function F(){for(let A of g){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?P(v):H(v))}g.clear(),d.clear()}function $(A){let v=i.get(A);if(v.__webglInit===void 0)return;let z=A.source,at=f.get(z);if(at){let J=at[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&k(A),Object.keys(at).length===0&&f.delete(z)}i.remove(A)}function k(A){let v=i.get(A);n.deleteTexture(v.__webglTexture);let z=A.source,at=f.get(z);delete at[v.__cacheKey],a.memory.textures--}function st(A){let v=i.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&H(z),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let gt=0;gt<v.__webglFramebuffer[J].length;gt++)n.deleteFramebuffer(v.__webglFramebuffer[J][gt]);else n.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)n.deleteFramebuffer(v.__webglFramebuffer[J]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let at=A.textures;for(let J=0,gt=at.length;J<gt;J++){let St=i.get(at[J]);St.__webglTexture&&(n.deleteTexture(St.__webglTexture),a.memory.textures--),i.remove(at[J])}i.remove(A)}let W=0;function tt(){W=0}function et(){return W}function At(A){W=A}function Ut(){let A=W;return A>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function Y(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function yt(A,v){let z=i.get(A);if(A.isVideoTexture&&qt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let at=A.image;if(at===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(z,A,v);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+v)}function Rt(A,v){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){pt(z,A,v);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+v)}function Ft(A,v){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){pt(z,A,v);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+v)}function ut(A,v){let z=i.get(A);if(A.version>0&&z.__version!==A.version){It(z,A,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+v)}let Dt={[ho]:n.REPEAT,[Yn]:n.CLAMP_TO_EDGE,[uo]:n.MIRRORED_REPEAT},ee={[We]:n.NEAREST,[Sd]:n.NEAREST_MIPMAP_NEAREST,[Zr]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[Wo]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},Tt={[Ad]:n.NEVER,[dh]:n.ALWAYS,[Td]:n.LESS,[hh]:n.LEQUAL,[wd]:n.EQUAL,[uh]:n.GEQUAL,[Rd]:n.GREATER,[Cd]:n.NOTEQUAL};function jt(A,v){if(v.type===Gn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===on||v.magFilter===Wo||v.magFilter===Zr||v.magFilter===_i||v.minFilter===on||v.minFilter===Wo||v.minFilter===Zr||v.minFilter===_i)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Dt[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Dt[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Dt[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ee[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ee[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Tt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===We||v.minFilter!==Zr&&v.minFilter!==_i||v.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ne(A,v){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",D),C(v));let at=v.source,J=f.get(at);J===void 0&&(J={},f.set(at,J));let gt=Y(v);if(gt!==A.__cacheKey){J[gt]===void 0&&(J[gt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[gt].usedTimes++;let St=J[A.__cacheKey];St!==void 0&&(J[A.__cacheKey].usedTimes--,St.usedTimes===0&&k(v)),A.__cacheKey=gt,A.__webglTexture=J[gt].texture}return z}function nt(A,v,z){return Math.floor(Math.floor(A/z)/v)}function mt(A,v,z,at){let gt=A.updateRanges;if(gt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,z,at,v.data);else{gt.sort((L,Q)=>L.start-Q.start);let St=0;for(let L=1;L<gt.length;L++){let Q=gt[St],q=gt[L],ct=Q.start+Q.count,it=nt(q.start,v.width,4),xt=nt(Q.start,v.width,4);q.start<=ct+1&&it===xt&&nt(q.start+q.count-1,v.width,4)===it?Q.count=Math.max(Q.count,q.start+q.count-Q.start):(++St,gt[St]=q)}gt.length=St+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),K=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let L=0,Q=gt.length;L<Q;L++){let q=gt[L],ct=Math.floor(q.start/4),it=Math.ceil(q.count/4),xt=ct%v.width,Ht=Math.floor(ct/v.width),ae=it,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(n.TEXTURE_2D,0,xt,Ht,ae,ft,z,at,v.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,K),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function pt(A,v,z){let at=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(at=n.TEXTURE_3D);let J=ne(A,v),gt=v.source;e.bindTexture(at,A.__webglTexture,n.TEXTURE0+z);let St=i.get(gt);if(gt.version!==St.__version||J===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ft=pe.getPrimaries(pe.workingColorSpace),Nt=v.colorSpace===yi?null:pe.getPrimaries(v.colorSpace),Zt=v.colorSpace===yi||ft===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let K=y(v.image,!1,s.maxTextureSize);K=vt(v,K);let _t=r.convert(v.format,v.colorSpace),L=r.convert(v.type),Q=w(v.internalFormat,_t,L,v.normalized,v.colorSpace,v.isVideoTexture);jt(at,v);let q,ct=v.mipmaps,it=v.isVideoTexture!==!0,xt=St.__version===void 0||J===!0,Ht=gt.dataReady,ae=S(v,K);if(v.isDepthTexture)Q=_(v.format===xi,v.type),xt&&(it?e.texStorage2D(n.TEXTURE_2D,1,Q,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,Q,K.width,K.height,0,_t,L,null));else if(v.isDataTexture)if(ct.length>0){it&&xt&&e.texStorage2D(n.TEXTURE_2D,ae,Q,ct[0].width,ct[0].height);for(let ft=0,Nt=ct.length;ft<Nt;ft++)q=ct[ft],it?Ht&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,q.width,q.height,_t,L,q.data):e.texImage2D(n.TEXTURE_2D,ft,Q,q.width,q.height,0,_t,L,q.data);v.generateMipmaps=!1}else it?(xt&&e.texStorage2D(n.TEXTURE_2D,ae,Q,K.width,K.height),Ht&&mt(v,K,_t,L)):e.texImage2D(n.TEXTURE_2D,0,Q,K.width,K.height,0,_t,L,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){it&&xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Q,ct[0].width,ct[0].height,K.depth);for(let ft=0,Nt=ct.length;ft<Nt;ft++)if(q=ct[ft],v.format!==$n)if(_t!==null)if(it){if(Ht)if(v.layerUpdates.size>0){let Zt=Mh(q.width,q.height,v.format,v.type);for(let ot of v.layerUpdates){let Jt=q.data.subarray(ot*Zt/q.data.BYTES_PER_ELEMENT,(ot+1)*Zt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,ot,q.width,q.height,1,_t,Jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,q.width,q.height,K.depth,_t,q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Q,q.width,q.height,K.depth,0,q.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?Ht&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,q.width,q.height,K.depth,_t,L,q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Q,q.width,q.height,K.depth,0,_t,L,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{it&&xt&&e.texStorage2D(n.TEXTURE_2D,ae,Q,ct[0].width,ct[0].height);for(let ft=0,Nt=ct.length;ft<Nt;ft++)q=ct[ft],v.format!==$n?_t!==null?it?Ht&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,q.width,q.height,_t,q.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Q,q.width,q.height,0,q.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?Ht&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,q.width,q.height,_t,L,q.data):e.texImage2D(n.TEXTURE_2D,ft,Q,q.width,q.height,0,_t,L,q.data)}else if(v.isDataArrayTexture)if(it){if(xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Q,K.width,K.height,K.depth),Ht)if(v.layerUpdates.size>0){let ft=Mh(K.width,K.height,v.format,v.type);for(let Nt of v.layerUpdates){let Zt=K.data.subarray(Nt*ft/K.data.BYTES_PER_ELEMENT,(Nt+1)*ft/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Nt,K.width,K.height,1,_t,L,Zt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,_t,L,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,_t,L,K.data);else if(v.isData3DTexture)it?(xt&&e.texStorage3D(n.TEXTURE_3D,ae,Q,K.width,K.height,K.depth),Ht&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,_t,L,K.data)):e.texImage3D(n.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,_t,L,K.data);else if(v.isFramebufferTexture){if(xt)if(it)e.texStorage2D(n.TEXTURE_2D,ae,Q,K.width,K.height);else{let ft=K.width,Nt=K.height;for(let Zt=0;Zt<ae;Zt++)e.texImage2D(n.TEXTURE_2D,Zt,Q,ft,Nt,0,_t,L,null),ft>>=1,Nt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let ft=n.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),K.parentNode!==ft){ft.appendChild(K),d.add(v),ft.onpaint=Nt=>{let Zt=Nt.changedElements;for(let ot of d)Zt.includes(ot.image)&&(ot.needsUpdate=!0)},ft.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{let Zt=n.RGBA,ot=n.RGBA,Jt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Zt,ot,Jt,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(it&&xt){let ft=Ot(ct[0]);e.texStorage2D(n.TEXTURE_2D,ae,Q,ft.width,ft.height)}for(let ft=0,Nt=ct.length;ft<Nt;ft++)q=ct[ft],it?Ht&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,_t,L,q):e.texImage2D(n.TEXTURE_2D,ft,Q,_t,L,q);v.generateMipmaps=!1}else if(it){if(xt){let ft=Ot(K);e.texStorage2D(n.TEXTURE_2D,ae,Q,ft.width,ft.height)}Ht&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,L,K)}else e.texImage2D(n.TEXTURE_2D,0,Q,_t,L,K);E(v)&&v.mipmapsAutoUpdate===!0&&M(at),St.__version=gt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function It(A,v,z){if(v.image.length!==6)return;let at=ne(A,v),J=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);let gt=i.get(J);if(J.version!==gt.__version||at===!0){e.activeTexture(n.TEXTURE0+z);let St=pe.getPrimaries(pe.workingColorSpace),j=v.colorSpace===yi?null:pe.getPrimaries(v.colorSpace),K=v.colorSpace===yi||St===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let _t=v.isCompressedTexture||v.image[0].isCompressedTexture,L=v.image[0]&&v.image[0].isDataTexture,Q=[];for(let ot=0;ot<6;ot++)!_t&&!L?Q[ot]=y(v.image[ot],!0,s.maxCubemapSize):Q[ot]=L?v.image[ot].image:v.image[ot],Q[ot]=vt(v,Q[ot]);let q=Q[0],ct=r.convert(v.format,v.colorSpace),it=r.convert(v.type),xt=w(v.internalFormat,ct,it,v.normalized,v.colorSpace),Ht=v.isVideoTexture!==!0,ae=gt.__version===void 0||at===!0,ft=J.dataReady,Nt=S(v,q);jt(n.TEXTURE_CUBE_MAP,v);let Zt;if(v.isDepthTexture){if(xt=_(v.format===xi,v.type),ae)if(Ht)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,xt,q.width,q.height);else for(let ot=0;ot<6;ot++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,xt,q.width,q.height,0,ct,it,null)}else if(_t){Ht&&ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,xt,q.width,q.height);for(let ot=0;ot<6;ot++){Zt=Q[ot].mipmaps;for(let Jt=0;Jt<Zt.length;Jt++){let be=Zt[Jt];v.format!==$n?ct!==null?Ht?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Jt,0,0,be.width,be.height,ct,be.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Jt,xt,be.width,be.height,0,be.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Jt,0,0,be.width,be.height,ct,it,be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Jt,xt,be.width,be.height,0,ct,it,be.data)}}}else{if(Zt=v.mipmaps,Ht&&ae){Zt.length>0&&Nt++;let ot=Ot(Q[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,xt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(L){Ht?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Q[ot].width,Q[ot].height,ct,it,Q[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,xt,Q[ot].width,Q[ot].height,0,ct,it,Q[ot].data);for(let Jt=0;Jt<Zt.length;Jt++){let Fe=Zt[Jt].image[ot].image;Ht?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Jt+1,0,0,Fe.width,Fe.height,ct,it,Fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Jt+1,xt,Fe.width,Fe.height,0,ct,it,Fe.data)}}else{Ht?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,ct,it,Q[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,xt,ct,it,Q[ot]);for(let Jt=0;Jt<Zt.length;Jt++){let be=Zt[Jt];Ht?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Jt+1,0,0,ct,it,be.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Jt+1,xt,ct,it,be.image[ot])}}}E(v)&&v.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),gt.__version=J.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Z(A,v,z,at,J,gt){let St=r.convert(z.format,z.colorSpace),j=r.convert(z.type),K=w(z.internalFormat,St,j,z.normalized,z.colorSpace),_t=i.get(v),L=i.get(z);if(L.__renderTarget=v,!_t.__hasExternalTextures){let Q=Math.max(1,v.width>>gt),q=Math.max(1,v.height>>gt);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,gt,K,Q,q,v.depth,0,St,j,null):e.texImage2D(J,gt,K,Q,q,0,St,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),rt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,J,L.__webglTexture,0,Xt(v)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,J,L.__webglTexture,gt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(A,v,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){let at=v.depthTexture,J=at&&at.isDepthTexture?at.type:null,gt=_(v.stencilBuffer,J),St=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;rt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(v),gt,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(v),gt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,gt,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,A)}else{let at=v.textures;for(let J=0;J<at.length;J++){let gt=at[J],St=r.convert(gt.format,gt.colorSpace),j=r.convert(gt.type),K=w(gt.internalFormat,St,j,gt.normalized,gt.colorSpace);rt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(v),K,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(v),K,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,K,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(A,v,z){let at=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(v.depthTexture);J.__renderTarget=v;let gt=at?v.depthTexture.image[0]:v.depthTexture.image;(!J.__webglTexture||gt.width!==v.width||gt.height!==v.height)&&(gt.width=v.width,gt.height=v.height,v.depthTexture.needsUpdate=!0),at?ut(v.depthTexture,0):yt(v.depthTexture,0);let St=J.__webglTexture,j=Xt(v),K=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,_t=v.depthTexture.format===xi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===fi)rt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,K,St,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,_t,K,St,0);else if(v.depthTexture.format===xi)rt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,K,St,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,_t,K,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(A){let v=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let at=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),at){let J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,at.removeEventListener("dispose",J)};at.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=at}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let at=0;at<6;at++)Bt(v.__webglFramebuffer[at],A,at);else A.texture.mipmaps.length>0?Bt(v.__webglFramebuffer[0],A,0):Bt(v.__webglFramebuffer,A,0);else if(z){v.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[at]),v.__webglDepthbuffer[at]===void 0)v.__webglDepthbuffer[at]=n.createRenderbuffer(),Kt(v.__webglDepthbuffer[at],A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=v.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,gt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Kt(v.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,gt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(A,v,z){let at=i.get(A);v!==void 0&&Z(at.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&re(A)}function lt(A){let v=A.texture,z=i.get(A),at=i.get(v);A.addEventListener("dispose",O),C(A);let J=A.textures,gt=A.isWebGLCubeRenderTarget===!0,St=J.length>1;if(St||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=v.version,a.memory.textures++),gt){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let K=0;K<v.mipmaps.length;K++)z.__webglFramebuffer[j][K]=n.createFramebuffer()}else z.__webglFramebuffer[j]=n.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)z.__webglFramebuffer[j]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(St)for(let j=0,K=J.length;j<K;j++){let _t=i.get(J[j]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&rt(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<J.length;j++){let K=J[j];z.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[j]);let _t=r.convert(K.format,K.colorSpace),L=r.convert(K.type),Q=w(K.internalFormat,_t,L,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),q=Xt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,Q,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,z.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Kt(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(gt){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),jt(n.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)Z(z.__webglFramebuffer[j][K],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,K);else Z(z.__webglFramebuffer[j],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(v)?M(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(St){for(let j=0,K=J.length;j<K;j++){let _t=J[j],L=i.get(_t),Q=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,L.__webglTexture),jt(Q,_t),Z(z.__webglFramebuffer,A,_t,n.COLOR_ATTACHMENT0+j,Q,0),E(_t)&&M(Q)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,at.__webglTexture),jt(j,v),v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)Z(z.__webglFramebuffer[K],A,v,n.COLOR_ATTACHMENT0,j,K);else Z(z.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,j,0);E(v)?M(j):v.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&re(A)}function I(A){let v=A.textures;for(let z=0,at=v.length;z<at;z++){let J=v[z];if(E(J)&&J.mipmapsAutoUpdate===!0){let gt=T(A),St=i.get(J).__webglTexture;e.bindTexture(gt,St),M(gt),e.unbindTexture()}}}let ht=[];function Pt(A){if(A.samples>0){if(rt(A)===!1){let v=A.textures,z=A.width,at=A.height,J=n.COLOR_BUFFER_BIT,gt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(A),j=v.length>1;if(j)for(let _t=0;_t<v.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let _t=0;_t<v.length;_t++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);let L=i.get(v[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,z,at,0,0,z,at,J,n.NEAREST),c===!0&&(ht.length=0,ht.push(n.COLOR_ATTACHMENT0+_t),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ht.push(gt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let _t=0;_t<v.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);let L=i.get(v[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,L,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Xt(A){return Math.min(s.maxSamples,A.samples)}function rt(A){let v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function qt(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function vt(A,v){let z=A.colorSpace,at=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==gr&&z!==yi&&(pe.getTransfer(z)===ve?(at!==$n||J!==pn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",z)),v}function Ot(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Ut,this.resetTextureUnits=tt,this.getTextureUnits=et,this.setTextureUnits=At,this.setTexture2D=yt,this.setTexture2DArray=Rt,this.setTexture3D=Ft,this.setTextureCube=ut,this.rebindTextures=kt,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=rt,this.dispose=F}function Iy(n,t){function e(i,s=yi){let r,a=pe.getTransfer(s);if(i===pn)return n.UNSIGNED_BYTE;if(i===qo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ah)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ih)return n.BYTE;if(i===sh)return n.SHORT;if(i===Xs)return n.UNSIGNED_SHORT;if(i===Xo)return n.INT;if(i===Vn)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===Hn)return n.HALF_FLOAT;if(i===oh)return n.ALPHA;if(i===lh)return n.RGB;if(i===$n)return n.RGBA;if(i===fi)return n.DEPTH_COMPONENT;if(i===xi)return n.DEPTH_STENCIL;if(i===ch)return n.RED;if(i===jo)return n.RED_INTEGER;if(i===ki)return n.RG;if(i===Zo)return n.RG_INTEGER;if(i===Jo)return n.RGBA_INTEGER;if(i===Jr||i===Kr||i===Qr||i===ta)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ko||i===Qo||i===tl||i===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nl||i===il||i===sl||i===rl||i===al||i===ea||i===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nl||i===il)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===rl)return r.COMPRESSED_R11_EAC;if(i===al)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ea)return r.COMPRESSED_RG11_EAC;if(i===ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===_l||i===xl||i===yl||i===vl||i===Sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ll)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ul)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ml)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_l)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ml||i===bl||i===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ml)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Al||i===Tl||i===na||i===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Al)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Kn({vertexShader:Py,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new In(new Br(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends kn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Uh,p={},y=e.getContextAttributes(),E=null,M=null,T=[],w=[],_=new dt,S=null,C=null,R=new an;R.viewport=new we;let D=new an;D.viewport=new we;let O=[R,D],H=new Vo,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let yt=T[Y];return yt===void 0&&(yt=new Us,T[Y]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(Y){let yt=T[Y];return yt===void 0&&(yt=new Us,T[Y]=yt),yt.getGripSpace()},this.getHand=function(Y){let yt=T[Y];return yt===void 0&&(yt=new Us,T[Y]=yt),yt.getHandSpace()};function $(Y){let yt=w.indexOf(Y.inputSource);if(yt===-1)return;let Rt=T[yt];Rt!==void 0&&(Rt.update(Y.inputSource,Y.frame,l||a),Rt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",st);for(let Y=0;Y<T.length;Y++){let yt=w[Y];yt!==null&&(w[Y]=null,T[Y].disconnect(yt))}P=null,F=null,m.reset();for(let Y in p)delete p[Y];if(t.setRenderTarget(E),f=null,u=null,d=null,s=null,M=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",k),s.addEventListener("inputsourceschange",st),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ft=null,ut=null;y.depth&&(ut=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=y.stencil?xi:fi,Ft=y.stencil?os:Vn);let Dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new bn(u.textureWidth,u.textureHeight,{format:$n,type:pn,depthTexture:new gi(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Rt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new bn(f.framebufferWidth,f.framebufferHeight,{format:$n,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st(Y){for(let yt=0;yt<Y.removed.length;yt++){let Rt=Y.removed[yt],Ft=w.indexOf(Rt);Ft>=0&&(w[Ft]=null,T[Ft].disconnect(Rt))}for(let yt=0;yt<Y.added.length;yt++){let Rt=Y.added[yt],Ft=w.indexOf(Rt);if(Ft===-1){for(let Dt=0;Dt<T.length;Dt++)if(Dt>=w.length){w.push(Rt),Ft=Dt;break}else if(w[Dt]===null){w[Dt]=Rt,Ft=Dt;break}if(Ft===-1)break}let ut=T[Ft];ut&&ut.connect(Rt)}}function W(Y,yt){yt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(yt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let yt=Y.near,Rt=Y.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),H.near=D.near=R.near=yt,H.far=D.far=R.far=Rt,(P!==H.near||F!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),P=H.near,F=H.far),H.layers.mask=Y.layers.mask|6,R.layers.mask=H.layers.mask&-5,D.layers.mask=H.layers.mask&-3;let Ft=Y.parent,ut=H.cameras;W(H,Ft);for(let Dt=0;Dt<ut.length;Dt++)W(ut[Dt],Ft);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),tt(Y,H,Ft)};function tt(Y,yt,Rt){Rt===null?Y.matrix.copy(yt.matrixWorld):(Y.matrix.copy(Rt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(yt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(yt.projectionMatrix),Y.projectionMatrixInverse.copy(yt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ds*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(Y){return p[Y]};let et=null;function At(Y,yt){if(h=yt.getViewerPose(l||a),g=yt,h!==null){let Rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ft=!1;Rt.length!==H.cameras.length&&(H.cameras.length=0,Ft=!0);for(let Tt=0;Tt<Rt.length;Tt++){let jt=Rt[Tt],ne=null;if(f!==null)ne=f.getViewport(jt);else{let mt=d.getViewSubImage(u,jt);ne=mt.viewport,Tt===0&&(t.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(M))}let nt=O[Tt];nt===void 0&&(nt=new an,nt.layers.enable(Tt),nt.viewport=new we,O[Tt]=nt),nt.matrix.fromArray(jt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(jt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ne.x,ne.y,ne.width,ne.height),Tt===0&&(H.matrix.copy(nt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ft===!0&&H.cameras.push(nt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Tt=d.getDepthInformation(Rt[0]);Tt&&Tt.isValid&&Tt.texture&&m.init(Tt,s.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Tt=0;Tt<Rt.length;Tt++){let jt=Rt[Tt].camera;if(jt){let ne=p[jt];ne||(ne=new wr,p[jt]=ne);let nt=d.getCameraImage(jt);ne.sourceTexture=nt}}}}for(let Rt=0;Rt<T.length;Rt++){let Ft=w[Rt],ut=T[Rt];Ft!==null&&ut!==void 0&&ut.update(Ft,yt,l||a)}et&&et(Y,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),g=null}let Ut=new ff;Ut.setAnimationLoop(At),this.setAnimationLoop=function(Y){et=Y},this.dispose=function(){}}},Dy=new Se,bf=new ie;bf.set(-1,0,0,0,1,0,0,0,1);function Ny(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,yh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,E,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),E=y.envMap,M=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Oy(n,t,e,i){let s={},r={};function a(y,E){let M=E.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,E){let M=s[y.id];M===void 0&&(g(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));let T=E.program;i.updateUBOMapping(y,T);let w=t.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let E=n.createBuffer(),M=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function l(y){let E=s[y.id],M=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let w=0,_=M.length;w<_;w++){let S=M[w];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],w,C,T);else h(S,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,E,M,T){if(u(y,E,M,T)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){let R=_[C],D=x(R,!0);d(R,y.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function d(y,E,M){typeof y=="number"||typeof y=="boolean"?E[M]=y:y.isMatrix3?(E[M]=y.elements[0],E[M+1]=y.elements[1],E[M+2]=y.elements[2],E[M+3]=0,E[M+4]=y.elements[3],E[M+5]=y.elements[4],E[M+6]=y.elements[5],E[M+7]=0,E[M+8]=y.elements[6],E[M+9]=y.elements[7],E[M+10]=y.elements[8],E[M+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-M),M):y.toArray(E,M)}function u(y,E,M,T){let w=y.value,_=E+"_"+M;if(Array.isArray(w)){T[_]===void 0&&(T[_]=[]);let S=T[_],C=!1;for(let R=0;R<w.length;R++)f(w[R],S,R)===!0&&(C=!0);return C}return f(w,T,_)}function f(y,E,M){if(E[M]===void 0)return typeof y=="number"||typeof y=="boolean"?E[M]=y:ArrayBuffer.isView(y)?E[M]=y.slice():E[M]=y.clone(),!0;{let T=E[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return E[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let E=y.uniforms,M=0,T=16;for(let _=0,S=E.length;_<S;_++){let C=Array.isArray(E[_])?E[_]:[E[_]];for(let R=0,D=C.length;R<D;R++){let O=C[R],H=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(E[_])||Array.isArray(O.value),F=M;for(let k=0,st=H.length;k<st;k++){let W=H[k],tt=x(W,P),et=M%T,At=et%tt.boundary,Ut=et+At;M+=At,Ut!==0&&T-Ut<tt.storage&&(M+=T-Ut),k===0&&(F=M),M+=tt.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((M-F)/Float32Array.BYTES_PER_ELEMENT),O.__offset=F}}let w=M%T;return w>0&&(M+=T-w),y.__size=M,y.__cache={},this}function x(y,E){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let E=y.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var Uy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function Fy(){return ti===null&&(ti=new _o(Uy,16,16,ki,Hn),ti.name="DFG_LUT",ti.minFilter=on,ti.magFilter=on,ti.wrapS=Yn,ti.wrapT=Yn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Ll=class{constructor(t={}){let{canvas:e=Pd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=pn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=f,m=new Set([Jo,Zo,jo]),p=new Set([pn,Vn,Xs,os,qo,Yo]),y=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,w=null,_=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,H=null,P=null,F=null;this._outputColorSpace=Sn;let $=0,k=0,st=null,W=-1,tt=null,et=new we,At=new we,Ut=null,Y=new ce(0),yt=0,Rt=e.width,Ft=e.height,ut=1,Dt=null,ee=null,Tt=new we(0,0,Rt,Ft),jt=new we(0,0,Rt,Ft),ne=!1,nt=new Li,mt=new xo,pt=!1,It=!1,Z=new Se,Kt=new U,Bt=new we,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function lt(){return st===null?ut:1}let I=i;function ht(b,N){return e.getContext(b,N)}let Pt,Xt,rt,qt,vt,Ot,A,v,z,at,J,gt,St,j,K,_t,L,Q,q,ct,it,xt,Ht;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),I===null){let N="webgl2";if(I=ht(N,b),I===null)throw ht(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(b){throw e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Qt("WebGLRenderer: "+b.message),b}function ae(){Pt=new Y_(I),Pt.init(),it=new Iy(I,Pt),Xt=new F_(I,Pt,t,it),rt=new Ry(I,Pt),Xt.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),H=I.createFramebuffer(),P=I.createFramebuffer(),F=I.createFramebuffer(),qt=new J_(I),vt=new py,Ot=new Cy(I,Pt,rt,vt,Xt,it,qt),A=new q_(R),v=new Qm(I),xt=new O_(I,v),z=new j_(I,v,qt,xt),at=new Q_(I,z,v,xt,qt),Q=new K_(I,Xt,Ot),K=new B_(vt),J=new fy(R,A,Pt,Xt,xt,K),gt=new Ny(R,vt),St=new gy,j=new My(Pt),L=new N_(R,A,rt,at,g,c),_t=new wy(R,at,Xt),Ht=new Oy(I,qt,Xt,rt),q=new U_(I,Pt,qt),ct=new Z_(I,Pt,qt),qt.programs=J.programs,R.capabilities=Xt,R.extensions=Pt,R.properties=vt,R.renderLists=St,R.shadowMap=_t,R.state=rt,R.info=qt}x!==pn&&(C=new ex(x,e.width,e.height,o,s,r));let ft=new Fh(R,I);this.xr=ft,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=Pt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Pt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(b){b!==void 0&&(ut=b,this.setSize(Rt,Ft,!1))},this.getSize=function(b){return b.set(Rt,Ft)},this.setSize=function(b,N,X=!0){if(ft.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=b,Ft=N,e.width=Math.floor(b*ut),e.height=Math.floor(N*ut),X===!0&&(e.style.width=b+"px",e.style.height=N+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Rt*ut,Ft*ut).floor()},this.setDrawingBufferSize=function(b,N,X){Rt=b,Ft=N,ut=X,e.width=Math.floor(b*X),e.height=Math.floor(N*X),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(x===pn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(et)},this.getViewport=function(b){return b.copy(Tt)},this.setViewport=function(b,N,X,V){b.isVector4?Tt.set(b.x,b.y,b.z,b.w):Tt.set(b,N,X,V),rt.viewport(et.copy(Tt).multiplyScalar(lt()).round())},this.getScissor=function(b){return b.copy(jt)},this.setScissor=function(b,N,X,V){b.isVector4?jt.set(b.x,b.y,b.z,b.w):jt.set(b,N,X,V),rt.scissor(At.copy(jt).multiplyScalar(lt()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(b){rt.setScissorTest(ne=b)},this.setOpaqueSort=function(b){Dt=b},this.setTransparentSort=function(b){ee=b},this.getClearColor=function(b){return b.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,X=!0){let V=0;if(b){let G=!1;if(st!==null){let bt=st.texture.format;G=m.has(bt)}if(G){let bt=st.texture.type,zt=p.has(bt),Mt=L.getClearColor(),Ct=L.getClearAlpha(),$t=Mt.r,se=Mt.g,de=Mt.b;zt?(y[0]=$t,y[1]=se,y[2]=de,y[3]=Ct,I.clearBufferuiv(I.COLOR,0,y)):(E[0]=$t,E[1]=se,E[2]=de,E[3]=Ct,I.clearBufferiv(I.COLOR,0,E))}else V|=I.COLOR_BUFFER_BIT}N&&(V|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),L.dispose(),St.dispose(),j.dispose(),Ot.dispose(),vt.dispose(),A.dispose(),at.dispose(),z.dispose(),xt.dispose(),Ht.dispose(),J.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",da),ft.removeEventListener("sessionend",Gi),ii.stop()};function Nt(b){b.preventDefault(),ph("WebGLRenderer: Context Lost."),D=!0}function Zt(){ph("WebGLRenderer: Context Restored."),D=!1;let b=qt.autoReset,N=_t.enabled,X=_t.autoUpdate,V=_t.needsUpdate,G=_t.type;ae(),qt.autoReset=b,_t.enabled=N,_t.autoUpdate=X,_t.needsUpdate=V,_t.type=G}function ot(b){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Jt(b){let N=b.target;N.removeEventListener("dispose",Jt),be(N)}function be(b){Fe(b),vt.remove(b)}function Fe(b){let N=vt.get(b).programs;N!==void 0&&(N.forEach(function(X){J.releaseProgram(X)}),b.isShaderMaterial&&J.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,X,V,G,bt){N===null&&(N=re);let zt=G.isMesh&&G.matrixWorld.determinantAffine()<0,Mt=_p(b,N,X,V,G);rt.setMaterial(V,zt);let Ct=X.index,$t=1;if(V.wireframe===!0){if(Ct=z.getWireframeAttribute(X),Ct===void 0)return;$t=2}let se=X.drawRange,de=X.attributes.position,Vt=se.start*$t,fe=(se.start+se.count)*$t;bt!==null&&(Vt=Math.max(Vt,bt.start*$t),fe=Math.min(fe,(bt.start+bt.count)*$t)),Ct!==null?(Vt=Math.max(Vt,0),fe=Math.min(fe,Ct.count)):de!=null&&(Vt=Math.max(Vt,0),fe=Math.min(fe,de.count));let Ne=fe-Vt;if(Ne<0||Ne===1/0)return;xt.setup(G,V,Mt,X,Ct);let Ae,Ee=q;if(Ct!==null&&(Ae=v.get(Ct),Ee=ct,Ee.setIndex(Ae)),G.isMesh)V.wireframe===!0?(rt.setLineWidth(V.wireframeLinewidth*lt()),Ee.setMode(I.LINES)):Ee.setMode(I.TRIANGLES);else if(G.isLine){let je=V.linewidth;je===void 0&&(je=1),rt.setLineWidth(je*lt()),G.isLineSegments?Ee.setMode(I.LINES):G.isLineLoop?Ee.setMode(I.LINE_LOOP):Ee.setMode(I.LINE_STRIP)}else G.isPoints?Ee.setMode(I.POINTS):G.isSprite&&Ee.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let je=G._multiDrawStarts,Gt=G._multiDrawCounts,nn=G._multiDrawCount,_e=Ct?v.get(Ct).bytesPerElement:1,Hi=vt.get(V).currentProgram.getUniforms();for(let Ze=0;Ze<nn;Ze++)Hi.setValue(I,"_gl_DrawID",Ze),Ee.render(je[Ze]/_e,Gt[Ze])}else if(G.isInstancedMesh)Ee.renderInstances(Vt,Ne,G.count);else if(X.isInstancedBufferGeometry){let je=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Gt=Math.min(X.instanceCount,je);Ee.renderInstances(Vt,Ne,Gt)}else Ee.render(Vt,Ne)};function _n(b,N,X,V){O!==null&&b.isNodeMaterial&&O.setObject(V,b),pt===!0&&K.setState(b,X,!1),b.transparent===!0&&b.side===Pn&&b.forceSinglePass===!1?(b.side=cn,b.needsUpdate=!0,ir(b,N,V),b.side=zi,b.needsUpdate=!0,ir(b,N,V),b.side=Pn):ir(b,N,V)}this.compile=function(b,N,X=null){X===null&&(X=b),O!==null&&O.renderStart(b,N,X),w=j.get(X),w.init(N),S.push(w),X.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),b!==X&&b.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),It=this.localClippingEnabled,pt=K.init(this.clippingPlanes,It),pt===!0&&K.setGlobalState(this.clippingPlanes,N),O!==null&&_t.render(w.state.shadowsArray,X,N);let V=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let bt=G.material;if(bt)if(Array.isArray(bt))for(let zt=0;zt<bt.length;zt++){let Mt=bt[zt];_n(Mt,X,N,G),V.add(Mt)}else _n(bt,X,N,G),V.add(bt)}),w=S.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(b,N,X=null){let V=this.compile(b,N,X);return new Promise(G=>{function bt(){if(V.forEach(function(zt){let Ct=vt.get(zt).currentProgram;(Ct===void 0||Ct.isReady())&&V.delete(zt)}),V.size===0){G(b);return}setTimeout(bt,10)}Pt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let wn=null;function un(b){wn&&wn(b)}function da(){ii.stop()}function Gi(){ii.start()}let ii=new ff;ii.setAnimationLoop(un),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(b){wn=b,ft.setAnimationLoop(b),b===null?ii.stop():ii.start()},ft.addEventListener("sessionstart",da),ft.addEventListener("sessionend",Gi),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(b,N);let X=ft.enabled===!0&&ft.isPresenting===!0,V=C!==null&&(st===null||X)&&C.begin(R,st);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(N),N=ft.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,N,st),w=j.get(b,S.length),w.init(N),w.state.textureUnits=Ot.getTextureUnits(),S.push(w),Z.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?mt.setFromArrayCamera(N):nt.setFromProjectionMatrix(Z,Cn,N.reversedDepth),It=this.localClippingEnabled,pt=K.init(this.clippingPlanes,It),T=St.get(b,_.length),T.init(),_.push(T),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let zt=R.xr.getDepthSensingMesh();zt!==null&&nr(zt,N,-1/0,R.sortObjects)}nr(b,N,0,R.sortObjects),T.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(Dt,ee),kt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,kt&&L.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),pt===!0&&K.beginShadows();let G=w.state.shadowsArray;if(_t.render(G,b,N),pt===!0&&K.endShadows(),(V&&C.hasRenderPass())===!1){let zt=T.opaque,Mt=T.transmissive;if(w.setupLights(),N.isArrayCamera){let Ct=N.cameras;if(Mt.length>0)for(let $t=0,se=Ct.length;$t<se;$t++){let de=Ct[$t];pa(zt,Mt,b,de)}kt&&L.render(b);for(let $t=0,se=Ct.length;$t<se;$t++){let de=Ct[$t];fa(T,b,de,de.viewport)}}else Mt.length>0&&pa(zt,Mt,b,N),kt&&L.render(b),fa(T,b,N)}st!==null&&k===0&&(Ot.updateMultisampleRenderTarget(st),Ot.updateRenderTargetMipmap(st)),V&&C.end(R),b.isScene===!0&&b.onAfterRender(R,b,N),xt.resetDefaultState(),W=-1,tt=null,S.pop(),S.length>0?(w=S[S.length-1],Ot.setTextureUnits(w.state.textureUnits),pt===!0&&K.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,O!==null&&O.renderEnd()};function nr(b,N,X,V){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let zt=N.isArrayCamera?mt:nt;if(!b.frustumCulled||b.intersectsFrustum(zt)){V&&Bt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Z);let Mt=at.update(b),Ct=b.material;Ct.visible&&T.push(b,Mt,Ct,X,Bt.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let zt=N.isArrayCamera?mt:nt;if(!b.frustumCulled||b.intersectsFrustum(zt)){let Mt=at.update(b),Ct=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Bt.copy(b.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Bt.copy(Mt.boundingSphere.center)),Bt.applyMatrix4(b.matrixWorld).applyMatrix4(Z)),Array.isArray(Ct)){let $t=Mt.groups;for(let se=0,de=$t.length;se<de;se++){let Vt=$t[se],fe=Ct[Vt.materialIndex];fe&&fe.visible&&T.push(b,Mt,fe,X,Bt.z,Vt,N)}}else Ct.visible&&T.push(b,Mt,Ct,X,Bt.z,null,N)}}}let bt=b.children;for(let zt=0,Mt=bt.length;zt<Mt;zt++)nr(bt[zt],N,X,V)}function fa(b,N,X,V){let{opaque:G,transmissive:bt,transparent:zt}=b;w.setupLightsView(X),pt===!0&&K.setGlobalState(R.clippingPlanes,X),V&&rt.viewport(et.copy(V)),G.length>0&&ma(G,N,X),bt.length>0&&ma(bt,N,X),zt.length>0&&ma(zt,N,X),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function pa(b,N,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Vt=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new bn(1,1,{generateMipmaps:!0,type:Vt?Hn:pn,minFilter:_i,samples:Math.max(4,Xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let bt=w.state.transmissionRenderTarget[V.id],zt=V.viewport||et;bt.setSize(zt.z*R.transmissionResolutionScale,zt.w*R.transmissionResolutionScale);let Mt=R.getRenderTarget(),Ct=R.getActiveCubeFace(),$t=R.getActiveMipmapLevel();R.setRenderTarget(bt),R.getClearColor(Y),yt=R.getClearAlpha(),yt<1&&R.setClearColor(16777215,.5),R.clear(),kt&&L.render(X);let se=R.toneMapping;R.toneMapping=Qn;let de=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),pt===!0&&K.setGlobalState(R.clippingPlanes,V),ma(b,X,V),Ot.updateMultisampleRenderTarget(bt),Ot.updateRenderTargetMipmap(bt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let fe=0,Ne=N.length;fe<Ne;fe++){let Ae=N[fe],{object:Ee,geometry:je,material:Gt,group:nn}=Ae;if(Gt.side===Pn&&Ee.layers.test(V.layers)){let _e=Gt.side;Gt.side=cn,Gt.needsUpdate=!0,Kh(Ee,X,V,je,Gt,nn),Gt.side=_e,Gt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Ot.updateMultisampleRenderTarget(bt),Ot.updateRenderTargetMipmap(bt))}R.setRenderTarget(Mt,Ct,$t),R.setClearColor(Y,yt),de!==void 0&&(V.viewport=de),R.toneMapping=se}function ma(b,N,X){let V=N.isScene===!0?N.overrideMaterial:null;for(let G=0,bt=b.length;G<bt;G++){let zt=b[G],{object:Mt,geometry:Ct,group:$t}=zt,se=zt.material;se.allowOverride===!0&&V!==null&&(se=V),Mt.layers.test(X.layers)&&Kh(Mt,N,X,Ct,se,$t)}}function Kh(b,N,X,V,G,bt){O!==null&&G.isNodeMaterial&&O.setObject(b,G),b.onBeforeRender(R,N,X,V,G,bt),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(R,N,X,V,b,bt),G.transparent===!0&&G.side===Pn&&G.forceSinglePass===!1?(G.side=cn,G.needsUpdate=!0,R.renderBufferDirect(X,N,V,G,b,bt),G.side=zi,G.needsUpdate=!0,R.renderBufferDirect(X,N,V,G,b,bt),G.side=Pn):R.renderBufferDirect(X,N,V,G,b,bt),b.onAfterRender(R,N,X,V,G,bt)}function Qh(b){let N=0;for(let X of b)X.texture!==null&&N++;return N}function ir(b,N,X){N.isScene!==!0&&(N=re);let V=vt.get(b),G=w.state.lights,bt=w.state.shadowsArray,zt=G.state.version,Mt=J.getParameters(b,G.state,bt,N,X,w.state.lightProbeGridArray),Ct=J.getProgramCacheKey(Mt),$t=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let se=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=A.get(b.envMap||V.environment,se),V.envMapRotation=V.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,$t===void 0&&(b.addEventListener("dispose",Jt),$t=new Map,V.programs=$t,V.programVariants=new Map);let de=$t.get(Ct);if(de!==void 0){if(V.currentProgram===de&&V.lightsStateVersion===zt)return eu(b,Mt),de}else Mt.uniforms=J.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,X,Mt),b.onBeforeCompile(Mt,R),de=J.acquireProgram(Mt,Ct),$t.set(Ct,de),V.uniforms=Mt.uniforms;let Vt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Vt.clippingPlanes=K.uniform),eu(b,Mt),V.needsLights=yp(b),V.lightsStateVersion=zt,V.needsLights&&(Vt.ambientLightColor.value=G.state.ambient,Vt.lightProbe.value=G.state.probe,Vt.sunLights.value=G.state.sun,Vt.sunLightShadows.value=G.state.sunShadow,Vt.directionalLights.value=G.state.directional,Vt.directionalLightShadows.value=G.state.directionalShadow,Vt.spotLights.value=G.state.spot,Vt.spotLightShadows.value=G.state.spotShadow,Vt.rectAreaLights.value=G.state.rectArea,Vt.ltc_1.value=G.state.rectAreaLTC1,Vt.ltc_2.value=G.state.rectAreaLTC2,Vt.pointLights.value=G.state.point,Vt.pointLightShadows.value=G.state.pointShadow,Vt.hemisphereLights.value=G.state.hemi,Vt.sunShadowMatrix.value=G.state.sunShadowMatrix,Vt.sunShadowCascade.value=G.state.sunShadowCascade,Vt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Vt.spotLightMatrix.value=G.state.spotLightMatrix,Vt.spotLightMap.value=G.state.spotLightMap,Vt.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=Qh(w.state.lightProbeGridArray),V.currentProgram=de,V.uniformsList=null,de}function gp(b,N,X,V,G){let bt=vt.get(b),zt=bt.currentProgram.id+","+V+","+G,Mt=bt.programVariants.get(zt);return Mt===void 0?(Mt=ir(b,N,X),bt.programVariants.set(zt,Mt)):(bt.currentProgram=Mt,bt.uniformsList=null,bt.outputColorSpace=V,bt.toneMapping=G),Mt}function tu(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=qs.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function eu(b,N){let X=vt.get(b);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function _p(b,N,X,V,G){N.isScene!==!0&&(N=re),Ot.resetTextureUnits();let bt=N.fog,zt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,Mt=st===null?R.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:pe.workingColorSpace,Ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,$t=A.get(V.envMap||zt,Ct),se=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,de=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Vt=!!X.morphAttributes.position,fe=!!X.morphAttributes.normal,Ne=!!X.morphAttributes.color,Ae=Qn;V.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ae=R.toneMapping);let Ee=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,je=Ee!==void 0?Ee.length:0,Gt=vt.get(V),nn=w.state.lights;if(pt===!0&&(It===!0||b!==tt)){let Re=b===tt&&V.id===W;K.setState(V,b,Re)}let _e=!1,Hi=!1;V.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==nn.state.version||G.isBatchedMesh&&Gt.batching===!1||!G.isBatchedMesh&&Gt.batching===!0||G.isBatchedMesh&&Gt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Gt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Gt.instancing===!1||!G.isInstancedMesh&&Gt.instancing===!0||G.isSkinnedMesh&&Gt.skinning===!1||!G.isSkinnedMesh&&Gt.skinning===!0||G.isInstancedMesh&&Gt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Gt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Gt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Gt.instancingMorph===!1&&G.morphTexture!==null||Gt.envMap!==$t||V.fog===!0&&Gt.fog!==bt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==K.numPlanes||Gt.numIntersection!==K.numIntersection)||Gt.vertexAlphas!==se||Gt.vertexTangents!==de||Gt.morphTargets!==Vt||Gt.morphNormals!==fe||Gt.morphColors!==Ne||Gt.morphTargetsCount!==je||Gt.numLightProbeGrids!==Qh(w.state.lightProbeGridArray)?_e=!0:(Gt.outputColorSpace!==Mt||Gt.toneMapping!==Ae)&&(Hi=!0):(_e=!0,Gt.__version=V.version);let Ze=Gt.currentProgram;(_e===!0||Hi===!0)&&(Ze=Hi===!0?gp(V,N,G,Mt,Ae):ir(V,N,G),O&&V.isNodeMaterial&&O.onUpdateProgram(V,Ze,Gt));let ga=!1,Mi=!1,$i=!1,ge=Ze.getUniforms(),Xe=Gt.uniforms;if(rt.useProgram(Ze.program)&&(ga=!0,Mi=!0,$i=!0),V.id!==W&&(W=V.id,Mi=!0),ga||tt!==b){rt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ge.setValue(I,"projectionMatrix",b.projectionMatrix),ge.setValue(I,"viewMatrix",b.matrixWorldInverse);let He=ge.map.cameraPosition;He!==void 0&&He.setValue(I,Kt.setFromMatrixPosition(b.matrixWorld)),Xt.logarithmicDepthBuffer&&ge.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ge.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),tt!==b&&(tt=b,Mi=!0,$i=!0)}if(Gt.needsLights&&(nn.state.sunShadowMap.length>0&&ge.setValue(I,"sunShadowMap",nn.state.sunShadowMap,Ot),nn.state.directionalShadowMap.length>0&&ge.setValue(I,"directionalShadowMap",nn.state.directionalShadowMap,Ot),nn.state.spotShadowMap.length>0&&ge.setValue(I,"spotShadowMap",nn.state.spotShadowMap,Ot),nn.state.pointShadowMap.length>0&&ge.setValue(I,"pointShadowMap",nn.state.pointShadowMap,Ot)),G.isSkinnedMesh){ge.setOptional(I,G,"bindMatrix"),ge.setOptional(I,G,"bindMatrixInverse");let Re=G.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ge.setValue(I,"boneTexture",Re.boneTexture,Ot))}G.isBatchedMesh&&(ge.setOptional(I,G,"batchingTexture"),ge.setValue(I,"batchingTexture",G._matricesTexture,Ot),ge.setOptional(I,G,"batchingIdTexture"),ge.setValue(I,"batchingIdTexture",G._indirectTexture,Ot),ge.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&ge.setValue(I,"batchingColorTexture",G._colorsTexture,Ot));let Nn=X.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&Q.update(G,X,Ze),(Mi||Gt.receiveShadow!==G.receiveShadow)&&(Gt.receiveShadow=G.receiveShadow,ge.setValue(I,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(Xe.envMapIntensity.value=N.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=Fy()),Mi){if(ge.setValue(I,"toneMappingExposure",R.toneMappingExposure),Gt.needsLights&&xp(Xe,$i),bt&&V.fog===!0&&gt.refreshFogUniforms(Xe,bt),gt.refreshMaterialUniforms(Xe,V,ut,Ft,w.state.transmissionRenderTarget[b.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Re=M,He=0;for(let si of w.state.lightProbeGridArray)si.texture!==null&&(Re.textures[He]=si.texture,Re.min[He]=si.boundingBox.min,Re.max[He]=si.boundingBox.max,Re.resolution[He]=si.resolution,He++);for(let si in Re)Re[si].length=He;Xe.probesSH.value=Re.textures,Xe.probesMin.value=Re.min,Xe.probesMax.value=Re.max,Xe.probesResolution.value=Re.resolution}qs.upload(I,tu(Gt),Xe,Ot)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(qs.upload(I,tu(Gt),Xe,Ot),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ge.setValue(I,"center",G.center),ge.setValue(I,"modelViewMatrix",G.modelViewMatrix),ge.setValue(I,"normalMatrix",G.normalMatrix),ge.setValue(I,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Re=V.uniformsGroups;for(let He=0,si=Re.length;He<si;He++){let iu=Re[He];Ht.update(iu,Ze),Ht.bind(iu,Ze)}}return Ze}function xp(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function yp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(b,N,X){let V=vt.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),vt.get(b.texture).__webglTexture=N,vt.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let X=vt.get(b);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,X=0){st=b,$=N,k=X;let V=null,G=!1,bt=!1;if(b){let Mt=vt.get(b);if(Mt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(I.FRAMEBUFFER,Mt.__webglFramebuffer),et.copy(b.viewport),At.copy(b.scissor),Ut=b.scissorTest,rt.viewport(et),rt.scissor(At),rt.setScissorTest(Ut),W=-1;return}else if(Mt.__webglFramebuffer===void 0)Ot.setupRenderTarget(b);else if(Mt.__hasExternalTextures)Ot.rebindTextures(b,vt.get(b.texture).__webglTexture,vt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let se=b.depthTexture;if(Mt.__boundDepthTexture!==se){if(se!==null&&vt.has(se)&&(b.width!==se.image.width||b.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(b)}}let Ct=b.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(bt=!0);let $t=vt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($t[N])?V=$t[N][X]:V=$t[N],G=!0):b.samples>0&&Ot.useMultisampledRTT(b)===!1?V=vt.get(b).__webglMultisampledFramebuffer:Array.isArray($t)?V=$t[X]:V=$t,et.copy(b.viewport),At.copy(b.scissor),Ut=b.scissorTest}else et.copy(Tt).multiplyScalar(ut).floor(),At.copy(jt).multiplyScalar(ut).floor(),Ut=ne;if(X!==0&&(V=H),rt.bindFramebuffer(I.FRAMEBUFFER,V)&&rt.drawBuffers(b,V),rt.viewport(et),rt.scissor(At),rt.setScissorTest(Ut),G){let Mt=vt.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,Mt.__webglTexture,X)}else if(bt){let Mt=N;for(let Ct=0;Ct<b.textures.length;Ct++){let $t=vt.get(b.textures[Ct]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ct,$t.__webglTexture,X,Mt)}}else if(b!==null&&X!==0){let Mt=vt.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Mt.__webglTexture,X)}W=-1};function nu(b){let N=vt.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=Xt.textureFormatReadable(b.format),N.__typeReadable=Xt.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,X,V,G,bt,zt,Mt=0){if(!(b&&b.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=vt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&zt!==void 0&&(Ct=Ct[zt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){rt.bindFramebuffer(I.FRAMEBUFFER,Ct);try{let $t=b.textures[Mt],se=$t.format,de=$t.type;b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Mt);let Vt=nu($t);if(Vt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-V&&X>=0&&X<=b.height-G&&I.readPixels(N,X,V,G,it.convert(se),it.convert(de),bt)}finally{let $t=st!==null?vt.get(st).__webglFramebuffer:null;rt.bindFramebuffer(I.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(b,N,X,V,G,bt,zt,Mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=vt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&zt!==void 0&&(Ct=Ct[zt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(N>=0&&N<=b.width-V&&X>=0&&X<=b.height-G){rt.bindFramebuffer(I.FRAMEBUFFER,Ct);let $t=b.textures[Mt],se=$t.format,de=$t.type;b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Mt);let Vt=nu($t);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,fe),I.bufferData(I.PIXEL_PACK_BUFFER,bt.byteLength,I.STREAM_READ),I.readPixels(N,X,V,G,it.convert(se),it.convert(de),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let Ne=st!==null?vt.get(st).__webglFramebuffer:null;rt.bindFramebuffer(I.FRAMEBUFFER,Ne);let Ae=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Dd(I,Ae,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,fe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,bt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(fe),I.deleteSync(Ae),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,X=0){let V=Math.pow(2,-X),G=Math.floor(b.image.width*V),bt=Math.floor(b.image.height*V),zt=N!==null?N.x:0,Mt=N!==null?N.y:0;Ot.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,zt,Mt,G,bt),rt.unbindTexture()},this.copyTextureToTexture=function(b,N,X=null,V=null,G=0,bt=0){let zt,Mt,Ct,$t,se,de,Vt,fe,Ne,Ae=b.isCompressedTexture?b.mipmaps[bt]:b.image;if(X!==null)zt=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Ct=X.isBox3?X.max.z-X.min.z:1,$t=X.min.x,se=X.min.y,de=X.isBox3?X.min.z:0;else{let ge=Math.pow(2,-G);zt=Math.floor(Ae.width*ge),Mt=Math.floor(Ae.height*ge),b.isDataArrayTexture?Ct=Ae.depth:b.isData3DTexture?Ct=Math.floor(Ae.depth*ge):Ct=1,$t=0,se=0,de=0}V!==null?(Vt=V.x,fe=V.y,Ne=V.z):(Vt=0,fe=0,Ne=0);let Ee=it.convert(N.format),je=it.convert(N.type),Gt;N.isData3DTexture?(Ot.setTexture3D(N,0),Gt=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ot.setTexture2DArray(N,0),Gt=I.TEXTURE_2D_ARRAY):(Ot.setTexture2D(N,0),Gt=I.TEXTURE_2D),rt.activeTexture(I.TEXTURE0),rt.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),rt.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),rt.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let nn=rt.getParameter(I.UNPACK_ROW_LENGTH),_e=rt.getParameter(I.UNPACK_IMAGE_HEIGHT),Hi=rt.getParameter(I.UNPACK_SKIP_PIXELS),Ze=rt.getParameter(I.UNPACK_SKIP_ROWS),ga=rt.getParameter(I.UNPACK_SKIP_IMAGES);rt.pixelStorei(I.UNPACK_ROW_LENGTH,Ae.width),rt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ae.height),rt.pixelStorei(I.UNPACK_SKIP_PIXELS,$t),rt.pixelStorei(I.UNPACK_SKIP_ROWS,se),rt.pixelStorei(I.UNPACK_SKIP_IMAGES,de);let Mi=b.isDataArrayTexture||b.isData3DTexture,$i=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let ge=vt.get(b),Xe=vt.get(N),Nn=vt.get(ge.__renderTarget),Re=vt.get(Xe.__renderTarget);rt.bindFramebuffer(I.READ_FRAMEBUFFER,Nn.__webglFramebuffer),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let He=0;He<Ct;He++)Mi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(b).__webglTexture,G,de+He),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(N).__webglTexture,bt,Ne+He)),I.blitFramebuffer($t,se,$t+zt,se+Mt,Vt,fe,Vt+zt,fe+Mt,I.DEPTH_BUFFER_BIT,I.NEAREST);rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||vt.has(b)){let ge=vt.get(b),Xe=vt.get(N);rt.bindFramebuffer(I.READ_FRAMEBUFFER,P),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,F);for(let Nn=0;Nn<Ct;Nn++)Mi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ge.__webglTexture,G,de+Nn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ge.__webglTexture,G),$i?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Xe.__webglTexture,bt,Ne+Nn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Xe.__webglTexture,bt),G!==0?I.blitFramebuffer($t,se,$t+zt,se+Mt,Vt,fe,Vt+zt,fe+Mt,I.COLOR_BUFFER_BIT,I.NEAREST):$i?I.copyTexSubImage3D(Gt,bt,Vt,fe,Ne+Nn,$t,se,zt,Mt):I.copyTexSubImage2D(Gt,bt,Vt,fe,$t,se,zt,Mt);rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else $i?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Gt,bt,Vt,fe,Ne,zt,Mt,Ct,Ee,je,Ae.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Gt,bt,Vt,fe,Ne,zt,Mt,Ct,Ee,Ae.data):I.texSubImage3D(Gt,bt,Vt,fe,Ne,zt,Mt,Ct,Ee,je,Ae):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,bt,Vt,fe,zt,Mt,Ee,je,Ae.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,bt,Vt,fe,Ae.width,Ae.height,Ee,Ae.data):I.texSubImage2D(I.TEXTURE_2D,bt,Vt,fe,zt,Mt,Ee,je,Ae);rt.pixelStorei(I.UNPACK_ROW_LENGTH,nn),rt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_e),rt.pixelStorei(I.UNPACK_SKIP_PIXELS,Hi),rt.pixelStorei(I.UNPACK_SKIP_ROWS,Ze),rt.pixelStorei(I.UNPACK_SKIP_IMAGES,ga),bt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&I.generateMipmap(Gt),rt.unbindTexture()},this.initRenderTarget=function(b){vt.get(b).__webglFramebuffer===void 0&&Ot.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ot.setTextureCube(b,0):b.isData3DTexture?Ot.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ot.setTexture2DArray(b,0):Ot.setTexture2D(b,0),rt.unbindTexture()},this.resetState=function(){$=0,k=0,st=null,rt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var Ef={type:"change"},zh={type:"start"},Tf={type:"end"},Ol=new Pi,Af=new rn,By=Math.cos(70*ia.DEG2RAD),Ge=new U,mn=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bh=1e-6,Ul=class extends Yr{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fi.ROTATE,MIDDLE:Fi.DOLLY,RIGHT:Fi.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Mn,this._lastTargetPosition=new U,this._quat=new Mn().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gs,this._sphericalDelta=new Gs,this._scale=1,this._panOffset=new U,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new U,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ky.bind(this),this._onPointerDown=zy.bind(this),this._onPointerUp=Vy.bind(this),this._onContextMenu=Yy.bind(this),this._onMouseWheel=$y.bind(this),this._onKeyDown=Wy.bind(this),this._onTouchStart=Xy.bind(this),this._onTouchMove=qy.bind(this),this._onMouseDown=Gy.bind(this),this._onMouseMove=Hy.bind(this),this._interceptControlDown=jy.bind(this),this._interceptControlUp=Zy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ye.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ef),this.update(),this.state=ye.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ge.copy(e).sub(this.target),Ge.applyQuaternion(this._quat),this._spherical.setFromVector3(Ge),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=mn:i>Math.PI&&(i-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ge.setFromSpherical(this._spherical),Ge.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ge),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ge.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Ge.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ol.origin.copy(this.object.position),Ol.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ol.direction))<By?this.object.lookAt(this.target):(Af.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ol.intersectPlane(Af,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Bh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bh||this._lastTargetPosition.distanceToSquared(this.target)>Bh?(this.dispatchEvent(Ef),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?mn/60*this.autoRotateSpeed*t:mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ge.setFromMatrixColumn(e,0),Ge.multiplyScalar(-t),this._panOffset.add(Ge)}_panUp(t,e){this.screenSpacePanning===!0?Ge.setFromMatrixColumn(e,1):(Ge.setFromMatrixColumn(e,0),Ge.crossVectors(this.object.up,Ge)),Ge.multiplyScalar(t),this._panOffset.add(Ge)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ge.copy(s).sub(this.target);let r=Ge.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function zy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ky(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Vy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Tf),this.state=ye.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Gy(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Fi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ye.DOLLY;break;case Fi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}break;case Fi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(zh)}function Hy(n){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function $y(n){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(n.preventDefault(),this.dispatchEvent(zh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Tf))}function Wy(n){this.enabled!==!1&&this._handleKeyDown(n)}function Xy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1){this.state=ye.NONE;break}this._handleTouchStartRotate(n),this.state=ye.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1){this.state=ye.NONE;break}this._handleTouchStartPan(n),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ye.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(zh)}function qy(n){switch(this._trackPointer(n),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ye.NONE}}function Yy(n){this.enabled!==!1&&n.preventDefault()}function jy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Fl=class extends ze{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new dt(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(e){e.element&&e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this.rotation2D=t.rotation2D,this}},js=new U,wf=new Se,Rf=new Se,Cf=new U,If=new U,Bl=class{constructor(t={}){let e=this,i,s,r,a,o={objects:new WeakMap},c=t.element!==void 0?t.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c,this.sortObjects=!0,this.getSize=function(){return{width:i,height:s}},this.render=function(g,x){g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),x.parent===null&&x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),wf.copy(x.matrixWorldInverse),Rf.multiplyMatrices(x.projectionMatrix,wf),h(g,g,x),this.sortObjects&&f(g)},this.setSize=function(g,x){i=g,s=x,r=i/2,a=s/2,c.style.width=g+"px",c.style.height=x+"px"};function l(g){g.isCSS2DObject&&(g.element.style.display="none");for(let x=0,m=g.children.length;x<m;x++)l(g.children[x])}function h(g,x,m){if(g.visible===!1){l(g);return}if(g.isCSS2DObject){js.setFromMatrixPosition(g.matrixWorld),js.applyMatrix4(Rf);let p=js.z>=-1&&js.z<=1&&g.layers.test(m.layers)===!0,y=g.element;if(y.style.display=p===!0?"":"none",p===!0){g.onBeforeRender(e,x,m);let M=100*g.center.x,T=100*g.center.y;y.style.transformOrigin=`${M}% ${T}%`;let w=-g.rotation2D,_=js.x*r+r,S=-js.y*a+a;y.style.transform=`translate(${-M}%, ${-T}%) translate(${_}px, ${S}px) rotate(${w}rad)`,y.parentNode!==c&&c.appendChild(y),g.onAfterRender(e,x,m)}let E={distanceToCameraSquared:d(m,g)};o.objects.set(g,E)}for(let p=0,y=g.children.length;p<y;p++)h(g.children[p],x,m)}function d(g,x){return Cf.setFromMatrixPosition(g.matrixWorld),If.setFromMatrixPosition(x.matrixWorld),Cf.distanceToSquared(If)}function u(g){let x=[];return g.traverseVisible(function(m){m.isCSS2DObject&&x.push(m)}),x}function f(g){let x=u(g).sort(function(p,y){if(p.renderOrder!==y.renderOrder)return y.renderOrder-p.renderOrder;let E=o.objects.get(p).distanceToCameraSquared,M=o.objects.get(y).distanceToCameraSquared;return E-M}),m=x.length;for(let p=0,y=x.length;p<y;p++)x[p].element.style.zIndex=m-p}}};var kh={on:!1,zona:"C",entorno:"IV",altura:10,sistema:"CONF-39-A",eje:60},vi={alto:[300,4e3],altura:[1,200]},Lf={I:"I \xB7 borde del mar o de un lago",II:"II \xB7 terreno rural llano sin obst\xE1culos",III:"III \xB7 zona rural con algunos obst\xE1culos",IV:"IV \xB7 zona urbana, industrial o forestal",V:"V \xB7 centro de ciudad con edificios en altura"};function hs(){let n=globalThis.AISLANTECH_VIENTO;if(!n||!n.SISTEMAS)throw new Error("Falta datos/persianas-viento.js");return n}function Df(n,t,e=hs()){let i=e.CTE_PARAMS[t];if(!i)return 1;let s=i.k*Math.log(Math.max(n,i.Z)/i.L);return Math.max(s*(s+7*i.k),1)}var Jy=(n,t,e,i=hs())=>.5*1.25*n*n*Df(t,e,i)*i.CP_PERSIANA;function Ky(n,t=hs()){for(let[e,i]of t.CLASES)if(n>=i)return e;return null}function Qy(n,t,e){let i=n.viento,s=Object.keys(i).map(Number).sort((h,d)=>h-d),r=h=>i[h][e]||0;if(s.length===1)return{ancho:r(s[0]),fuera:t>s[0]};let a=s[0],o=s[s.length-1],c=r(a),l=r(o);return t<=a?{ancho:c,fuera:!1}:t>o?{ancho:null,fuera:!0}:{ancho:c+(l-c)*(t-a)/(o-a),fuera:!1}}var zl=(n,t,e)=>Math.sqrt(e*e+t*n);function Nf(n,t=hs()){let e=t.SISTEMAS[n];return e?{nombre:n,alto:e.cobertura,espesor:e.k*Math.PI/4,k:e.k}:null}var us=n=>Number.isFinite(n)&&n>=vi.alto[0]&&n<=vi.alto[1];function Pf(n,t,e,i,s,r,a,o){let c=zl(s,n.k,e),l={sistema:t,eje:e,ancho:i,alto:s,D:c,camara:r,cabe:c<=r};if(a.on){let h=o.VB_ZONA[a.zona],d=Jy(h,a.altura,a.entorno,o),u=Ky(d,o),f=u||"V2",{ancho:g,fuera:x}=Qy(n,s,f);l.viento={zona:a.zona,vb:h,entorno:a.entorno,altura:a.altura,ce:Df(a.altura,a.entorno,o),pa:d,clase:u,claseCalc:f,anchoMax:g,fuera:x,panos:x?null:Math.ceil(i/g)}}return l.estado=l.cabe?l.viento?l.viento.fuera?"consultar":l.viento.panos>1?"panos":"ok":"ok":"no-cabe",l}function Of({ancho:n,alto:t},e,i,s=hs()){let r=s.SISTEMAS[i.sistema];if(!r||!us(t)||!(n>0)||!(e>0))return null;let a=Pf(r,i.sistema,i.eje,n,t,e,i,s);if(a.estado!=="ok")for(let o of[i.eje,...s.EJES.filter(c=>c!==i.eje)]){let c=Object.entries(s.SISTEMAS).map(([l,h])=>Pf(h,l,o,n,t,e,i,s)).filter(l=>l.estado==="ok");if(c.length){c.sort((l,h)=>l.D-h.D||l.sistema.localeCompare(h.sistema)),a.alternativa={sistema:c[0].sistema,eje:o,D:c[0].D};break}}return a}var Uf={on:!0,alto:1200,cierre:.5};function kl(n){let t=Nf(n.sistema)||{nombre:"lama",alto:39,espesor:10*Math.PI/4,k:10},e=n.eje||60;return{D:zl(n.alto*(1-n.cierre),t.k,e),Dmax:zl(n.alto,t.k,e),lama:t}}var Wt={WebGLRenderer:Ll,Scene:vr,PerspectiveCamera:an,HemisphereLight:Hr,DirectionalLight:Xr,Group:ui,MeshStandardMaterial:kr,MeshBasicMaterial:Fs,LineBasicMaterial:Bs,DoubleSide:Pn,Raycaster:qr,Vector2:dt,Vector3:U,Shape:ns,Path:es,ExtrudeGeometry:Fr,ShapeGeometry:zr,Mesh:In,LineSegments:br,EdgesGeometry:Cr,BoxGeometry:Di,BufferGeometry:ln,Line:ts,LineLoop:Er,Box3:Jn,MathUtils:ia,Plane:rn,Color:ce,CylinderGeometry:Rr},Ff={EPS:{color:15001578,roughness:.92,metalness:0},OSB:{color:13214247,roughness:.8,metalness:0},ACERO:{color:11121597,roughness:.35,metalness:.6},ACUSTICA:{color:6111287,roughness:.7,metalness:0},NEOPOR:{color:10988980,roughness:.95,metalness:0},PYL:{color:16777215,roughness:.95,metalness:0,transparent:!0,opacity:.55},MURO:{color:11902854,roughness:1,metalness:0,transparent:!0,opacity:.3,depthWrite:!1},FORJADO:{color:10133670,roughness:1,metalness:0,transparent:!0,opacity:.28,depthWrite:!1},MARCO:{color:5988712,roughness:.5,metalness:.2},VIDRIO:{color:10474479,roughness:.05,metalness:0,transparent:!0,opacity:.28,depthWrite:!1},LAMA:{color:14014941,roughness:.5,metalness:.25},LAMA_KO:{color:15037299,roughness:.5,metalness:.1},GUIA:{color:9080983,roughness:.4,metalness:.5}},tv={EPS:"EPS",OSB:"Tablero OSB",ACERO:"Acero galvanizado 0,5 mm",ACUSTICA:"L\xE1mina ac\xFAstica de alta densidad",NEOPOR:"EPS grafitado (recrecido)",PYL:"Placa de yeso laminado (obra, solo c\xE1lculo)",MURO:"Muro (referencia, solo 3D)",FORJADO:"Forjado (referencia, solo 3D)",MARCO:"Carpinter\xEDa",VIDRIO:"Vidrio",LAMA:"Persiana",LAMA_KO:"Persiana",GUIA:"Gu\xEDa"},Vl=class{constructor(t,e){this.el=t,this.tip=e,this.renderer=new Wt.WebGLRenderer({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setClearColor(16251130),this.renderer.localClippingEnabled=!0,this.plano=new Wt.Plane(new Wt.Vector3(0,0,1),0),t.appendChild(this.renderer.domElement),this.etq=new Bl,this.etq.domElement.className="etiquetas3d",t.appendChild(this.etq.domElement),this.scene=new Wt.Scene,this.camera=new Wt.PerspectiveCamera(32,1,1,1e5),this.controls=new Ul(this.camera,this.etq.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.scene.add(new Wt.HemisphereLight(16777215,9080726,1.6));let i=new Wt.DirectionalLight(16777215,1.6);i.position.set(-1500,2500,1800),this.scene.add(i);let s=new Wt.DirectionalLight(16777215,.5);s.position.set(1500,800,-2e3),this.scene.add(s),this.grupo=new Wt.Group,this.scene.add(this.grupo),this.mats=Object.fromEntries(Object.entries(Ff).map(([a,o])=>[a,new Wt.MeshStandardMaterial({...o,side:Wt.DoubleSide,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})])),this.matArista=new Wt.LineBasicMaterial({color:4079166,transparent:!0,opacity:.55}),this.matCorteBorde=new Wt.LineBasicMaterial({color:1118481}),this.matsCorte=Object.fromEntries(Object.entries(Ff).map(([a,o])=>[a,new Wt.MeshBasicMaterial({color:new Wt.Color(o.color).multiplyScalar(a==="EPS"||a==="NEOPOR"?.86:.9),side:Wt.DoubleSide,transparent:!!o.transparent,opacity:o.opacity??1})])),this.matCota=new Wt.LineBasicMaterial({color:1668818}),this.ray=new Wt.Raycaster,this.ptr=new Wt.Vector2,this.etq.domElement.addEventListener("pointermove",a=>this.hover(a)),this.etq.domElement.addEventListener("pointerleave",()=>{this.tip&&(this.tip.style.display="none")}),new ResizeObserver(()=>this.redimensionar()).observe(t),this.redimensionar();let r=()=>{this.controls.update(),this.renderer.render(this.scene,this.camera),this.etq.render(this.scene,this.camera),this._raf=requestAnimationFrame(r)};r()}redimensionar(){let t=this.el.clientWidth,e=this.el.clientHeight||400;this.renderer.setSize(t,e),this.etq.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}limpiar(){this.grupo.traverse(t=>{t.geometry&&t.geometry.dispose(),t.element&&t.element.remove()}),this.grupo.clear()}extruir(t,e,i,s,r){let a=xn(t,.6),o=new Wt.Shape(a.map(([h,d])=>new Wt.Vector2(h,d))),c=new Wt.ExtrudeGeometry(o,{depth:i-e,bevelEnabled:!1,curveSegments:1});c.translate(0,0,e);let l=new Wt.Mesh(c,this.mats[s]);return l.userData={info:r,mat:s,cajon:!0},this.grupo.add(l),["MURO","FORJADO","PYL"].includes(s)||this.grupo.add(new Wt.LineSegments(new Wt.EdgesGeometry(c,25),this.matArista)),l}caraCorte(t,e,i,s,r=[]){let a=xn(t,.4).map(([d,u])=>new Wt.Vector2(d,u)),o=new Wt.Shape(a),c=new Wt.ShapeGeometry(o);c.translate(0,0,e);let l=new Wt.Mesh(c,this.matsCorte[i]);l.userData={info:"Secci\xF3n \xB7 "+s,mat:i},this.grupo.add(l);let h=new Wt.BufferGeometry().setFromPoints(a.map(d=>new Wt.Vector3(d.x,d.y,e-.2)));this.grupo.add(new Wt.LineLoop(h,this.matCorteBorde));for(let d of r){let u=new Wt.BufferGeometry().setFromPoints(xn(d,.4).map(([f,g])=>new Wt.Vector3(f,g,e-.2)));this.grupo.add(new Wt.LineLoop(u,this.matCorteBorde))}}caja(t,e,i,s,r,a,o,c){let l=new Wt.BoxGeometry(s-t,r-e,a-i);l.translate((t+s)/2,(e+r)/2,(i+a)/2);let h=new Wt.Mesh(l,this.mats[o]);return h.userData={info:c,mat:o,cajon:o==="PYL"},this.grupo.add(h),h}etiqueta(t,e,i,s,r=""){let a=document.createElement("div");a.className="etq3d "+r,a.textContent=t;let o=new Fl(a);return o.position.set(e,i,s),this.grupo.add(o),o}cota(t,e,i,s=[0,0,0]){let r=new Wt.BufferGeometry().setFromPoints([new Wt.Vector3(...t),new Wt.Vector3(...e)]);this.grupo.add(new Wt.Line(r,this.matCota));for(let o of[t,e]){let c=new Wt.BufferGeometry().setFromPoints([new Wt.Vector3(o[0]-12,o[1],o[2]),new Wt.Vector3(o[0]+12,o[1],o[2])]);this.grupo.add(new Wt.Line(c,this.matCota))}let a=t.map((o,c)=>(o+e[c])/2+s[c]);this.etiqueta(i,...a,"cota")}construir(t,e,i){this.limpiar();let s=e.ancho+e.apoyoIzq+e.apoyoDer,r=e.testero,a=-s/2,o=s/2,c=!!i.corte,l=c?Math.min(o-r-1,Math.max(a+r+1,a+s*i.posCorte)):a-1;this.plano.constant=-l,this.zc=c?l:-1/0;let h=c?[this.plano]:[];for(let O of[...Object.values(this.mats),this.matArista])O.clippingPlanes=h,O.needsUpdate=!0;for(let O of t.piezas){let H=va.includes(O.id);this.extruir(O.contorno,H?a+r:a,H?o-r:o,O.material,`${O.nombre} \xB7 ${tv[O.material]}`),c&&this.caraCorte(O.contorno,l,O.material,O.nombre,O.islas)}let{lado:d,e:u}=sn,f=t.P,g=`\xC1ngulo de refuerzo ${d} \xD7 ${d} \xB7 Acero galvanizado ${u} mm (arista vertical)`;this.caja(f,0,a,f+u,t.H,a+d,"ACERO",g),this.caja(f-d,0,a-u,f+u,t.H,a,"ACERO",g),this.caja(f,0,o-d,f+u,t.H,o,"ACERO",g),this.caja(f-d,0,o,f+u,t.H,o+u,"ACERO",g),this.extruir(t.testero,a,a+r,"OSB",`Testero izquierdo \xB7 OSB ${r} mm`),this.extruir(t.testero,o-r,o,"OSB",`Testero derecho \xB7 OSB ${r} mm`);let x=t.envolvente||{x0:0,x1:t.P,y1:t.H},m=x.y1,p=i.placa,y=p?p.espesorTotal:0;if(p)for(let O=0;O<p.capas;O++)this.caja(x.x0-(O+1)*p.espesor,0,a,x.x0-O*p.espesor,m,o,"PYL",`Placa de yeso ${O+1}/${p.capas}: ${p.espesor} mm ${p.tipo==="acustica"?"ac\xFAstica alta densidad":"est\xE1ndar"} (obra, solo c\xE1lculo)`);this.tPyl=y-x.x0;let E=i.obra||{},M=!!i.muro,T=E.muro>0?E.muro:300,w=E.holgura>=0?E.holgura:20,_=E.canto>0?E.canto:250,S=m+w;if(M){let O=i.ventana,H=O&&O.on?O.alto:320,P=220,F=-this.tPyl||0,$=F+T,k=`Muro ${T} mm`;this.caja(F,-H,a-P,$,0,a+e.apoyoIzq,"MURO",`Jamba izquierda \xB7 ${k}`),this.caja(F,-H,o-e.apoyoDer,$,0,o+P,"MURO",`Jamba derecha \xB7 ${k}`),this.caja(F,0,a-P,$,S,a,"MURO",`${k} \xB7 lateral izquierdo`),this.caja(F,0,o,$,S,o+P,"MURO",`${k} \xB7 lateral derecho`),this.caja(F-350,S,a-P,$,S+_,o+P,"FORJADO",`Forjado \xB7 canto ${_} mm, a ${w} mm sobre el caj\xF3n`),O&&O.on&&this.caja(F,-H-150,a-P,$,-H,o+P,"MURO",`Antepecho \xB7 ${k}`)}this.infoVentana=i.ventana&&i.ventana.on?this.ventana(t,e,i.ventana,a,o,r):null;let C=x.x0-30,R=(M?S+_:m)+45;this.cota([C,R,a+e.apoyoIzq],[C,R,o-e.apoyoDer],`Hueco ${e.ancho}`),this.cota([C,R+70,a],[C,R+70,o],`Longitud ${s}`),e.apoyoIzq>0&&this.cota([C,R,a],[C,R,a+e.apoyoIzq],`Apoyo izq. ${e.apoyoIzq}`,[0,28,0]),e.apoyoDer>0&&this.cota([C,R,o-e.apoyoDer],[C,R,o],`Apoyo der. ${e.apoyoDer}`,[0,28,0]);let D=c?(l+o)/2:0;this.etiqueta("INTERIOR",x.x0-40,m/2,D,"lado int"),this.etiqueta("EXTERIOR",x.x1+40,m/2,D,"lado ext"),c&&this.etiqueta(`Secci\xF3n \xB7 \xD8 c\xE1mara ${t.rollo.D} mm`,t.rollo.cx,t.rollo.cy,l-1,"diam"),this.lt=s,this.sec=t,(!this._encuadrado||i.reencuadrar)&&(this.encuadrar(),this._encuadrado=!0)}ventana(t,e,i,s,r,a){let o=i.alto,c=s+e.apoyoIzq,l=r-e.apoyoDer,h=60,d=t.a,u=t.a-Math.min(70,t.a+(this.tPyl||0)),f=(u+d)/2,g=[[u,-h,c,d,0,l,"Carpinter\xEDa \xB7 travesa\xF1o superior"],[u,-o,c,d,-o+h,l,"Carpinter\xEDa \xB7 travesa\xF1o inferior"],[u,-o+h,c,d,-h,c+h,"Carpinter\xEDa \xB7 montante"],[u,-o+h,l-h,d,-h,l,"Carpinter\xEDa \xB7 montante"]],x=l-c>1300,m=(c+l)/2;x&&g.push([u,-o+h,m-40,d,-h,m+40,"Carpinter\xEDa \xB7 montante central"]);for(let[ut,Dt,ee,Tt,jt,ne,nt]of g)this.caja(ut,Dt,ee,Tt,jt,ne,"MARCO",`${nt} (referencia, solo 3D)`).userData.cajon=!0;let p=x?[[c+h,m-40],[m+40,l-h]]:[[c+h,l-h]];for(let[ut,Dt]of p)this.caja(f-12,-o+h,ut,f+12,-h,Dt,"VIDRIO","Acristalamiento (referencia, solo 3D)");let{D:y,lama:E}=kl(i),M=E.espesor,T=t.b-4-11;this.caja(T-11,-o,c,T+11,0,c+30,"GUIA","Gu\xEDa de persiana (referencia)"),this.caja(T-11,-o,l-30,T+11,0,l,"GUIA","Gu\xEDa de persiana (referencia)");let w=o*i.cierre,_=c+12,S=l-12;for(let ut=0;ut>-w+.5;ut-=E.alto){let Dt=Math.max(-w,ut-E.alto+1.5);this.caja(T-M/2,Dt,_,T+M/2,ut,S,"LAMA",`Persiana \xB7 lama ${E.nombre} (referencia)`)}let{cx:C,cy:R,r:D}=t.rollo,O=y/2,H=O<=D,P=r-s-2*a-10,F=new Wt.CylinderGeometry(Math.min(O,D+15),Math.min(O,D+15),P,48);F.rotateX(Math.PI/2),F.translate(C,R,(s+r)/2);let $=new Wt.Mesh(F,this.mats[H?"LAMA":"LAMA_KO"]);$.userData={info:`Persiana enrollada \xB7 \xD8 estimado ${Math.round(y)} mm${H?"":" \xB7 NO CABE en la c\xE1mara \xD8 "+Math.round(2*D)}`,mat:"LAMA"},this.grupo.add($);let k=Math.min(O,D),st=T-C,W=-R,tt=Math.hypot(st,W),et=Math.atan2(W,st),At=Math.acos(Math.min(1,k/tt)),Ut=[et+At,et-At].map(ut=>[C+k*Math.cos(ut),R+k*Math.sin(ut)]).sort((ut,Dt)=>Dt[0]-ut[0])[0],Y=Math.hypot(Ut[0]-T,Ut[1]),yt=Math.atan2(Ut[1],Ut[0]-T),Rt=new Wt.BoxGeometry(Y,M,S-_);Rt.rotateZ(yt),Rt.translate((T+Ut[0])/2,Ut[1]/2,(_+S)/2);let Ft=new Wt.Mesh(Rt,this.mats.LAMA);return Ft.userData={info:"Persiana \xB7 pa\xF1o hasta el rollo (referencia)",mat:"LAMA"},this.grupo.add(Ft),{D:y,cabe:H}}encuadrar(){let t=new Wt.Box3;this.grupo.children.forEach(a=>{a.isMesh&&a.userData.cajon&&t.expandByObject(a)});let e=t.getCenter(new Wt.Vector3),s=t.getSize(new Wt.Vector3).length()/2/Math.sin(Wt.MathUtils.degToRad(this.camera.fov/2))*.78,r=new Wt.Vector3(-.9,.62,-1.05).normalize();this.camera.position.copy(e).addScaledVector(r,s),this.camera.near=s/100,this.camera.far=s*20,this.camera.updateProjectionMatrix(),this.controls.target.copy(e),this.controls.update()}encuadrarCorte(){if(!this.sec||!Number.isFinite(this.zc))return this.encuadrar();let t=this.sec.envolvente||{x0:0,x1:this.sec.P,y1:this.sec.H},e=new Wt.Vector3((t.x0+t.x1)/2,t.y1/2,this.zc),i=Math.max(t.x1-t.x0,t.y1)*5.2;this.camera.position.copy(e).addScaledVector(new Wt.Vector3(-.42,.32,-1).normalize(),i),this.camera.near=i/100,this.camera.far=i*40,this.camera.updateProjectionMatrix(),this.controls.target.copy(e),this.controls.update()}hover(t){if(!this.tip)return;let e=this.etq.domElement.getBoundingClientRect();this.ptr.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.ray.setFromCamera(this.ptr,this.camera);let i=this.ray.intersectObjects(this.grupo.children.filter(s=>s.isMesh),!1).find(s=>s.point.z>=this.zc-.5);i&&i.object.userData.info?(this.tip.textContent=i.object.userData.info,this.tip.style.display="block",this.tip.style.left=t.clientX+14+"px",this.tip.style.top=t.clientY+12+"px"):this.tip.style.display="none"}captura(){return this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png")}};var Vh=`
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

`;var nv=12.5,Gl={OSB:.13,ACERO:50,PYL:.25},iv=25,Hh={cav_vent:"Bien ventilada (= exterior, Rs 0,13)",cav_slight:"Ligeramente ventilada (2\xB7\u03BBeq)",cav_unvent:"No ventilada (\u03BBeq)"},sv=.25;function zf(n,{mat:t,pyl:e,placa:i,camara:s="cav_vent",lamina:r={},recrecido:a=null}){let o=i||(e?{espesorTotal:nv,lambda:Gl.PYL,texto:"12,5 mm est\xE1ndar"}:null),c=y=>xn(y,.5).map(([E,M])=>({x:E,y:M})),l=[];for(let y of n.piezas){let E=y.material==="EPS"?"eps":y.alojamiento?"acero_t":y.material.toLowerCase();l.push({pts:c(y.contorno),comp:E,nombre:y.nombre});for(let M of y.islas||[])l.push({pts:c(M),comp:y.alojamiento?"holgura":E,nombre:y.nombre})}l.push({pts:c(n.aire.camara),comp:"camara",nombre:"C\xE1mara del rollo"}),n.aire.holguras.forEach(y=>l.push({pts:c(y),comp:"holgura",nombre:"Holgura de junta"}));let h=n.envolvente||{x0:0,y1:n.H},d=h.x0,u=h.y1;if(o){let y=o.espesorTotal,E=[...new Set(l.flatMap(M=>M.pts).filter(M=>Math.abs(M.x-d)<1e-9&&M.y>1e-9&&M.y<u-1e-9).map(M=>M.y))].sort((M,T)=>M-T);l.push({pts:[{x:d-y,y:0},{x:d,y:0},...E.map(M=>({x:d,y:M})),{x:d,y:u},{x:d-y,y:u}],comp:"pyl",nombre:`Placa de yeso laminado ${o.texto}`})}let f=a||t,g={eps:{nombre:t.nombre,k:t.lambda,kind:"solid",color:"#e4e7ea"},osb:{nombre:"Tablero OSB",k:Gl.OSB,kind:"solid",color:"#c9a227"},acero:{nombre:"Acero galvanizado \xB7 \xE1ngulo 0,5 mm",k:Gl.ACERO,kind:"solid",color:"#7f8c8d"},acero_t:{nombre:"Perfil T acero galvanizado 0,5 mm (\u03BB equivalente en alojamiento de 1 mm)",k:iv,kind:"solid",color:"#566573"},acustica:{nombre:`${r.nombre||"L\xE1mina ac\xFAstica de alta densidad"}`,k:r.lambda??sv,kind:"solid",color:"#5d4037"},neopor:{nombre:`${f.nombre} \xB7 recrecidos`,k:f.lambda,kind:"solid",color:"#b0b6bd"},pyl:{nombre:`Placa de yeso laminado${o?" "+o.texto:""}`,k:o?o.lambda:Gl.PYL,kind:"solid",color:"#eceff1"},camara:{nombre:"C\xE1mara del rollo \xB7 "+Hh[s],k:0,kind:s,color:"#b3e5fc"},holgura:{nombre:"Holguras de junta \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#ecf0f1"}};n.piezas.some(y=>y.material==="ACUSTICA")||delete g.acustica,n.piezas.some(y=>y.material==="NEOPOR")||delete g.neopor;let x=o?o.espesorTotal:0,m=n.envolvente||{ancho:n.P,alto:n.H},p=Math.max(m.ancho+x,m.alto)/Math.max(n.P+x,n.H);return{polys:l,materiales:g,bordes:rv(l),lp:u,escalaMalla:p}}function rv(n){let t=new Map,e=r=>Math.round(r*1e3);for(let r of n)r.pts.forEach((a,o)=>{let c=r.pts[(o+1)%r.pts.length],l=`${e(a.x)},${e(a.y)}|${e(c.x)},${e(c.y)}`,h=`${e(c.x)},${e(c.y)}|${e(a.x)},${e(a.y)}`;t.has(h)?t.get(h).n++:t.has(l)?t.get(l).n++:t.set(l,{p1:a,p2:c,n:1})});let i=1/0,s=-1/0;return n.forEach(r=>r.pts.forEach(a=>{i=Math.min(i,a.x),s=Math.max(s,a.x)})),[...t.values()].filter(r=>r.n===1).map(r=>{let a=3;return Math.abs(r.p1.x-i)<.001&&Math.abs(r.p2.x-i)<.001?a=2:Math.abs(r.p1.x-s)<.001&&Math.abs(r.p2.x-s)<.001&&(a=1),{p1:r.p1,p2:r.p2,type:a}})}function kf(n,{res:t=600,ti:e=20,te:i=0,mallado:s=!0}={}){let r=Object.keys(n.materiales),a=1/0,o=-1/0,c=1/0,l=-1/0;n.polys.forEach(u=>u.pts.forEach(f=>{a=Math.min(a,f.x),o=Math.max(o,f.x),c=Math.min(c,f.y),l=Math.max(l,f.y)}));let h=(o-a)*.05,d=(l-c)*.05;return{polygons:n.polys.map(u=>({pts:u.pts,matIdx:r.indexOf(u.comp)})),materials:r.map(u=>({k:n.materiales[u].k,kind:n.materiales[u].kind})),boundaryEdges:n.bordes,bounds:{minX:a-h,maxX:o+h,minY:c-d,maxY:l+d},res:Math.round(t*(n.escalaMalla||1)),te:i,ti:e,emiss:.9,flowDir:"h",dTcav:10,lp:n.lp/1e3,meshCheck:s,RsU:{vent:.13},RsF:{vent:.13}}}var Gh=null;function av(){return Gh||(Gh=URL.createObjectURL(new Blob([Vh+`
self.onmessage = function (e) { const m = e.data; try {
  if (m.modo === 'analizar') { const r = AT_analyze(m.params, pr => self.postMessage({ tipo: 'progreso', valor: pr }));
    self.postMessage({ tipo: 'ok', id: m.id, r }, [r.T.buffer, r.TF.buffer, r.kGrid.buffer]); }
  else if (m.modo === 'verificar') { self.postMessage({ tipo: 'ok', id: m.id, r: AT_runVerification() }); }
} catch (err) { self.postMessage({ tipo: 'error', id: m.id, mensaje: (err && err.message) || String(err) }); } };`],{type:"application/javascript"}))),new Worker(Gh)}var Bf=Promise.resolve();function Vf(n,t){let e=()=>new Promise((s,r)=>{let a=av();a.onmessage=o=>{let c=o.data;if(c.tipo==="progreso"){t&&t(c.valor);return}a.terminate(),c.tipo==="ok"?s(c.r):r(new Error(c.mensaje))},a.onerror=o=>{a.terminate(),r(new Error(o.message||"Error en el c\xE1lculo"))},a.postMessage({modo:"analizar",params:n,id:1})}),i=Bf.then(e,e);return Bf=i.catch(()=>{}),i}var Hl=(Vh.match(/AT_VERSION\s*=\s*'([^']+)'/)||[])[1]||"?";function Gf(n,{ti:t,te:e,fRsiMin:i=.7}){return{U:n.U,L2D:n.L2D,fRsi:n.fRsi,tsiMin:n.tsiMin,tsiMinX:n.tsiMinX,tsiMinY:n.tsiMinY,ti:t,te:e,fRsiMin:i,cumpleFRsi:n.fRsi>=i-1e-12,convergido:n.conv.U.ok&&n.conv.F.ok,malla:n.mesh?n.mesh.change:null,res:n.grid?Math.round(Math.max(n.grid.nx,n.grid.ny)):null,version:n.version,fecha:new Date().toISOString()}}function $h(n,t,e,{ti:i,te:s}){let r=n.getContext("2d"),a=n.width,o=n.height,c=1/0,l=-1/0,h=1/0,d=-1/0;e.polys.forEach(S=>S.pts.forEach(C=>{c=Math.min(c,C.x),l=Math.max(l,C.x),h=Math.min(h,C.y),d=Math.max(d,C.y)}));let u=Math.min((a-60)/(l-c),(o-70)/(d-h)),f=(a-(l-c)*u)/2-c*u,g=(o+(d-h)*u)/2+h*u-10,x=S=>f+S*u,m=S=>g-S*u;r.fillStyle="#fff",r.fillRect(0,0,a,o);let p=t.grid,y=t.TF,E=t.kGrid,M=p.h*u;for(let S=0;S<p.ny;S++)for(let C=0;C<p.nx;C++){let R=S*p.nx+C;if(!(E[R]>0))continue;let D=Math.max(0,Math.min(1,(y[R]-s)/(i-s)));r.fillStyle=`hsl(${(1-D)*240},75%,50%)`,r.fillRect(x(p.x0+C*p.h),m(p.y0+(S+1)*p.h),M+.6,M+.6)}r.fillStyle="rgba(160,0,0,0.95)";for(let S=0;S<p.ny;S++)for(let C=0;C<p.nx;C++){let R=S*p.nx+C;E[R]>0&&(C<p.nx-1&&E[R+1]>0&&(y[R]-13)*(y[R+1]-13)<0&&r.fillRect(x(p.x0+(C+1)*p.h)-1,m(p.y0+(S+.5)*p.h)-1,2,2),S<p.ny-1&&E[R+p.nx]>0&&(y[R]-13)*(y[R+p.nx]-13)<0&&r.fillRect(x(p.x0+(C+.5)*p.h)-1,m(p.y0+(S+1)*p.h)-1,2,2))}for(let S of e.polys)r.beginPath(),S.pts.forEach((C,R)=>R?r.lineTo(x(C.x),m(C.y)):r.moveTo(x(C.x),m(C.y))),r.closePath(),S.comp==="camara"&&e.materiales.camara.kind==="cav_vent"&&(r.fillStyle="rgba(179,229,252,0.55)",r.fill()),r.strokeStyle="rgba(0,0,0,0.5)",r.lineWidth=.7,r.stroke();r.lineWidth=4;for(let S of e.bordes)S.type!==3&&(r.strokeStyle=S.type===2?"#d32f2f":"#1976d2",r.beginPath(),r.moveTo(x(S.p1.x),m(S.p1.y)),r.lineTo(x(S.p2.x),m(S.p2.y)),r.stroke());if(r.font="bold 13px Montserrat, sans-serif",r.fillStyle="#d32f2f",r.textAlign="left",r.fillText("INTERIOR",x(c),m(h)+22),r.fillStyle="#1976d2",r.textAlign="right",r.fillText("EXTERIOR",x(l),m(h)+22),r.textAlign="left",t.tsiMinX!==null&&t.tsiMinX!==void 0){let S=x(t.tsiMinX),C=m(t.tsiMinY);r.beginPath(),r.arc(S,C,8,0,7),r.strokeStyle="#fff",r.lineWidth=4,r.stroke(),r.strokeStyle="#d32f2f",r.lineWidth=2,r.stroke();let R=`\u03B8si,min ${t.tsiMin.toFixed(1).replace(".",",")} \xB0C`;r.font="bold 12px Montserrat, sans-serif";let D=r.measureText(R).width;r.fillStyle="rgba(255,255,255,.88)",r.fillRect(S+10,C-20,D+8,17),r.fillStyle="#d32f2f",r.fillText(R,S+14,C-7)}let T=o-16,w=30,_=a-60;for(let S=0;S<_;S++)r.fillStyle=`hsl(${(1-S/_)*240},75%,50%)`,r.fillRect(w+S,T,1,8);r.fillStyle="#555",r.font="11px Open Sans, sans-serif",r.fillText(`${s} \xB0C`,w,T-3),r.textAlign="right",r.fillText(`${i} \xB0C`,w+_,T-3),r.textAlign="center",r.fillText("campo de temperaturas (Rsi 0,25) \xB7 l\xEDnea roja: isoterma 13 \xB0C",a/2,T-3),r.textAlign="left"}var ov=[["\u2014 Sin asignar \u2014",0,"#e0e0e0","unassigned"],["Cavidad aire NO ventilada (\u03BBeq ISO 10077-2)",0,"#ecf0f1","cav_unvent"],["Cavidad aire ligeramente ventilada (2\xB7\u03BBeq)",0,"#d5dbdb","cav_slight"],["Cavidad aire BIEN ventilada (= exterior)",0,"#b3e5fc","cav_vent"],["Aluminio",160,"#95a5a6","solid"],["Acero (Carbono)",50,"#546e7a","solid"],["Acero Inoxidable",17,"#b0bec5","solid"],["Poliamida 25% FV",.3,"#d35400","solid"],["PVC R\xEDgido",.17,"#9b59b6","solid"],["EPDM / Juntas",.25,"#2c3e50","solid"],["Silicona",.35,"#00bcd4","solid"],["Madera Blanda",.13,"#d3a36a","solid"],["Madera Dura",.18,"#8d6e63","solid"],["Tablero OSB",.13,"#c9a227","solid"],["Vidrio S\xF3dico",1,"#81d4fa","solid"],["Ladrillo Macizo (CTE)",.87,"#d84315","solid"],["Aislante XPS (CTE)",.034,"#f1c40f","solid"],["Aislante EPS (CTE)",.039,"#ffee58","solid"],["Poliuretano PUR (CTE)",.028,"#f39c12","solid"],["Lana Mineral MW (CTE)",.035,"#a1887f","solid"]].map(([n,t,e,i])=>({name:n,k:t,color:e,kind:i}));function Hf(n){let t=ov.map(s=>({...s})),e=(s,r,a,o)=>{let c=t.findIndex(l=>l.kind===a&&(a!=="solid"||Math.abs(l.k-r)<1e-9&&l.name===s));return c<0&&(t.push({name:s,k:r,color:o,kind:a}),c=t.length-1),c},i=n.map(({nombre:s,modelo:r,ti:a=20,te:o=0})=>{let c={};for(let[m,p]of Object.entries(r.materiales))c[m]=p.kind==="solid"?e(`${p.nombre} (\u03BB ${p.k})`,p.k,"solid",p.color):e(null,0,p.kind);let l=r.polys.map(m=>{let p=0;return m.pts.forEach((y,E)=>{let M=m.pts[(E+1)%m.pts.length];p+=y.x*M.y-M.x*y.y}),{pts:m.pts,signedArea:p/2,area:Math.abs(p/2),matIdx:c[m.comp]}}),h=r.bordes.map(m=>({p1:m.p1,p2:m.p2,type:m.type})),d=h.map(()=>[]);for(let m=0;m<h.length;m++)for(let p=m+1;p<h.length;p++){let y=h[m],E=h[p],M=(T,w)=>Math.hypot(T.x-w.x,T.y-w.y);Math.min(M(y.p1,E.p1),M(y.p1,E.p2),M(y.p2,E.p1),M(y.p2,E.p2))<.2&&(d[m].push(p),d[p].push(m))}let u=1/0,f=-1/0,g=1/0,x=-1/0;return l.forEach(m=>m.pts.forEach(p=>{u=Math.min(u,p.x),f=Math.max(f,p.x),g=Math.min(g,p.y),x=Math.max(x,p.y)})),{name:s,polygons:l,boundaryEdges:h,boundaryAdj:d,minX:u,maxX:f,minY:g,maxY:x,cropRect:null,calcBounds:null,zoomLevel:1,offsetX:0,offsetY:0,baseScale:1,T:null,kGrid:null,TF:null,showThermalMap:!1,showIsotherms:!1,lastU:0,lastFlux:0,lastL2D:0,lastFRsi:0,lastTsiMin:0,lastTsiMinX:null,lastTsiMinY:null,lastAlgo:"FDM \xB7 gradiente conjugado (v2)",results:null,settings:{tol:.1,Lp:r.lp,tExt:o,tInt:a,res:Math.round(600*(r.escalaMalla||1)),emiss:.9,flowDir:"h",dTcav:10,rsVent:.13,fRsiMin:.7,meshCheck:!0,psi:[]}}});return{format:"aislantherm",version:Hl,origen:"Presupuestador caj\xF3n t\xFAnel \xB7 AISLANTECH",materials:t,workspaces:i}}var te=window.AISLANTECH_TARIFAS;if(!te)throw new Error("Falta config/tarifas.js");var Ue=Object.assign({ti:20,te:0,fRsiMin:.7,resolucion:600},te.termico||{}),B=n=>document.getElementById(n),Ln=n=>n.toLocaleString("es-ES",{style:"currency",currency:te.moneda||"EUR"}),Et=(n,t=0)=>n.toLocaleString("es-ES",{minimumFractionDigits:t,maximumFractionDigits:t}),Dn=(n,t)=>n==null||!isFinite(n)?"\u2014":Et(n,t),Me=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),lv=new URLSearchParams(location.search).get("modo")==="interno",Wf="aislantech.presupuestador.cajon.v2",cv="aislantech.aislantherm.importar",hv="../Aislantherm%20v2.html?importar=presupuestador",Xf=()=>new Date().toLocaleDateString("es-ES"),qf=["ancho","alto","apoyoIzq","apoyoDer","personalizada","P","L","H","testero","material","camara","cantidad","pyl","pylCapas","pylEspesor","pylTipo","lamina","recSup","recInt","recExt","referencia"],uv=["personalizada","pyl"],dv=["referencia","material","camara","pylTipo"],Qs=()=>({alto:1200,lamina:0,recSup:0,recInt:0,recExt:0,pylCapas:1,pylEspesor:12.5,pylTipo:"estandar",...te.porDefecto,H:te.porDefecto.H||230,referencia:""}),Si=te.laminaAcustica={nombre:"L\xE1mina ac\xFAstica de alta densidad",lambda:.25,precio_m2:{},...te.laminaAcustica||{}},Lt=pv()||Qs(),ue=[],Tn=null,De=null,Wn=new Map;try{let n=JSON.parse(localStorage.getItem(Wf));n&&Array.isArray(n.lineas)&&(ue=n.lineas)}catch{}var Ks=()=>{try{localStorage.setItem(Wf,JSON.stringify({lineas:ue}))}catch{}},Yf="aislantech.presupuestador.cajon.obra",la={muro:300,holgura:20,canto:250,...te.obra||{}};try{Object.assign(la,JSON.parse(localStorage.getItem(Yf))||{})}catch{}var jf="aislantech.presupuestador.cajon.ventana",ni={...Uf,...te.ventana||{}};try{Object.assign(ni,JSON.parse(localStorage.getItem(jf))||{})}catch{}var fv=()=>{try{localStorage.setItem(jf,JSON.stringify(ni))}catch{}},qe=hs(),Zf="aislantech.presupuestador.cajon.persiana";function $l(n){let t={...kh,...te.persiana||{}},e={...t,...n};return e.on=!!e.on,qe.SISTEMAS[e.sistema]||(e.sistema=t.sistema),e.eje=Number(e.eje),qe.EJES.includes(e.eje)||(e.eje=t.eje),qe.VB_ZONA[e.zona]||(e.zona=t.zona),qe.CTE_PARAMS[e.entorno]||(e.entorno=t.entorno),e.altura=Number(e.altura),e.altura>=vi.altura[0]&&e.altura<=vi.altura[1]||(e.altura=t.altura),e}var me={...kh};try{me=$l(JSON.parse(localStorage.getItem(Zf))||{})}catch{me=$l({})}var Jf=()=>{try{localStorage.setItem(Zf,JSON.stringify(me))}catch{}},Xl=(n,t)=>Of({ancho:n.ancho,alto:n.alto},t.rollo.D,me,qe),Kf=n=>({...ni,alto:us(n.alto)?n.alto:ni.alto,sistema:me.sistema,eje:me.eje});function pv(){if(!location.hash.slice(1))return null;let n=new URLSearchParams(location.hash.slice(1)),t=Qs();for(let e of qf)n.has(e)&&(t[e]=uv.includes(e)?n.get(e)==="1":dv.includes(e)?n.get(e):Number(n.get(e)));return t}function mv(){let n=new URLSearchParams;for(let t of qf)n.set(t,typeof Lt[t]=="boolean"?Lt[t]?"1":"0":Lt[t]);history.replaceState(null,"","#"+n.toString())}function Xh(n,t,e,i){B(n).innerHTML=e.map(s=>`<label class="opt"><input type="radio" name="${t}" value="${s}"><span>${i(s)}</span></label>`).join("")}Xh("optP","P",Xi.P,n=>`<b>${n} mm</b><small>profundidad</small>`);Xh("optL","L",Xi.L,n=>`<b>${n} mm</b><small class="diam"></small>`);Xh("optT","testero",Xi.testero,n=>`<b>OSB ${n} mm</b><small>${n===15?"est\xE1ndar":"reducido"}</small>`);B("material").innerHTML=(te.materiales||[]).map(n=>`<option value="${Me(n.id)}">${Me(n.nombre)} \xB7 \u03BB ${Et(n.lambda,3)}</option>`).join("");B("lamina").innerHTML='<option value="0">Sin l\xE1mina</option>'+ya.map(n=>`<option value="${n}">${n} mm</option>`).join("");var Vi=te.placasYeso||{},hn=n=>Yi(n,Vi);B("pylCapas").innerHTML=Ql.map(n=>`<option value="${n}">${n===1?"1 placa":"2 placas"}</option>`).join("");B("pylEspesor").innerHTML=Kl.map(n=>`<option value="${n}">${String(n).replace(".",",")} mm</option>`).join("");B("pylTipo").innerHTML=Object.keys({...Ma,...Vi}).map(n=>{let t=Yi({pyl:!0,pylTipo:n},Vi),e=(Vi[n]||Ma[n]||{}).corto||t.nombre;return`<option value="${n}" title="${Me(t.nombre)}">${Me(e.charAt(0).toUpperCase()+e.slice(1))} \xB7 \u03BB ${Et(t.lambda,2)}</option>`}).join("");B("camara").innerHTML=Object.entries(Hh).map(([n,t])=>`<option value="${n}">${t}</option>`).join("");var Zs=jl;B("limitesPer").textContent=`Profundidad ${Zs.P[0]}\u2013${Zs.P[1]} mm \xB7 pared interior ${Zs.L[0]}\u2013${Zs.L[1]} mm \xB7 altura ${Zs.H[0]}\u2013${Zs.H[1]} mm. C\xE1mara del rollo \xD8 = profundidad \u2212 pared interior \u2212 15 mm (m\xEDnimo 100 mm). Para m\xE1s profundidad o altura, usa los recrecidos.`;var $f=[te.limites.recrecidoMin??bi.min,te.limites.recrecidoMax??bi.max],gn=nc(te),ps=n=>!!(n.recSup||n.recInt||n.recExt),qh=n=>[n.recSup&&`sup. ${Et(n.recSup)}`,n.recInt&&`int. ${Et(n.recInt)}`,n.recExt&&`ext. ${Et(n.recExt)}`].filter(Boolean).join(" \xB7 ");function ql(){for(let n of["ancho","apoyoIzq","apoyoDer","cantidad","referencia","material","camara"])B(n).value=Lt[n]??"";B("alto").value=Number.isFinite(Lt.alto)&&Lt.alto>0?Lt.alto:"",B("pyl").checked=!!Lt.pyl,B("pylCapas").value=String(Lt.pylCapas||1),B("pylEspesor").value=String(Lt.pylEspesor||12.5),B("pylTipo").value=Lt.pylTipo||"estandar",pp(),B("lamina").value=String(Lt.lamina||0);for(let n of bi.claves)B(n).value=Lt[n]>0?Lt[n]:"";document.querySelector(`input[name="tipoSec"][value="${Lt.personalizada?"per":"cat"}"]`).checked=!0,B("Pp").value=Lt.P,B("Lp").value=Lt.L,B("Hp").value=Lt.H;for(let n of["P","L","testero"])document.querySelectorAll(`input[name="${n}"]`).forEach(t=>{t.checked=Number(t.value)===Lt[n]});Qf()}function Qf(){let n=document.querySelector('input[name="tipoSec"]:checked').value==="per";B("secCatalogo").hidden=n,B("secPersonal").hidden=!n}function gv(){let n=i=>{let s=B(i).value.trim();return s===""?NaN:Number(s)},t=document.querySelector('input[name="tipoSec"]:checked').value==="per",e=i=>Number(document.querySelector(`input[name="${i}"]:checked`)?.value);Lt={ancho:n("ancho"),alto:n("alto"),apoyoIzq:n("apoyoIzq"),apoyoDer:n("apoyoDer"),cantidad:n("cantidad"),referencia:B("referencia").value.trim(),pyl:B("pyl").checked,pylCapas:Number(B("pylCapas").value)||1,pylEspesor:Number(B("pylEspesor").value)||12.5,pylTipo:B("pylTipo").value||"estandar",lamina:Number(B("lamina").value)||0,material:B("material").value,camara:B("camara").value,personalizada:t,testero:e("testero"),P:t?n("Pp"):e("P"),L:t?n("Lp"):e("L"),H:t?n("Hp"):230};for(let i of bi.claves){let s=n(i);Lt[i]=Number.isNaN(s)?0:s}}var tp=n=>Un(te,n.material).lambda,ds=n=>[n.P,n.L,n.H,...ps(n)?[`r${n.recSup||0}/${n.recInt||0}/${n.recExt||0}/${gn.lambda}`]:[],tp(n),hn(n)?hn(n).clave:0,n.lamina||0,n.lamina?Si.lambda:"",n.camara,Ue.ti,Ue.te,Ue.resolucion].join("|");function ep(n){let t=Un(te,n.material);return zf(Ei(n),{mat:{nombre:t.nombre,lambda:t.lambda},pyl:n.pyl,placa:hn(n),camara:n.camara,lamina:Si,recrecido:{nombre:gn.nombre,lambda:gn.lambda}})}async function ha(n,t){let e=ds(n);if(Wn.has(e)&&Wn.get(e).r)return Wn.get(e);let i=ep(n),s=await Vf(kf(i,{res:Ue.resolucion,ti:Ue.ti,te:Ue.te,mallado:!0}),t),r={r:s,modelo:i,resumen:Gf(s,{ti:Ue.ti,te:Ue.te,fRsiMin:Ue.fRsiMin})};for(Wn.set(e,r);Wn.size>8;)Wn.delete(Wn.keys().next().value);let a=!1;for(let o of ue)ds(o.cfg)===e&&(o.termico={...r.resumen,clave:e},a=!0);return a&&(Ks(),Xn()),r}function tr(n){let t=ds(n);if(Wn.has(t))return Wn.get(t).resumen;let e=ue.find(i=>i.termico&&ds(i.cfg)===t);return e?e.termico:null}var _v=n=>n&&n.stage?`${n.stage==="U"?"C\xE1lculo de U":n.stage==="fRsi"?"C\xE1lculo de fRsi":"Comprobaci\xF3n de malla"} \xB7 iteraci\xF3n ${n.iter??""}`:"Calculando\u2026";async function xv(){if(!De)return;let n={...De.cfg};B("btnTermico").disabled=!0,B("termEstado").textContent="Calculando con Aislantherm v2\u2026";try{await ha(n,t=>{B("termEstado").textContent=_v(t)})}catch(t){B("termEstado").innerHTML=`<span class="ko">Error en el c\xE1lculo: ${Me(t.message)}</span>`}finally{B("btnTermico").disabled=!1,ca()}}function np(n){if(!n)return"";let t=[];return n.convergido||t.push('<div class="errbox">C\xE1lculo no convergido: no uses estos valores.</div>'),n.malla!==null&&n.malla>=.01&&t.push(`<div class="warn">Malla: L2D var\xEDa ${Dn(n.malla*100,2)} % (criterio &lt; 1 %).</div>`),`${t.join("")}
    <div class="kpi"><div class="kpi-l">U<sub>sb</sub></div><div class="kpi-v">${Dn(n.U,3)} <small>W/(m\xB2K)</small></div></div>
    <div class="kpi ${n.cumpleFRsi?"ok":"bad"}"><div class="kpi-l">f<sub>Rsi</sub></div><div class="kpi-v">${Dn(n.fRsi,3)}</div><div class="kpi-s">${n.cumpleFRsi?"\u2714 cumple":"\u2718 no cumple"} \u2265 ${Dn(n.fRsiMin,2)}</div></div>
    <div class="kpi"><div class="kpi-l">\u03B8<sub>si,min</sub></div><div class="kpi-v">${Dn(n.tsiMin,1)} <small>\xB0C</small></div><div class="kpi-s">${n.ti} / ${n.te} \xB0C</div></div>`}function ca(){let n=!!De;if(B("btnTermico").disabled=!n,!n){B("termKpis").innerHTML="",B("campo").hidden=!0,["btnInforme","btnAislantherm","btnProyecto"].forEach(s=>{B(s).disabled=!0});return}let t=De.cfg,e=Wn.get(ds(t)),i=tr(t);B("termKpis").innerHTML=np(i),B("btnInforme").disabled=!i,B("btnAislantherm").disabled=B("btnProyecto").disabled=!1,e&&e.r?(B("campo").hidden=!1,$h(B("campo"),e.r,e.modelo,Ue)):B("campo").hidden=!0,B("btnTermico").disabled||(B("termEstado").innerHTML=i?`Calculado con el n\xFAcleo Aislantherm ${Me(i.version)} \xB7 malla ${i.malla!==null?Dn(i.malla*100,2)+" %":"\u2014"} \xB7 \u03BB ${Et(tp(t),3)} (${Me(Un(te,t.material).nombre)})`:"Sin calcular para esta configuraci\xF3n. Tarda unos segundos.")}var fs=new Vl(B("visor"),B("tip"));function en({reencuadrar:n=!1}={}){if(gv(),Sv(),!Lt.personalizada&&Number.isFinite(Lt.P)&&Number.isFinite(Lt.L)&&!qi(Lt.P,Lt.L)){let c=Xi.L.find(l=>qi(Lt.P,l));document.querySelectorAll('input[name="L"]').forEach(l=>{l.checked=Number(l.value)===c}),Ye(`Con profundidad ${Lt.P} mm solo est\xE1 disponible la pared interior de ${c} mm`),Lt.L=c}document.querySelectorAll('input[name="L"]').forEach(c=>{let l=Number(c.value),h=qi(Lt.P,l);c.disabled=!h,c.closest(".opt").classList.toggle("off",!h),c.closest(".opt").querySelector(".diam").textContent=h?`\xD8 c\xE1mara ${Lt.P-l-15} mm`:"no disponible"});let t=sc(Lt,te.limites),e=Lt.ancho+Lt.apoyoIzq+Lt.apoyoDer;B("longitudTotal").innerHTML=Number.isFinite(e)?`Longitud total del caj\xF3n: <b>${Et(e)} mm</b> (hueco + apoyos)`:"",B("diamCamara").textContent=Number.isFinite(Lt.P-Lt.L)?`\xD8 c\xE1mara del rollo: ${Et(Lt.P-Lt.L-15,1)} mm \xB7 altura ${Et(Lt.H)} mm`:"";let i=Lt.P+(Lt.recInt||0)+(Lt.recExt||0),s=Lt.H+(Lt.recSup||0);if(B("recNota").textContent=`Primero el superior (ancho = profundidad del caj\xF3n); despu\xE9s interior y exterior, de la base a la coronaci\xF3n del superior. Espesor de ${$f[0]} a ${$f[1]} mm, en ${gn.nombre} (\u03BB ${Et(gn.lambda,3)}).`+(ps(Lt)&&Number.isFinite(i+s)?` Secci\xF3n total: ${Et(i)} \xD7 ${Et(s)} mm.`:""),B("errores").hidden=!t.length,B("errores").innerHTML=t.length?"<b>Revisa:</b><ul>"+t.map(c=>`<li>${Me(c)}</li>`).join("")+"</ul>":"",document.body.classList.toggle("invalido",t.length>0),B("btnDxf").disabled=B("btnIfc").disabled=B("btnAnadir").disabled=t.length>0,t.length){De=null,B("precioLinea").textContent="",B("acustica").innerHTML="",B("persianaRes").innerHTML="",ca();return}let r=Ei(Lt),a=Ta(r,Lt,te);De={sec:r,pre:a,cfg:{...Lt}};let o=`${a.medidas.longitud}|${r.envolvente.ancho}|${r.envolvente.alto}`;o!==en.clave&&(n=!0,en.clave=o),fs.construir(r,Lt,{placa:hn(Lt),muro:B("muro").checked,obra:la,ventana:Kf(Lt),reencuadrar:n,corte:B("corte").checked,posCorte:B("posCorte").value/100}),n&&B("corte").checked&&fs.encuadrarCorte(),Ev(r),Tv(r),B("seccion").innerHTML=wa(r,Lt,Vi),B("precioLinea").innerHTML=`${r.catalogo?"":'<span class="badge">Personalizada</span> '}Precio de esta l\xEDnea: <b>${Ln(a.unidad)}</b> /ud \xD7 ${a.cantidad} = <b>${Ln(a.base)}</b> + IVA`,wv(r,a),ca(),mv()}var yv="../An%C3%A1lisis%20viento%20persianas.html",vv=Object.keys(qe.SISTEMAS).sort((n,t)=>qe.SISTEMAS[t].tipo.localeCompare(qe.SISTEMAS[n].tipo)||n.localeCompare(t));B("perSistema").innerHTML=["PUR","EX"].map(n=>`<optgroup label="${n==="PUR"?"Conformadas (CONF)":"Extrusionadas (EXTR)"}">${vv.filter(t=>qe.SISTEMAS[t].tipo===n).map(t=>{let e=qe.SISTEMAS[t];return`<option value="${t}">${t} \xB7 cobertura ${e.cobertura} mm${e.densidad==="AD"?" \xB7 alta densidad":""}</option>`}).join("")}</optgroup>`).join("");B("perEje").innerHTML=qe.EJES.map(n=>`<option value="${n}">\xD8 ${n} mm</option>`).join("");B("vientoZona").innerHTML=Object.entries(qe.VB_ZONA).map(([n,t])=>`<option value="${n}">${n} \xB7 vb ${t} m/s</option>`).join("");B("vientoEntorno").innerHTML=Object.entries(Lf).map(([n,t])=>`<option value="${n}">${Me(t)}</option>`).join("");function ip(){B("perSistema").value=me.sistema,B("perEje").value=String(me.eje),B("vientoOn").checked=me.on,B("vientoZona").value=me.zona,B("vientoEntorno").value=me.entorno,B("vientoAltura").value=me.altura,Yh()}function Yh(){B("vientoOpciones").classList.toggle("off",!B("vientoOn").checked);for(let n of["vientoZona","vientoEntorno","vientoAltura"])B(n).disabled=!B("vientoOn").checked}function Sv(){let n=JSON.stringify(me),t=Number(B("vientoAltura").value);me=$l({...me,sistema:B("perSistema").value,eje:B("perEje").value,on:B("vientoOn").checked,zona:B("vientoZona").value,entorno:B("vientoEntorno").value,altura:B("vientoAltura").value.trim()!==""&&t>=vi.altura[0]&&t<=vi.altura[1]?t:me.altura}),Yh(),JSON.stringify(me)!==n&&(Jf(),ue.length&&Xn())}var sp={ok:"ok",panos:"aviso",consultar:"aviso","no-cabe":"ko"};function rp(n){if(!n)return"";let t=n.clase?`clase ${n.clase}`:"por debajo de V2 (se comprueba con V2)";return n.fuera?`${t} \xB7 alto fuera de la tabla ensayada: consultar`:`${t} \xB7 ancho m\xE1x. por pa\xF1o ${Et(n.anchoMax)} mm \u2192 ${n.panos===1?"1 pa\xF1o":`${n.panos} pa\xF1os (gu\xEDa intermedia)`}`}var jh=n=>n?`${n.sistema} con eje \xD8 ${n.eje} (rollo \xD8 ${Et(n.D)} mm)`:"ning\xFAn sistema de la tabla cumple: consultar";function Mv(n){if(!n)return'<div class="per-chip">Persiana: sin alto del hueco</div>';let t=n.viento,e=`${Me(n.sistema)} \xD8${n.eje} \xB7 rollo \xD8 ${Et(n.D)}/${Et(n.camara)} mm${n.cabe?"":" NO CABE"}${t?` \xB7 viento ${t.clase||"< V2"}${t.fuera?": consultar":t.panos>1?`: ${t.panos} pa\xF1os`:""}`:""}`;return`<div class="per-chip ${sp[n.estado]}">Persiana: ${e}${n.estado!=="ok"?` \xB7 alternativa: ${Me(jh(n.alternativa))}`:""}</div>`}function bv(n,t){let e=[["Persiana (referencia)",`${Me(me.sistema)} \xB7 eje \xD8 ${me.eje} mm${us(t.alto)?` \xB7 alto ${Et(t.alto)} mm`:" \xB7 sin alto del hueco"}`]];if(!n)return e;e.push(["Rollo de la persiana subida",`\xD8 \u2248 ${Et(n.D)} mm = \u221A(eje\xB2 + k \xB7 alto) en c\xE1mara \xD8 ${Et(n.camara,1)} mm \xB7 ${n.cabe?"cabe":'<b class="ko">NO CABE</b>'}`]);let i=n.viento;return e.push(["Viento (UNE-EN 13659 \xB7 CTE DB-SE-AE)",i?`zona ${i.zona} (vb ${i.vb} m/s), entorno ${i.entorno}, z ${Et(i.altura,1)} m \u2192 p \u2248 ${Et(Math.round(i.pa))} Pa \xB7 ${rp(i)}`:"sin comprobar"]),n.estado!=="ok"&&e.push(["Alternativa que cumple",Me(jh(n.alternativa))]),e}function Ev(n){let t=Kf(Lt),{D:e,Dmax:i}=kl(t),s=i<=n.rollo.D;B("ventanaFila").classList.toggle("off",!ni.on),B("ventanaCierreTxt").textContent=`${Math.round(ni.cierre*100)} %`,B("rolloInfo").className="obra-info"+(s?"":" ko"),B("rolloInfo").textContent=`${me.sistema} \xB7 eje \xD8 ${me.eje} \xB7 alto ${Et(t.alto)} mm${us(Lt.alto)?"":" (sin alto del hueco: valor de simulaci\xF3n)"}: rollo subido \xD8 \u2248 ${Et(i)} mm en c\xE1mara \xD8 ${Et(n.rollo.D,1)} mm${s?" \xB7 cabe":" \xB7 NO CABE"} (ahora \xD8 \u2248 ${Et(e)} mm).`;let r=Xl(Lt,n),a;if(!r)a=`<p class="note">Indica el alto del hueco (${Et(vi.alto[0])} a ${Et(vi.alto[1])} mm) para comprobar el rollo${me.on?" y el viento":""} de esta l\xEDnea.</p>`;else{let o=r.viento,c=sp[r.estado],l={ok:"Cumple",panos:`Necesita ${o&&o.panos} pa\xF1os`,consultar:"Consultar al fabricante","no-cabe":"El rollo no cabe en la c\xE1mara"}[r.estado];a=`<div class="per-res ${c}"><b>${l}</b> <small>\xB7 l\xEDnea en edici\xF3n, hueco ${Et(r.ancho)} \xD7 ${Et(r.alto)} mm</small>
      <ul><li>Rollo subido: \xD8 \u2248 ${Et(r.D)} mm (${Me(r.sistema)}, eje \xD8 ${r.eje}) en c\xE1mara \xD8 ${Et(r.camara,1)} mm \xB7 ${r.cabe?"cabe":"<b>no cabe</b>"}</li>
      ${o?`<li>Viento: p \u2248 ${Et(Math.round(o.pa))} Pa (vb ${o.vb} m/s \xB7 c<sub>e</sub> ${Et(o.ce,2)} \xB7 C<sub>p</sub> ${Et(qe.CP_PERSIANA,2)} \xB7 z ${Et(o.altura,1)} m) \u2192 ${rp(o)}</li>`:""}
      ${r.estado!=="ok"?`<li>Alternativa: ${Me(jh(r.alternativa))}</li>`:""}</ul></div>`}B("persianaRes").innerHTML=a,B("vientoNota").textContent=me.on?"Zona seg\xFAn el mapa de la Figura D.1 del CTE (por ejemplo, Bilbao, A Coru\xF1a y Barcelona: C; Zaragoza, Murcia y Vigo: B; Madrid, Sevilla y Val\xE8ncia: A). Ancho m\xE1ximo por pa\xF1o seg\xFAn las tablas del sistema.":"Sin el viento solo se comprueba que el rollo cabe en la c\xE1mara."}function Av(){let n=me;return`<p class="note"><b>Persiana:</b> ${Me(n.sistema)}, eje \xD8 ${n.eje} mm; rollo \xD8 = \u221A(eje\xB2 + k \xB7 alto). ${n.on?`<b>Viento</b> (orientativo, no cambia el precio): zona ${n.zona} (vb ${qe.VB_ZONA[n.zona]} m/s), entorno ${n.entorno}, altura del hueco m\xE1s alto ${Et(n.altura,1)} m, C<sub>p</sub> ${Et(qe.CP_PERSIANA,2)}; clase seg\xFAn UNE-EN 13659 y ancho m\xE1ximo por pa\xF1o seg\xFAn las tablas del sistema. El fabricante de la persiana debe confirmar el sistema.`:"Resistencia al viento no comprobada."}</p>`}document.addEventListener("click",n=>{let t=n.target.closest("#lnkViento");if(!t)return;let i=(ue.length?ue.map((r,a)=>({c:r.cfg,ref:r.cfg.referencia||`L\xEDnea ${a+1}`})):[{c:Lt,ref:Lt.referencia||"Hueco"}]).filter(r=>us(r.c.alto)&&r.c.ancho>0).map(r=>({ref:r.ref,planta:+(me.altura/qe.ALTURA_PLANTA).toFixed(3),ancho:r.c.ancho,alto:r.c.alto})),s={zona:me.on?me.zona:null,aspereza:me.entorno,altura:me.altura,sistema:me.sistema,eje:me.eje,huecos:i};t.href=`${yv}#presupuestador=${encodeURIComponent(JSON.stringify(s))}`});B("vientoOn").addEventListener("change",Yh);var Wh=(n=Lt)=>{let t=Un(te,n.material).densidad,e=hn(n);return{...te.acustica||{},...Si.densidad?{densidadLamina:Si.densidad}:{},...t>0?{densidadEPS:t}:{},...e?{masaPlaca:e.masa}:{},...gn.densidad>0?{densidadRecrecido:gn.densidad}:{}}},Js=n=>Et(Math.round(n));function Tv(n){let t=Ea(n,Lt,Wh()),e;if(!t.fiable)e=`<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">no estimable</div></div>
    <p class="note">La pared interior sola pesa \u2248 ${Et(t.mInf,1)} kg/m\xB2: por debajo de ${Et(5)} kg/m\xB2 la ley de masa no es aplicable. Marca la placa de yeso o a\xF1ade la l\xE1mina ac\xFAstica para obtener una referencia.</p>`;else{let i="";if(!t.lamina){let s=Ei({...Lt,lamina:5}),r=Ea(s,Lt,Wh());i=` \xB7 con l\xE1mina ac\xFAstica de 5 mm \u2248 ${Js(r.Dne)} dB`}e=`<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">\u2248 ${Js(t.Dne)} <small>dB</small></div><div class="kpi-s">solo referencia</div></div>
    <p class="note">Pared interior: R<sub>A</sub> \u2248 ${Js(t.RA)} dBA (franja inferior ${Et(t.mInf,1)} kg/m\xB2 \u2192 ${Js(t.rInf)} dBA; franja superior sin l\xE1mina ${Et(t.mSup,1)} kg/m\xB2 \u2192 ${Js(t.rSup)} dBA) \xB7 cara interior ${Et(t.S,2)} m\xB2${i}.</p>`}return B("acustica").innerHTML=e+`<div class="warn aviso-ac"><b>Solo como referencia.</b> ${Me(mu)}${t.pyl?"":" Sin la placa de yeso el valor es todav\xEDa menos fiable."}</div>`,t}function wv(n,t){let e=t.medidas,i=Lt,s=Un(te,i.material),r=[["Tipo",n.catalogo?"Cat\xE1logo":"Personalizada \xB7 requiere revisi\xF3n t\xE9cnica"],["Dimensiones (P \xD7 H \xD7 L)",`${Et(n.P,1)} \xD7 ${Et(n.H,1)} \xD7 ${Et(e.longitud)} mm`],["Recrecidos",ps(i)?`${Me(gn.nombre)} \u03BB ${Et(gn.lambda,3)}: ${qh(i)} mm \xB7 ${Et(e.volRecrecido,4)} m\xB3 \xB7 secci\xF3n total ${Et(n.envolvente.ancho,1)} \xD7 ${Et(n.envolvente.alto,1)} mm`:"sin recrecidos"],["Hueco / apoyos",`${i.ancho} mm \xB7 izq. ${i.apoyoIzq} mm \xB7 der. ${i.apoyoDer} mm`],["Pared interior (m\xEDnimo frente al rollo)",`${Et(n.L,1)} mm`],["Pared exterior (m\xEDnimo frente al rollo)","15 mm"],["\xD8 c\xE1mara del rollo",`${Et(n.rollo.D,1)} mm`],["Abertura inferior entre paredes",`${Et(n.b-n.a,1)} mm`],["Material",`${s.nombre} \xB7 \u03BB ${Et(s.lambda,3)} W/(m\xB7K)`],["Testeros",`2 \xD7 OSB ${i.testero} mm`],["Volumen de EPS",`${Et(e.volEPS,4)} m\xB3`],["L\xE1mina ac\xFAstica (cara del rollo, pared interior)",i.lamina?`${Me(Si.nombre)} ${i.lamina} mm \xB7 ${Et(e.m2Lamina,3)} m\xB2 \xB7 \u03BB ${Et(Si.lambda,3)}`:"sin l\xE1mina"],["Atenuaci\xF3n ac\xFAstica (referencia, no ensayada)",(()=>{let a=Ea(n,i,Wh(i));return a.fiable?`D<sub>n,e,A</sub> \u2248 ${Js(a.Dne)} dB (estimaci\xF3n por ley de masa)`:"no estimable sin placa de yeso ni l\xE1mina"})()],...bv(Xl(i,n),i),["Cara interior",hn(i)?`placa de yeso ${hn(i).texto} \xB7 ${Et(hn(i).masa,1)} kg/m\xB2 \xB7 \u03BB ${Et(hn(i).lambda,2)} (obra; solo para el c\xE1lculo, no se suministra)`:"sin placa"]];B("datos").innerHTML=r.map(([a,o])=>`<tr><th>${a}</th><td>${o}</td></tr>`).join("")}function ap(n,t){let e=Un(te,n.material);return`${n.personalizada?'<span class="badge">Personalizada</span> ':""}P ${Et(n.P,1)} \xB7 H ${Et(n.H,1)} \xB7 pared int. ${Et(n.L,1)} mm<br>
    <small>L ${Et(n.ancho+n.apoyoIzq+n.apoyoDer)} mm (hueco ${n.ancho}${us(n.alto)?` \xD7 ${n.alto}`:""} + ${n.apoyoIzq}/${n.apoyoDer}) \xB7 ${Me(e.nombre)} \xB7 testeros ${n.testero} mm${ps(n)?` \xB7 recrecidos ${qh(n)} mm`:""}${n.lamina?` \xB7 l\xE1mina ac\xFAstica ${n.lamina} mm`:""}${hn(n)?` \xB7 PYL ${hn(n).texto} (c\xE1lculo)`:""}</small>${t===void 0?"":Mv(t)}`}function op(n){try{let t=Ei(n.cfg);return{sec:t,pre:Ta(t,n.cfg,te),err:sc(n.cfg,te.limites),per:Xl(n.cfg,t)}}catch(t){return{err:[t.message]}}}function Xn(){if(B("nLineas").textContent=ue.length?`${ue.length} l\xEDnea${ue.length>1?"s":""}`:"",["btnTermTodas","btnDxfTodas","btnIfcTodas","btnAislanthermTodas","btnImprimir","btnExportar","btnVaciar"].forEach(i=>{B(i).disabled=!ue.length}),!ue.length){B("lineas").innerHTML='<p class="note">Todav\xEDa no hay l\xEDneas. Configura un caj\xF3n y pulsa \xABA\xF1adir al presupuesto\xBB. Puedes a\xF1adir tantas como ventanas tenga la obra.</p>';return}let n=[],t='<div class="tabla-scroll"><table class="t lineas"><tr><th>#</th><th>Referencia</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th><th></th></tr>';ue.forEach((i,s)=>{let{pre:r,err:a,per:o}=op(i);r&&!a.length&&n.push(r.base);let c=i.termico&&ds(i.cfg)===i.termico.clave?i.termico:tr(i.cfg)||null,l=c?`<span class="${c.cumpleFRsi?"":"ko"}">U ${Dn(c.U,3)}<br>f<sub>Rsi</sub> ${Dn(c.fRsi,3)}</span>`:`<button class="btn btn-out btn-xs" data-acc="term" data-i="${s}" type="button">Calcular</button>`;t+=`<tr class="${Tn===s?"editando":""}"><td>${s+1}</td><td>${Me(i.cfg.referencia)||"\u2014"}</td><td>${ap(i.cfg,o)}${a.length?`<div class="ko">${Me(a.join(" \xB7 "))}</div>`:""}</td>
      <td class="term">${l}</td><td class="r">${i.cfg.cantidad}</td><td class="r">${r?Ln(r.unidad):"\u2014"}</td><td class="r"><b>${r?Ln(r.base):"\u2014"}</b></td>
      <td class="acc"><button class="btn btn-out btn-xs" data-acc="editar" data-i="${s}" type="button">Editar</button><button class="btn btn-out btn-xs" data-acc="dup" data-i="${s}" type="button">Duplicar</button><button class="btn btn-out btn-xs" data-acc="dxf" data-i="${s}" type="button">DXF</button><button class="btn btn-out btn-xs" data-acc="ifc" data-i="${s}" type="button">BIM</button><button class="btn btn-out btn-xs" data-acc="informe" data-i="${s}" type="button">Informe</button><button class="btn btn-out btn-xs del" data-acc="borrar" data-i="${s}" type="button" aria-label="Eliminar l\xEDnea ${s+1}">\u2715</button></td></tr>`});let e=ic(n,te);t+=`<tr class="subt"><td colspan="6">Base imponible</td><td class="r">${Ln(e.base)}</td><td></td></tr>
        <tr class="subt"><td colspan="6">IVA ${Et(te.iva*100)} %</td><td class="r">${Ln(e.iva)}</td><td></td></tr>
        <tr class="total"><td colspan="6">TOTAL</td><td class="r">${Ln(e.total)}</td><td></td></tr></table></div>`,B("lineas").innerHTML=t}function Rv(){if(!De)return;let n=tr(De.cfg),t={cfg:{...De.cfg},termico:n?{...n,clave:ds(De.cfg)}:null};Tn!==null?(ue[Tn]={...ue[Tn],...t},Ye(`L\xEDnea ${Tn+1} actualizada`),er()):(ue.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),...t}),Ye(`L\xEDnea ${ue.length} a\xF1adida al presupuesto`),B("referencia").value=""),Ks(),Xn(),en()}function Cv(n){Tn=n,Lt={...Qs(),...ue[n].cfg},ql(),B("modoEdicion").hidden=!1,B("modoEdicion").innerHTML=`Editando la <b>l\xEDnea ${n+1}</b>${ue[n].cfg.referencia?" \xB7 "+Me(ue[n].cfg.referencia):""}`,B("btnAnadir").textContent=`Guardar cambios en la l\xEDnea ${n+1}`,B("btnCancelar").hidden=!1,en({reencuadrar:!0}),Xn(),window.scrollTo({top:0,behavior:"smooth"})}function er(){Tn=null,B("modoEdicion").hidden=!0,B("btnAnadir").textContent="A\xF1adir al presupuesto",B("btnCancelar").hidden=!0,Xn()}B("lineas").addEventListener("click",async n=>{let t=n.target.closest("button[data-acc]");if(!t)return;let e=Number(t.dataset.i),i=ue[e];if(t.dataset.acc==="editar")Cv(e);else if(t.dataset.acc==="dup")ue.splice(e+1,0,{...JSON.parse(JSON.stringify(i)),id:Date.now().toString(36)}),Ks(),Xn(),Ye(`L\xEDnea ${e+1} duplicada`);else if(t.dataset.acc==="borrar"){if(!confirm(`\xBFEliminar la l\xEDnea ${e+1}${i.cfg.referencia?" ("+i.cfg.referencia+")":""}?`))return;ue.splice(e,1),Tn===e?er():Tn!==null&&Tn>e&&Tn--,Ks(),Xn()}else if(t.dataset.acc==="dxf")Zh([{cfg:i.cfg,titulo:`L\xEDnea ${e+1}`}]);else if(t.dataset.acc==="ifc")Jh([{cfg:i.cfg,titulo:`L\xEDnea ${e+1}`}]);else if(t.dataset.acc==="term"){t.disabled=!0,t.textContent="\u2026";try{await ha(i.cfg)}catch(s){Ye("Error: "+s.message)}Xn(),ca()}else t.dataset.acc==="informe"&&dp(i.cfg,`L\xEDnea ${e+1}`)});async function Iv(){let n=B("btnTermTodas");n.disabled=!0;try{for(let t=0;t<ue.length;t++)if(!tr(ue[t].cfg)){n.textContent=`Calculando ${t+1}/${ue.length}\u2026`;try{await ha(ue[t].cfg)}catch(e){Ye(`L\xEDnea ${t+1}: ${e.message}`)}}}finally{n.textContent="Calcular t\xE9rmica de todas",n.disabled=!1,Xn(),ca()}}function ua(n,t,e){let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([t],{type:e})),i.download=n,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1e3)}var Wl=n=>(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w-]+/g,"_").slice(0,30);function Zh(n){let t=n.map(({cfg:s,titulo:r})=>({sec:Ei(s),cfg:{...s,fecha:Xf(),catalogoPlacas:Vi},titulo:r})),e,i;if(t.length===1){let{sec:s,cfg:r,titulo:a}=t[0];i=t[0].titulo?tc(t):uu(s,r),e=`cajon_tunel_P${s.P}_L${s.L}_H${s.H}${ps(r)?`_R${r.recSup||0}-${r.recInt||0}-${r.recExt||0}`:""}_${r.ancho+r.apoyoIzq+r.apoyoDer}mm${r.referencia?"_"+Wl(r.referencia):""}${a?"_"+Wl(a):""}.dxf`}else i=tc(t),e=`presupuesto_cajon_tunel_${t.length}_lineas.dxf`;ua(e,hu(i),"application/dxf"),Ye(`DXF descargado: ${e}`)}function Jh(n){let t=n.map(({cfg:a,titulo:o})=>{let c=Ei(a),l=Un(te,a.material);return{sec:c,cfg:a,pre:Ta(c,a,te),termico:tr(a),titulo:o,matEPS:{nombre:l.nombre,lambda:l.lambda,densidad:l.densidad},matRec:{nombre:gn.nombre,lambda:gn.lambda,densidad:gn.densidad},lamina:Si,placa:hn(a),persiana:Xl(a,c),cp:qe.CP_PERSIANA}}),e=t.filter(a=>!a.termico).length,i=t[0].cfg,s=t[0].sec,r=t.length===1?`cajon_tunel_P${s.P}_L${s.L}_H${s.H}_${i.ancho+i.apoyoIzq+i.apoyoDer}mm${i.referencia?"_"+Wl(i.referencia):""}${t[0].titulo?"_"+Wl(t[0].titulo):""}.ifc`:`presupuesto_cajon_tunel_${t.length}_lineas.ifc`;ua(r,fu(t,{nombreArchivo:r,condiciones:Ue,nucleo:Hl}),"application/x-step"),Ye(`BIM descargado: ${r}${e?` \xB7 ${e===1&&t.length===1?"sin":e+" sin"} resultados t\xE9rmicos (calcula antes para incluirlos)`:""}`)}function lp(n){return Hf(n.map(({cfg:t,titulo:e})=>({nombre:`${e?e+" \xB7 ":""}${t.referencia?t.referencia+" \xB7 ":""}P${t.P} L${t.L} H${t.H}${ps(t)?` \xB7 rec. ${t.recSup||0}/${t.recInt||0}/${t.recExt||0}`:""}`,modelo:ep(t),ti:Ue.ti,te:Ue.te})))}function cp(n){let t=JSON.stringify(lp(n));try{localStorage.setItem(cv,t)}catch{ua("Aislantherm_v2_cajon.json",t,"application/json"),Ye("No se pudo pasar directamente: abre el .json descargado en Aislantherm v2");return}window.open(hv,"_blank")}function hp(n,t){B("impresion").className="impresion "+t,B("impresion").innerHTML=n,setTimeout(()=>window.print(),60)}var up=n=>`<div class="f-cab"><span class="logo">AISLAN<b>TECH</b></span><div><b>${n}</b><br>${Xf()}</div></div>`;async function dp(n,t=""){Ye("Preparando el informe t\xE9rmico\u2026");let e;try{e=await ha(n)}catch(h){Ye("Error en el c\xE1lculo: "+h.message);return}let i=e.resumen,s=Ei(n),r=Un(te,n.material),a=document.createElement("canvas");a.width=1100,a.height=900,$h(a,e.r,e.modelo,Ue);let o=e.r,c=Object.values(e.modelo.materiales),l=`${up("Informe t\xE9rmico \xB7 caj\xF3n t\xFAnel a medida")}
  <h3>${Me(t)}${n.referencia?" \xB7 "+Me(n.referencia):""}</h3>
  <p>${s.catalogo?"Secci\xF3n de cat\xE1logo":"<b>Secci\xF3n personalizada (pendiente de revisi\xF3n t\xE9cnica)</b>"}: profundidad ${Et(s.P,1)} mm, altura ${Et(s.H,1)} mm, pared interior ${Et(s.L,1)} mm, \xD8 c\xE1mara del rollo ${Et(s.rollo.D,1)} mm. Longitud ${Et(n.ancho+n.apoyoIzq+n.apoyoDer)} mm.${ps(n)?` Recrecidos de ${Me(gn.nombre)} (\u03BB ${Et(gn.lambda,3)}): ${qh(n)} mm; secci\xF3n total ${Et(s.envolvente.ancho,1)} \xD7 ${Et(s.envolvente.alto,1)} mm.`:""}</p>
  <div class="kpis imp">${np(i)}<div class="kpi"><div class="kpi-l">L<sup>2D</sup></div><div class="kpi-v">${Dn(i.L2D,4)} <small>W/(m\xB7K)</small></div></div></div>
  <div class="f-g"><img src="${a.toDataURL("image/png")}" alt="Campo de temperaturas"><div>${wa(s,n,Vi)}</div></div>
  <h3>Materiales</h3>
  <table class="t">${c.map(h=>`<tr><th>${Me(h.nombre)}</th><td>${h.kind==="solid"?"\u03BB = "+Et(h.k,3)+" W/(m\xB7K)":h.kind==="cav_vent"?"ambiente exterior, Rs = 0,13 m\xB2K/W":h.kind==="cav_slight"?"2 \xB7 \u03BBeq (ISO 10077-2)":"\u03BBeq seg\xFAn ISO 10077-2 (cavidad no ventilada)"}</td></tr>`).join("")}</table>
  <h3>Condiciones y m\xE9todo</h3>
  <table class="t">
    <tr><th>Temperaturas</th><td>\u03B8i = ${Ue.ti} \xB0C \xB7 \u03B8e = ${Ue.te} \xB0C</td></tr>
    <tr><th>U (ISO 10077-2)</th><td>Rsi = 0,13 \xB7 Rse = 0,04 m\xB2K/W \xB7 U = L2D / altura de la cara interior (${Et(s.envolvente.alto,1)} mm)</td></tr>
    <tr><th>fRsi (ISO 13788)</th><td>Rsi = 0,25 m\xB2K/W \xB7 criterio fRsi \u2265 ${Et(Ue.fRsiMin,2)}</td></tr>
    <tr><th>Contornos</th><td>Cara interior: ${hn(n)?`placa de yeso ${Me(hn(n).texto)}, \u03BB ${Et(hn(n).lambda,2)}`:"EPS sin placa"} (Rsi) \xB7 cara exterior (Rse) \xB7 base y coronaci\xF3n adiab\xE1ticas (caj\xF3n aislado)</td></tr>
    <tr><th>C\xE1lculo</th><td>Diferencias finitas 2D, gradiente conjugado \xB7 resoluci\xF3n ${i.res||Ue.resolucion} \xB7 convergencia ${i.convergido?"OK":"NO"} (balance U ${o.conv.U.balance.toExponential(1)}) \xB7 independencia de malla \u0394L2D ${i.malla!==null?Dn(i.malla*100,2)+" %":"\u2014"} (criterio &lt; 1 %)</td></tr>
    <tr><th>Software</th><td>N\xFAcleo Aislantherm ${Me(Hl)}. Bater\xEDa de verificaci\xF3n con soluciones exactas (muro multicapa, Laplace 2D, \u03BBeq de cavidades, regiones anidadas): 9/9 casos OK.</td></tr>
  </table>
  <p class="note"><b>Alcance.</b> C\xE1lculo del caj\xF3n aislado, con base y coronaci\xF3n adiab\xE1ticas. No incluye el puente t\xE9rmico de su instalaci\xF3n en obra (muro, dintel, carpinter\xEDa, gu\xEDa). Para \u03A8 y el fRsi en obra hay que modelar el encuentro completo en Aislantherm v2. Los \u03BB son ${te.ejemplo?"orientativos":"los de la tarifa"}: para documentaci\xF3n oficial usa el \u03BBD declarado (DoP) del material.${s.catalogo?"":" La geometr\xEDa personalizada se genera con las reglas del modelo CAD de cat\xE1logo y debe revisarse antes de fabricar."}</p>`;hp(l,"informe")}function Pv(){let n=[],t="";ue.forEach((i,s)=>{let{sec:r,pre:a,per:o}=op(i);if(!a)return;n.push(a.base);let c=tr(i.cfg);t+=`<tr><td>${s+1}</td><td class="mini">${wa(r,i.cfg,Vi)}</td><td><b>${Me(i.cfg.referencia)||"\u2014"}</b><br>${ap(i.cfg,o)}</td>
      <td>${c?`U ${Dn(c.U,3)}<br>fRsi ${Dn(c.fRsi,3)}`:"\u2014"}</td><td class="r">${i.cfg.cantidad}</td><td class="r">${Ln(a.unidad)}</td><td class="r">${Ln(a.base)}</td></tr>`});let e=ic(n,te);hp(`${up("Presupuesto \xB7 caj\xF3n t\xFAnel a medida")}
    <table class="t lineas"><tr><th>#</th><th>Secci\xF3n</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th></tr>${t}
    <tr class="subt"><td colspan="6">Base imponible</td><td class="r">${Ln(e.base)}</td></tr><tr class="subt"><td colspan="6">IVA ${Et(te.iva*100)} %</td><td class="r">${Ln(e.iva)}</td></tr>
    <tr class="total"><td colspan="6">TOTAL</td><td class="r">${Ln(e.total)}</td></tr></table>
    <p class="note">${te.ejemplo?"<b>TARIFA DE EJEMPLO, sin validez comercial.</b> ":""}Precio orientativo sujeto a revisi\xF3n t\xE9cnica. U y fRsi: caj\xF3n aislado, c\xE1lculo Aislantherm v2 (Rsi 0,13 / 0,25; \u03B8i ${Ue.ti} \xB0C, \u03B8e ${Ue.te} \xB0C). Las l\xEDneas personalizadas requieren revisi\xF3n t\xE9cnica antes de fabricar.</p>${Av()}`,"presupuesto")}function Lv(){ua(`presupuesto_cajon_tunel_${new Date().toISOString().slice(0,10)}.json`,JSON.stringify({formato:"aislantech-presupuesto-cajon",version:2,fecha:new Date().toISOString(),persiana:me,lineas:ue},null,1),"application/json")}function Dv(n){let t=new FileReader;t.onload=()=>{try{let e=JSON.parse(t.result);if(e.formato!=="aislantech-presupuesto-cajon"||!Array.isArray(e.lineas))throw new Error("no es un presupuesto de caj\xF3n t\xFAnel");let i=e.lineas.filter(s=>s&&s.cfg).map(s=>({id:s.id||Date.now().toString(36),cfg:{...Qs(),...s.cfg},termico:s.termico||null}));if(ue.length&&!confirm(`\xBFSustituir las ${ue.length} l\xEDneas actuales por las ${i.length} del archivo?`))return;ue=i,e.persiana&&(me=$l(e.persiana),Jf(),ip()),er(),Ks(),en(),Ye(`${i.length} l\xEDneas cargadas${e.persiana?" (con su persiana y viento)":""}`)}catch(e){Ye("Archivo no v\xE1lido: "+e.message)}},t.readAsText(n)}function Ye(n){let t=B("toast");t.textContent=n,t.classList.add("on"),clearTimeout(Ye._t),Ye._t=setTimeout(()=>t.classList.remove("on"),2800)}B("form").addEventListener("input",n=>{n.target.name!=="tipoSec"&&en()});B("form").addEventListener("change",n=>{n.target.name==="tipoSec"&&(n.target.value==="per"&&(B("Pp").value=Lt.P,B("Lp").value=Lt.L,B("Hp").value=Lt.H||230),Qf()),en()});B("form").addEventListener("submit",n=>n.preventDefault());B("btnAnadir").addEventListener("click",Rv);B("btnCancelar").addEventListener("click",()=>{er(),Lt=Qs(),ql(),en({reencuadrar:!0})});B("btnDxf").addEventListener("click",()=>De&&Zh([{cfg:De.cfg}]));B("btnIfc").addEventListener("click",()=>De&&Jh([{cfg:De.cfg}]));B("btnIfcTodas").addEventListener("click",()=>Jh(ue.map((n,t)=>({cfg:n.cfg,titulo:`L\xEDnea ${t+1}`}))));B("btnTermico").addEventListener("click",xv);B("btnInforme").addEventListener("click",()=>De&&dp(De.cfg,Tn!==null?`L\xEDnea ${Tn+1}`:"Configuraci\xF3n en edici\xF3n"));B("btnAislantherm").addEventListener("click",()=>De&&cp([{cfg:De.cfg}]));B("btnProyecto").addEventListener("click",()=>De&&ua("Aislantherm_v2_cajon.json",JSON.stringify(lp([{cfg:De.cfg}])),"application/json"));B("btnTermTodas").addEventListener("click",Iv);B("btnDxfTodas").addEventListener("click",()=>Zh(ue.map((n,t)=>({cfg:n.cfg,titulo:`L\xEDnea ${t+1}`}))));B("btnAislanthermTodas").addEventListener("click",()=>cp(ue.map((n,t)=>({cfg:n.cfg,titulo:`L\xEDnea ${t+1}`}))));B("btnImprimir").addEventListener("click",Pv);B("btnExportar").addEventListener("click",Lv);B("fichImportar").addEventListener("change",n=>{n.target.files[0]&&Dv(n.target.files[0]),n.target.value=""});B("btnVaciar").addEventListener("click",()=>{confirm("\xBFVaciar el presupuesto? Se eliminan todas las l\xEDneas.")&&(ue=[],er(),Ks(),Xn())});B("muro").addEventListener("change",()=>en());B("corte").addEventListener("change",()=>{B("posCorte").disabled=!B("corte").checked,en(),B("corte").checked?fs.encuadrarCorte():fs.encuadrar()});B("posCorte").addEventListener("input",()=>en());B("btnEncuadrar").addEventListener("click",()=>B("corte").checked?fs.encuadrarCorte():fs.encuadrar());B("btnReiniciar").addEventListener("click",()=>{er(),Lt=Qs(),ql(),en({reencuadrar:!0})});B("btnEnlace").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.href),Ye("Enlace copiado: abre esta misma configuraci\xF3n")}catch{Ye("No se pudo copiar; copia la direcci\xF3n de la barra del navegador")}});var Nv={obraMuro:["muro",100,1e3],obraHolgura:["holgura",0,300],obraCanto:["canto",100,600]};for(let[n,[t,e,i]]of Object.entries(Nv))B(n).value=la[t],B(n).addEventListener("input",()=>{let s=Number(B(n).value);if(!(!Number.isFinite(s)||s<e||s>i)){la[t]=s;try{localStorage.setItem(Yf,JSON.stringify(la))}catch{}en()}});B("ventana").checked=ni.on;B("ventanaCierre").value=Math.round(ni.cierre*100);function fp(){ni.on=B("ventana").checked,ni.cierre=Number(B("ventanaCierre").value)/100,fv(),en()}B("ventanaCierre").addEventListener("input",fp);B("ventana").addEventListener("change",()=>{fp(),B("corte").checked||fs.encuadrar()});function pp(){B("pylOpciones").classList.toggle("off",!B("pyl").checked);for(let n of["pylCapas","pylEspesor","pylTipo"])B(n).disabled=!B("pyl").checked}B("pyl").addEventListener("change",pp);var mp=()=>B("obraFila").classList.toggle("off",!B("muro").checked);B("muro").addEventListener("change",mp);async function Ov(){if(!te.servidorPrecios)return;let n=new AbortController,t=setTimeout(()=>n.abort(),4e3);try{let e=await fetch(te.servidorPrecios,{cache:"no-store",signal:n.signal});if(!e.ok)throw new Error("HTTP "+e.status);let i=await e.json();if(i.origen!=="panel")return;let s=o=>typeof o=="number"&&Number.isFinite(o)?o:void 0,r={eps_g:s(i.eps_g_m3),eps:s(i.eps_m3)};for(let o of te.materiales||[])r[o.id]!==void 0&&(o.precio_m3=r[o.id]);for(let o of["osbInserto_ml","perfilT_ml","angulo_ml","manoObra_ml","fijoUnidad","recrecido_ml","coeficienteVenta","recargoPersonalizada"])s(i[o])!==void 0&&(te[o]=i[o]);te.testero_m2={...te.testero_m2,...s(i.testero15_m2)!==void 0?{15:i.testero15_m2}:{},...s(i.testero9_m2)!==void 0?{9:i.testero9_m2}:{}};let a={};for(let o of ya)s(i[`lamina${o}_m2`])!==void 0&&(a[o]=i[`lamina${o}_m2`]);Si.precio_m2={...Si.precio_m2,...a},te.ejemplo=!1,te.origenPrecios="Tarifa vigente"+(i.actualizado?` (actualizada el ${new Date(i.actualizado).toLocaleDateString("es-ES")}).`:".")}catch(e){console.warn("Precios del servidor no disponibles; se usa config/tarifas.js:",e.message)}finally{clearTimeout(t)}}lv&&document.body.classList.add("interno");B("muro").checked=te.porDefecto.muro!==!1;mp();var Uv=(async()=>{await Ov(),B("avisoTarifa").hidden=!te.ejemplo,B("origenPrecios").textContent=te.origenPrecios||"",ql(),ip(),en({reencuadrar:!0}),Xn()})();window.PRESUPUESTADOR={estado:()=>De,lineas:()=>ue,persiana:()=>me,actualizar:en,termica:ha,cache:Wn,listo:Uv,tarifa:te};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
