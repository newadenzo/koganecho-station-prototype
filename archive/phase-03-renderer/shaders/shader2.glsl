#extension GL_OES_standard_derivatives : enable
#define HAS_DERIVATIVE 1
#extension GL_EXT_shader_texture_lod : enable
#define HAS_GRADIENT 1
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 vP,vN,vC,shadowCoord;varying vec2 vUV;varying float eyeDepth;uniform sampler2D tex,shadowTex,aoTex,aoDepthTex;uniform float aoStrength,fastMode;uniform float shadowStrength,shadowPixel;uniform vec3 cam,sky,sun,airTint,skyZenith,skyGlow;uniform float skyWarm;uniform float daylight,cloud,wet,emissive,dirt,photo,irregular,facade,viaduct;uniform float vehicleSurface,paintWall,nightKind,foliage,lightMode,lightTime,optical;
uniform vec3 photoMean;
uniform float filmicMode,exposure,grainPhase,grainScale;
uniform vec2 frameSize;
uniform sampler2D grainTex;
// Extended sRGB transfer: the upper branch deliberately permits values > 1
// until display mapping. Alpha, UVs and material weights remain linear scalars.
vec3 srgbLinear(vec3 v){
 v=max(v,0.);
 return mix(v/12.92,pow((v+.055)/1.055,vec3(2.4)),step(vec3(.04045),v));
}
vec3 linearSrgb(vec3 v){
 v=max(v,0.);
 return mix(v*12.92,1.055*pow(v,vec3(1./2.4))-.055,step(vec3(.0031308),v));
}
vec3 workColor(vec3 c){if(filmicMode<.5)return c;return srgbLinear(c);}
// Display-referred film finish; monochromatic fine grain (not geometric noise).
// The restrained screen-space falloff is independent of camera heading and time.
vec3 filmFinish(vec3 rgb,float grainWeight){
 if(filmicMode<1.5)return rgb;
 float l=clamp(dot(rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float curve=l*l*(3.-2.*l);
 float target=mix(l,curve,.37);
 vec3 graded=mix(rgb+vec3(target-l),rgb*(target/max(l,.0001)),.40);
 vec2 q=gl_FragCoord.xy/max(frameSize,vec2(1.))*2.-1.;
 float radius=dot(q,q)*.5;
 graded*=1.-.16*smoothstep(.26,1.,radius);
 vec2 pixel=floor(gl_FragCoord.xy/max(1.,grainScale));
 float noise=texture2D(grainTex,(pixel+vec2(grainPhase*73.,grainPhase*131.)+.5)/512.).r*2.-1.;
 float mid=4.*l*(1.-l);
 graded+=vec3(noise*.023*(.30+.70*mid)*grainWeight);
 return clamp(graded,0.,1.);
}
vec3 toDisplay(vec3 c){
 if(filmicMode<.5)return c;
 vec3 x=max(c,0.)*exposure;
 // Neutral shoulder: retain diffuse midtones and the hue of painted signs,
 // compress only the bright end, with a smooth derivative at the knee.
 float peak=max(x.r,max(x.g,x.b)),knee=.48;
 float rolled=min(peak,knee)+(1.-knee)*(1.-exp(-max(0.,peak-knee)/(1.-knee)));
 x*=rolled/max(peak,.00001);
 return linearSrgb(x);
}

// Three main lamp states; failing tubes dip briefly and asynchronously, never strobe.
float lampLevel(float mode){
 if(mode<1.5)return 1.;
 if(mode<2.5)return .55;
 float group=clamp(mode-3.,0.,2.);
 float period=19.1+group*8.3;
 float t=mod(lightTime+group*7.37+3.8,period);
 float dip=smoothstep(.10,.29,t)*(1.-smoothstep(.46,.76,t));
 float after=smoothstep(.92,1.12,t)*(1.-smoothstep(1.22,1.52,t));
 return .87-.56*dip-.23*after;
}
float rnd(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float smoothNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1.,0.)),f.x),mix(rnd(i+vec2(0.,1.)),rnd(i+1.),f.x),f.y);}
// Material coordinates remain in metres. Randomly shifted overlapping samples remove
// the fixed repeated motif without mixing two different-frequency grids.
vec2 sampleShift(vec2 cell){return vec2(rnd(cell+vec2(13.2,7.1)),rnd(cell+vec2(3.7,29.4)));}
vec3 surfaceTap(vec2 uv,vec2 shift,float bias,vec2 dx,vec2 dy){
#ifdef HAS_GRADIENT
 return texture2DGradEXT(tex,uv+shift,dx*exp2(bias),dy*exp2(bias)).rgb;
#else
 return texture2D(tex,uv+shift,bias).rgb;
#endif
}
vec3 irregularSurface(vec2 uv,float bias,vec2 dx,vec2 dy){
 vec2 p=uv*.43,cell=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 vec4 w=vec4((1.-f.x)*(1.-f.y),f.x*(1.-f.y),(1.-f.x)*f.y,f.x*f.y);
 vec3 c=surfaceTap(uv,sampleShift(cell),bias,dx,dy)*w.x+
  surfaceTap(uv,sampleShift(cell+vec2(1.,0.)),bias,dx,dy)*w.y+
  surfaceTap(uv,sampleShift(cell+vec2(0.,1.)),bias,dx,dy)*w.z+
  surfaceTap(uv,sampleShift(cell+1.),bias,dx,dy)*w.w;
 // Preserve weathering contrast when several samples blend.
 return clamp(photoMean+(c-photoMean)*mix(1.,inversesqrt(max(dot(w,w),.25)),.72),0.,1.);
}
// Shadow map from the existing directional sun only. 5-tap PCF with
// normal-dependent bias, spatial fade, and weather-dependent direct intensity.
float sunVisibility(float ndl,float dist){
 if(shadowStrength<.001||ndl<.001||(fastMode>.5&&dist>=53.))return 1.;
 vec3 q=shadowCoord;
 if(q.x<.01||q.y<.01||q.x>.99||q.y>.99||q.z<0.||q.z>1.)return 1.;
 float bias=.00048+.00085*(1.-ndl),z=q.z-bias;
 float radius=shadowPixel*(1.18+cloud*1.65);
 float sum=0.;
 for(int j=0;j<5;j++){
  vec2 o=vec2(0.);
  if(j==1)o=vec2(.85,.85);else if(j==2)o=vec2(-.85,.85);
  else if(j==3)o=vec2(.85,-.85);else if(j==4)o=vec2(-.85,-.85);
  vec2 d=texture2D(shadowTex,q.xy+o*radius).rg;
  sum+=step(z,d.r+d.g/255.);
 }
 float edge=min(min(q.x,1.-q.x),min(q.y,1.-q.y));
 float fade=smoothstep(.012,.10,edge)*(1.-smoothstep(30.,53.,dist));
 return mix(1.,sum*.2,shadowStrength*fade);
}
float ambientVisibility(){
 if(aoStrength<.001||eyeDepth>30.||(fastMode>.5&&eyeDepth>=30.))return 1.;
 vec2 u=gl_FragCoord.xy/frameSize;
 vec2 d=texture2D(aoDepthTex,u).rg;float z=(d.r+d.g/255.)*64.;
 // Do not smear an occluded foreground edge onto a more distant wall.
 float agree=1.-smoothstep(.10,.37+eyeDepth*.018,abs(z-eyeDepth));
 return mix(1.,texture2D(aoTex,u).r,agree*aoStrength*(1.-smoothstep(17.,30.,eyeDepth)));
}
void main(){
 float distanceToEye=length(vP-cam);
 if(vehicleSurface>2.5){
   vec2 p=abs(vUV-.5)*2.;
   float a=(1.-smoothstep(.17,1.,length(p*.94)))*.54*vC.r;
   if(vehicleSurface>3.5&&vehicleSurface<4.5)a=(1.-smoothstep(.24,1.,length(max(p-.10,0.))))*.48*vC.r;
   if(vehicleSurface>4.5)a=smoothstep(0.,.09,vUV.x)*(1.-smoothstep(.91,1.,vUV.x))*smoothstep(.03,.91,vUV.y)*smoothstep(0.,.055,1.-vUV.y)*.29*vC.r;
   gl_FragColor=vec4(filmFinish(toDisplay(workColor(mix(vec3(.035,.047,.064),vec3(.027,.030,.035),1.-daylight))),0.),a*(1.-smoothstep(45.,125.,distanceToEye)));return;
 }
 // Stucco carries normalized face coordinates separately from metric grain.
 // The roof/base masks therefore occur once per wall, not once per texture tile.
 vec2 uv=vUV;
 if(facade>.5){
  uv=(abs(vN.y)>.7?vP.xz:vec2(abs(vN.x)>abs(vN.z)?vP.z:vP.x,vP.y))/1.8;
 }
 vec2 dx=vec2(0.),dy=vec2(0.);
 float footprint=0.;
#ifdef HAS_DERIVATIVE
 dx=dFdx(uv);dy=dFdy(uv);
 footprint=max(length(dx),length(dy));
#endif
 float grid=1.-irregular;
 float bias=photo*(.13+grid*(.28+.49*smoothstep(5.,26.,distanceToEye)));
 vec4 sampled=texture2D(tex,uv,bias);
 if(foliage>.5&&foliage<1.5&&sampled.a<mix(.42,.23,smoothstep(18.,75.,distanceToEye)))discard;
 vec3 surface=sampled.rgb;
 if(photo>.5&&irregular>.5){
  surface=irregularSurface(uv,bias,dx,dy);
 }
 // Repetitive masonry is never rotated or overlaid with a second grid. Suppress
 // unresolved joints at grazing angles as well as by distance.
 float farBlend=mix(.72*smoothstep(21.,85.,distanceToEye),.96*smoothstep(6.,43.,distanceToEye),grid);
 float projectedBlend=grid*.85*smoothstep(.026,.14,footprint);
 surface=mix(surface,photoMean,photo*max(farBlend,projectedBlend));
 vec3 base=surface*vC;
 if(paintWall>.5){
  float lum=dot(surface,vec3(.299,.587,.114));
  float mean=dot(photoMean,vec3(.299,.587,.114));
  base=vC*mix(.93,clamp(lum/max(.35,mean),.40,1.18),.84);
 }
 float wall=1.-smoothstep(.45,.85,abs(vN.y));
 float low=1.-smoothstep(.05,2.1,vP.y);
 vec2 plan=vP.xz;
 vec2 wallCoord=vec2(vP.x+vP.z,vP.y);
 if(fastMode<.5||dirt!=0.){
 float patch=smoothNoise(plan*.39+vec2(12.4,3.7));
 float vertical=smoothNoise(wallCoord*vec2(1.6,.19)+vec2(3.4,8.2));
 float grime=dirt*(.022+patch*.09+wall*low*vertical*.14);
 base*=1.-grime;
 }
 // Independent world-space patches of weathering: larger than the photo repeat,
 // directional on vertical surfaces, with subtle aggregate detail only nearby.
 if(fastMode<.5||photo!=0.){
 float macro=smoothNoise(plan*.16+vec2(8.1,11.3))-.5;
 float patch2=smoothNoise(plan*.67+vec2(2.8,14.1))-.5;
 float streak=smoothNoise(wallCoord*vec2(2.9,.35)+vec2(9.3,4.6))-.5;
 float nearDetail=0.;if(fastMode<.5||distanceToEye<11.)nearDetail=(smoothNoise(mix(plan,wallCoord,wall)*41.0)-.5)*(1.-smoothstep(2.0,11.,distanceToEye));
 base*=1.+photo*(macro*.13+patch2*.075+wall*streak*.085+nearDetail*.055);
 }
 if(facade>.5&&wall>.5){
  // Age an entire facade rather than painting a tiled stain. Long runoff
  // is confined to intermittent roof-edge paths; large intact areas remain.
  float u=wallCoord.x;
  float along=smoothNoise(vec2(u*.72,vP.x*.06+vP.z*.039+19.3));
  float fineRun=smoothNoise(vec2(u*3.2+7.1,vP.y*.18+14.5));
  float top=1.-clamp(vUV.y,0.,1.);
  float roof=(1.-smoothstep(.005,.055+.22*along,top))*
      smoothstep(.24,.90,.70*along+.30*fineRun);
  float foot=(1.-smoothstep(.02,.23,clamp(vUV.y,0.,1.)))*
      smoothNoise(vec2(u*.48+23.,vP.y*.76));
  float isolated=smoothstep(.56,.89,smoothNoise(wallCoord*vec2(.42,.31)+vec2(13.7,28.1)));
  float runoff=roof*(.12+.17*fineRun)+foot*.13+isolated*.12;
  base*=vec3(1.-runoff,1.-runoff*1.05,1.-runoff*1.13);
 }
 if(viaduct>.5&&wall>.5){
  // The running viaduct is a single weathered structure, not a row of
  // identical concrete panels. World-space drainage and soot extend
  // across pier/arch boundaries and vary over several bays.
  float sAlong=abs(vN.x)>abs(vN.z)?vP.z:vP.x;
  float plane=abs(vN.x)>abs(vN.z)?vP.x:vP.z;
  float zone=smoothNoise(vec2(sAlong*.105+17.2,plane*.19+2.7));
  float broad=smoothNoise(vec2(sAlong*.33+4.3,vP.y*.29+plane*.047));
  float thin=smoothNoise(vec2(sAlong*1.63+23.1,vP.y*.17+plane*.31));
  float longRun=smoothNoise(vec2(sAlong*.61+2.1,plane*.095+9.6));
  float depth=max(0.,6.75-vP.y);
  float gate=smoothstep(.36,.88,.55*longRun+.30*thin+.15*zone);
  float runoff=gate*(1.-smoothstep(.09,1.05+3.9*longRun,depth));
  float patchy=smoothstep(.32,.87,.50*zone+.50*broad);
  float splash=(1.-smoothstep(.05,1.6,vP.y))*smoothNoise(vec2(sAlong*.44,plane*.3+8.));
  float stain=.24*runoff+.23*patchy+.12*splash;
  base*=vec3(1.-stain,1.-stain*1.035,1.-stain*1.075);
 }
float d=max(dot(normalize(vN),sun),0.);if(foliage>.5)d=.35+.50*abs(dot(normalize(vN),sun));float under=1.;if(vP.x>1.8-0.00012*pow(max(0.,-vP.z-20.),2.)&&vP.x<11.5-0.00012*pow(max(0.,-vP.z-20.),2.)&&vP.y<5.7)under=.57;float direct=sunVisibility(d,distanceToEye);
 float ambient=ambientVisibility();
 float shade=((.27+daylight*(.48+cloud*.08))*ambient+daylight*(1.-cloud*.84)*d*.49*direct)*under;float intensity=lampLevel(lightMode);vec3 material=workColor(base);vec3 color=material*workColor(vec3(shade)*airTint)*(1.+min(filmicMode,1.)*(1.-daylight)*.18)+material*max(emissive,0.)*intensity*(.18+(1.-daylight)*.95);
 // Cool shadow tint: keep surface pigments, only tint unlit/recessed faces.
 float coolAO=clamp((1.-d)*.55+(1.-under)*.60+wall*low*.10+(1.-direct)*.22+(1.-ambient)*.15,0.,1.)*daylight*(1.-cloud*.30);
 color*=workColor(mix(vec3(1.),mix(vec3(.89,.95,1.025),vec3(.97,.97,1.),skyWarm),coolAO));
 float dark=(1.-smoothstep(.16,.74,daylight));
 // Interior light through glass, never an emitting canvas awning.
 if(nightKind>6.5){
  // Warm reflector glass is visible in daylight but only glows at dusk/night.
  color=mix(color,workColor(vec3(1.24,1.10,.86)),dark*.94);
 }else if(nightKind>4.5){
  // A row of matching external floodlights. The board itself is not a lightbox.
  vec2 u=clamp(vUV,0.,1.);
  float count=nightKind>5.5?6.:7.;
  float dH=abs(fract(u.x*count)-.5);
  float width=mix(.52,.19,u.y);
  float pool=exp(-pow(dH/width,2.0))*(.43+.57*pow(u.y,.65));
  float nearTop=exp(-pow(dH/.18,2.0))*smoothstep(.78,1.,u.y);
  color+=workColor(base*vec3(1.0,.91,.75))*dark*(.12+pool*1.02+nearTop*.27);
 }else if(nightKind>.5&&nightKind<1.5){
  vec2 u=fract(vUV);
  float pane=smoothstep(.025,.055,min(u.x,1.-u.x))*smoothstep(.035,.065,min(u.y,1.-u.y));
  pane*=smoothstep(.012,.026,abs(u.x-.51))*smoothstep(.010,.022,abs(u.y-.46));
  float local= rnd(vec2(floor((vP.z+.7)/3.),floor(vP.x*.4)));
  vec3 glow=mix(vec3(1.,.29,.19),vec3(1.,.89,.67),local);
  float trans=.47+.46*dot(surface,vec3(.24,.65,.11));
  color=mix(color,workColor(glow*trans*intensity),dark*pane*(.73+.25*local));
 }else if((nightKind>1.5&&nightKind<2.5)||nightKind>3.5){
  vec2 u=fract(vUV);
  float pane=smoothstep(.045,.075,min(u.x,1.-u.x))*smoothstep(.04,.07,min(u.y,1.-u.y));
  pane*=smoothstep(.025,.043,abs(u.x-.50))*smoothstep(.018,.038,abs(u.y-.50));
  float key=step(3.5,nightKind);
  vec3 glow=mix(vec3(.98,.68,.38),vec3(.76,.86,.91),key);
  color=mix(color,workColor(glow*.78*intensity),dark*pane);
 }else if(nightKind>2.5&&nightKind<3.5){
  vec2 u=fract(vUV);
  float panel=step(.43,u.y)*step(.055,u.x)*step(u.x,.95);
  color+=workColor(surface*vec3(.55,.66,.72))*dark*panel;
 }
 // Nearby lit shopfronts tint the pavement and opposite wall; bounded to the alley.
 float rawX=vP.x+.00012*pow(max(0.,-vP.z-20.),2.);
 float cell=floor((vP.z+1.5)/3.);
 float lit=mix(.32,1.,rnd(vec2(cell,21.)));float shopState=rnd(vec2(cell,74.));lit*=lampLevel(shopState<.08?3.+floor(rnd(vec2(cell,31.))*3.):shopState<.40?2.:1.);
 float spill=(1.-smoothstep(.3,3.4,min(abs(rawX+3.),abs(rawX-3.))))*(1.-smoothstep(.1,3.0,vP.y));
 float strip=step(8.2,abs(vP.z-7.))*(1.-smoothstep(155.,188.,abs(vP.z)));
 color+=workColor(base*vec3(.63,.38,.22))*dark*spill*lit*strip*.57;
 
 float stationLit=smoothstep(2.60,3.30,vP.x)*(1.-smoothstep(9.90,10.60,vP.x))*smoothstep(18.25,19.05,vP.z)*(1.-smoothstep(31.3,31.85,vP.z))*(1.-smoothstep(4.72,4.92,vP.y));
 color+=workColor(base*vec3(.28,.30,.27))*stationLit;
 // Local station-platform fluorescent light, not a whole-city ambient boost.
 float onPlatform=(1.-smoothstep(.65,2.65,abs(vP.x-6.55)))*
   smoothstep(21.6,23.0,vP.z)*(1.-smoothstep(166.0,167.8,vP.z))*
   smoothstep(7.18,7.69,vP.y)*(1.-smoothstep(10.91,11.30,vP.y));
 float roofed=1.-smoothstep(42.2,46.2,vP.z);
 float lampNear=1.-smoothstep(.25,6.5,abs(mod(vP.z-49.22+6.,12.)-6.));
 float pool=mix(.27+.55*lampNear,.92,roofed);
 color+=workColor(base*vec3(.60,.65,.57))*onPlatform*pool*(.24+.76*dark);

 if(vehicleSurface>0.5&&vehicleSurface<2.5){
 vec3 N=normalize(vN),V=normalize(cam-vP),R=reflect(-V,N);
 float fresnel=pow(1.-max(dot(N,V),0.),3.);
 float skyPart=smoothstep(-.12,.55,R.y);
 float gloss=pow(max(dot(reflect(-sun,N),V),0.),vehicleSurface>1.5?25.:16.);
 float skyline=smoothNoise(vP.xz*.085+R.xz*2.1);
 skyPart*=smoothstep(-.13,.47,R.y-(skyline-.5)*.34);
 vec3 env=mix(vec3(.11,.12,.12),mix(sky,skyZenith,smoothstep(.0,.8,R.y)),skyPart);
 float strength=vehicleSurface>1.5?.46:.17;
 color=mix(color,workColor(env),strength*(.55+.45*fresnel)*(.38+.62*daylight));
 color+=workColor(sky)*gloss*(vehicleSurface>1.5?.24:.13)*direct*daylight*(1.-cloud*.65);
 }
 // Low-frequency reflected surroundings, not a mirror or a repeating map.
 if(optical>.5&&optical<4.5&&vehicleSurface<.5){
  vec3 N=normalize(vN),V=normalize(cam-vP),R=reflect(-V,N);
  float f=pow(1.-clamp(abs(dot(N,V)),0.,1.),3.);
  float shape=smoothNoise(vP.xz*.11+R.xz*2.4);
  float sk=smoothstep(-.18,.58,R.y-(shape-.5)*.32);
  vec3 env=mix(vec3(.12,.14,.15),mix(sky,skyZenith,smoothstep(0.,.8,R.y)),sk);
  float strength=optical>3.5?.065:optical>2.5?.13:.22;
  vec2 u=fract(vUV);
  float pane=optical>1.5&&optical<3.5?smoothstep(.025,.075,min(u.x,1.-u.x))*smoothstep(.025,.075,min(u.y,1.-u.y))*smoothstep(.017,.037,abs(u.x-.5)):1.;
  color=mix(color,workColor(env),strength*(.45+.55*f)*pane*mix(.10,1.,daylight));
  if(optical>3.5)color+=workColor(sky)*pow(max(dot(reflect(-sun,N),V),0.),24.)*.08*direct*daylight*(1.-cloud*.8);
 }
 if(emissive<0.)color=workColor(base*1.18*intensity);float lampDist=length(vec2(mod(vP.x+9.+12.,24.)-12.,min(abs(vP.z-1.4),abs(vP.z-16.))));float streetGlow=pow(max(0.,1.-lampDist/12.),2.);float lampZone=rnd(vec2(floor((vP.x+21.)/24.),step(7.,vP.z)));streetGlow*=lampZone<.22?.65:1.;float crossGlow=pow(max(0.,1.-length(vec2(min(abs(vP.x+49.),abs(vP.x+28.)),mod(vP.z+15.,27.)-13.5))/13.),2.);float alleyGlow=(1.-smoothstep(1.,5.,abs(vP.x+.7)))*pow(max(0.,1.-abs(mod(vP.z+10.,20.)-10.)/10.),2.);color+=workColor(vec3(.035,.044,.055))*(1.-daylight)+workColor(base*vec3(.42,.33,.18))*max(streetGlow,max(crossGlow,alleyGlow*.55))*pow(1.-daylight,1.7);if(vN.y>.8&&vP.y<.15&&optical>4.5){
  vec3 V=normalize(cam-vP);
  float gloss=pow(1.-clamp(V.y,0.,1.),2.);
  float patchWet=smoothNoise(plan*.44+vec2(17.3,5.4));
  float film=wet*(.48+.52*patchWet);
  color=mix(color,color*workColor(vec3(.63))+workColor(mix(sky,skyZenith,.32)*(.05+.17*gloss)),film*.85);
  color+=workColor(vec3(.66,.36,.15))*dark*film*(max(streetGlow,crossGlow)*.13+spill*lit*strip*.16)*(.35+.65*gloss);
 }float dist=length(vP-cam);float fog=max(1.-exp(-dist*(.0055+cloud*.0025)),smoothstep(115.,240.,dist));vec3 sight=normalize(vP-cam);
 float elevation=smoothstep(-.035,.64,sight.y);
 float glow=pow(max(dot(normalize(vec3(sight.x,.0001,sight.z)),normalize(vec3(sun.x,.0001,sun.z))),0.),4.);
 vec3 air=mix(sky,skyZenith,elevation)+skyGlow*skyWarm*glow*(1.-elevation);
 color=mix(color,workColor(clamp(air,0.,1.)),fog);gl_FragColor=vec4(filmFinish(toDisplay(color),1.),1.);}