// Nova Karum: one universe, one set of particles. The same points of light rearrange into every form on the page.
// Arrival is a point, Marcher a line, Deal Cowboy a loop, Worldwright a world, Space Cowboy a galaxy.
(() => {
const $=i=>document.getElementById(i),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const star=(x,cx,cy,r,inner=.2)=>{x.beginPath();for(let k=0;k<16;k++){const a=k*Math.PI/8,q=k%2?r*inner:(k%4?r*.55:r);x.lineTo(cx+Math.sin(a)*q,cy-Math.cos(a)*q)}x.closePath()};
const hash=s=>{let h=2166136261;for(const c of s.trim().toLowerCase().normalize())h=Math.imul(h^c.codePointAt(0),16777619);return h>>>0};
const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const L=(x,...p)=>{x.beginPath();for(let i=0;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.stroke()}, D=(x,a,b,r)=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()};
// Each sign is drawn in a box from -1 to 1.
const SIGNS=[
 x=>{star(x,0,0,.95,.34);x.fill()},                                                                   // nova
 x=>{D(x,0,0,.4);for(let k=0;k<12;k++){const a=k*Math.PI/6;L(x,Math.cos(a)*.56,Math.sin(a)*.56,Math.cos(a)*.92,Math.sin(a)*.92)}}, // sun
 x=>{x.beginPath();x.moveTo(-.95,.1);x.quadraticCurveTo(0,1.15,.95,.1);x.quadraticCurveTo(0,.62,-.95,.1);x.fill();L(x,0,.6,0,-.9);x.beginPath();x.moveTo(.1,-.85);x.lineTo(.72,.18);x.lineTo(.1,.18);x.fill()}, // ship
 x=>{for(const y of[-.6,0,.6]){x.beginPath();for(let u=-1;u<=1.01;u+=.1)x.lineTo(u*.92,y+Math.sin(u*Math.PI*2)*.17);x.stroke()}}, // river
 x=>{L(x,0,.95,0,-.8);for(const y of[-.55,-.15,.25,.65]){L(x,0,y+.18,-.5,y-.16);L(x,0,y+.18,.5,y-.16)}}, // grain
 x=>{for(let k=0;k<4;k++){const w=.95-k*.23;x.fillRect(-w,.55-k*.42,w*2,.32)}},                        // tower
 x=>{for(let k=0;k<4;k++)L(x,-.7,-.45+k*.42,0,-.9+k*.42,.7,-.45+k*.42)},                              // road
 x=>{for(let k=0;k<8;k++){const a=k*Math.PI/4;D(x,Math.cos(a)*.62,Math.sin(a)*.62,.24)}D(x,0,0,.24)}, // rosette
 x=>{L(x,0,-.8,0,.9);L(x,-.8,-.55,.8,-.55);for(const s of[-1,1]){L(x,s*.75,-.55,s*.45,.1);L(x,s*.75,-.55,s*1,.1);x.beginPath();x.arc(s*.72,.1,.3,0,Math.PI);x.fill()}L(x,-.4,.9,.4,.9)}, // scales
 x=>{x.beginPath();x.moveTo(-.35,-.5);x.quadraticCurveTo(-1.25,.9,0,.92);x.quadraticCurveTo(1.25,.9,.35,-.5);x.fill();x.beginPath();x.moveTo(-.5,-.95);x.lineTo(.5,-.95);x.lineTo(.22,-.62);x.lineTo(-.22,-.62);x.fill()}, // bag
 x=>{L(x,-.55,.95,-.55,-.95);L(x,.55,.95,.55,-.95);for(const y of[-.7,-.28,.14,.56])L(x,-.55,y,.55,y)}, // ladder
 x=>{x.beginPath();x.moveTo(-.95,0);x.quadraticCurveTo(0,-1,.95,0);x.quadraticCurveTo(0,1,-.95,0);x.stroke();D(x,0,0,.3)}, // eye
 x=>{L(x,0,.95,0,-.1);for(let k=-3;k<=3;k++){const a=k*.42;L(x,0,-.1,Math.sin(a)*.9,-.1-Math.cos(a)*.8)}L(x,-.5,.95,.5,.95)}, // palm
 x=>{x.strokeRect(-.62,-.85,1.24,1.7);for(const y of[-.5,-.15,.2,.55])L(x,-.34,y,.34,y)}               // tablet
];
const BANDS=[
 (x,w,h)=>{const n=Math.round(w/(h*1.15));for(let k=0;k<n;k++){x.beginPath();x.moveTo(k*w/n,h);x.lineTo((k+.5)*w/n,0);x.lineTo((k+1)*w/n,h);x.fill()}},
 (x,w,h)=>{x.lineWidth=h*.24;const n=Math.round(w/(h*2.4));for(const s of[0,Math.PI]){x.beginPath();for(let u=0;u<=w;u+=2)x.lineTo(u,h/2+Math.sin(u/w*n*2*Math.PI+s)*h*.36);x.stroke()}},
 (x,w,h)=>{const n=Math.round(w/(h*1.2));for(let k=0;k<n;k++)D(x,(k+.5)*w/n,h/2,h*.37)},
 (x,w,h)=>{const n=Math.round(w/(h*.95));for(let k=0;k<n;k++)x.fillRect(k*w/n,0,w/n*.5,h)}
];

// Four signs are picked from a name. The same name always picks the same four.
const pickSigns=n=>{const r=rng(hash(n||'Nova Karum')),pool=SIGNS.map((_,k)=>k);r();return[0,1,2,3].map(()=>pool.splice(Math.floor(r()*pool.length),1)[0])};
const paintSigns=(x,w,h,ids,color,pad)=>{x.clearRect(0,0,w,h);const c=w/4;ids.forEach((id,k)=>{x.save();x.translate((k+.5)*c,h/2);const s=Math.min(c,h)*pad;x.scale(s,s);x.lineWidth=.17;x.lineCap=x.lineJoin='round';x.fillStyle=x.strokeStyle=color;SIGNS[id](x);x.restore()})};
const print=n=>paintSigns($('print').getContext('2d'),640,150,pickSigns(n),'#17307F',.44);print('');

const reduce=matchMedia('(prefers-reduced-motion: reduce)');let still=reduce.matches;
const cv=$('sky'),gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});
if(!gl)document.body.classList.add('flat');
const phone=innerWidth<861,N=phone?30000:64000,R=Math.random,TAU=Math.PI*2;
const gauss=()=>(R()+R()+R()+R()-2)*.9;
const dir=()=>{const z=R()*2-1,a=R()*TAU,q=Math.sqrt(1-z*z);return[q*Math.cos(a),z,q*Math.sin(a)]};
const make=f=>{const a=new Float32Array(N*4);for(let i=0;i<N;i++){const p=f(i);a[i*4]=p[0];a[i*4+1]=p[1];a[i*4+2]=p[2];a[i*4+3]=p[3]}return a};
const dust=(s=3,g=.1)=>{const d=dir(),r=s*(.35+R()*.65);return[d[0]*r*1.7,d[1]*r,d[2]*r*.6-.8,g*R()]};
// Smooth value noise on the sphere, for land and sea.
const land=(x,y,z)=>Math.sin(x*3.1+1.3*Math.sin(y*2.3+.7))+Math.sin(y*3.7+1.7*Math.sin(z*2.1+2))+Math.sin(z*3.3+1.5*Math.sin(x*2.7+4))+.5*Math.sin(x*8+y*6)+.4*Math.sin(z*9-y*7);
// A member's place in the galaxy comes from their number alone, so it never moves.
const place=seed=>{const r=rng(seed);r();const arm=Math.floor(r()*4),d=.42+r()*1.0,a=arm*TAU/4+Math.log(d+.12)*2.7+(r()-.5)*.16;return[Math.cos(a)*d,(r()-.5)*.04,Math.sin(a)*d]};
const SITE='https://www.frontiersyndicate.co',API='https://cbmbvxbrmzlfkqtqqwbp.supabase.co/functions/v1';
const LIVE=/(^|\.)frontiersyndicate\.co$/.test(location.hostname);
let members=[],me=null;try{me=JSON.parse(localStorage.getItem('nk_star')||'null')}catch(e){}
const FORMS={
 nova(i){const u=R();if(u<.10)return dust(3.2,.4);
  if(u<.52){const k=Math.floor(R()*16),a=k*Math.PI/8,long=k%2?.62:k%4?1.05:1.75,q=Math.pow(R(),1.7)*long,t=(1-q/long)*.055+.003;return[Math.cos(a)*q+gauss()*t,Math.sin(a)*q+gauss()*t,gauss()*t*2,clamp(1.1-q*.75,0,1)]}
  if(u<.86){const a=R()*TAU,f=1+.13*Math.sin(a*8)+.05*Math.sin(a*23),r=(.62+Math.pow(R(),2)*.75)*f;return[Math.cos(a)*r,Math.sin(a)*r*.96,gauss()*.35,clamp(1.05-r*.8+gauss()*.2,0,1)]}
  const d=dir(),r=Math.pow(R(),2.2)*.36;return[d[0]*r,d[1]*r,d[2]*r,1]},
 point(i){if(R()<.24)return dust(3,.05);const d=dir(),r=Math.pow(R(),3.2)*.2;return[d[0]*r,d[1]*r,d[2]*r,.18]},
 edge(i){const u=R();if(u<.08)return dust(3,.1);
  if(u<.34){const x=(R()*2-1)*2.6;return[x,.02+gauss()*.006,-.55+gauss()*.01,.92]}
  if(u<.44){const x=(R()*2-1)*2.4;return[x,.03+Math.pow(R(),2.4)*.75,-.55,.5*R()]}
  const nx=96,nz=44,x=(Math.floor(R()*nx)/(nx-1)*2-1)*2.6,z=Math.floor(R()*nz)/(nz-1);return R()<.5?[x,0,-.55+z*2.6,.04]:[(R()*2-1)*2.6,0,-.55+z*2.6,.04]},
 loop(i){const u=R();if(u<.08)return dust(3,.2);
  if(u<.26){const s=R()<.5?1:-1,d=dir(),r=.17*(R()<.8?1:Math.pow(R(),.5));return[s*1.02+d[0]*r,d[1]*r,d[2]*r,s>0?1:0]}
  const s=i%2,a=R()*TAU,tw=a*7+s*Math.PI,q=.075+gauss()*.010,rr=.92+Math.cos(tw)*q;return[Math.cos(a)*rr*1.1,Math.sin(a)*rr*.86,Math.sin(tw)*q+gauss()*.008,s?.95:.04]},
 world(i){const u=R();if(u<.07)return dust(3,.2);
  if(u<.17){const a=R()*TAU,r=1.32+Math.floor(R()*4)*.055+gauss()*.004;return[Math.cos(a)*r,gauss()*.004,Math.sin(a)*r,.85]}
  let d=dir(),v=land(...d);for(let k=0;k<3&&v<.35&&R()<.85;k++){d=dir();v=land(...d)}
  if(v>.35){const h=1+(R()<.06?R()*.13:.012*R());return[d[0]*h,d[1]*h,d[2]*h,v>1.5?.95:.55]}
  const la=Math.round(Math.asin(d[1])/TAU*48)/48*TAU,c=Math.cos(la),q=Math.atan2(d[2],d[0]);return[Math.cos(q)*c*.99,Math.sin(la)*.99,Math.sin(q)*c*.99,.02]},
 galaxy(i){const u=R();if(u<.08)return dust(3.4,.4);
  if(u<.26){const d=dir(),r=Math.pow(R(),2)*.36;return[d[0]*r,d[1]*r*.62,d[2]*r,1]}
  const arm=Math.floor(R()*4),r=.14+Math.pow(R(),.72)*1.55,a=arm*TAU/4+Math.log(r+.12)*2.7,w=.05+.10*r;if(u<.32){const k=Math.floor(R()*14),rr=.45+k*.075,aa=k*2.4,d=dir();return[Math.cos(aa)*rr+d[0]*.035,d[1]*.035,Math.sin(aa)*rr+d[2]*.035,1]}
  return[Math.cos(a)*r+gauss()*w,gauss()*.045*(1.3-r*.5),Math.sin(a)*r+gauss()*w,clamp(1.05-r*.62+gauss()*.25,0,1)]},
 burst(i){const d=dir(),u=R(),r=u<.5?1.35+gauss()*.1:.35+Math.pow(R(),.6)*2.3;const f=1+.09*Math.sin(d[0]*9)*Math.sin(d[1]*8);return[d[0]*r*f*1.2,d[1]*r*f,d[2]*r*f*.8,R()<.45?1:.1]},
 book(i){if(R()<.05)return dust(3,.2);const row=Math.floor(R()*13),col=Math.floor(R()*30),seed=(row*37+col*17)%11;if(seed<2&&R()<.9)return[(R()*2-1)*1.5,.98-row*.163-.07,0,.03];const t=R(),s=seed%3;return[-1.5+col*.1034+(s===1?t*.075:t*.012*(1-t)*4)+gauss()*.004,1-row*.163-(s===1?.045:t*.095),gauss()*.004,seed===7?1:.06]},
 port(i){const u=R();if(u<.10)return dust(3,.2);if(u<.24){const k=Math.floor(R()*8),a=k*Math.PI/4,q=Math.pow(R(),1.5)*(k%2?.22:.44);return[Math.cos(a)*q,0,Math.sin(a)*q,1]}
  const k=Math.floor(R()*7),r=.62+k*.17,a=Math.PI*(-.08+R()*1.16);return[Math.cos(a)*r,gauss()*.006,Math.sin(a)*r,k%3===0?.75:.03]}
};
// The seal: four signs wrapped round a cylinder.
const sealForm=n=>{const w=640,h=170,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});paintSigns(x,w,h,pickSigns(n),'#fff',.44);
  const d=x.getImageData(0,0,w,h).data,on=[];for(let k=3;k<d.length;k+=4)if(d[k]>120)on.push((k-3)/4);const Y=TAU*.72/w*h;
  return make(()=>{const u=R();if(u<.05)return dust(3,.2);if(u<.72){const p=on[Math.floor(R()*on.length)],a=((p%w)+R())/w*TAU,y=.5-(Math.floor(p/w)+R())/h;return[Math.cos(a)*.73,y*Y,-Math.sin(a)*.73,.04]}
    const a=R()*TAU;if(u<.9){const e=R()<.5?1:-1,k=Math.floor(R()*4);return[Math.cos(a)*(.75-k*.004),e*(.60+k*.035),Math.sin(a)*(.75-k*.004),1]}return[Math.cos(a)*.7,(R()*2-1)*.58,Math.sin(a)*.7,.03]})};

