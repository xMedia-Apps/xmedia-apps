(()=>{var l=(r,e)=>r;var E=r=>({schaum:0,perlen:0,trueb:0,...r}),q={gefaess:[{id:"cylinder",name:l("Wasserglas","Tumbler"),info:l("Fast gerade, gut zum Üben","Almost straight, good for practice"),preis:0},{id:"coffee_mug",name:l("Glastasse","Glass cup"),info:l("Breit und flach","Wide and shallow"),preis:800},{id:"beer_mug",name:l("Bierkrug","Beer mug"),info:l("Dickes Glas, viel Inhalt","Thick glass, plenty of room"),preis:1200},{id:"martini",name:l("Martiniglas","Martini glass"),info:l("Unten eng, oben weit","Narrow below, wide on top"),preis:1800},{id:"wine_glass",name:l("Weinglas","Wine glass"),info:l("Der Bauch täuscht","The curve fools your eye"),preis:2500},{id:"test_tube",name:l("Messzylinder","Lab cylinder"),info:l("Schmal und sehr hoch","Slim and very tall"),preis:3e3},{id:"erlenmeyer",name:l("Laborkolben","Lab flask"),info:l("Wird oben immer schneller","Speeds up toward the top"),preis:4500,ab:3},{id:"kugel",name:l("Goldfischglas","Fishbowl"),info:l("Rund wie eine Kugel","Round as a ball"),preis:6e3,ab:5},{id:"teapot",name:l("Karaffe","Carafe"),info:l("Großer Bauch, enger Hals","Big belly, tight neck"),preis:8e3,ab:7},{id:"sanduhr",name:l("Sanduhr","Hourglass"),info:l("Mitte eng, das schwerste Glas","Pinched middle, the hardest one"),preis:12e3,ab:10}],saft:[E({id:"water",name:l("Wasser","Water"),info:l("Schnell und klar","Fast and clear"),preis:0,sig:[1.25,.27,.06],farbe:[.25,.7,1],tempo:.3,nachlauf:.03,zaeh:.05,perlen:.12,hex:"#1E9BE9"}),E({id:"cola",name:"Cola",info:l("Schaum verdeckt den Stand","Foam hides the level"),preis:0,sig:[2.3,5.4,8.5],farbe:[.1,.025,.008],schaumfarbe:[.8,.54,.32],tempo:.29,nachlauf:.03,zaeh:.1,schaum:1,perlen:.6,hex:"#6B2A12"}),E({id:"orange",name:l("Orangensaft","Orange juice"),info:l("Fließt gleichmäßig","Pours evenly"),preis:900,sig:[.05,1.1,5],farbe:[1,.4,.01],trueb:2.6,tempo:.28,nachlauf:.035,zaeh:.18,schaum:.15,schaumfarbe:[1,.72,.28],hex:"#FF9412"}),E({id:"matcha",name:"Matcha",info:l("Feiner Schaum obenauf","Fine foam on top"),preis:1400,sig:[1.4,.4,3],farbe:[.28,.5,.09],schaumfarbe:[.6,.76,.33],trueb:6,tempo:.27,nachlauf:.035,zaeh:.25,schaum:.5,hex:"#7BA83B"}),E({id:"milk",name:l("Milch","Milk"),info:l("Weiß bis zum Grund","White to the bottom"),preis:1600,sig:[.1,.1,.15],farbe:[.93,.91,.86],trueb:14,tempo:.28,nachlauf:.035,zaeh:.18,schaum:.2,schaumfarbe:[.97,.96,.92],hex:"#9FB2C4"}),E({id:"lagune",name:l("Blaue Lagune","Blue lagoon"),info:l("Prickelt bis oben","Fizzes to the top"),preis:2400,sig:[4.6,.75,.06],farbe:[0,.35,1],tempo:.31,nachlauf:.03,zaeh:.06,perlen:.9,hex:"#0B7CF2"}),E({id:"honey",name:l("Honig","Honey"),info:l("Langsam, läuft lange nach","Slow, keeps dripping"),preis:3200,sig:[.12,.95,5.5],farbe:[.95,.42,.02],trueb:.5,tempo:.18,nachlauf:.14,zaeh:.85,hex:"#E89A0C"}),E({id:"neon",name:l("Leuchtsaft","Glow juice"),info:l("Leuchtet im Dunkeln","Glows in the dark"),preis:5e3,ab:4,sig:[2.4,.1,2.6],farbe:[.12,1,.16],trueb:.6,leuchten:.75,tempo:.33,nachlauf:.03,zaeh:.1,perlen:.5,hex:"#25C93B"}),E({id:"lava",name:"Lava",info:l("Zäh und unberechenbar","Thick and hard to judge"),preis:7e3,ab:6,sig:[1,5,9],farbe:[1,.24,.02],trueb:14,leuchten:.9,lava:!0,tempo:.21,nachlauf:.1,zaeh:.65,hex:"#F0480F"}),E({id:"galaxie",name:l("Galaxie","Galaxy"),info:l("Voller Sternenstaub","Full of stardust"),preis:11e3,ab:9,sig:[1.7,4,.7],farbe:[.3,.06,.72],trueb:.8,leuchten:.22,glitzer:1.3,tempo:.35,nachlauf:.03,zaeh:.08,hex:"#7B3FE4"})],hahn:[{id:"vintage_brass",name:l("Messinghahn","Brass tap"),preis:0},{id:"modern_sensor",name:l("Chrom mit Licht","Chrome with light"),preis:0},{id:"fire_hose",name:l("Feuerwehrschlauch","Fire hose"),preis:2200},{id:"cloud",name:l("Regenwolke","Rain cloud"),preis:3500},{id:"gold",name:l("Goldhahn","Gold tap"),preis:9e3,ab:8},{id:"zapfhahn",name:l("Zapfhahn","Bar tap"),preis:4e3,ab:3}],raum:[{id:"kueche",name:l("Sonnenküche","Sunny kitchen"),preis:0,hell:!0,schluessel:[1,.94,.82],himmel:[.6,.74,.8],grund:[.36,.26,.16]},{id:"strand",name:l("Strandbar","Beach bar"),preis:2e3,hell:!0,schluessel:[1,.96,.88],himmel:[.68,.84,.95],grund:[.5,.46,.38]},{id:"studio",name:l("Korallenstudio","Coral studio"),preis:3e3,hell:!0,schluessel:[1,.93,.86],himmel:[.85,.6,.54],grund:[.72,.34,.3]},{id:"bar",name:l("Bar bei Nacht","Bar at night"),preis:5e3,ab:3,hell:!1,schluessel:[1,.66,.36],himmel:[.24,.13,.08],grund:[.09,.035,.015]},{id:"neon",name:l("Neonring","Neon ring"),preis:8e3,ab:6,hell:!1,schluessel:[.62,.56,1],himmel:[.32,.14,.42],grund:[.05,.03,.1]},{id:"weltraum",name:l("Weltraum","Outer space"),preis:12e3,ab:10,hell:!1,schluessel:[.75,.85,1],himmel:[.2,.18,.36],grund:[.03,.04,.1]}],effekt:[{id:"konfetti",name:l("Konfetti","Confetti"),preis:0},{id:"blasen",name:l("Seifenblasen","Bubbles"),preis:1e3},{id:"sterne",name:l("Sterne","Stars"),preis:1500},{id:"goldregen",name:l("Goldregen","Golden rain"),preis:3500,ab:3},{id:"feuerwerk",name:l("Feuerwerk","Fireworks"),preis:6e3,ab:6}]},_=(r,e)=>q[r].find(a=>a.id===e)??q[r][0],$=r=>`/assets/neu/overfill/${r}.webp`,G=r=>$(`raum_${q.raum.findIndex(e=>e.id===r)}`),L=(r,e)=>$(`hahn_${q.hahn.findIndex(a=>a.id===r)}_${e?"auf":"zu"}`);var K={cylinder:{hoehe:2.1,aussen:[[0,.63],[.05,.665],[2.1,.76]],boden:.2,rund:.14,wand:.055},martini:{hoehe:2.2,aussen:[[0,.6],[.035,.6],[.085,.3],[.16,.075],[.6,.05],[1.02,.06],[1.13,.13],[2.2,1.04]],boden:1.13,rund:.06,wand:.04},wine_glass:{hoehe:2.35,aussen:[[0,.56],[.035,.56],[.085,.28],[.16,.07],[.5,.05],[.82,.07],[.93,.24],[1.12,.55],[1.42,.735],[1.75,.7],[2.35,.53]],boden:.93,rund:.1,wand:.035},beer_mug:{hoehe:2,aussen:[[0,.74],[.06,.79],[.3,.76],[1.8,.74],[2,.75]],boden:.24,rund:.12,wand:.09,henkel:[1.05,.38,.52,.085]},test_tube:{hoehe:2.4,aussen:[[0,.5],[.06,.5],[.12,.34],[.2,.31],[2.2,.31],[2.32,.33],[2.4,.4]],boden:.2,rund:.2,wand:.035},teapot:{hoehe:2.3,aussen:[[0,.55],[.05,.62],[.35,.86],[.62,.92],[.95,.8],[1.35,.44],[1.65,.33],[1.95,.35],[2.3,.52]],boden:.12,rund:.1,wand:.045},coffee_mug:{hoehe:1.45,aussen:[[0,.42],[.05,.46],[.25,.72],[.6,.9],[1.45,1]],boden:.14,rund:.1,wand:.055,henkel:[.86,.26,.3,.055]},erlenmeyer:{hoehe:2.25,aussen:[[0,.86],[.06,.93],[.18,.92],[1.5,.36],[1.68,.31],[2.14,.31],[2.25,.38]],boden:.08,rund:.1,wand:.04},kugel:{hoehe:1.75,aussen:[[0,.44],[.04,.48],[.25,.78],[.55,.96],[.85,1],[1.2,.9],[1.5,.66],[1.62,.6],[1.75,.66]],boden:.1,rund:.1,wand:.045},sanduhr:{hoehe:2.3,aussen:[[0,.7],[.06,.76],[.35,.78],[.75,.56],[1.08,.36],[1.4,.47],[1.9,.76],[2.3,.86]],boden:.14,rund:.12,wand:.045}};function me(r){let e=r.length,a=r.slice(1).map(([n,i],s)=>(i-r[s][1])/(n-r[s][0])),t=r.map((n,i)=>i===0?a[0]:i===e-1?a[e-2]:a[i-1]*a[i]<=0?0:2*a[i-1]*a[i]/(a[i-1]+a[i]));return n=>{let i=0;for(;i<e-2&&n>r[i+1][0];)i++;let[s,c]=r[i],[f,h]=r[i+1],u=f-s,o=Math.min(1,Math.max(0,(n-s)/u)),m=1-o;return c*m*m*(1+2*o)+t[i]*u*o*m*m+h*o*o*(3-2*o)-t[i+1]*u*o*o*m}}var z=512,V=new Map;function S(r){let e=V.get(r);if(e)return e;let a=K[r]??K.cylinder,{hoehe:t,boden:n,rund:i,wand:s}=a,c=me(a.aussen),f=s*.6,h=new Float32Array(z*2),u=new Float64Array(z),o=0,m=0;for(let g=0;g<z;g++){let p=g/(z-1)*t,x=c(p),A=Math.min(1,Math.max(0,(p-n)/i)),y=Math.max(0,x-s)*Math.sqrt(1-(1-A)**2);if(p>t-f){let k=s/2*Math.sqrt(Math.max(0,1-(1-(t-p)/f)**2)),b=x-s/2;x=b+k,y=b-k}else m+=y*y;h[g*2]=x,h[g*2+1]=y,u[g]=m,o=Math.max(o,x)}let v={form:a,daten:h,weit:o,rand:t-f,hoeheBei:g=>{if(g<=0)return n;if(g>=1)return t-f;let p=0,x=z-1;for(;x-p>1;){let y=p+x>>1;u[y]<g*m?p=y:x=y}let A=(g*m-u[p])/Math.max(1e-9,u[x]-u[p]);return Math.max(n,(p+A)/(z-1)*t)},innenBei:g=>h[Math.min(z-1,Math.max(0,Math.round(g/t*(z-1))))*2+1]};return V.set(r,v),v}var Y=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
const float S=.2, C=.9797959, WAND=-2.2;
uniform vec3 blick; // linke untere Ecke und Einheiten je Bildpunkt
`,H=`#version 300 es
void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(p*2.-1.,0,1); }`,Q=`${Y}
layout(location=0) out vec4 g0; layout(location=1) out vec4 g1; layout(location=2) out vec4 g2;
uniform sampler2D profil; uniform float H, weit;
vec2 rad(float h){ float f=clamp(h/H,0.,1.)*511.; int i=int(f); return mix(texelFetch(profil,ivec2(i,0),0).rg,texelFetch(profil,ivec2(min(i+1,511),0),0).rg,fract(f)); }
bool drin(vec2 p,float Z,bool innen){ float h=(p.y+Z*S)/C; if(h<0.||h>H) return false; vec2 r=rad(h); return length(vec2(p.x,Z))<(innen?r.y:r.x); }
float grenze(vec2 p,float a,float b,bool innen){ for(int i=0;i<9;i++){ float m=(a+b)*.5; if(drin(p,m,innen)) b=m; else a=m; } return b; }
float steig(float Z,vec2 p,bool innen){ float h=(p.y+Z*S)/C, e=H*.004; vec2 d=(rad(h+e)-rad(h-e))/(2.*e); return clamp(innen?d.y:d.x,-12.,12.); }
void main(){
  vec4 z=vec4(-99.); vec4 deck=vec4(0); vec2 pz=vec2(0);
  for(int k=0;k<4;k++){
    vec2 o=vec2((k&1)==1?.25:-.25,(k&2)==2?.25:-.25);
    vec2 p=blick.xy+(gl_FragCoord.xy+o)*blick.z;
    if(abs(p.x)>weit) continue;
    vec4 t=vec4(-99.); float R=weit+.01, st=2.*R/150.; bool va=false,vi=false; float Z=R;
    for(int i=0;i<=150;i++){ Z=R-st*float(i);
      bool a=drin(p,Z,false), c=a&&drin(p,Z,true);
      if(a&&!va&&t.x<-50.) t.x=grenze(p,Z+st,Z,false);
      if(!a&&va) t.y=grenze(p,Z,Z+st,false);
      if(c&&!vi&&t.z<-50.) t.z=grenze(p,Z+st,Z,true);
      if(!c&&vi) t.w=grenze(p,Z,Z+st,true);
      va=a; vi=c; }
    if(t.x>-50.){ deck.x+=.25; if(z.x<-50.||(z.z<-50.&&t.z>-50.)){ z=t; pz=p; } }
    if(t.z>-50.) deck.y+=.25;
  }
  // Offen: Der Strahl kommt von oben durch die Öffnung statt durch die vordere Wand
  if(z.z>-50.&&z.z>=z.x-.004) deck.z=1.;
  g0=z; g2=deck;
  g1=z.x<-50.?vec4(0):vec4(steig(z.x,pz,false),steig(z.y,pz,false),z.z<-50.?0.:steig(z.z,pz,true),z.z<-50.?0.:steig(z.w,pz,true));
}`,j=`${Y}
out vec4 aus;
uniform sampler2D raumbild, hahnZu, hahnAuf, g0, g1, g2, profil;
uniform vec4 fenster;                     // Lage des Zwischenbildes in Bildpunkten
uniform float zeit, H, weit, pegel, kuppel, schaum, fahne, hahn, huelle, randnah, marke, markeDa, ueber, pfuetze, perlen, wolkeDa, fussR;
uniform vec3 welle;                       // Ringe, Neigung x, Neigung z
uniform vec4 strahl;                      // oben, unten, halbe Breite, Stärke
uniform vec4 henkel;
uniform vec3 sig, farbe, schaumfarbe; uniform vec4 art; // trüb, leuchtend, Glitzer, Lava
uniform vec3 schluessel, himmel, grund;   // Licht im Raum
uniform vec3 markenfarbe;

float h2(vec2 p){ uvec2 q=uvec2(ivec2(floor(p*8.+.5)))*uvec2(1597334673u,3812015801u); uint n=(q.x^q.y)*1597334673u; n^=n>>15; return float(n&0xffffffu)/16777216.; }
float no(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y); }
float kasten(float x,float a,float b,float w){ return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x)); }
const vec3 D=vec3(0,-S,-C);

