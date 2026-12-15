// Inverse orthographic projection. Decode the single-channel land and hillshade map
// once, then rasterize only when the observer actually moves.
window.createSurface = function createSurface(img) {
  const texture = document.createElement("canvas"),
    source = texture.getContext("2d", { willReadFrequently: true });
  const tw = (texture.width = img.naturalWidth),
    th = (texture.height = img.naturalHeight);
  source.drawImage(img, 0, 0);
  const rgba = source.getImageData(0, 0, tw, th).data;
  const gray = new Uint8Array(tw * th);
  for (let i = 0; i < gray.length; i++) gray[i] = rgba[4 * i];
  texture.width = 1;
  texture.height = 1;
  const tile = document.createElement("canvas"),
    g = tile.getContext("2d");
  let cachedKey,
    size = 0,
    image;
  return function shade(n, lon, lat, tilt, mode) {
    // Pointer highlights change the route overlay but leave terrain unchanged.
    const key = [n, lon, lat, tilt, mode].join("/");
    if (key === cachedKey) return tile;
    if (size !== n) {
      tile.width = tile.height = size = n;
      image = g.createImageData(n, n);
    }
    const out = image.data,
      phi = (lat * Math.PI) / 180,
      sy = Math.sin(phi),
      cy = Math.cos(phi);
    const u = (tw / 360) * lon + tw * 1.5,
      v = th / 2,
      ratio = tw / (Math.PI * 2),
      cs = Math.cos(tilt),
      sn = Math.sin(tilt);
    const charcoal = mode === "charcoal";
    let seed = 713;
    for (let j = 0; j < n; j++) {
      const y = (2 * j + 1 - n) / n,
        edge = (Math.sqrt(1 - y * y) * n) / 2;
      const first = Math.ceil(n / 2 - edge - 0.5),
        last = n - first;
      for (let i = first; i < last; i++) {
        const x = (2 * i + 1 - n) / n,
          z = Math.sqrt(Math.max(0, 1 - x * x - y * y));
        const rx = cs * x + sn * y,
          ry = cs * y - sn * x;
        const uv = u + Math.atan2(rx, sy * ry + cy * z) * ratio;
        const row = v - Math.asin(sy * z - cy * ry) * ratio;
        const a = (uv | 0) % tw,
          b = Math.min(th - 2, Math.max(0, row | 0)) * tw + a,
          right = a === tw - 1 ? b + 1 - tw : b + 1;
        const fx = uv - (uv | 0),
          fy = row - (row | 0);
        const sample =
          (gray[b] + fx * (gray[right] - gray[b])) * (1 - fy) +
          (gray[b + tw] + fx * (gray[right + tw] - gray[b + tw])) * fy;
        const shade = 0.72 * z - 0.4 * x - 0.565 * y;
        seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
        const grain = seed / 2147483648;
        const land = Math.min(1, Math.max(0, (sample - 71) * 0.023));
        const hill = (sample - 192) * 0.96;
        const rim = (1 - z) ** 5;
        const sun = Math.max(0, shade);
        let soil, sea;
        if (charcoal) {
          soil = 75 + 83 * shade + 44 * sun ** 3 + hill * 1.23 + grain * 9;
          sea =
            20 +
            19 * shade +
            23 * sun ** 3 +
            (sample - 56) * 0.17 +
            grain * 2.8;
        } else {
          soil = 182 + 66 * shade + hill + grain * 6.3;
          sea =
            122 + 65 * shade + 14 * sun ** 2 + (sample - 56) * 0.93 + grain * 3;
        }
        const l = soil * land + sea * (1 - land) + rim * (charcoal ? 20 : 19);
        const index = (j * n + i) * 4;
        out[index] = l + (charcoal ? -2 : 4);
        out[index + 1] = l + (charcoal ? 0 : 2);
        out[index + 2] = l + (charcoal ? 1 : -4);
        out[index + 3] = 255;
      }
    }
    g.putImageData(image, 0, 0);
    cachedKey = key;
    return tile;
  };
};