// One stop for each section: which form, where it sits, how it turns. off is [x,y,scale]; x counts in half screen widths.
const STOPS=[
 {id:'top',f:'nova',off:[.0,.30,1.05],ph:[0,.42,.66],spin:0,roll:.035,tilt:0},
 {id:'arrive',f:'point',off:[.36,.04,1],ph:[0,.4,.8],spin:.3,tilt:0},
 {id:'marcher',f:'edge',off:[.30,.0,1.15],ph:[0,.34,.95],spin:0,tilt:.30,wave:1},
 {id:'deal',f:'loop',off:[.44,.02,1.02],ph:[0,.42,.58],spin:0,roll:.16,tilt:-.42},
 {id:'world',f:'world',off:[.42,.02,1.12],ph:[0,.44,.60],spin:.16,tilt:.36,cull:1},
 {id:'space',f:'galaxy',off:[.50,.04,1.3],ph:[0,.42,.72],spin:.10,tilt:.72},
 {id:'rule-zero',f:'point',off:[.62,.05,.8],ph:[0,.45,.8],spin:.8,tilt:0},
 {id:'next',f:'burst',off:[.62,.05,1.1],ph:[0,.4,1.1],spin:.05,tilt:.2,day:1},
 {id:'ideas',f:'book',off:[.42,.0,1.45],ph:[.2,.1,.95],spin:0,yaw:-.35,tilt:-.1,day:1,dim:.17},
 {id:'sign',f:'seal',off:[.44,.0,1.12],ph:[0,.48,.60],spin:.42,tilt:.16,day:1,cull:1},
 {id:'enter',f:'port',off:[-.52,.52,.56],ph:[0,.62,.42],spin:0,tilt:.8,day:1,dim:.9}];
