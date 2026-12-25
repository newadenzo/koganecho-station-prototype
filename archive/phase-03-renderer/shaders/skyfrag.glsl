precision mediump float;
varying vec2 screenPos;
uniform vec3 forward,right,up,horizon,zenith,glowColor,sunDirection;
uniform vec2 lens;
uniform float warmth,cloudCover,skyDay;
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

float hashSky(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noiseSky(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hashSky(i),hashSky(i+vec2(1,0)),f.x),mix(hashSky(i+vec2(0,1)),hashSky(i+1.),f.x),f.y);}
void main(){
 vec3 r=normalize(forward+screenPos.x*lens.x*right+screenPos.y*lens.y*up);
 float e=smoothstep(-.035,.64,r.y);
 float facing=pow(max(dot(normalize(vec3(r.x,.0001,r.z)),normalize(vec3(sunDirection.x,.0001,sunDirection.z))),0.),4.);
 vec3 c=mix(horizon,zenith,e)+glowColor*warmth*facing*(1.-e);
 // World-oriented soft overcast layers, visible all the way to the horizon.
 vec2 q=r.xz/max(.17,r.y+.25)*2.2;
 float nCloud=noiseSky(q)*.66+noiseSky(q*2.13+7.1)*.24+noiseSky(q*4.2+12.6)*.10;
 float over=smoothstep(.14,.76,cloudCover);
 vec3 gray=mix(vec3(.095,.115,.155),vec3(.63,.65,.66),skyDay);
 c=mix(c,gray*(.82+.26*nCloud),over*(.65+.30*smoothstep(.25,.66,nCloud))*smoothstep(-.12,.10,r.y));
 // Tiny sub-byte noise prevents 8-bit banding without a moving texture.
 float n=fract(dot(mod(gl_FragCoord.xy,vec2(53.,59.)),vec2(.75487766,.56984029)))-.5;
 gl_FragColor=vec4(clamp(filmFinish(toDisplay(workColor(c)),1.)+n*.0025,0.,1.),1.);
}