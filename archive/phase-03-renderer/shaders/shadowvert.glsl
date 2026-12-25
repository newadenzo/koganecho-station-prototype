attribute vec3 p;attribute vec2 uv;
uniform mat4 lightVP;uniform vec3 offset;uniform vec2 rot;varying vec2 vUV;
void main(){vec3 wp=vec3(p.x*rot.x-p.z*rot.y,p.y,p.x*rot.y+p.z*rot.x)+offset;vUV=uv;gl_Position=lightVP*vec4(wp,1.);}