STOPS.forEach(s=>s.el=$(s.id));

const VS=`precision highp float;attribute vec4 a,b;attribute vec3 r;uniform mat3 Ra,Rb;uniform vec3 Oa,Ob;uniform vec2 W,C,M;uniform float m,t,asp,px,wipe,dim,ph;uniform vec2 sun;varying vec4 v;
float wv(vec3 p){return .10*sin(p.x*2.3+t*.5)*sin(p.z*2.7-t*.7)+.05*sin(p.x*5.1-t*.6+p.z*3.);}
void main(){float d=clamp(m*1.55-r.x*.55,0.,1.);d=d*d*(3.-2.*d);vec3 p=a.xyz,q=b.xyz;p.y+=W.x*wv(p)*smoothstep(-.6,.4,p.z);q.y+=W.y*wv(q)*smoothstep(-.6,.4,q.z);p=Ra*p;q=Rb*q;
float cull=mix(mix(1.,smoothstep(-.25,.35,p.z),C.x),mix(1.,smoothstep(-.25,.35,q.z),C.y),d);
vec3 w=mix(p*Oa.z,q*Ob.z,d);float s=sin(3.14159*d);w+=s*.42*vec3(sin(w.y*3.+r.y*6.28+t*.4),cos(w.z*3.+r.x*6.28),sin(w.x*3.+r.y*9.));w+=.006*vec3(sin(t+r.x*40.),cos(t*.9+r.y*40.),0.);
float z=3.4-w.z;vec2 o=mix(Oa.xy,Ob.xy,d);o.x*=asp;vec2 e=w.xy*1.9/z+o,f=e-M;e+=normalize(f+1e-4)*.10*exp(-dot(f,f)*16.);
gl_Position=z<.3?vec4(0.,0.,9.,1.):vec4(e.x/asp,e.y,0.,1.);float tw=.75+.25*sin(t*2.+r.y*60.);gl_PointSize=max(1.,r.z*px/z);
float L=1.-smoothstep(wipe-.06,wipe,distance(e,sun)),g=mix(a.w,b.w,d);vec3 night=mix(vec3(.45,.86,1.),vec3(1.,.70,.22),g),day=mix(vec3(.09,.19,.62),vec3(.93,.60,.02),g);
float text=ph>.5?smoothstep(-.35,.15,e.y):smoothstep(-.42,.2,e.x/asp);v=vec4(mix(night,day,L),L);float al=tw*cull*dim*mix(1.,mix(.05,1.,text),step(.5,ph)+(1.-step(.5,ph))*step(.02,o.x));v.rgb*=1.;v.a=L+floor(al*63.)*2.;}`;
const FS=`precision mediump float;varying vec4 v;void main(){float al=floor(v.a/2.+.001),L=v.a-al*2.;al/=63.;float d=length(gl_PointCoord-.5)*2.;float c=mix(exp(-d*d*4.)*.95,smoothstep(1.,.35,d)*.8,L)*al;if(d>1.)discard;gl_FragColor=vec4(v.rgb*c,c*L);}`;
const BV=`attribute vec2 a;varying vec2 u;void main(){u=a;gl_Position=vec4(a,0.,1.);}`;
const BF=`precision highp float;varying vec2 u;uniform float asp,wipe,glow,heat;uniform vec2 sun;void main(){vec2 p=vec2(u.x*asp,u.y);float d=distance(p,sun);
vec3 n=mix(vec3(.018,.036,.105),vec3(.03,.07,.23),exp(-d*d*.7))+mix(vec3(.10,.42,.62),vec3(.95,.58,.16),heat)*glow*(.30*exp(-d*d*9.)+.10*exp(-d*1.9));
float L=1.-smoothstep(wipe-.03,wipe,d),q=(d-wipe)*7.,r=exp(-q*q)*step(.01,wipe);vec3 c=mix(n,vec3(1.),L);c=mix(c,vec3(1.,.78,.34),r*.85);
c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c,1.);}`;
let sizes,galaxy,P,B,U={},V={},buf={},rb,qb,W,H,asp,count=N;
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);return p};
const upload=(k,d)=>{buf[k]=buf[k]||gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf[k]);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW)};
const loc=(p,o,list)=>list.split(' ').forEach(n=>o[n]=gl.getUniformLocation(p,n));
const start=()=>{P=prog(VS,FS);B=prog(BV,BF);loc(P,U,'Ra Rb Oa Ob W C M m t asp px wipe dim ph sun');loc(B,V,'asp wipe glow heat sun');
  for(const k in FORMS){const d=make(FORMS[k]);if(k==='galaxy')galaxy=d;upload(k,d)}upload('seal',sealForm(''));upload('seal2',sealForm(''));
  const r=new Float32Array(N*3);for(let i=0;i<N;i++){r[i*3]=R();r[i*3+1]=R();r[i*3+2]=i%160===0?5:.8+Math.pow(R(),5)*2.2}rb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,rb);gl.bufferData(gl.ARRAY_BUFFER,r,gl.STATIC_DRAW);sizes=r;light();
  qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)};
