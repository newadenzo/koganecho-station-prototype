#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUV;varying vec3 vNorm;varying float vDepth;uniform sampler2D tex;uniform float cutout;
vec2 octWrap(vec2 v){return (1.-abs(v.yx))*vec2(v.x>=0.?1.:-1.,v.y>=0.?1.:-1.);}
vec2 octEncode(vec3 n){n/=max(.0001,abs(n.x)+abs(n.y)+abs(n.z));vec2 u=n.z>=0.?n.xy:octWrap(n.xy);return u*.5+.5;}
void main(){if(cutout>.5&&texture2D(tex,vUV).a<.42)discard;
float z=clamp(vDepth/64.,0.,.9999);vec2 e=fract(z*vec2(1.,255.));e.x-=e.y/255.;
gl_FragColor=vec4(e,octEncode(normalize(vNorm)));}