/** Was sich im Glas spiegelt: Fenster links, schmaler Streifen rechts, Himmel oben, Tisch unten */
vec3 umgebung(vec3 d){
  vec3 c=mix(grund,himmel,smoothstep(-.35,.5,d.y));
  float w=atan(d.x,d.z);
  c+=schluessel*4.2*kasten(w,-1.32,-.62,.035)*kasten(d.y,-.30,.66,.03)*(1.-.75*kasten(w,-.985,-.945,.012))*(1.-.75*kasten(d.y,.16,.20,.012));
  c+=schluessel*1.5*kasten(w,.95,1.22,.05)*kasten(d.y,-.35,.6,.06);
  return c;
}
float fres(float c){ return .04+.96*pow(1.-clamp(c,0.,1.),5.); }

/** Raum an einer Bildstelle, dazu Schatten und Lichtfleck des Glases auf dem Tisch */
vec3 raum(vec2 p){
  vec3 c=texture(raumbild,(p+vec2(4.,2.6))/8.).rgb;
  if(p.y<.44){
    vec2 q=vec2(p.x,-p.y/S); float r=length(q)/fussR;
    float dunkel=.62*exp(-max(r-.9,0.)*4.2);
    vec2 e=vec2(.79,-.61); float s=dot(q,e), m=dot(q,vec2(.61,.79));
    float breit=fussR*1.05+.06*s;
    float zug=smoothstep(-.1,.5,s)*smoothstep(3.4,1.2,s);
    dunkel=max(dunkel,.34*zug*smoothstep(breit+.16,breit-.16,abs(m)));
    c*=1.-dunkel;
    float voll=clamp((pegel-.2)/1.6,0.,1.)*(1.-huelle);
    float k=zug*(exp(-m*m*26.)*.9+.35*smoothstep(.10,.0,abs(abs(m)-breit*.72)));
    c+=k*schluessel*exp(-sig*.9)*exp(-art.x*1.2)*(.16+.55*voll)*1.05+farbe*art.y*exp(-r*1.1)*.30*voll;
  }
  return c;
}
float ringe(vec2 q){ float r=length(q); return welle.x*(sin(r*15.-zeit*13.)*exp(-r*2.2)+.35*sin(q.x*9.+zeit*7.)*sin(q.y*8.-zeit*6.))+welle.y*q.x+welle.z*q.y; }