// The first points in the buffer are the members, largest and brightest.
const light=()=>{if(!gl||!galaxy)return;const all=me&&!members.some(m=>m[0]===me.seed)?[...members,[me.seed,me.side]]:members;all.slice(-1200).forEach(([seed,side],i)=>{const p=place(seed);galaxy.set([p[0],p[1],p[2],side?1:.12],i*4);sizes[i*3+1]=.1;sizes[i*3+2]=me&&seed===me.seed?13:8.5});upload('galaxy',galaxy);gl.bindBuffer(gl.ARRAY_BUFFER,rb);gl.bufferData(gl.ARRAY_BUFFER,sizes,gl.STATIC_DRAW)};
const size=()=>{const d=Math.min(devicePixelRatio||1,phone?2:1.6);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;asp=W/H};
const rot=(s,t)=>{const y=(s.spin||0)*t+(s.yaw||0),x=s.tilt||0,z=(s.roll||0)*t,cy=Math.cos(y),sy=Math.sin(y),cx=Math.cos(x),sx=Math.sin(x),cz=Math.cos(z),sz=Math.sin(z);
  // roll, then turn, then tilt towards the viewer
  const a=[[cy*cz,-cy*sz,sy],[sz,cz,0],[-sy*cz,sy*sz,cy]],m=[a[0],a[1].map((v,k)=>v*cx-a[2][k]*sx),a[1].map((v,k)=>v*sx+a[2][k]*cx)];return[m[0][0],m[1][0],m[2][0],m[0][1],m[1][1],m[2][1],m[0][2],m[1][2],m[2][2]]};
