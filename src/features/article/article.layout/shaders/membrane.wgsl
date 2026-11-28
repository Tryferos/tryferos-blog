struct Membrane {
  resolution: vec2f,
  imageSize: vec2f,
  dpr: f32,
  time: f32,
  displacement: f32,
  speed: f32,
  ringWidth: f32,
  decay: f32,
  spread: f32,
  shading: f32,
  plucks: array<vec4f, 8>,
}

@group(0) @binding(0) var<uniform> membrane: Membrane;
@group(0) @binding(1) var illustration: texture_2d<f32>;
@group(0) @binding(2) var illustrationSampler: sampler;

const LIGHT = vec2f(-0.7071, -0.7071);

struct Wave {
  height: f32,
  slope: vec2f,
}

fn waveAt(point: vec2f) -> Wave {
  var wave = Wave(0.0, vec2f(0.0));
  for (var i = 0u; i < 8u; i++) {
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
    wave.slope += direction * height * -2.0 * fromCrest;
  }
  return wave;
}

fn coverUv(point: vec2f) -> vec2f {
  let viewport = membrane.resolution / membrane.dpr;
  let scale = max(viewport.x / membrane.imageSize.x, viewport.y / membrane.imageSize.y);
  let shown = membrane.imageSize * scale;
  let origin = vec2f(viewport.x - shown.x, (viewport.y - shown.y) * 0.5);
  return (point - origin) / shown;
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let pixel = uv * membrane.resolution / membrane.dpr;
  let wave = waveAt(pixel);
  let sampled = pixel - wave.slope * membrane.displacement;
  let color = textureSample(illustration, illustrationSampler, clamp(coverUv(sampled), vec2f(0.0), vec2f(1.0)));
  let fold = dot(wave.slope, LIGHT) * membrane.shading;
  let lit = clamp(color.rgb + fold, vec3f(0.0), vec3f(1.0));
  return vec4f(lit * color.a, color.a);
}