/** Farbe nach einem Weg der Länge l durch die Flüssigkeit */
vec3 fluessig(vec3 hinten,float l,vec3 P,vec3 N){
  float licht=.55+.45*dot(N,normalize(vec3(-.72,.45,.52)));
  vec3 streu=farbe*(himmel*.72+schluessel*.95*licht*licht);
  vec3 c=mix(hinten*exp(-sig*l),streu,1.-exp(-art.x*l));
  if(art.w>.5){ vec2 q=vec2(P.x*1.9,P.y*2.1-P.z*1.5-zeit*.10); float n=no(q*2.+no(q*3.+zeit*.12)*1.6)*.65+no(q*6.)*.35; float g=smoothstep(.66,.30,n); c=mix(vec3(.16,.012,.005),mix(vec3(1.0,.07,.005),vec3(1.9,.62,.06),g*g),smoothstep(0.,.45,g)); }
  else c+=farbe*art.y*(.55+.45*N.z)*min(1.,l*1.4);
  if(art.z>.0) for(int i=0;i<2;i++){ float gr=i==0?.055:.09; vec2 q=vec2(P.x+.03*sin(zeit*.4+P.y*5.),P.y-zeit*.02*float(i+1))/gr+float(i)*7.; vec2 z=floor(q); float f=h2(z); if(f>.72){ vec2 u=fract(q)-.5-.5*(vec2(h2(z+2.),h2(z+5.))-.5); c+=vec3(1.,.86,1.)*art.z*pow(.5+.5*sin(zeit*2.4+f*60.),6.)*exp(-dot(u,u)*90.)*2.4; } }
  return c;
}
/** Strahl durch einen vollen Zylinder: zweimal gebrochen, dahinter Wand oder Tisch */
vec3 linse(vec3 P,vec3 N,float n,out float l){
  vec3 a=refract(D,N,1./n); float k=dot(a.xz,a.xz); l=max(0.,-2.*dot(P.xz,a.xz)/max(k,1e-4));
  vec3 Q=P+a*l; vec3 M=normalize(vec3(Q.x,0.,Q.z)+vec3(0,N.y*length(Q.xz),0));
  vec3 b=refract(a,-M,n); if(dot(b,b)<.01) b=reflect(a,-M);
  if(b.z>-.05) return umgebung(b)*.55;
  vec3 W=Q+b*((WAND-Q.z)/b.z);
  if(W.y<0.) W=Q+b*(-Q.y/min(b.y,-1e-3));
  return raum(vec2(W.x,W.y*C-W.z*S));
}
vec3 blasen(vec3 c,vec2 p,float tiefe,float dichte){
  for(int i=0;i<3;i++){ float gr=i==0?.075:i==1?.115:.05; vec2 q=p/gr+float(i)*9.3; q.x+=.18*sin(zeit*3.+p.y*14.+float(i)); q.y-=zeit*(i==0?5.5:i==1?6.5:6.)*(i==2?1.3:1.); vec2 z=floor(q);
    if(h2(z+float(i))<dichte*.42){ vec2 u=fract(q)-.5-.45*(vec2(h2(z+2.),h2(z+5.))-.5); float r=.12+.13*h2(z+8.), d=length(u); float m=smoothstep(r,r-.06,d)*smoothstep(0.,.08,tiefe);
      c=mix(c,c*.8+schaumfarbe*.10,m); c+=schaumfarbe*himmel*m*(.42*smoothstep(r*.55,r,d)+1.1*smoothstep(.05,.0,length(u-vec2(-.35,.35)*r))); } }
  return c;
}
vec3 schaumig(vec2 q,vec3 N){
  float z=no(q*22.)*.5+no(q*48.)*.3+no(q*9.)*.2; float licht=.62+.38*dot(N,normalize(vec3(-.72,.45,.52)));
  return schaumfarbe*(himmel*.75+schluessel*.8*licht)*(.72+.42*z);
}
vec3 hoch(vec3 P,vec3 hinten){ // Oberfläche von oben
  vec2 q=P.xz; float e=.02; float w=ringe(q); vec3 N=normalize(vec3(-(ringe(q+vec2(e,0))-w)/e,1.,-(ringe(q+vec2(0,e))-w)/e));
  float R=max(.05,texelFetch(profil,ivec2(clamp(pegel/H,0.,1.)*511.,0),0).g); float rr=length(q)/R;
  if(kuppel>0.) N=normalize(N+vec3(q.x,0,q.y)/R*kuppel*3.2/R);
  if(schaum>.012) return schaumig(q*vec2(1.,1.)+3.,normalize(N+vec3(0,.2,0)))*(1.-.18*smoothstep(.8,1.,rr));
  // Am Rand zieht sich die Flüssigkeit am Glas hoch
  N=normalize(N-vec3(q.x,0,q.y)/R*smoothstep(.86,1.,rr)*.9);
  vec3 c=fluessig(hinten*.96,.55+.9*max(0.,P.z+R)*.5,P,N);
  float F=fres(dot(N,-D)*1.6); vec3 r=reflect(D,N);
  vec3 sp=mix(texture(raumbild,(vec2(P.x+r.x*2.,1.6+r.y*1.5+N.z*2.)+vec2(4.,2.6))/8.,3.).rgb,umgebung(r),.45);
  c=mix(c,sp,clamp(F+.16,0.,.85)*(1.-.6*step(.5,art.w)));
  c+=schluessel*.55*smoothstep(.93,.985,rr)*(.35+.65*smoothstep(-.2,-.9,q.x/R));
  return c;
}
vec4 hahnbild(vec2 p,float lod){ vec2 u=(p-vec2(-1.1,2.7))/vec2(3.6,1.8); if(u.y<0.||u.y>1.||u.x<0.) return vec4(0); u.x=min(u.x,.998); vec4 a=textureLod(hahnZu,u,lod), b=textureLod(hahnAuf,u,lod); return mix(a,b,hahn); }
/** Wasserstrahl in der Mitte. Deckkraft in w */
vec4 strahlbild(vec2 p){
  float h=p.y/C; if(strahl.w<=0.||h>strahl.x||h<strahl.y) return vec4(0);
  float fall=max(0.,strahl.x-h);
  if(wolkeDa>.5){ vec3 c=vec3(0); float a=0.; for(int i=0;i<3;i++){ float gr=i==0?.10:i==1?.13:.085; vec2 q=vec2(p.x/gr+float(i)*3.7,(h+zeit*(4.+float(i)))/(gr*4.6)); vec2 z=floor(q), u=fract(q)-.5; if(h2(z+float(i)*11.)>.30) { u.x+=.4*(h2(z+3.)-.5); float d=length(u*vec2(gr*13.,1.25*(1.+.6*u.y))); float m=smoothstep(.42,.30,d)*smoothstep(strahl.z*3.4,strahl.z*2.6,abs(p.x)); a=max(a,m); } } if(a<=0.) return vec4(0); vec3 N=normalize(vec3(p.x*4.,.2,1.)); c=fluessig(raum(p+vec2(.1,.05)),.35,vec3(p.x,h,0),N)+schluessel*.35; return vec4(c,a*.85*strahl.w); }
  float w=strahl.z*(.62+.38*exp(-fall*1.5))*(1.+.07*sin(h*15.+zeit*31.)+.06*(no(vec2(h*7.+zeit*16.,1.))-.5))*mix(.55,1.,smoothstep(0.,.12,fall+step(2.9,strahl.x)));
  float x=p.x+.006*sin(h*6.+zeit*9.); float u=x/w; float a=smoothstep(1.,1.-blick.z*1.6/w,abs(u)); if(a<=0.) return vec4(0); u=clamp(u,-.999,.999);
  vec3 N=normalize(vec3(u,.10*sin(h*19.+zeit*25.),sqrt(1.-u*u)));
  vec3 c=fluessig(raum(p+vec2(-u*.75,.05*N.y)),w*2.6*sqrt(1.-u*u)+.05,vec3(x,h-zeit*(-1.4),0),N);
  c=mix(c*(1.-.30*pow(abs(u),4.)),umgebung(reflect(D,N)),fres(N.z)*.9+.05);
  return vec4(c,a);
}
vec3 drehN(float x,float Z,float st){ return normalize(vec3(x,-st*length(vec2(x,Z)),Z)); }

