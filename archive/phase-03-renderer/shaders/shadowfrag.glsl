#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUV;uniform sampler2D tex;uniform float cutout;
void main(){if(cutout>.5&&texture2D(tex,vUV).a<.42)discard;
float z=clamp(gl_FragCoord.z,0.,.99998);vec2 e=fract(z*vec2(1.,255.));e.x-=e.y/255.;gl_FragColor=vec4(e,0.,1.);}