const off=s=>innerWidth<861?s.ph:s.off;
// Where the scroll is, as a number between stops.
const where=()=>{const c=scrollY+innerHeight/2;let i=0,ys=STOPS.map(s=>s.y);while(i<ys.length-2&&c>ys[i+1])i++;return clamp(i+(c-ys[i])/(ys[i+1]-ys[i]),0,STOPS.length-1)};
const measure=()=>STOPS.forEach(s=>{const r=s.el.getBoundingClientRect();s.y=r.top+scrollY+(s.el.id==='ideas'?innerHeight*.5:r.height/2)});
let pos=0,t=0,last=0,req=0,intro=still?1:0,sealM=1,sealPend=null,mx=9,my=9,tx=9,ty=9,slow=0;
const draw=()=>{const i=Math.min(STOPS.length-2,Math.floor(pos)),fr=pos-i;let A=STOPS[i],Z=STOPS[i+1],m=sm(.24,.76,fr),ka=A.f,kb=Z.f;
  if(intro<1){Z=STOPS[0];A={...STOPS[1],off:STOPS[0].off,ph:STOPS[0].ph};m=1-Math.pow(1-intro,3);ka='point';kb='nova'}
  else if(sealM<1&&pos>8.5&&pos<9.5){A=Z=STOPS[9];ka='seal2';kb='seal';m=sealM}
  const w6=pos<6?0:pos>=7?1:sm(.18,.60,pos-6),oA=off(A),oZ=off(Z),oS=off(STOPS[6]),sun=[oS[0]*asp,oS[1]],wipe=w6*(asp*(1+Math.abs(oS[0]))+1.6);
  if(pos>6&&pos<7)m=sm(.14,.7,pos-6);
  const fx=(oA[0]*(1-m)+oZ[0]*m)*asp,fy=oA[1]*(1-m)+oZ[1]*m,s2=pos>6&&pos<7?sun:[fx,fy];
  gl.viewport(0,0,cv.width,cv.height);gl.disable(gl.BLEND);gl.useProgram(B);gl.bindBuffer(gl.ARRAY_BUFFER,qb);[0,1,2].forEach(k=>gl.disableVertexAttribArray(k));const al=gl.getAttribLocation(B,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
  gl.uniform1f(V.asp,asp);gl.uniform1f(V.wipe,wipe);gl.uniform1f(V.glow,intro<1?.4+1.6*Math.sin(Math.PI*intro):pos>5.5&&pos<7?1+2*sm(6,6.25,pos):.8);gl.uniform1f(V.heat,pos<.5?.85:clamp((pos-1)/4,0,1));gl.uniform2fv(V.sun,s2);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(P);
  for(const[n,b,c]of[['a',buf[ka],4],['b',buf[kb],4],['r',rb,3]]){const l=gl.getAttribLocation(P,n);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,c,gl.FLOAT,false,0,0)}
  gl.uniformMatrix3fv(U.Ra,false,rot(A,t));gl.uniformMatrix3fv(U.Rb,false,rot(Z,t));gl.uniform3fv(U.Oa,oA);gl.uniform3fv(U.Ob,oZ);gl.uniform2f(U.W,A.wave||0,Z.wave||0);gl.uniform2f(U.C,A.cull||0,Z.cull||0);gl.uniform2f(U.M,mx,my);
  gl.uniform1f(U.m,m);gl.uniform1f(U.t,t);gl.uniform1f(U.asp,asp);gl.uniform1f(U.px,cv.height/205);gl.uniform1f(U.wipe,wipe);gl.uniform1f(U.dim,(A.dim||1)*(1-m)+(Z.dim||1)*m);gl.uniform1f(U.ph,innerWidth<861&&pos>.6?1:0);gl.uniform2fv(U.sun,sun);
  gl.drawArrays(gl.POINTS,0,count);
  // The name beside your own star, only while the galaxy is up.
  const near=me&&Math.abs(pos-5)<.18&&intro>=1;tag.classList.toggle('show',!!near);if(near){const S=STOPS[5],o=off(S),r=rot(S,t),p=place(me.seed),q=[0,1,2].map(k=>(r[k]*p[0]+r[k+3]*p[1]+r[k+6]*p[2])*o[2]),d=3.4-q[2];tag.style.transform=`translate(${((q[0]*1.9/d/asp+o[0])*.5+.5)*W}px,${(.5-(q[1]*1.9/d+o[1])*.5)*H}px)`}};
