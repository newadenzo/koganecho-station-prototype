attribute vec2 skyPosition;varying vec2 screenPos;
void main(){screenPos=skyPosition;gl_Position=vec4(skyPosition,0.,1.);}