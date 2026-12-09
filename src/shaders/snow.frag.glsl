precision mediump float;

varying float v_alpha;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  float r = length(uv) * 2.0;
  if (r > 1.0) discard;

  float softEdge = smoothstep(1.0, 0.15, r);
  vec3 snowColor = mix(vec3(0.72, 0.90, 1.0), vec3(1.0, 1.0, 1.0), softEdge);

  gl_FragColor = vec4(snowColor, softEdge * v_alpha);
}