const tag=$('mine');if(me)tag.firstElementChild.textContent=me.name||'You';
// ---------- Sound: one more layer for each rank. Off until someone turns it on. ----------
const sound=(()=>{let ac,out,layers=[],on=false,was=0;const btn=$('sound');
  const build=()=>{ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=0;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;out.lp=lp;
    const dl=ac.createDelay(1),fb=ac.createGain(),wet=ac.createGain();dl.delayTime.value=.43;fb.gain.value=.45;wet.gain.value=.35;lp.connect(out);lp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(out);out.connect(ac.destination);
    // point, line, loop, world, star: root, fifth, octave, third, shimmer
    layers=[[55,'sine',.55],[82.5,'sine',.30],[110,'triangle',.20],[138.6,'triangle',.13],[330,'sine',.06]].map(([f,type,v],i)=>{const g=ac.createGain();g.gain.value=0;g.connect(lp);[-1,1].forEach(s=>{const o=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain();o.type=type;o.frequency.value=f;o.detune.value=s*(3+i);l.frequency.value=.05+i*.023;lg.gain.value=2.5;l.connect(lg);lg.connect(o.detune);o.connect(g);o.start();l.start()});return{g,v}})};
  const to=(p,v,s)=>p.setTargetAtTime(v,ac.currentTime,s);
  const boom=()=>{const n=ac.createBufferSource(),b=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2.2);n.buffer=b;const f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.setValueAtTime(90,ac.currentTime);f.frequency.exponentialRampToValueAtTime(2600,ac.currentTime+.5);f.frequency.exponentialRampToValueAtTime(140,ac.currentTime+2.8);g.gain.value=.5;n.connect(f);f.connect(g);g.connect(out);n.start()};
  return{follow(p){if(!on)return;const r=p<.5?2:clamp(p,1,5),dark=p>5.6&&p<6.3;layers.forEach((l,i)=>to(l.g.gain,dark?(i?0:l.v*.6):l.v*clamp(r-i,0,1),.5));to(out.lp.frequency,p>6.4?2200:500+r*170,.6);if(was<6.32&&p>=6.32&&p<6.9)boom();was=p},
    seal(ids){if(!on)return;ids.forEach((id,k)=>{const o=ac.createOscillator(),g=ac.createGain(),t0=ac.currentTime+k*.16;o.type='triangle';o.frequency.value=220*Math.pow(2,[0,2,4,7,9,12,14,16,19,21,24,26,28,31][id]/12);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.16,t0+.015);g.gain.exponentialRampToValueAtTime(.0008,t0+1.6);o.connect(g);g.connect(out.lp);o.start(t0);o.stop(t0+1.7)})},
    set(v){try{if(v&&!ac)build()}catch(e){return}on=v;btn.setAttribute('aria-pressed',v);btn.lastElementChild.textContent=v?'Sound on':'Sound off';if(!ac)return;if(v)ac.resume();to(out.gain,v?.32:0,v?1.2:.15);was=pos;if(v)this.follow(pos);else setTimeout(()=>{if(!on)ac.suspend()},900)},
    hush(h){if(ac&&on)h?ac.suspend():ac.resume()},toggle(){this.set(!on)}}})();
