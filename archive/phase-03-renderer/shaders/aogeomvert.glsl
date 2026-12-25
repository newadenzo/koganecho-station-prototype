attribute vec3 p,n;attribute vec2 uv;uniform mat4 vp,viewMat;uniform vec3 offset;uniform vec2 rot;
varying vec2 vUV;varying vec3 vNorm;varying float vDepth;
void main(){vec3 wp=vec3(p.x*rot.x-p.z*rot.y,p.y,p.x*rot.y+p.z*rot.x)+offset;
vec3 wn=vec3(n.x*rot.x-n.z*rot.y,n.y,n.x*rot.y+n.z*rot.x);
vNorm=(viewMat*vec4(wn,0.)).xyz;vUV=uv;gl_Position=vp*vec4(wp,1.);vDepth=gl_Position.w;}