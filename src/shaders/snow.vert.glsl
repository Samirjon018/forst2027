attribute vec2 a_position;
attribute float a_scale;
attribute float a_speed;
attribute float a_phase;

uniform float u_time;
uniform vec2 u_mouse;
uniform float u_ratio;

varying float v_alpha;

void main() {
  float fall = mod(u_time * a_speed + a_phase, 2.2) - 1.1;
  float sway = sin(u_time * 1.4 + a_phase * 6.2831) * 0.06;

  vec2 pos = vec2(
    a_position.x + sway,
    1.1 - fall
  );

  // Sichqoncha yaqinlashganda qor zarralarini yumshoq surish
  vec2 toMouse = pos - u_mouse;
  toMouse.x *= u_ratio;
  float dist = length(toMouse);
  if (dist < 0.28 && dist > 0.0001) {
    vec2 push = normalize(toMouse) * ((0.28 - dist) * 0.14);
    push.x /= u_ratio;
    pos += push;
  }

  v_alpha = clamp(0.35 + a_scale * 0.5, 0.25, 0.95);
  gl_Position = vec4(pos, 0.0, 1.0);
  gl_PointSize = clamp(a_scale * 9.0, 2.5, 11.0);
}