$('sound').addEventListener('click',()=>sound.toggle());
const rail=[...$('rail').children];let shown=-1,day=null;
const chrome=()=>{sound.follow(pos);const k=Math.round(pos),d=pos>6.42;if(d!==day){day=d;document.body.classList.toggle('isday',d)}if(k!==shown){shown=k;$('rail').classList.toggle('show',k>0&&k<6);rail.forEach((a,i)=>i+1===k?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'));STOPS.forEach((s,i)=>s.el.classList.toggle('on',i===k||(i<k)))}};
const frame=n=>{const raw=(n-last)/1000||0,dt=Math.min(.05,raw);last=n;t+=dt;pos+=(where()-pos)*(1-Math.exp(-dt*7));if(intro<1)intro=Math.min(1,intro+dt/2.4);if(sealM<1)sealM=Math.min(1,sealM+dt/1.5);
  mx+=(tx-mx)*Math.min(1,dt*9);my+=(ty-my)*Math.min(1,dt*9);
  if(raw>.03&&raw<.5){if(++slow>40&&count>9000&&!self.KARUM_FULL){count=Math.floor(count*.7);slow=0}}else slow=Math.max(0,slow-.5);
  draw();chrome();req=still?0:requestAnimationFrame(frame)};
const go=()=>{if(still||req||!gl)return;last=performance.now();req=requestAnimationFrame(frame)};
const rest=()=>{cancelAnimationFrame(req);req=0;intro=sealM=1;pos=where();if(gl){const q=pos,f=q%1;if(reduce.matches)pos=Math.round(q);draw();pos=q}chrome()};

measure();if(gl){start();size();cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(req);req=0});cv.addEventListener('webglcontextrestored',()=>{buf={};start();still?rest():go()})}
pos=where();if(pos>.4)intro=1;chrome();still||!gl?rest():go();
addEventListener('scroll',()=>{if(still||!gl)requestAnimationFrame(rest)},{passive:true});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{measure();if(gl){size();if(still)rest()}},120)});document.fonts.ready.then(measure);new ResizeObserver(measure).observe(document.body);
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tx=(e.clientX/innerWidth*2-1)*asp;ty=1-e.clientY/innerHeight*2;if(mx>8){mx=tx;my=ty}},{passive:true});
document.addEventListener('visibilitychange',()=>{sound.hush(document.hidden);if(document.hidden){cancelAnimationFrame(req);req=0}else go()});
const pb=$('pause'),set=v=>{still=v;pb.textContent=v?'Play motion':'Pause motion';v?rest():go()};if(still)pb.textContent='Play motion';pb.addEventListener('click',()=>set(!still));reduce.addEventListener('change',()=>set(reduce.matches));
// Signing: the light rearranges into your seal.
let wait,cur='';const sign=()=>{clearTimeout(wait);const n=$('seal-name').value.trim();if(n===cur)return;if(gl){upload('seal2',sealForm(cur));upload('seal',sealForm(n));sealM=still?1:0}cur=n;print(n);sound.seal(pickSigns(n));$('said').textContent=n?`These four signs belong to ${n}. The same name always cuts the same seal.`:'These four signs belong to Nova Karum. Type your name to see yours.';if(still)rest();makeCard(n)};
$('seal-name').addEventListener('input',()=>{clearTimeout(wait);wait=setTimeout(sign,600)});$('seal-form').addEventListener('submit',e=>{e.preventDefault();sign()});

