import sharp from "sharp";
const { sin, cos, exp, hypot, abs } = Math;
let seed = 89;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const paper = [249, 248, 243],
  ink = [22, 35, 34],
  jade = [12, 126, 111];
for (const [i, name] of [
  "sky",
  "AI",
  "Engineering",
  "Security",
  "Experiments",
  "Essays",
  "Notes",
].entries()) {
  const w = i ? 680 : 1800,
    h = i ? 440 : 800,
    b = Buffer.alloc(w * h * 3);
  for (let X = 0; X < w; X++) {
    const x = X / w;
    const ridges = [0.69, 0.9, 0.48, 0.83, 0.98].map((peak, k) => {
      let v =
        0.32 + 0.114 * k + abs(peak - x) * 0.84 + 0.074 * sin(x * 16 + k * 6.8);
      for (let f = 31; f < 3000; f *= 1.8)
        v += (sin(f * x + f * k) * 0.66) / f ** 0.82;
      return v;
    });
    for (let Y = 0; Y < h; Y++) {
      const y = Y / h,
        u = ((x - 0.5) * w) / h,
        v = y - 0.5,
        r = hypot(u, v);
      let c = paper,
        t = 0;
      if (i === 0) {
        if (hypot(((x - 0.61) * w) / h, y - 0.33) < 0.212) {
          c = jade;
          t = 0.96;
        }
        ridges.forEach((a, k) => {
          if (y > a) {
            c = k === 1 || k === 3 ? [22, 72, 69] : ink;
            let z = y - a;
            t =
              (0.36 + k * 0.165) * (0.24 + 0.78 * exp(-z * 6)) +
              0.11 * sin(105 * x + z * 15) * cos(55 * x - 17 * z) +
              0.12 * rand();
            if (k === 4) t += 0.38;
          }
        });
        if (rand() < t * 0.9) t = 1;
        else t *= 0.24;
        t *= Math.min(1, x * 4, y * 10, (1 - x) * 9, (1 - y) * 11);
      } else {
        c = i % 2 ? jade : ink;
        t = 0.1;
        if (i === 1) {
          t = 0.96;
          c = [11, 45, 44];
          let q = Math.atan2(v, u);
          if (
            abs(r - 0.29 - 0.07 * cos(q * 3 + r * 14)) < 0.109 &&
            sin(r * 395 + sin(q * 3 + r * 14) * 16) > -0.15
          ) {
            c = [126, 230, 201];
            t = 0.94;
          }
        }
        if (i === 2) {
          let a = u + v * 0.54,
            d = v - u * 0.28;
          if (abs(a) < 0.4 && abs(d) < 0.31) {
            t = 0.93;
            if ((a + 0.4) % 0.08 < 0.007 || (d + 0.31) % 0.077 < 0.007)
              t = 0.15;
          }
          if (hypot(u - 0.22, v + 0.15) < 0.14) {
            c = jade;
            t = 1;
          }
        }
        if (i === 3) {
          t = 0.82;
          c = [135, 170, 165];
          if (
            abs(u) < 0.43 &&
            abs(v) < 0.35 &&
            sin(90 * (u + 0.2 * abs(v))) > -0.4
          ) {
            c = ink;
            t = 0.96;
          }
        }
        if (i === 4 || i === 5 || i === 6)
          t =
            0.52 +
            0.42 *
              sin(
                55 *
                  (i === 4
                    ? r
                    : i === 5
                      ? v + 0.13 * cos(u * 8)
                      : abs(u) + abs(v)),
              );
      }
      let noise = (rand() - 0.5) * (i ? 42 : 45 * t);
      for (let k = 0; k < 3; k++)
        b[(Y * w + X) * 3 + k] = Math.min(
          255,
          Math.max(0, paper[k] * (1 - t) + c[k] * t + noise),
        );
    }
  }
  await sharp(b, { raw: { width: w, height: h, channels: 3 } })
    .webp({ quality: 71 })
    .toFile("public/" + name + ".webp");
}
