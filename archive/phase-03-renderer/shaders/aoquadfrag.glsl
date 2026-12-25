#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 uv;uniform sampler2D depthNorm;uniform vec2 pixel,projScale;
float zDepth(vec4 d){return (d.r+d.g/255.)*64.;}
vec3 viewPos(vec2 u,float d){return vec3((u*2.-1.)*d/projScale,-d);}
vec3 octDecode(vec2 f){vec2 u=f*2.-1.;vec3 n=vec3(u,1.-abs(u.x)-abs(u.y));float t=clamp(-n.z,0.,1.);n.xy+=vec2(n.x>=0.?-t:t,n.y>=0.?-t:t);return normalize(n);}
void main(){
 vec4 src=texture2D(depthNorm,uv);float d=zDepth(src);
 if(d>=29.9||d<.15){gl_FragColor=vec4(1.);return;}
 vec3 P=viewPos(uv,d),N=octDecode(src.ba);
 float radius=.80,occ=0.,weights=0.;
 // 12 deterministic spiral taps. Angle shifts by a constant per ring, not frame.
 // Physical radius, angular bias and range cutoff prevent a long grey halo.
 for(int i=0;i<12;i++){
  float k=float(i),a=k*2.399963;
  float r=.20+.80*sqrt((k+.5)/12.);
  vec2 span=projScale*(radius/max(d,.35))*.5;
  vec2 o=vec2(cos(a),sin(a))*r*span;
  // Avoid sampling the identical low-resolution pixel.
  if(length(o/pixel)<1.25)continue;
  vec2 q=uv+o;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)continue;
  float z=zDepth(texture2D(depthNorm,q));
  vec3 v=viewPos(q,z)-P;float len=length(v);
  float range=1.-smoothstep(.40,1.10,len);
  float angle=max(0.,dot(N,v)/max(.024,len)-.14);
  occ+=angle*range;weights+=1.;
 }
 float ao=1.-clamp(occ/max(weights,1.)*1.85,0.,.46);
 gl_FragColor=vec4(vec3(ao),1.);
}