// ---------- The seal as a picture people can post ----------
const card=async name=>{await document.fonts.ready;const w=1080,h=1350,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),r=rng(hash(name)+7);
  const g=x.createRadialGradient(w/2,520,20,w/2,520,820);g.addColorStop(0,'#1B3C9C');g.addColorStop(.45,'#0B1A4E');g.addColorStop(1,'#050A1C');x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let k=0;k<420;k++){x.globalAlpha=.15+r()*.6;x.fillStyle=r()<.3?'#F4B942':'#8FE3F2';x.beginPath();x.arc(r()*w,r()*h,.5+Math.pow(r(),6)*3.2,0,7);x.fill()}x.globalAlpha=1;
  // Four signs on a ring, cut from points of light.
  const ids=pickSigns(name),S=430,m=document.createElement('canvas');m.width=m.height=S;const mx=m.getContext('2d',{willReadFrequently:true});
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b],k)=>{mx.clearRect(0,0,S,S);mx.save();mx.translate(S/2,S/2);mx.scale(S*.36,S*.36);mx.lineWidth=.17;mx.lineCap=mx.lineJoin='round';mx.fillStyle=mx.strokeStyle='#fff';SIGNS[ids[k]](mx);mx.restore();const d=mx.getImageData(0,0,S,S).data,cx=w/2+a*150,cy=520+b*150,z=.68;
    for(let i=0;i<S*S;i+=1)if(d[i*4+3]>120&&r()<.16){x.globalAlpha=.35+r()*.65;x.fillStyle=k%2?'#FFD27A':'#A8ECF8';x.beginPath();x.arc(cx+(i%S-S/2)*z,cy+(Math.floor(i/S)-S/2)*z,.7+r()*1.1,0,7);x.fill()}});
  for(let k=0;k<5200;k++){const a=r()*TAU,q=372+(k%4)*13+(r()-.5)*3;x.globalAlpha=.25+r()*.65;x.fillStyle=k%4===3?'#8FE3F2':'#F4B942';x.beginPath();x.arc(w/2+Math.cos(a)*q,520+Math.sin(a)*q,.6+r(),0,7);x.fill()}x.globalAlpha=1;
  x.textAlign='center';x.fillStyle='#fff';let f=104;if('fontStretch'in x)x.fontStretch='expanded';do{x.font=`680 ${f}px "Mona Sans",Arial,sans-serif`;f-=4}while(x.measureText(name).width>w-140&&f>34);x.fillText(name,w/2,1090);
  x.font='500 38px "Mona Sans",Arial,sans-serif';x.fillStyle='#D5DEF3';x.fillText('has signed the new world.',w/2,1156);
  x.font='640 34px "Mona Sans",Arial,sans-serif';x.fillStyle='#F4B942';x.fillText('Nova Karum Syndicate',w/2,1262);x.font='400 28px "Mona Sans",Arial,sans-serif';x.fillStyle='#AEBBDA';x.fillText('frontiersyndicate.co/sign',w/2,1302);
  return new Promise(ok=>c.toBlob(ok,'image/png'))};
const linkFor=n=>`${SITE}/?utm_source=seal&utm_medium=share&utm_campaign=nova_karum&seal=${encodeURIComponent(n)}#sign`;
const share=$('share'),note=$('share-note');let file=null,url='';
const makeCard=async n=>{share.hidden=!n;file=null;note.textContent='';if(!n)return;const b=await card(n);if(cur!==n||!b)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);file=new File([b],'nova-karum-seal.png',{type:'image/png'});$('card').src=url;$('card').alt=`Share picture: the seal of ${n}`;const a=$('save');a.href=url;a.hidden=!LIVE;
  $('send').hidden=!(LIVE&&navigator.canShare&&navigator.canShare({files:[file]}));if(!LIVE)note.textContent='Saving and sharing work on the live site.'};
$('send').addEventListener('click',()=>{if(file)navigator.share({files:[file],text:'I signed the new world. Cut your own seal:',url:linkFor(cur)}).catch(()=>{})});
$('copy').addEventListener('click',()=>navigator.clipboard.writeText(linkFor(cur)).then(()=>note.textContent='Link copied. Anyone who opens it sees your seal, then cuts their own.',()=>note.textContent=linkFor(cur)));
const signed=new URLSearchParams(location.search).get('seal');
if(signed){const n=signed.replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,60);if(n){$('seal-name').value=n;sign();$('sign-title').textContent=`${n} has signed.`;$('sign-text').textContent='Now it\'s your turn. Type your own name and cut your seal.';share.hidden=true}}

// ---------- The real universe ----------
const tally=()=>{const n=members.length+(me&&!members.some(m=>m[0]===me.seed)?1:0);if(n>=25)$('count').textContent=`${n.toLocaleString('en')} people are shining in it right now.`};
if(LIVE)fetch(API+'/stars').then(r=>r.json()).then(j=>{members=(j.stars||[]).filter(s=>Number.isFinite(s[0]));light();tally()}).catch(()=>{});
window.karumStar=(id,name,side)=>{me={seed:hash(String(id)),name:name.split(/\s+/)[0].slice(0,24),side};try{localStorage.setItem('nk_star',JSON.stringify(me))}catch(e){}tag.firstElementChild.textContent=me.name;light();tally();if(still)rest();const f=$('seal-name');if(!f.value.trim()||signed){f.value=name;sign()}};
})();