void main(){
  vec2 p=blick.xy+gl_FragCoord.xy*blick.z;
  vec3 c=raum(p);
  // Weicher Schatten des Hahns auf der Wand
  if(p.y>.5) c*=1.-.30*hahnbild(p+vec2(-.42,.30),4.6).a*(1.-.6*wolkeDa);
  // Pfütze
  if(pfuetze>.01&&p.y<.44){ vec2 q=vec2(p.x-.12,-p.y/S-.25); float a=atan(q.x,q.y); float R=pfuetze*(1.+.16*sin(a*3.+1.)+.10*sin(a*5.+2.)+.05*sin(a*9.)); float r=length(q)/R;
    if(r<1.){ float k=smoothstep(1.,.80,r); vec3 N=normalize(vec3(q.x/R*(1.-k)*1.2,1.,q.y/R*(1.-k)*1.2)); float Z=-p.y/S; vec2 sp=vec2(p.x+N.x,(Z-WAND)*S/C*C-WAND*S);
      vec3 b=fluessig(raum(p+N.xz*vec2(.12,-.03)),.10+.22*k,vec3(p.x,.02,Z),vec3(0,1,0)); b=mix(b,texture(raumbild,(sp+vec2(4.,2.6))/8.,1.5).rgb,.26)+schluessel*.8*smoothstep(.5,.62,N.x*-.8+N.z*-.3)*(1.-k)*2.; c=mix(c*.92,b,smoothstep(1.,1.-blick.z*9./R,r)); } }
  vec4 st=strahlbild(p);
  // Henkel
  if(henkel.w>0.&&p.x>.2){ vec2 q=p-vec2(weit*.93+henkel.y*.25,henkel.x*C); vec2 b=vec2(henkel.y,henkel.z*C); float r=min(b.x,b.y)*.86; vec2 k=abs(q)-b+r; float d=length(max(k,0.))+min(max(k.x,k.y),0.)-r; float u=d/henkel.w;
    if(abs(u)<1.){ vec2 g=length(max(k,0.))>0.?normalize(max(k,1e-4))*sign(q):vec2(k.x>k.y?sign(q.x):0.,k.x>k.y?0.:sign(q.y)); vec3 N=normalize(vec3(g*u,sqrt(1.-u*u))); vec3 b2=raum(p-N.xy*.42)*vec3(.90,.95,.95)*(1.-.45*pow(abs(u),3.)); b2=mix(b2,umgebung(reflect(D,N)),fres(N.z)*.8+.05); c=mix(c,b2,smoothstep(1.,1.-blick.z*1.5/henkel.w,abs(u))); } }
  vec2 gp=gl_FragCoord.xy-fenster.xy;
  bool imFeld=gp.x>=0.&&gp.y>=0.&&gp.x<fenster.z&&gp.y<fenster.w;
  vec4 deck=imFeld?texelFetch(g2,ivec2(gp),0):vec4(0);
  vec3 vor=mix(c,st.rgb,st.a); // ohne Glas davor
  if(deck.x>0.){
    vec4 z=texelFetch(g0,ivec2(gp),0), sl=texelFetch(g1,ivec2(gp),0);
    bool offen=deck.z>.5, hohl=z.z>-50.;
    vec3 P=vec3(p.x,(p.y+z.x*S)/C,z.x), N=drehN(p.x,z.x,sl.x); float nv=max(dot(N,-D),0.);
    vec3 g; float l; bool nass=false; float oben=pegel+schaum;
    if(!hohl){ g=linse(P,N,1.5,l)*exp(-vec3(.16,.07,.09)*min(l,1.2)); }
    else {
      vec3 I=vec3(p.x,(p.y+z.z*S)/C,z.z); float wl=pegel>0.?ringe(vec2(p.x,z.z)):0.;
      if(!offen&&I.y<oben+wl&&pegel>0.){
        nass=true; vec3 h=linse(P,N,1.34,l); l=min(l,(z.z-z.w)*1.05);
        if(I.y>pegel+wl&&schaum>.004) g=schaumig(vec2(atan(p.x,z.z)*1.3,I.y*1.2),N);
        else {
          g=fluessig(h,l,I,N); float ti=oben+wl-I.y;
          if(strahl.w>0.&&strahl.y<oben+.05){ float t0=oben-p.y/C, w=.09+.30*sqrt(max(t0,0.)); float m=smoothstep(w,0.,abs(p.x)*.9)*exp(-max(t0,0.)*1.7)*smoothstep(-.02,.05,t0); float n=no(vec2(p.x*17.,p.y*13.-zeit*5.))*.6+no(vec2(p.x*36.,p.y*30.+zeit*7.))*.4; g=mix(g,schaumfarbe*(himmel*.8+schluessel*.55),clamp(m*smoothstep(.25,.75,n+m*.25)*1.15*strahl.w,0.,.88)*fahne); }
          if(perlen>.01) g=blasen(g,vec2(p.x,I.y),ti,perlen);
          // Heller Saum an der Wasserlinie
          float s=(oben+wl-I.y); if(schaum<.012) g+=himmel*(.30*exp(-pow((s-.012)/.010,2.)))-g*.38*exp(-pow((s-.045)/.020,2.));
          g=mix(g,g*.72,smoothstep(.55,.0,nv)); }
      } else {
        vec3 M=-drehN(p.x,z.w,sl.w); vec2 vz=offen?vec2(0):-N.xy*vec2(.05,.03)/max(nv,.35);
        g=raum(p+vz)*vec3(.955,.98,.98);
        g=mix(g,g*.80,smoothstep(.55,.05,max(M.z,0.)));
        vec3 hint=g;
        g+=umgebung(reflect(D,M))*(fres(max(dot(M,-D),0.))*.55+.02);
        float zs=(oben*C-p.y)/S;
        // Marke auf der Rückseite, durch das leere Glas gesehen
        float hr=(p.y+z.y*S)/C; g=mix(g,mix(g,markenfarbe,.5),markeDa*smoothstep(.026,.018,abs(hr-marke)));
        bool flach=pegel>0.&&zs<=z.z+.002&&zs>=z.w-.002;
        if(flach){ g=hoch(vec3(p.x,oben,zs),hint); }
        if(offen) g=mix(g,vec3(.006,.03,.11)*(himmel+.25*schluessel),smoothstep(.5,.95,huelle)*(flach?1.-randnah:1.)); // Blick ins verhüllte Glas
        g=mix(g,st.rgb,st.a);
      }
      // Wo die Wand schräg steht, sieht man ihre Dicke
      if(!offen){ float dick=1.-deck.y; g=mix(g,linse(P,N,1.5,l),dick); }
    }
    if(!offen){
      vec3 r=reflect(D,N); float F=fres(nv);
      g=mix(g,g*.55,pow(1.-nv,2.6)*.55);
      g=mix(g,umgebung(r),clamp(F+.035,0.,.92));
      if(ueber>0.){ // Es läuft außen herunter
        float a=atan(p.x,z.x)*2.6; float b=no(vec2(a*2.2,2.))*.75+no(vec2(a*6.,7.))*.25; float ende=H-ueber*H*(.35+1.1*b); float m=smoothstep(ende-.03,ende+.05,P.y)*smoothstep(.30,.44,b+.55*smoothstep(H-.5,H,P.y)+.12*sin(P.y*5.-zeit*3.));
        if(m>0.){ float e=.05; float f0=no(vec2(a*4.,P.y*3.+zeit*3.2)), fx=no(vec2((a+e)*4.,P.y*3.+zeit*3.2)), fy=no(vec2(a*4.,(P.y+e)*3.+zeit*3.2)); vec3 V=normalize(N+vec3((f0-fx)/e*.10,(f0-fy)/e*.06,0.)); vec3 w=fluessig(mix(g,raum(p-V.xy*.35),.4),.22,P,V); w=mix(w,umgebung(reflect(D,V)),fres(dot(V,-D))+.10); g=mix(g,w,m); } }
      if(huelle>0.&&P.y<huelle*(H+.02)){ // Überzug für den blinden Versuch
        vec2 q=vec2(atan(p.x,z.x)*9.,P.y*15.); float ma=.86+.14*sin(q.y*6.2831*1.5+.9*abs(fract(q.x)-.5)*6.); float licht=.5+.5*dot(N,normalize(vec3(-.72,.45,.52)));
        vec3 f=mix(vec3(.010,.085,.34),vec3(.90,.93,.98),kasten(P.y/H,.80,.86,.004)+kasten(P.y/H,.10,.16,.004)); g=f*ma*(himmel*.62+schluessel*1.05*licht*licht)*(.45+.55*nv); g*=1.-.4*smoothstep(.05,.0,huelle*(H+.02)-P.y); }
      float b=abs(P.y-marke); g=mix(g,vec3(1.),markeDa*smoothstep(.040,.034,b)*.92); g=mix(g,markenfarbe*(.8+.3*nv),markeDa*smoothstep(.026,.020,b));
    }
    c=mix(vor,g,deck.x);
  } else c=vor;
  // Glasrand als feine, glatte Linie
  if(abs(p.x)<weit+.05&&p.y>H*C-.3){ vec2 R=texelFetch(profil,ivec2(511,0),0).rg; float Z=(H*C-p.y)/S, r=length(vec2(p.x,Z)); float m=(R.x+R.y)*.5, d=abs(r-m)/length(vec2(p.x,Z/S)/max(r,.01)); float w=max(blick.z*1.1,.012); float hin=smoothstep(.25,-.1,Z/m); c=mix(c,c*.62+himmel*.42+schluessel*.10*smoothstep(.2,-.9,p.x/m),smoothstep(w+blick.z,w-blick.z*.5,d)*hin*.8*(1.-huelle)*step(kuppel,0.)); }
  // Berg über dem Rand: Oberflächenspannung hält das Wasser noch
  if(kuppel>0.){ float R=texelFetch(profil,ivec2(clamp(pegel/H,0.,1.)*511.,0),0).x-.012; if(abs(p.x)<R&&p.y>H*C-R*S-.05&&p.y<H*C+R*S+kuppel+.05){ float vz=R, tr=-9.; for(int i=0;i<=40;i++){ float Z=R-2.*R*float(i)/40.; float rr=(p.x*p.x+Z*Z)/(R*R); if(rr>1.) continue; float h=(p.y+Z*S)/C, T=pegel+kuppel*pow(1.-rr,.55); if(h<T&&h>pegel-.03){ tr=Z; break; } }
    if(tr>-8.){ float rr=(p.x*p.x+tr*tr)/(R*R); vec3 N=normalize(vec3(p.x/R,.30+.9*sqrt(max(0.,1.-rr))*R/max(.2,kuppel*8.),tr/R)); vec3 P=vec3(p.x,pegel+kuppel*pow(max(0.,1.-rr),.55),tr); vec3 k=schaum>.012?schaumig(P.xz,N):fluessig(raum(p+vec2(-N.x*.4,-.25*N.y)),.5,P,N); if(schaum<=.012) k=mix(k,umgebung(reflect(D,N)),fres(dot(N,-D)*1.3)*.9+.06); c=mix(k,st.rgb,st.a*step(P.y,p.y/C+.02)); } } }
  vec4 h=hahnbild(p,0.); c=c*(1.-h.a)+h.rgb;
  c=mix(c,1.-exp(-c*1.6),smoothstep(.75,1.4,max(c.r,max(c.g,c.b))));
  c=max(vec3(0),mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.16));
  aus=vec4(pow(max(c,0.),vec3(1./2.2)),1.);
}`,J=`#version 300 es
layout(location=0) in vec4 t; uniform vec3 blick; uniform vec2 gr; out float al;
void main(){ vec2 p=(t.xy-blick.xy)/blick.z/gr; al=t.w; gl_Position=vec4(p*2.-1.,0,1); gl_PointSize=t.z/blick.z; }`,ee=`#version 300 es
precision highp float; in float al; out vec4 aus; uniform vec3 farbe, sig, schluessel, himmel; uniform vec4 art;
void main(){ vec2 u=gl_PointCoord*2.-1.; float r=dot(u,u); if(r>1.) discard; float a=smoothstep(1.,.75,r);
  vec3 klar=exp(-sig*.6)*himmel*(.75+.35*u.y); vec3 c=mix(klar,farbe*(himmel*.7+schluessel*.6),1.-exp(-art.x*.5))+farbe*art.y*.7; if(art.w>.5) c=vec3(1.8,.5,.05); c*=1.-.12*smoothstep(.4,1.,r); c+=schluessel*1.6*smoothstep(.22,.08,length(u-vec2(-.35,-.35)));
  float d=mix(.5,.95,1.-exp(-art.x))*al*a; aus=vec4(pow(max(c,0.),vec3(1./2.2)),1.)*d; }`;var M=2.96,R={b:3,unten:-.42,oben:4.12},pe=1.021,O=class{constructor(){this.menge=0;this.grenze=1.012;this.fliesst=!1;this.uebergelaufen=!1;this.druck=1;this.onMenge=null;this.onFertig=null;this.onUeberlauf=null;this.fehler=null;this.aufbau=null;this.canvas=null;this.gl=null;this.g=[];this.rahmen=null;this.profilbild=null;this.texturen=new Map;this.bereit=new Set;this.puffer=null;this.platz={x:0,y:0,b:100,h:100};this.skala=Math.min(2,window.devicePixelRatio||1);this.blick=[0,0,1];this.fenster=[0,0,1,1];this.formNeu=!0;this.lauf=0;this.vorher=0;this.zeit=0;this.wach=0;this.bremse=[];this.fluss=0;this.hahn=0;this.wartet=!1;this.strahlDa=!1;this.strahlOben=M;this.strahlUnten=M;this.schaum=0;this.ring=0;this.kipp=[0,0,0,0];this.perl=0;this.huelle=0;this.huelleSoll=0;this.marke=null;this.markeDa=0;this.ueber=0;this.pfuetze=0;this.leeren=!1;this.leerFertig=[];this.teile=[];this.ruht=!1;this.markeSoll=0}haenge(e){this.canvas=e,this.starteGl(),this.aufbau&&this.setze(this.aufbau);let a=s=>{s.preventDefault(),this.gl=null},t=()=>{this.starteGl(),this.aufbau&&this.setze(this.aufbau),this.passeAn()};e.addEventListener("webglcontextlost",a),e.addEventListener("webglcontextrestored",t);let n=new ResizeObserver(()=>this.passeAn());n.observe(e),this.vorher=performance.now();let i=s=>{this.lauf=requestAnimationFrame(i),this.tick(s)};return this.lauf=requestAnimationFrame(i),()=>{cancelAnimationFrame(this.lauf),n.disconnect(),e.removeEventListener("webglcontextlost",a),e.removeEventListener("webglcontextrestored",t)}}starteGl(){this.texturen.clear(),this.bereit.clear(),this.g=[],this.gl=null;let e=this.canvas.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!e){this.fehler="webgl";return}e.getExtension("EXT_color_buffer_float")??e.getExtension("EXT_color_buffer_half_float");let a=(t,n)=>{let i=e.createProgram();for(let[c,f]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let h=e.createShader(c);if(e.shaderSource(h,f),e.compileShader(h),!e.getShaderParameter(h,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error(e.getShaderInfoLog(h)??"Shader");e.attachShader(i,h)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)&&!e.isContextLost())throw new Error(e.getProgramInfoLog(i)??"Programm");let s=new Map;return{p:i,u:c=>(s.has(c)||s.set(c,e.getUniformLocation(i,c)),s.get(c))}};try{this.form=a(H,Q),this.bild=a(H,j),this.tropfen=a(J,ee)}catch(t){console.error(t),this.fehler="shader";return}this.gl=e,this.rahmen=e.createFramebuffer(),this.puffer=e.createBuffer(),this.profilbild=e.createTexture(),this.formNeu=!0}lade(e,a){let t=this.gl;if(!t||this.texturen.has(e))return;let n=t.createTexture();this.texturen.set(e,n);let i=new Image;i.onload=()=>{if(this.gl!==t)return;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,n),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!a),t.texImage2D(t.TEXTURE_2D,0,t.SRGB8_ALPHA8,t.RGBA,t.UNSIGNED_BYTE,i),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR);let s=a?t.MIRRORED_REPEAT:t.CLAMP_TO_EDGE;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,s),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,s),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),this.bereit.add(e),this.wecke()},i.onerror=()=>{this.texturen.delete(e)},i.src=e}setze(e){let a=e.gefaess!==this.aufbau?.gefaess;this.aufbau={...e},a&&(this.formNeu=!0,dispatchEvent(new Event("glaslage"))),this.lade(G(e.raum),!0),this.lade(L(e.hahn,!1),!1),this.lade(L(e.hahn,!0),!1),this.wecke()}setzePlatz(e,a,t,n){let i=this.platz;Math.abs(i.x-e)+Math.abs(i.y-a)+Math.abs(i.b-t)+Math.abs(i.h-n)<1||n<40||(this.platz={x:e,y:a,b:t,h:n},this.passeAn())}passeAn(){let e=this.canvas;if(!e||!e.clientWidth)return;e.width=Math.round(e.clientWidth*this.skala),e.height=Math.round(e.clientHeight*this.skala);let{x:a,y:t,b:n,h:i}=this.platz,s=1/(Math.min(n/R.b,i/(R.oben-R.unten))*this.skala);this.blick=[-(a+n/2)*this.skala*s,R.unten-(e.clientHeight-(t+i))*this.skala*s,s],this.formNeu=!0,this.wecke(),dispatchEvent(new Event("glaslage"))}ort(e){let a=S(this.aufbau?.gefaess??"cylinder"),t=a.hoeheBei(e),n=a.daten[Math.round(t/a.form.hoehe*(z-1))*2],[i,s,c]=this.blick,f=c*this.skala;return{y:(this.canvas?.clientHeight??0)-(t*.98-s)/f,rechts:(n-i)/f,links:(-n-i)/f}}zeigeMarke(e){e!==null&&(this.marke=e),this.markeDa=e===null?0:this.markeDa||.01,this.markeSoll=e===null?0:1,this.wecke()}verhuelle(e){this.huelleSoll=e?1:0,this.wecke()}ruhe(e){this.ruht=e,e||this.wecke()}oeffne(){return this.fliesst||this.wartet||this.uebergelaufen||this.leeren?!1:(this.fliesst=!0,this.strahlDa=!0,this.strahlOben=M,(this.strahlUnten>M-.01||this.fluss<.02)&&(this.strahlUnten=M),this.wecke(),!0)}schliesse(){this.fliesst&&(this.fliesst=!1,this.wartet=!0,this.kipp[2]+=(Math.random()-.5)*.7,this.wecke())}leere(e=!1){return this.fliesst=!1,this.wartet=!1,this.fluss=0,this.strahlDa=!1,e||this.menge<=0?(this.menge=0,this.schaum=0,this.ueber=0,this.pfuetze=0,this.uebergelaufen=!1,this.leeren=!1,this.strahlOben=this.strahlUnten=M,this.wecke(),this.leerFertig.splice(0).forEach(a=>a()),Promise.resolve()):(this.leeren=!0,this.wecke(),new Promise(a=>this.leerFertig.push(a)))}fuelle(e){this.leere(!0),this.menge=e,this.ring=.02,this.schaum=.12*_("saft",this.aufbau?.saft).schaum,this.wecke()}wecke(){this.wach=1.2}tick(e){let a=(e-this.vorher)/1e3;this.vorher=e;let t=this.aufbau;if(!t)return;let n=Math.min(.1,Math.max(0,a)),i=_("saft",t.saft),s=S(t.gefaess);this.zeit=(this.zeit+n)%1e3;let c=this.menge;this.hahn+=((this.fliesst?1:0)-this.hahn)*(1-Math.exp(-n*22)),this.fliesst?this.fluss=Math.min(1,this.fluss+n*7):this.fluss>0&&(this.fluss=this.fluss>.015?this.fluss*Math.exp(-n/i.nachlauf):0);let f=s.hoeheBei(Math.min(1,this.menge))+this.schaum;this.strahlDa&&(this.strahlUnten=Math.max(f,this.strahlUnten-n*(i.zaeh>.5?9:16)),this.fliesst||(this.strahlOben=Math.max(f,this.strahlOben-n*(3+(M-this.strahlOben)*9)*(i.zaeh>.5?.55:1))),!this.fliesst&&this.fluss===0&&this.strahlOben-f<.02&&(this.strahlDa=!1)),this.fluss>0&&!this.uebergelaufen?(this.menge+=i.tempo*this.druck*this.fluss*n,this.ring=Math.min(.02,this.ring+n*.09*(1-i.zaeh*.8)),this.schaum+=(Math.min(.3,.1+this.menge*.26)*i.schaum-this.schaum)*(1-Math.exp(-n*2.6)),this.perl=1,!this.huelleSoll&&Math.random()<n*26*(1-i.zaeh)&&this.spritzer(s.innenBei(f)*.2,f,1),this.menge>this.grenze&&this.laufUeber()):(this.ring*=Math.exp(-n*(2.2+i.zaeh*5)),this.schaum*=Math.exp(-n*(i.schaum>.4?.55:1.4)),this.schaum<.018&&i.schaum>.4&&this.menge>0&&(this.schaum=.018),this.perl*=Math.exp(-n*(i.perlen>.3?.12:1.6))),this.uebergelaufen&&(this.ueber=Math.min(1.25,this.ueber+n*1.9*(1-i.zaeh*.6)),this.pfuetze+=(1.42-this.pfuetze)*(1-Math.exp(-n*(this.ueber>.7?1.5:0)))),this.wartet&&this.fluss===0&&this.strahlOben-f<.03&&(this.wartet=!1,this.strahlOben=this.strahlUnten=M,this.onFertig?.(this.menge)),this.leeren&&(this.menge=Math.max(0,this.menge-n*(1.2+this.menge*3.2)),this.schaum*=Math.exp(-n*9),this.ueber=Math.max(0,this.ueber-n*4),this.pfuetze=Math.max(0,this.pfuetze-n*5),this.kipp[2]+=n*5,this.menge<=0&&this.pfuetze<=0&&this.leere(!0));for(let o of[0,1])this.kipp[o+2]+=(-this.kipp[o]*95-this.kipp[o+2]*(1.8+i.zaeh*9))*Math.min(n,.03),this.kipp[o]=Math.max(-.06,Math.min(.06,this.kipp[o]+this.kipp[o+2]*Math.min(n,.03)));this.huelle+=Math.sign(this.huelleSoll-this.huelle)*Math.min(Math.abs(this.huelleSoll-this.huelle),n*2.6),this.markeDa+=(this.markeSoll-this.markeDa)*(1-Math.exp(-n*12));for(let o of this.teile)o.vy-=9.5*n,o.x+=o.vx*n,o.y+=o.vy*n,o.alt+=n;this.teile=this.teile.filter(o=>o.alt<o.ende&&o.y>-.35),this.menge!==c&&this.onMenge?.(this.menge);let h=this.strahlDa||this.fluss>0||this.wartet||this.leeren||this.teile.length>0||this.ring>8e-4||Math.abs(this.kipp[0])+Math.abs(this.kipp[2])>.004||Math.abs(this.huelle-this.huelleSoll)>.001||Math.abs(this.markeDa-this.markeSoll)>.01||this.uebergelaufen&&this.pfuetze<1.38||Math.abs(this.hahn-(this.fliesst?1:0))>.01;h&&this.wecke(),this.wach-=n;let u=this.menge>.01&&(i.perlen>.3||i.lava||(i.glitzer??0)>0);if(!(this.ruht||this.wach<=0&&!u)){if(h&&a<.25&&(this.bremse.push(a),this.bremse.length>=45)){let o=this.bremse.sort((m,v)=>m-v)[22];this.bremse=[],o>.024&&this.skala>1&&!this.fliesst&&(this.skala=Math.max(1,this.skala*.8),this.passeAn())}this.zeichne()}}laufUeber(){this.uebergelaufen=!0,this.fliesst=!1,this.wartet=!1,this.fluss=0,this.strahlOben=Math.min(this.strahlOben,M-.02),this.ring=.03;let e=S(this.aufbau.gefaess);for(let a=0;a<46;a++)this.spritzer(e.innenBei(e.rand),e.rand,2.2);this.menge=1.004,this.onUeberlauf?.()}spritzer(e,a,t){if(this.teile.length>90)return;let n=(Math.random()-.5)*2;this.teile.push({x:n*e,y:a*.98-.02,vx:n*(.5+Math.random())*t*.6,vy:(.5+Math.random()*.9)*t,g:.012+Math.random()**2*.036*Math.sqrt(t),alt:0,ende:t>1?1.1:.34})}rechneForm(){let e=this.gl,a=S(this.aufbau.gefaess),[t,n,i]=this.blick,s=this.canvas.width,c=this.canvas.height,f=Math.max(0,Math.floor((-a.weit-.03-t)/i)),h=Math.min(s,Math.ceil((a.weit+.03-t)/i)),u=Math.max(0,Math.floor((-a.weit*.2-.05-n)/i)),o=Math.min(c,Math.ceil((a.form.hoehe+a.weit*.2+.05-n)/i)),m=Math.max(1,h-f),v=Math.max(1,o-u);this.fenster=[f,u,m,v],e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,this.profilbild),e.texImage2D(e.TEXTURE_2D,0,e.RG32F,z,1,0,e.RG,e.FLOAT,a.daten),this.naechster(),this.g.forEach(p=>e.deleteTexture(p)),e.bindFramebuffer(e.FRAMEBUFFER,this.rahmen);let g=e.getExtension("EXT_color_buffer_float")!==null;this.g=[0,1,2].map(p=>{let x=e.createTexture();return e.activeTexture(e.TEXTURE4+p),e.bindTexture(e.TEXTURE_2D,x),p===2?e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,m,v):e.texStorage2D(e.TEXTURE_2D,1,g&&p===0?e.RGBA32F:e.RGBA16F,m,v),this.naechster(),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+p,e.TEXTURE_2D,x,0),x}),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1,e.COLOR_ATTACHMENT2]),e.viewport(0,0,m,v),e.useProgram(this.form.p),e.uniform3f(this.form.u("blick"),t+f*i,n+u*i,i),e.uniform1i(this.form.u("profil"),7),e.uniform1f(this.form.u("H"),a.form.hoehe),e.uniform1f(this.form.u("weit"),a.weit),e.disable(e.BLEND),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),this.formNeu=!1}naechster(){let e=this.gl;for(let[a,t]of[[e.TEXTURE_MIN_FILTER,e.NEAREST],[e.TEXTURE_MAG_FILTER,e.NEAREST],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,a,t)}zeichne(){let e=this.gl,a=this.canvas,t=this.aufbau;if(!e||!a||!t||!a.width)return;let n=[G(t.raum),L(t.hahn,!1),L(t.hahn,!0)];if(!n.every(k=>this.bereit.has(k))){this.wach=1;return}this.formNeu&&this.rechneForm();let i=S(t.gefaess),s=_("saft",t.saft),c=_("raum",t.raum),{p:f,u:h}=this.bild;e.viewport(0,0,a.width,a.height),e.useProgram(f),["raumbild","hahnZu","hahnAuf"].forEach((k,b)=>{e.activeTexture(e.TEXTURE0+b),e.bindTexture(e.TEXTURE_2D,this.texturen.get(n[b])),e.uniform1i(h(k),b)}),this.g.forEach((k,b)=>{e.activeTexture(e.TEXTURE4+b),e.bindTexture(e.TEXTURE_2D,k),e.uniform1i(h(`g${b}`),4+b)}),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,this.profilbild),e.uniform1i(h("profil"),7);let u=(k,b)=>e.uniform1f(h(k),b),o=this.huelle>.5&&this.menge<.93,m=Math.min(1,Math.max(0,(this.menge-.905)/.045)),v=this.menge<=0?0:i.hoeheBei(Math.min(1,this.menge));if(this.huelle>0&&this.menge>.9){let k=i.form.hoehe-.33*i.innenBei(i.rand)*Math.max(0,1-this.menge)*10;v+=Math.max(0,Math.min(i.rand,k)-v)*this.huelle}e.uniform3f(h("blick"),this.blick[0],this.blick[1],this.blick[2]),e.uniform4f(h("fenster"),this.fenster[0],this.fenster[1],this.fenster[2],this.fenster[3]),u("zeit",this.zeit),u("H",i.form.hoehe),u("weit",i.weit),u("pegel",v),u("kuppel",this.menge>.999?Math.min(.1,.012+(this.menge-1)/(pe-1)*.075)*(this.uebergelaufen?.4:1):0),u("schaum",this.menge>0?this.schaum:0),u("fahne",(1-s.zaeh)*(s.lava?.1:s.trueb>2?.35:s.sig[0]>2&&s.sig[2]>2?.4:1)),u("hahn",this.hahn),u("huelle",this.huelle),u("randnah",m*m*(3-2*m)),u("marke",i.hoeheBei(this.marke??.5)),u("markeDa",this.markeDa<.02?0:this.markeDa),u("ueber",this.ueber),u("pfuetze",this.pfuetze),u("perlen",s.perlen*Math.max(this.perl,s.perlen>.3&&this.menge>0?.35:0)),u("wolkeDa",t.hahn==="cloud"?1:0),u("fussR",i.daten[Math.round(z*.025)*2]),e.uniform3f(h("welle"),this.ring,this.kipp[0],this.kipp[1]);let g=this.strahlDa&&this.strahlOben-this.strahlUnten>.01&&this.strahlUnten<M-.01;e.uniform4f(h("strahl"),this.strahlOben,o&&this.strahlUnten<i.form.hoehe?0:Math.max(this.strahlUnten,this.strahlUnten<i.form.hoehe?v:0),(s.zaeh>.5?.062:.088)*(t.hahn==="fire_hose"?1.2:1),g?1:0);let[p,x,A,y]=i.form.henkel??[0,0,0,0];if(e.uniform4f(h("henkel"),p,x,A,y),e.uniform3fv(h("sig"),s.sig),e.uniform3fv(h("farbe"),s.farbe),e.uniform3fv(h("schaumfarbe"),s.schaumfarbe??[.92,.97,1]),e.uniform4f(h("art"),s.trueb,s.leuchten??0,s.glitzer??0,s.lava?1:0),e.uniform3fv(h("schluessel"),c.schluessel),e.uniform3fv(h("himmel"),c.himmel),e.uniform3fv(h("grund"),c.grund),e.uniform3f(h("markenfarbe"),1,.045,.09),e.disable(e.BLEND),e.drawArrays(e.TRIANGLES,0,3),this.teile.length){let{p:k,u:b}=this.tropfen;e.useProgram(k),e.uniform3f(b("blick"),this.blick[0],this.blick[1],this.blick[2]),e.uniform2f(b("gr"),a.width,a.height),e.uniform3fv(b("farbe"),s.farbe),e.uniform3fv(b("sig"),s.sig),e.uniform3fv(b("schluessel"),c.schluessel),e.uniform3fv(b("himmel"),c.himmel),e.uniform4f(b("art"),s.trueb,s.leuchten??0,s.glitzer??0,s.lava?1:0),e.bindBuffer(e.ARRAY_BUFFER,this.puffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array(this.teile.flatMap(D=>[D.x,D.y,D.g*2,Math.min(1,(D.ende-D.alt)*6)])),e.DYNAMIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,0,0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.drawArrays(e.POINTS,0,this.teile.length),e.disableVertexAttribArray(0)}}foto(e,a,t,n,i){let s=document.createElement("canvas");s.width=e,s.height=a;let c=this.canvas;if(!c||!this.gl||!this.aufbau)return null;let f={platz:this.platz,blick:this.blick,aufbau:this.aufbau,menge:this.menge,b:c.width,h:c.height,schaum:this.schaum,huelle:this.huelle};c.width=e,c.height=a;let h=1/Math.min(t.b/R.b,t.h/(R.oben-R.unten));return this.blick=[-(t.x+t.b/2)*h,R.unten-(a-(t.y+t.h))*h,h],n&&(this.aufbau=n,this.schaum=.12*_("saft",n.saft).schaum),i!==void 0&&(this.menge=i),this.huelle=0,this.formNeu=!0,this.zeichne(),s.getContext("2d").drawImage(c,0,0),this.blick=f.blick,this.aufbau=f.aufbau,this.menge=f.menge,this.schaum=f.schaum,this.huelle=f.huelle,c.width=f.b,c.height=f.h,this.formNeu=!0,this.wecke(),this.zeichne(),s}},d=new O;var be={marke:1,schaetzen:2,blind:3},ge={marke:25,schaetzen:50,blind:50},de=5,ve=10,xe=r=>r!=="daneben"&&r!=="uebergelaufen",ke=r=>Math.min(100,Math.max(0,r-1)*10);function te(r,e,a,t,n,i){let s=e-r,c=Math.abs(s),f=ge[t],h=a?"uebergelaufen":c<=de?"volltreffer":c<=ve?"hauchduenn":c<=f?"getroffen":"daneben",u=xe(h),o=!u&&n>0&&i,m=u?n+1:o?n:0,v=h==="volltreffer"?200:u?Math.round(5+90*(1-c/f)):0;return{ziel:r,ist:e,abweichung:s,sicht:t,stufe:h,serie:m,geschuetzt:o,tropfen:Math.round(v*be[t]*(100+ke(m))/100)}}function ie(r=0){for(;;){let e=10*(25+Math.floor(Math.random()*66));if(Math.abs(e-r)>=80)return e}}var ae=()=>.86+Math.random()*.34;var re={kueche:["kueche","cylinder","lagune","vintage_brass"],strand:["strand","beer_mug","orange","zapfhahn"],studio:["studio","wine_glass","matcha","vintage_brass"],bar:["bar","martini","lava","gold"],neon:["neon","erlenmeyer","neon","modern_sensor"],weltraum:["weltraum","kugel","galaxie","cloud"]},P=r=>document.querySelector(r),F=P(".do-karte"),W=P(".do-karte canvas"),w=P("#giessen"),oe=P(".do-text strong"),ue=P(".do-text span"),ce=P(".do-ziel"),U=P(".do-ist"),B=r=>(r/10).toFixed(1).replace(".",",")+" %",N=750,T="bereit",ne=0,fe=0;function X(){let r=d.ort(N/1e3);ce.style.transform=`translate(${Math.min(r.rechts+10,F.clientWidth-76)}px,${r.y}px) translateY(-50%)`}function se(){let r=W.clientWidth,e=W.clientHeight;d.setzePlatz(r*.06,e*.2,r*.88,e*.77),X()}function I(r=!1){r||(N=ie(N)),d.druck=ae(),d.zeigeMarke(N/1e3),oe.textContent=`Fülle bis ${N/10} %`,ue.textContent="Lass rechtzeitig los, es tropft nach",ce.textContent=`${N/10} %`,U.hidden=!0,w.textContent="Gedrückt halten",F.dataset.stufe="",T="bereit",X()}function le(r,e){let a=te(N,Math.round(r*1e3),e,"marke",ne,!1);if(ne=a.serie,F.dataset.stufe=a.stufe,oe.textContent={volltreffer:"Volltreffer!",hauchduenn:"Hauchdünn!",getroffen:"Getroffen!",daneben:"Daneben",uebergelaufen:"Übergelaufen!"}[a.stufe],ue.textContent=e?"Das war ein Tropfen zu viel":a.abweichung===0?`${B(a.ist)}, auf den Punkt`:`${B(a.ist)}, ${B(Math.abs(a.abweichung))} zu ${a.abweichung>0?"viel":"wenig"}`,!e){let t=d.ort(a.ist/1e3);U.textContent=B(a.ist),U.hidden=!1,U.style.transform=`translate(${Math.max(t.links-10,78)}px,${t.y}px) translate(-100%,-50%)`}w.textContent="Nächstes Glas",T="fertig",fe=performance.now()+450}function he(){T!=="bereit"||!d.oeffne()||(T="giesst",w.textContent="Loslassen!")}function C(){T==="giesst"&&(T="wartet",d.schliesse())}async function ze(){T!=="fertig"||performance.now()<fe||(T="wartet",U.hidden=!0,await d.leere(),I())}function Z(r){let[e,a,t,n]=re[r]??re.kueche;F.classList.toggle("dunkel",["bar","neon","weltraum"].includes(r)),d.setze({raum:e,gefaess:a,saft:t,hahn:n})}Z("kueche");d.haenge(W);if(d.fehler)F.parentElement.classList.add("ohne");else{d.onFertig=r=>le(r,!1),d.onUeberlauf=()=>le(d.menge,!0),addEventListener("glaslage",X),new ResizeObserver(se).observe(W),new IntersectionObserver(([r])=>{d.ruhe(!r.isIntersecting),r.isIntersecting||C()}).observe(F),se(),I(!0),w.disabled=!1,F.classList.add("da"),w.addEventListener("pointerdown",r=>{if(!r.button){try{w.setPointerCapture(r.pointerId)}catch{}he()}});for(let r of["pointerup","pointercancel","lostpointercapture","blur"])w.addEventListener(r,C);w.addEventListener("contextmenu",r=>r.preventDefault()),w.addEventListener("keydown",r=>{(r.key===" "||r.key==="Enter")&&(T!=="fertig"&&r.preventDefault(),r.repeat||he())}),w.addEventListener("keyup",r=>{(r.key===" "||r.key==="Enter")&&C()}),w.addEventListener("click",()=>void ze()),document.addEventListener("visibilitychange",()=>{document.hidden&&C()}),document.querySelectorAll(".do-looks input").forEach(r=>{r.addEventListener("change",async()=>{C(),T="wartet",await d.leere(!0),Z(r.value),I(!0)}),r.checked&&r.value!=="kueche"&&Z(r.value)})}})();
