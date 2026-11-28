const PLUCK_COUNT = 8u;

struct Membrane {
  resolution: vec2f,
  dpr: f32,
  time: f32,
  color: vec4f,
  accent: vec4f,
  gap: f32,
  dotRadius: f32,
  idleOpacity: f32,
  displacement: f32,
  speed: f32,
  ringWidth: f32,
  decay: f32,
  spread: f32,
  plucks: array<vec4f, 8>,
}

@group(0) @binding(0) var<uniform> membrane: Membrane;

struct Wave {
  height: f32,
  push: vec2f,
}

fn waveAt(point: vec2f) -> Wave {
  var wave = Wave(0.0, vec2f(0.0));
  for (var i = 0u; i < PLUCK_COUNT; i++) {
    let pluck = membrane.plucks[i];
    let force = pluck.w;
    let age = membrane.time - pluck.z;
    if (force <= 0.0 || age < 0.0) {
      continue;
    }
    let offset = point - pluck.xy;
    let distance = length(offset);
    let radius = age * membrane.speed;
    let fromCrest = (distance - radius) / membrane.ringWidth;
    let amplitude = force * exp(-age * membrane.decay) / sqrt(1.0 + radius / membrane.spread);
    let height = amplitude * exp(-fromCrest * fromCrest);
    let direction = select(vec2f(0.0), offset / distance, distance > 0.001);
    wave.height += height;
    wave.push += direction * height * -fromCrest;
  }
  return wave;
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let pixel = uv * membrane.resolution / membrane.dpr;
  let cell = floor(pixel / membrane.gap);
  var coverage = 0.0;
  var crest = 0.0;

  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let center = (cell + vec2f(f32(x), f32(y)) + 0.5) * membrane.gap;
      let wave = waveAt(center);
      let lift = clamp(wave.height, 0.0, 1.0);
      let dotCenter = center + wave.push * membrane.displacement;
      let radius = membrane.dotRadius * (1.0 + lift * 0.9);
      let edge = 1.0 / membrane.dpr;
      let inside = 1.0 - smoothstep(radius - edge, radius + edge, length(pixel - dotCenter));
      let opacity = mix(membrane.idleOpacity, 1.0, lift) * inside;
      if (opacity > coverage) {
        coverage = opacity;
        crest = lift;
      }
    }
  }

  let tint = mix(membrane.color, membrane.accent, crest);
  let alpha = coverage * tint.a;
  return vec4f(tint.rgb * alpha, alpha);
}
