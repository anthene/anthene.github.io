// index.ts
var $ = (id) => document.getElementById(id);
var cv = $("c");
var ctx = cv.getContext("2d");
var S = {
  mode: "plane",
  level: 1,
  n: 10,
  pos: [],
  edges: [],
  faces: [],
  bad: /* @__PURE__ */ new Set(),
  moves: 0,
  drag: -1,
  moved: false,
  W: 400,
  Rv: [1, 0, 0, 0, 1, 0, 0, 0, 1],
  rot: false,
  lx: 0,
  ly: 0,
  crossCount: 0,
  zoom: 1,
  ox: 0,
  oy: 0,
  pan: false
};
var css = (k) => getComputedStyle(document.documentElement).getPropertyValue(k).trim();

// vec.ts
var cr3 = (a, b) => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x });
var dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
var len = (a) => Math.hypot(a.x, a.y, a.z);
var unit = (a) => {
  const l = len(a) || 1;
  return { x: a.x / l, y: a.y / l, z: a.z / l };
};
var mul = (M, N) => {
  const R2 = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) R2.push(M[3 * i] * N[j] + M[3 * i + 1] * N[3 + j] + M[3 * i + 2] * N[6 + j]);
  return R2;
};
var rotY = (a) => [Math.cos(a), 0, Math.sin(a), 0, 1, 0, -Math.sin(a), 0, Math.cos(a)];
var rotX = (a) => [1, 0, 0, 0, Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a)];
var proj = (p) => ({ x: S.Rv[0] * p.x + S.Rv[1] * p.y + S.Rv[2] * p.z, y: S.Rv[3] * p.x + S.Rv[4] * p.y + S.Rv[5] * p.z, z: S.Rv[6] * p.x + S.Rv[7] * p.y + S.Rv[8] * p.z });
var unproj = (v) => ({ x: S.Rv[0] * v.x + S.Rv[3] * v.y + S.Rv[6] * v.z, y: S.Rv[1] * v.x + S.Rv[4] * v.y + S.Rv[7] * v.z, z: S.Rv[2] * v.x + S.Rv[5] * v.y + S.Rv[8] * v.z });
function randSphere() {
  let p;
  do {
    p = { x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() * 2 - 1 };
  } while (len(p) > 1 || len(p) < 0.1);
  return unit(p);
}

// polyhedra.ts
function make(corners, faces) {
  const normals = faces.map((f) => unit(f.reduce((s, j) => ({ x: s.x + corners[j].x, y: s.y + corners[j].y, z: s.z + corners[j].z }), { x: 0, y: 0, z: 0 })));
  const edges = [], seen = /* @__PURE__ */ new Set();
  for (const f of faces) for (let k = 0; k < f.length; k++) {
    const a = f[k], b = f[(k + 1) % f.length], key = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (!seen.has(key)) {
      seen.add(key);
      edges.push([a, b]);
    }
  }
  return { corners, faces, normals, h: dot(normals[0], corners[faces[0][0]]), edges };
}
var s3 = 1 / Math.sqrt(3);
var tetrahedron = make(
  [{ x: s3, y: s3, z: s3 }, { x: s3, y: -s3, z: -s3 }, { x: -s3, y: s3, z: -s3 }, { x: -s3, y: -s3, z: s3 }],
  [[1, 2, 3], [0, 3, 2], [0, 1, 3], [0, 2, 1]]
);
var octahedron = make(
  [{ x: 1, y: 0, z: 0 }, { x: -1, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }, { x: 0, y: -1, z: 0 }, { x: 0, y: 0, z: 1 }, { x: 0, y: 0, z: -1 }],
  [0, 1].flatMap((x) => [2, 3].flatMap((y) => [4, 5].map((z) => [x, y, z])))
);
var cube = make(
  [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ x: i & 1 ? s3 : -s3, y: i & 2 ? s3 : -s3, z: i & 4 ? s3 : -s3 })),
  [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]]
);
var phi = (1 + Math.sqrt(5)) / 2;
var n5 = Math.hypot(1, phi);
var icoCorners = [];
for (const a of [-1, 1]) for (const b of [-phi, phi]) {
  icoCorners.push({ x: 0, y: a / n5, z: b / n5 }, { x: a / n5, y: b / n5, z: 0 }, { x: b / n5, y: 0, z: a / n5 });
}
var icoDist = (i, j) => Math.hypot(icoCorners[i].x - icoCorners[j].x, icoCorners[i].y - icoCorners[j].y, icoCorners[i].z - icoCorners[j].z);
var icoEdge = 2 / n5;
var icoAdj = (i, j) => Math.abs(icoDist(i, j) - icoEdge) < 1e-9;
var icoFaces = [];
for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++)
  if (icoAdj(i, j) && icoAdj(j, k) && icoAdj(i, k)) icoFaces.push([i, j, k]);
var icosahedron = make(icoCorners, icoFaces);
var SOLIDS = { tetrahedron, cube, octahedron, icosahedron };
var MIN_VERTICES = { cube: 8, octahedron: 6, icosahedron: 12 };
var curSolid = () => SOLIDS[S.mode] ?? null;
function faceOf(P, p) {
  let best = 0, bd = -Infinity;
  for (let i = 0; i < P.normals.length; i++) {
    const d = dot(P.normals[i], p);
    if (d > bd) {
      bd = d;
      best = i;
    }
  }
  return best;
}
function isFront(P, p) {
  return P.normals.some((n) => dot(n, p) > P.h - 1e-9 && proj(n).z >= 0);
}
function toSurface(P, u) {
  const k = P.h / dot(P.normals[faceOf(P, u)], u);
  return { x: u.x * k, y: u.y * k, z: u.z * k };
}
function surfaceArc(P, a, b, k) {
  const ua = unit(a), ub = unit(b);
  const w = Math.acos(Math.max(-1, Math.min(1, dot(ua, ub)))), sw = Math.sin(w);
  if (sw < 1e-6) return [a, b];
  const at = (t) => {
    const u = Math.sin((1 - t) * w) / sw, v = Math.sin(t * w) / sw;
    return toSurface(P, { x: u * ua.x + v * ub.x, y: u * ua.y + v * ub.y, z: u * ua.z + v * ub.z });
  };
  const out = [a];
  let cur = 0, curFace = faceOf(P, a);
  for (let i = 1; i <= k; i++) {
    const t = i / k, q = at(t);
    for (let guard = 0; guard < 8 && faceOf(P, q) !== curFace; guard++) {
      let lo = cur, hi = t;
      for (let it = 0; it < 30; it++) {
        const mid = (lo + hi) / 2;
        if (faceOf(P, at(mid)) === curFace) lo = mid;
        else hi = mid;
      }
      out.push(at((lo + hi) / 2));
      cur = hi;
      curFace = faceOf(P, at(hi));
    }
    curFace = faceOf(P, q);
    out.push(i === k ? b : q);
    cur = t;
  }
  return out;
}
function pickSurface(P, sx, sy) {
  const o = unproj({ x: sx, y: sy, z: 0 }), d = unproj({ x: 0, y: 0, z: 1 });
  let tIn = -Infinity, tOut = Infinity;
  for (const n of P.normals) {
    const nd = dot(n, d), no = dot(n, o);
    if (Math.abs(nd) < 1e-12) {
      if (no > P.h) return null;
      continue;
    }
    const t = (P.h - no) / nd;
    if (nd > 0) tOut = Math.min(tOut, t);
    else tIn = Math.max(tIn, t);
  }
  if (tIn > tOut) return null;
  return { x: o.x + d.x * tOut, y: o.y + d.y * tOut, z: o.z + d.z * tOut };
}
function snap(P, q, perPx, taken) {
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
  let best = null, bd = SNAP_CORNER_PX * perPx;
  for (const c of P.corners) if (dist(q, c) < bd && !taken.some((t) => dist(t, c) < 1e-6)) {
    bd = dist(q, c);
    best = c;
  }
  if (best) return best;
  bd = SNAP_EDGE_PX * perPx;
  for (const [i, j] of P.edges) {
    const a = P.corners[i], b = P.corners[j], ab = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z };
    const t = Math.max(0, Math.min(1, dot({ x: q.x - a.x, y: q.y - a.y, z: q.z - a.z }, ab) / dot(ab, ab)));
    const p = { x: a.x + t * ab.x, y: a.y + t * ab.y, z: a.z + t * ab.z };
    if (dist(q, p) < bd) {
      bd = dist(q, p);
      best = p;
    }
  }
  return best ?? q;
}
var SNAP_CORNER_PX = 16;
var SNAP_EDGE_PX = 10;

// draw.ts
function resize() {
  const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
  S.ox *= r.width / S.W;
  S.oy *= r.width / S.W;
  S.W = r.width;
  cv.width = Math.round(S.W * d);
  cv.height = Math.round(S.W * d);
  ctx.setTransform(d, 0, 0, d, 0, 0);
  draw();
}
function line(x1, y1, x2, y2, col, w, al) {
  ctx.globalAlpha = al;
  ctx.strokeStyle = col;
  ctx.lineWidth = w;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.globalAlpha = 1;
}
function draw() {
  ctx.clearRect(0, 0, S.W, S.W);
  ctx.lineCap = "round";
  if (S.mode === "plane") drawPlane();
  else if (S.mode === "sphere") drawSphere();
  else drawSolid(curSolid());
}
function drawPlane() {
  const rad = S.n > 25 ? 7 : 9;
  if (S.zoom > 1) {
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 1;
    ctx.strokeStyle = css("--edge");
    ctx.strokeRect(S.ox, S.oy, S.W * S.zoom, S.W * S.zoom);
    ctx.globalAlpha = 1;
  }
  for (const wantBad of [false, true])
    S.edges.forEach(([a, b], i) => {
      if (S.bad.has(i) !== wantBad) return;
      const p = planeToScreen(S.pos[a]), q = planeToScreen(S.pos[b]);
      line(p.x, p.y, q.x, q.y, css(wantBad ? "--bad" : "--edge"), wantBad ? 3 : 2, 1);
    });
  S.pos.forEach((p, i) => {
    const s = planeToScreen(p);
    ctx.beginPath();
    ctx.arc(s.x, s.y, i === S.drag ? rad + 3 : rad, 0, 7);
    ctx.fillStyle = S.crossCount ? css("--vert") : css("--ok");
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = css("--card");
    ctx.stroke();
  });
}
var R = () => S.W * 0.44 * S.zoom;
var MAX_ZOOM = 5;
var planeToScreen = (p) => ({ x: p.x * S.W * S.zoom + S.ox, y: p.y * S.W * S.zoom + S.oy });
var screenToPlane = (px, py) => ({ x: (px - S.ox) / (S.W * S.zoom), y: (py - S.oy) / (S.W * S.zoom) });
function clampPan() {
  S.ox = Math.min(0, Math.max(S.W * (1 - S.zoom), S.ox));
  S.oy = Math.min(0, Math.max(S.W * (1 - S.zoom), S.oy));
}
function zoomAt(px, py, factor) {
  const z = Math.min(MAX_ZOOM, Math.max(1, S.zoom * factor)), k = z / S.zoom;
  S.ox = px - (px - S.ox) * k;
  S.oy = py - (py - S.oy) * k;
  S.zoom = z;
  clampPan();
  draw();
}
function resetZoom() {
  S.zoom = 1;
  S.ox = 0;
  S.oy = 0;
}
function arcPts(a, b, k) {
  const w = Math.acos(Math.max(-1, Math.min(1, dot(a, b)))), s = Math.sin(w);
  if (s < 1e-6) return [a, b];
  const o = [];
  for (let i = 0; i <= k; i++) {
    const t = i / k, u = Math.sin((1 - t) * w) / s, v = Math.sin(t * w) / s;
    o.push({ x: u * a.x + v * b.x, y: u * a.y + v * b.y, z: u * a.z + v * b.z });
  }
  return o;
}
function polyline(pts, col, w, backAl, front = (a, b) => proj(a).z + proj(b).z >= 0) {
  const c = S.W / 2, r = R(), q = pts.map(proj);
  for (let i = 0; i < q.length - 1; i++) {
    line(c + r * q[i].x, c - r * q[i].y, c + r * q[i + 1].x, c - r * q[i + 1].y, col, w, front(pts[i], pts[i + 1]) ? 1 : backAl);
  }
}
function drawSphere() {
  const c = S.W / 2, r = R();
  ctx.beginPath();
  ctx.arc(c, c, r, 0, 7);
  const g = ctx.createRadialGradient(c - r * 0.35, c - r * 0.35, r * 0.1, c, c, r);
  g.addColorStop(0, "#fffbe6");
  g.addColorStop(1, "#ffec99");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = css("--edge");
  ctx.stroke();
  for (const wantBad of [false, true])
    S.edges.forEach(([a, b], i) => {
      if (S.bad.has(i) !== wantBad) return;
      polyline(arcPts(S.pos[a], S.pos[b], 24), css(wantBad ? "--bad" : "--edge"), wantBad ? 3 : 2, 0.22);
    });
  drawVertices3D((p) => proj(p).z >= 0);
}
function drawVertices3D(front) {
  const c = S.W / 2, r = R(), rad = S.n > 25 ? 6 : 8;
  for (const { i, v, p } of S.pos.map((p2, i2) => ({ i: i2, p: p2, v: proj(p2) })).sort((a, b) => a.v.z - b.v.z)) {
    const f = front(p);
    ctx.globalAlpha = f ? 1 : 0.3;
    ctx.beginPath();
    ctx.arc(c + r * v.x, c - r * v.y, (i === S.drag ? rad + 3 : rad) * (f ? 1 : 0.75), 0, 7);
    ctx.fillStyle = S.crossCount ? css("--vert") : css("--ok");
    ctx.fill();
    if (f) {
      ctx.lineWidth = 2;
      ctx.strokeStyle = css("--card");
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
}
var SOLID_EDGE = "#8a5a00";
function drawSolid(P) {
  const c = S.W / 2, r = R();
  const faces = P.faces.map((_, i) => i).sort((i, j) => proj(P.normals[i]).z - proj(P.normals[j]).z);
  for (const i of faces) {
    const nz = Math.max(0, proj(P.normals[i]).z), q = P.faces[i].map((j) => proj(P.corners[j]));
    ctx.beginPath();
    q.forEach((p, k) => k ? ctx.lineTo(c + r * p.x, c - r * p.y) : ctx.moveTo(c + r * p.x, c - r * p.y));
    ctx.closePath();
    ctx.fillStyle = `rgb(255,${Math.round(236 + 15 * nz)},${Math.round(153 + 77 * nz)})`;
    ctx.fill();
    ctx.lineJoin = "round";
    ctx.lineWidth = 2.5 / 3;
    ctx.strokeStyle = SOLID_EDGE;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  const frontSeg = (a, b) => isFront(P, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: (a.z + b.z) / 2 });
  for (const wantBad of [false, true])
    S.edges.forEach(([a, b], i) => {
      if (S.bad.has(i) !== wantBad) return;
      polyline(surfaceArc(P, S.pos[a], S.pos[b], 32), css(wantBad ? "--bad" : "--edge"), wantBad ? 3 : 2, 0.22, frontSeg);
    });
  drawVertices3D((p) => isFront(P, p));
}

// auth.ts
var GOOGLE_CLIENT_ID = "280007795579-hvknnkv73c2odk33i69jnsqfqf7pigjq.apps.googleusercontent.com";
var KEY = "game.user";
var user = null;
var listeners = /* @__PURE__ */ new Set();
var getUser = () => user;
function onUserChange(fn) {
  listeners.add(fn);
  fn(user);
}
function set(u) {
  user = u;
  if (u) localStorage.setItem(KEY, JSON.stringify(u));
  else localStorage.removeItem(KEY);
  listeners.forEach((f) => f(u));
}
function decode(jwt) {
  try {
    const b64 = jwt.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const p = JSON.parse(decodeURIComponent(escape(atob(b64))));
    if (p.aud !== GOOGLE_CLIENT_ID || !p.sub) return null;
    return { sub: p.sub, name: p.name ?? p.email ?? "", email: p.email ?? "", picture: p.picture ?? "", exp: p.exp * 1e3 };
  } catch {
    return null;
  }
}
function restore() {
  try {
    const u = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (u && u.exp > Date.now()) user = u;
    else localStorage.removeItem(KEY);
  } catch {
    localStorage.removeItem(KEY);
  }
}
function signOut() {
  if (typeof google !== "undefined") google.accounts.id.disableAutoSelect();
  set(null);
}
function initAuth(btnEl) {
  restore();
  const start = () => {
    google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (r) => {
        const u = decode(r.credential);
        if (u) set(u);
      },
      auto_select: true
    });
    google.accounts.id.renderButton(btnEl, { theme: "outline", size: "medium", type: "icon", shape: "circle" });
  };
  if (typeof google !== "undefined") start();
  else window.addEventListener("load", () => {
    if (typeof google !== "undefined") start();
  });
}

// graph/triangulation.ts
var getKey = (a, b) => a < b ? `${a}-${b}` : `${b}-${a}`;
var getEdgeByKey = (e) => {
  const [a, b] = e.split("-").map(Number);
  return [a, b];
};
var createTriangle = () => [[0, 1, 2], [0, 2, 1]];
var edgesOf = (faces) => {
  const edges = /* @__PURE__ */ new Set();
  for (const [a, b, c] of faces) edges.add(getKey(a, b)).add(getKey(b, c)).add(getKey(c, a));
  return edges;
};
var createTetrahedron = () => [[0, 1, 2], [0, 3, 1], [0, 2, 3], [1, 3, 2]];
var createOctahedron = () => {
  const faces = [];
  for (let i = 1; i <= 4; i++) {
    const j = i % 4 + 1;
    faces.push([0, i, j], [5, j, i]);
  }
  return faces;
};
var createCappedAntiprism = (m) => {
  const faces = [];
  for (let k = 0; k < m; k++) {
    const upper = k + 1, nextUpper = (k + 1) % m + 1;
    const lower = k + m + 1, nextLower = (k + 1) % m + m + 1;
    faces.push(
      [0, upper, nextUpper],
      [upper, lower, nextUpper],
      [nextUpper, lower, nextLower],
      [2 * m + 1, nextLower, lower]
    );
  }
  return faces;
};
var createIcosahedron = () => createCappedAntiprism(5);
var createMinDegree5Triangulation14 = () => createCappedAntiprism(6);
var NEW_DEGREES = { 3: [3, 4, 5], 4: [4, 5], 5: [5] };
var pick = (items) => {
  const i = Math.floor(Math.random() * items.length);
  return [items[i], i];
};
var degreesOf = (faces, n) => {
  const degree = Array(n).fill(0);
  for (const f of faces) for (const v of f) degree[v]++;
  return degree;
};
var addInFace = (faces, w) => {
  const [[a, b, c], i] = pick(faces);
  faces[i] = [a, b, w];
  faces.push([b, c, w], [c, a, w]);
  return true;
};
var addOnEdge = (faces, w) => {
  const [f, i] = pick(faces), [, k] = pick(f);
  const u = f[k], v = f[(k + 1) % 3], x = f[(k + 2) % 3];
  const j = faces.findIndex((g, m) => m !== i && g.includes(u) && g.includes(v));
  const y = faces[j].find((q) => q !== u && q !== v);
  faces[i] = [u, w, x];
  faces[j] = [u, w, y];
  faces.push([w, v, x], [w, v, y]);
  return true;
};
var addByPivot = (faces, w, minDegree) => {
  const degree = degreesOf(faces, w);
  const pivots = degree.flatMap((d2, v2) => d2 > minDegree ? [v2] : []);
  if (!pivots.length) return false;
  const [v] = pick(pivots), ring = rotationAround(faces, v), [, s] = pick(ring);
  const [a, b, c, d] = [0, 1, 2, 3].map((k) => ring[(s + k) % ring.length]);
  const kept = faces.filter((f) => !(f.includes(v) && (f.includes(b) || f.includes(c)) && f.every((x) => [v, a, b, c, d].includes(x))));
  faces.splice(0, faces.length, ...kept, [w, v, a], [w, a, b], [w, b, c], [w, c, d], [w, d, v]);
  return true;
  function rotationAround(faces2, v2) {
    const next = /* @__PURE__ */ new Map();
    for (const f of faces2) {
      if (!f.includes(v2)) continue;
      const [p, q] = f.filter((x) => x !== v2);
      next.set(p, [...next.get(p) ?? [], q]);
      next.set(q, [...next.get(q) ?? [], p]);
    }
    const start = next.keys().next().value, order = [start];
    for (let prev = -1, cur = start; ; ) {
      const nxt = next.get(cur).find((x) => x !== prev);
      if (nxt === start) return order;
      order.push(nxt);
      prev = cur;
      cur = nxt;
    }
  }
};
var Triangulation = class {
  /** Generate a random triangulation on vertexCount vertices whose minimum degree is minDegree; returns its edges and faces. */
  static gen(vertexCount, minDegree = 3) {
    const faces = baseFor(vertexCount, minDegree);
    for (let w = degreesOf(faces, vertexCount).filter((d) => d > 0).length; w < vertexCount; w++) {
      const options = [...NEW_DEGREES[minDegree]];
      while (options.length) {
        const [d, k] = pick(options);
        options.splice(k, 1);
        if (d === 3 ? addInFace(faces, w) : d === 4 ? addOnEdge(faces, w) : addByPivot(faces, w, minDegree)) break;
      }
    }
    return { edges: [...edgesOf(faces)].map(getEdgeByKey), faces };
    function baseFor(n, min) {
      if (min === 3 && n === 3) return createTriangle();
      if (min === 3 && n >= 4) return createTetrahedron();
      if (min === 4 && n >= 6) return createOctahedron();
      if (min === 5 && n === 12) return createIcosahedron();
      if (min === 5 && n >= 14) return createMinDegree5Triangulation14();
      throw new Error(`No triangulation with ${n} vertices and minimum degree ${min}`);
    }
  }
};

// layout.ts
var SWEEPS = 3e3;
var cross = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
var inside = (p, a, b, c) => {
  const s1 = cross(a, b, p), s2 = cross(b, c, p), s32 = cross(c, a, p);
  return s1 > 0 && s2 > 0 && s32 > 0 || s1 < 0 && s2 < 0 && s32 < 0;
};
function outerFace(edges, pos) {
  const adj = pos.map(() => /* @__PURE__ */ new Set());
  for (const [a, b] of edges) {
    adj[a].add(b);
    adj[b].add(a);
  }
  for (const [a, b] of edges) for (const c of adj[a]) {
    if (!adj[b].has(c)) continue;
    if (pos.every((p, v) => v === a || v === b || v === c || inside(p, pos[a], pos[b], pos[c]))) return [a, b, c];
  }
  return null;
}
function solve(A, B) {
  const m = A.length, M = A.map((row, i) => [...row, ...B[i]]);
  for (let col = 0; col < m; col++) {
    let piv = col;
    for (let r = col + 1; r < m; r++) if (Math.abs(M[r][col]) > Math.abs(M[piv][col])) piv = r;
    [M[col], M[piv]] = [M[piv], M[col]];
    const d = M[col][col];
    for (let r = col + 1; r < m; r++) {
      const f = M[r][col] / d;
      if (f) for (let k = col; k < M[r].length; k++) M[r][k] -= f * M[col][k];
    }
  }
  const X = Array.from({ length: m }, () => []);
  const rhs = B[0]?.length ?? 0;
  for (let c = 0; c < rhs; c++) for (let r = m - 1; r >= 0; r--) {
    let s = M[r][m + c];
    for (let k = r + 1; k < m; k++) s -= M[r][k] * X[k][c];
    X[r][c] = s / M[r][r];
  }
  return X;
}
function clipLeft(poly, a, b) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length], sp = cross(a, b, p), sq = cross(a, b, q);
    if (sp >= 0) out.push(p);
    if (sp > 0 && sq < 0 || sp < 0 && sq > 0) {
      const t = sp / (sp - sq);
      out.push({ x: p.x + t * (q.x - p.x), y: p.y + t * (q.y - p.y) });
    }
  }
  return out;
}
function centroid(poly) {
  let A = 0, cx = 0, cy = 0;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length], w = p.x * q.y - q.x * p.y;
    A += w;
    cx += (p.x + q.x) * w;
    cy += (p.y + q.y) * w;
  }
  return Math.abs(A) < 1e-18 ? null : { x: cx / (3 * A), y: cy / (3 * A) };
}
function smooth(adj, pos, free, sweeps) {
  const box = [{ x: -2, y: -2 }, { x: 3, y: -2 }, { x: 3, y: 3 }, { x: -2, y: 3 }];
  for (let it = 0; it < sweeps; it++) {
    let moved = 0;
    for (const v of free) {
      const p = pos[v], ring = [...adj[v]].sort((a, b) => Math.atan2(pos[a].y - p.y, pos[a].x - p.x) - Math.atan2(pos[b].y - p.y, pos[b].x - p.x));
      let kernel = box;
      for (let k = 0; k < ring.length && kernel.length > 2; k++) kernel = clipLeft(kernel, pos[ring[k]], pos[ring[(k + 1) % ring.length]]);
      const c = kernel.length > 2 ? centroid(kernel) : null;
      if (!c) continue;
      moved = Math.max(moved, Math.hypot(c.x - p.x, c.y - p.y));
      pos[v] = c;
    }
    if (moved < 1e-9) break;
  }
}
function distribute(edges, pos) {
  const outer = outerFace(edges, pos);
  return outer ? spreadPlane(edges, pos, outer) : null;
}
function spreadPlane(edges, pos, outer) {
  const { pos: out } = tutteLayout(edges, pos, outer);
  const inner = out.map((_, v) => v).filter((v) => !outer.includes(v));
  const adj = pos.map(() => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  smooth(adj, out, inner, SWEEPS);
  return out;
}
var edgeKey = (a, b) => a < b ? `${a}-${b}` : `${b}-${a}`;
function tutteLayout(edges, pos, outer) {
  const n = pos.length, fixed = new Set(outer);
  const out = pos.map((p) => ({ ...p }));
  const inner = [...Array(n).keys()].filter((v) => !fixed.has(v)), index = new Map(inner.map((v, i) => [v, i]));
  let w = /* @__PURE__ */ new Map();
  for (const [a, b] of edges) w.set(edgeKey(a, b), 1);
  let used = w;
  for (let round = 0; round < 12; round++) {
    const A = inner.map(() => inner.map(() => 0)), B = inner.map(() => [0, 0]);
    for (const [a, b] of edges) {
      const wt = w.get(edgeKey(a, b));
      for (const [u, v] of [[a, b], [b, a]]) {
        const i = index.get(u);
        if (i === void 0) continue;
        A[i][i] += wt;
        const j = index.get(v);
        if (j === void 0) {
          B[i][0] += wt * out[v].x;
          B[i][1] += wt * out[v].y;
        } else A[i][j] -= wt;
      }
    }
    const X = solve(A, B);
    inner.forEach((v, i) => {
      out[v] = { x: X[i][0], y: X[i][1] };
    });
    used = w;
    w = new Map(w);
    for (const [a, b] of edges) w.set(edgeKey(a, b), Math.max(1e-3, Math.hypot(out[a].x - out[b].x, out[a].y - out[b].y)));
  }
  return { pos: out, w: used };
}
function sphereRings(edges, pos) {
  const adj = pos.map(() => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  return adj.map((nb, v) => {
    const p = pos[v], e1 = unit(cr3(p, Math.abs(p.x) < 0.9 ? { x: 1, y: 0, z: 0 } : { x: 0, y: 1, z: 0 })), e2 = cr3(p, e1);
    const ang = (u) => Math.atan2(dot(pos[u], e2), dot(pos[u], e1));
    return [...nb].sort((a, b) => ang(a) - ang(b));
  });
}
function triArea(p, a, b, grad) {
  const c = cr3(a, b), N = dot(p, c), D = 1 + dot(p, a) + dot(p, b) + dot(a, b);
  if (N <= 1e-14) return -1;
  if (grad) {
    const k = 2 / (N * N + D * D);
    grad.x = k * (D * c.x - N * (a.x + b.x));
    grad.y = k * (D * c.y - N * (a.y + b.y));
    grad.z = k * (D * c.z - N * (a.z + b.z));
  }
  return 2 * Math.atan2(N, D);
}
function isEmbedding(rings, P) {
  let total = 0;
  for (let v = 0; v < rings.length; v++) {
    const ring = rings[v];
    for (let i = 0; i < ring.length; i++) {
      const A = triArea(P[v], P[ring[i]], P[ring[(i + 1) % ring.length]]);
      if (A < 0) return false;
      total += A / 3;
    }
  }
  return Math.abs(total - 4 * Math.PI) < 1e-6;
}
function liftEmbedding(edges, rings, outer) {
  const n = rings.length;
  const start = rings.map(() => ({ x: 0, y: 0 }));
  outer.forEach((v, k) => {
    const t = k * 2 * Math.PI / 3;
    start[v] = { x: Math.cos(t), y: Math.sin(t) };
  });
  const { pos: p, w } = tutteLayout(edges, start, outer);
  const adj = p.map(() => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const left = /* @__PURE__ */ new Map(), faces = [], inOuter = new Set(outer);
  adj.forEach((nb, v) => {
    nb.sort((a, b) => Math.atan2(p[a].y - p[v].y, p[a].x - p[v].x) - Math.atan2(p[b].y - p[v].y, p[b].x - p[v].x));
    nb.forEach((a, i) => {
      const b = nb[(i + 1) % nb.length];
      if (inOuter.has(v) && inOuter.has(a) && inOuter.has(b)) return;
      if (cross(p[v], p[a], p[b]) <= 0) return;
      const key = `${v}>${a}`;
      if (left.has(key)) return;
      const f = faces.length;
      faces.push([v, a, b]);
      left.set(`${v}>${a}`, f);
      left.set(`${a}>${b}`, f);
      left.set(`${b}>${v}`, f);
    });
  });
  if (faces.length !== 2 * n - 5) return null;
  const wOuter = /* @__PURE__ */ new Map();
  outer.forEach((v, k) => {
    const a = outer[(k + 1) % 3], b = outer[(k + 2) % 3];
    let fx = 0, fy = 0;
    for (const u of adj[v]) if (!inOuter.has(u)) {
      const wt = w.get(edgeKey(v, u));
      fx += wt * (p[u].x - p[v].x);
      fy += wt * (p[u].y - p[v].y);
    }
    const ax = p[a].x - p[v].x, ay = p[a].y - p[v].y, bx = p[b].x - p[v].x, by = p[b].y - p[v].y, det = ax * by - ay * bx;
    if (Math.abs(det) < 1e-12) return;
    const wa = (-fx * by + fy * bx) / det, wb = (-ax * fy + ay * fx) / det;
    for (const [u, wt] of [[a, wa], [b, wb]]) {
      const k2 = edgeKey(v, u);
      if (!wOuter.has(k2)) wOuter.set(k2, []);
      wOuter.get(k2).push(wt);
    }
  });
  const stress = (i, j) => {
    const k = edgeKey(i, j), o = wOuter.get(k);
    return o ? o.reduce((s, x) => s + x, 0) / o.length : w.get(k);
  };
  const grad = faces.map(() => null), queue = [];
  for (let k = 0; k < 3; k++) {
    const i = outer[k], j = outer[(k + 1) % 3], f = left.get(`${i}>${j}`);
    if (f === void 0) return null;
    const ex = p[j].x - p[i].x, ey = p[j].y - p[i].y, wt = stress(i, j);
    if (!grad[f]) {
      grad[f] = { x: -wt * ey, y: wt * ex };
      queue.push(f);
    }
  }
  for (let qi = 0; qi < queue.length; qi++) {
    const f = queue[qi], [x, y, z] = faces[f], g = grad[f];
    for (const [i, j] of [[x, y], [y, z], [z, x]]) {
      const f2 = left.get(`${j}>${i}`);
      if (f2 === void 0 || grad[f2]) continue;
      const ex = p[j].x - p[i].x, ey = p[j].y - p[i].y, wt = stress(i, j);
      grad[f2] = { x: g.x + wt * ey, y: g.y - wt * ex };
      queue.push(f2);
    }
  }
  if (grad.some((g) => !g)) return null;
  const h = p.map(() => null);
  h[outer[0]] = 0;
  const walk = [outer[0]];
  for (let wi = 0; wi < walk.length; wi++) {
    const i = walk[wi];
    for (const j of adj[i]) {
      if (h[j] !== null) continue;
      const f = left.get(`${i}>${j}`) ?? left.get(`${j}>${i}`);
      if (f === void 0) {
        continue;
      }
      const g = left.has(`${i}>${j}`) ? grad[f] : grad[f];
      h[j] = h[i] + g.x * (p[j].x - p[i].x) + g.y * (p[j].y - p[i].y);
      walk.push(j);
    }
  }
  if (h.some((x) => x === null)) return null;
  const hs = h, zExt = Math.max(...hs) - Math.min(...hs), xyExt = 2;
  if (!(zExt > 1e-12)) return null;
  for (const sgn of [1, -1]) {
    const X = p.map((q, v) => ({ x: q.x, y: q.y, z: sgn * hs[v] * xyExt / zExt }));
    const c = X.reduce((s, q) => ({ x: s.x + q.x / n, y: s.y + q.y / n, z: s.z + q.z / n }), { x: 0, y: 0, z: 0 });
    for (const mirror of [1, -1]) {
      const out = X.map((q) => unit({ x: mirror * (q.x - c.x), y: q.y - c.y, z: q.z - c.z }));
      if (isEmbedding(rings, out)) return out;
    }
  }
  return null;
}
function distributeSphere(edges, pos) {
  const n = pos.length;
  if (n < 4) return null;
  const rings = sphereRings(edges, pos);
  let start = pos;
  if (!isEmbedding(rings, pos)) {
    const giant = giantFace(rings, pos);
    start = giant && liftEmbedding(edges, rings, giant);
  }
  return start && equalizeAreas(rings, start);
}
function giantFace(rings, P) {
  for (let v = 0; v < rings.length; v++) {
    const ring = rings[v];
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length];
      if (dot(P[v], cr3(P[a], P[b])) < 0) return [v, a, b];
    }
  }
  return null;
}
function equalizeAreas(rings, start) {
  const n = start.length, target = 4 * Math.PI / (2 * n - 4);
  const out = start.map((p) => ({ ...p }));
  const deadline = performance.now() + SPHERE_BUDGET_MS, all = out.map((_, v) => v);
  const g = { x: 0, y: 0, z: 0 };
  const energy = (v, p) => {
    const ring = rings[v];
    let e = 0;
    for (let i = 0; i < ring.length; i++) {
      const A = triArea(p, out[ring[i]], out[ring[(i + 1) % ring.length]]);
      if (A < 0) return Infinity;
      e += (A - target) ** 2;
    }
    return e;
  };
  for (let it = 0; it < SPHERE_SWEEPS && performance.now() < deadline; it++) {
    let moved = 0;
    for (const v of all) {
      const p = out[v], ring = rings[v], e1 = unit(cr3(p, Math.abs(p.x) < 0.9 ? { x: 1, y: 0, z: 0 } : { x: 0, y: 1, z: 0 })), e2 = cr3(p, e1);
      let h11 = 0, h12 = 0, h22 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < ring.length; i++) {
        const A = triArea(p, out[ring[i]], out[ring[(i + 1) % ring.length]], g), r = A - target, j1 = dot(g, e1), j2 = dot(g, e2);
        h11 += j1 * j1;
        h12 += j1 * j2;
        h22 += j2 * j2;
        b1 -= j1 * r;
        b2 -= j2 * r;
      }
      const lam = 1e-3 * (h11 + h22) + 1e-12, d11 = h11 + lam, d22 = h22 + lam, det = d11 * d22 - h12 * h12;
      let s1 = (b1 * d22 - b2 * h12) / det, s2 = (b2 * d11 - b1 * h12) / det;
      const e0 = energy(v, p);
      for (let tries = 0; tries < 12; tries++) {
        const q = unit({ x: p.x + s1 * e1.x + s2 * e2.x, y: p.y + s1 * e1.y + s2 * e2.y, z: p.z + s1 * e1.z + s2 * e2.z });
        if (energy(v, q) < e0) {
          moved = Math.max(moved, Math.hypot(q.x - p.x, q.y - p.y, q.z - p.z));
          out[v] = q;
          break;
        }
        s1 /= 2;
        s2 /= 2;
      }
    }
    if (moved < 1e-9) break;
  }
  return out;
}
var SPHERE_SWEEPS = 3e3;
var SPHERE_BUDGET_MS = 800;
function rotationSystem(n, faces) {
  const byEdge = /* @__PURE__ */ new Map();
  faces.forEach((f, i) => {
    for (let k = 0; k < 3; k++) {
      const key = edgeKey(f[k], f[(k + 1) % 3]);
      if (!byEdge.has(key)) byEdge.set(key, []);
      byEdge.get(key).push(i);
    }
  });
  const oriented = [], queue = [0];
  oriented[0] = [...faces[0]];
  for (let qi = 0; qi < queue.length; qi++) {
    const [a, b, c] = oriented[queue[qi]];
    for (const [i, j] of [[a, b], [b, c], [c, a]]) {
      const other = byEdge.get(edgeKey(i, j)).find((x) => x !== queue[qi]);
      if (other === void 0 || oriented[other]) continue;
      const k = faces[other].find((x) => x !== i && x !== j);
      oriented[other] = [j, i, k];
      queue.push(other);
    }
  }
  const next = Array.from({ length: n }, () => /* @__PURE__ */ new Map());
  for (const [a, b, c] of oriented) {
    next[a].set(b, c);
    next[b].set(c, a);
    next[c].set(a, b);
  }
  return next.map((m) => {
    const first = m.keys().next().value, ring = [first];
    for (let u = m.get(first); u !== first && ring.length <= m.size; u = m.get(u)) ring.push(u);
    return ring;
  });
}
function pickOuter(n, edges, faces) {
  const deg = Array(n).fill(0);
  for (const [a, b] of edges) {
    deg[a]++;
    deg[b]++;
  }
  return faces.reduce((best, f) => deg[f[0]] + deg[f[1]] + deg[f[2]] > deg[best[0]] + deg[best[1]] + deg[best[2]] ? f : best);
}
function solvePlane(n, edges, faces) {
  if (n < 4 || !faces.length) return null;
  const outer = pickOuter(n, edges, faces), start = Array.from({ length: n }, () => ({ x: 0.5, y: 0.5 }));
  outer.forEach((v, k) => {
    const t = -Math.PI / 2 + k * 2 * Math.PI / 3;
    start[v] = { x: 0.5 + 0.44 * Math.cos(t), y: 0.5 + 0.44 * Math.sin(t) };
  });
  return spreadPlane(edges, start, outer);
}
function solveSphere(n, edges, faces) {
  if (n < 4 || !faces.length) return null;
  const rings = rotationSystem(n, faces), start = liftEmbedding(edges, rings, pickOuter(n, edges, faces));
  return start && equalizeAreas(rings, start);
}

// game.ts
function cross2(a, b, c) {
  return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}
function inter2(p1, p2, p3, p4) {
  return cross2(p3, p4, p1) * cross2(p3, p4, p2) < 0 && cross2(p1, p2, p3) * cross2(p1, p2, p4) < 0;
}
function onArc(a, b, nrm, q) {
  const e = 1e-9;
  return dot(cr3(a, q), nrm) > e && dot(cr3(q, b), nrm) > e;
}
function inter3(a, b, c, d) {
  const n1 = cr3(a, b), n2 = cr3(c, d);
  if (len(n1) < 1e-6 || len(n2) < 1e-6) return false;
  let p = cr3(n1, n2);
  if (len(p) < 1e-7) return false;
  p = unit(p);
  const m = { x: -p.x, y: -p.y, z: -p.z };
  return onArc(a, b, n1, p) && onArc(c, d, n2, p) || onArc(a, b, n1, m) && onArc(c, d, n2, m);
}
function crosses(e1, e2) {
  const [a, b] = e1, [c, d] = e2;
  if (a === c || a === d || b === c || b === d) return false;
  if (S.mode === "plane") return inter2(S.pos[a], S.pos[b], S.pos[c], S.pos[d]);
  const solid = curSolid(), pt = (i) => solid ? unit(S.pos[i]) : S.pos[i];
  return inter3(pt(a), pt(b), pt(c), pt(d));
}
function calc() {
  S.bad = /* @__PURE__ */ new Set();
  S.crossCount = 0;
  for (let i = 0; i < S.edges.length; i++) for (let j = i + 1; j < S.edges.length; j++) {
    if (crosses(S.edges[i], S.edges[j])) {
      S.bad.add(i);
      S.bad.add(j);
      S.crossCount++;
    }
  }
  return S.crossCount;
}
var BUTTONS = { plane: "mp", sphere: "ms" };
var DEFAULT_MAX_VERTICES = 25;
var unlimited = () => new URLSearchParams(location.search).get("unlimited") === "true";
var MINS = { 1: 4, 2: 6, 3: 12 };
function clampN(v) {
  const allowed = unlimited() ? Infinity : (loadBest(gameId(S.mode))?.n ?? 0) + 1;
  return Math.min(+$("n").max, Math.max(MINS[S.level], Math.min(allowed, v)));
}
function newGame() {
  const mins = MINS;
  $("n").min = String(mins[S.level]);
  const cap = S.mode === "plane" ? 50 : 200;
  $("n").max = String(unlimited() ? cap : Math.min(cap, DEFAULT_MAX_VERTICES));
  S.n = clampN(+$("n").value);
  if (S.level === 3 && S.n === 13) S.n = 14;
  $("n").value = String(S.n);
  $("nv").textContent = String(S.n);
  for (const [mode, min] of Object.entries(MIN_VERTICES)) $("mx").querySelector(`option[value="${mode}"]`).disabled = S.n < min;
  const need = MIN_VERTICES[S.mode];
  if (need !== void 0 && S.n < need) {
    S.mode = "sphere";
    syncControls();
    newGame();
    return;
  }
  const solid = curSolid();
  const graph = Triangulation.gen(S.n, S.level + 2);
  S.edges = graph.edges;
  S.faces = graph.faces;
  S.moves = 0;
  S.drag = -1;
  S.rot = false;
  S.Rv = mul(rotX(-0.35), rotY(0.4));
  resetZoom();
  let tries = 0;
  do {
    S.pos = S.mode === "plane" ? Array.from({ length: S.n }, () => ({ x: 0.06 + Math.random() * 0.88, y: 0.06 + Math.random() * 0.88 })) : solid ? Array.from({ length: S.n }, () => toSurface(solid, randSphere())) : Array.from({ length: S.n }, randSphere);
  } while (calc() === 0 && ++tries < 300);
  startCrossings = S.crossCount;
  $("hint").innerHTML = (S.mode === "plane" ? "Drag the blue dots until <b>none of the lines cross</b>. Red lines indicate crossings." : "Drag the dots until <b>none of the lines cross</b>. Drag <b>empty space</b> to rotate; faded parts are on the back.") + " Scroll or pinch to zoom.";
  startTimer();
  renderResults();
  ui();
  draw();
  writeParams();
}
var startedAt = 0;
var timerId = 0;
var startCrossings = 0;
var fmtTime = (ms) => {
  const t = Math.round(ms / 1e3);
  return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
};
function stopTimer() {
  clearInterval(timerId);
  timerId = 0;
}
var record = 0;
function showTime(ms) {
  const el = $("t");
  el.textContent = fmtTime(ms);
  el.style.color = !record ? "" : ms >= record ? "var(--bad)" : `hsl(${Math.round(120 - 105 * ms / record)} 75% 45%)`;
}
function startTimer() {
  stopTimer();
  startedAt = Date.now();
  record = loadResults(gameId(S.mode))[S.n]?.time ?? 0;
  showTime(0);
  timerId = window.setInterval(() => showTime(Date.now() - startedAt), 250);
}
function ui() {
  const el = $("x");
  el.textContent = String(S.crossCount);
  el.className = S.crossCount ? "bad" : "good";
  $("m").textContent = String(S.moves);
}
function distributeVertices() {
  const out = S.mode === "plane" ? distribute(S.edges, S.pos) : S.mode === "sphere" ? distributeSphere(S.edges, S.pos) : null;
  if (out) applyLayout(out);
}
function solveGame() {
  let out;
  if (S.mode === "plane") out = solvePlane(S.n, S.edges, S.faces);
  else {
    const sphere = solveSphere(S.n, S.edges, S.faces), solid = curSolid();
    out = sphere && (solid ? sphere.map((u) => toSurface(solid, u)) : sphere);
  }
  if (out) applyLayout(out);
}
function applyLayout(pos) {
  const before = S.pos;
  S.pos = pos;
  calc();
  if (S.crossCount > 0) {
    S.pos = before;
    calc();
  }
  resetZoom();
  ui();
  draw();
}
function syncControls() {
  for (const [mode, id] of Object.entries(BUTTONS)) $(id).setAttribute("aria-pressed", String(mode === S.mode));
  const mx = $("mx"), solid = curSolid() !== null;
  mx.value = solid ? S.mode : "";
  mx.dataset.active = String(solid);
  for (const k of [1, 2, 3]) {
    $("l" + k).setAttribute("aria-pressed", String(k === S.level));
  }
}
function jumpToNext() {
  const best = loadBest(gameId(S.mode));
  if (best) $("n").value = String(best.n + 1);
}
function setMode(m) {
  S.mode = m;
  syncControls();
  jumpToNext();
  newGame();
}
var SURFACES = ["plane", "sphere", "tetrahedron", "cube", "octahedron", "icosahedron"];
var COMPLEXITIES = ["easy", "medium", "hard"];
function readParams() {
  const q = new URLSearchParams(location.search);
  const surface = (q.get("surface") ?? "").toLowerCase();
  if (SURFACES.includes(surface)) S.mode = surface;
  const c = (q.get("complexity") ?? "").toLowerCase(), level = COMPLEXITIES.includes(c) ? COMPLEXITIES.indexOf(c) + 1 : Number(c);
  if (level === 1 || level === 2 || level === 3) S.level = level;
  const vertices = Number(q.get("vertices"));
  if (Number.isInteger(vertices) && vertices > 0) $("n").value = String(vertices);
  syncControls();
}
function writeParams() {
  const q = new URLSearchParams(location.search);
  q.set("surface", S.mode);
  q.set("complexity", COMPLEXITIES[S.level - 1]);
  q.set("vertices", String(S.n));
  try {
    history.replaceState(null, "", "?" + q);
  } catch {
  }
}
var locked = (level) => level > 1 && !getUser() && !unlimited();
function setLevel(l) {
  if (locked(l)) {
    $("dlg").showModal();
    return;
  }
  S.level = l;
  syncControls();
  jumpToNext();
  newGame();
}
var gameId = (m) => "untangle-" + (m === "plane" || m === "sphere" ? m : "polyhedron");
var levelKey = (level) => COMPLEXITIES[level - 1];
var storeKey = (sub) => "game.progress." + (sub ?? "anon");
var isResult = (r) => !!r && typeof r === "object" && [r.moves, r.startCrossings, r.time].every((v) => Number.isInteger(v) && v >= 0) && (r.date === void 0 || Number.isInteger(r.date));
function readAll(sub) {
  try {
    const raw = JSON.parse(localStorage.getItem(storeKey(sub)) ?? "null");
    return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  } catch {
    return {};
  }
}
function loadResults(game, level = S.level, sub = getUser()?.sub ?? null) {
  const out = {}, raw = readAll(sub)[game]?.[levelKey(level)];
  if (raw && typeof raw === "object") {
    for (const [k, r] of Object.entries(raw)) if (/^[1-9]\d*$/.test(k) && isResult(r)) out[+k] = r;
  }
  return out;
}
function loadBest(game, level = S.level, sub = getUser()?.sub ?? null) {
  const res = loadResults(game, level, sub), ns = Object.keys(res).map(Number);
  if (!ns.length) return void 0;
  const n = Math.max(...ns);
  return { n, ...res[n] };
}
function adoptAnonProgress(sub) {
  try {
    const anon = localStorage.getItem(storeKey(null));
    if (anon !== null && localStorage.getItem(storeKey(sub)) === null) localStorage.setItem(storeKey(sub), anon);
  } catch {
  }
}
function recordSolved() {
  if (!timerId) return;
  const time = Date.now() - startedAt;
  showTime(time);
  stopTimer();
  const sub = getUser()?.sub ?? null, game = gameId(S.mode), level = levelKey(S.level);
  const r = { moves: S.moves, startCrossings, time, date: Date.now() }, old = loadResults(game, S.level, sub)[S.n];
  if (old && old.time <= r.time) return;
  const all = readAll(sub), g = all[game];
  all[game] = { ...g && typeof g === "object" ? g : {}, [level]: { ...loadResults(game, S.level, sub), [S.n]: r } };
  try {
    localStorage.setItem(storeKey(sub), JSON.stringify(all));
  } catch {
  }
  renderResults();
}
function renderResults() {
  const res = loadResults(gameId(S.mode)), ns = Object.keys(res).map(Number).sort((a, b) => b - a);
  $("res").hidden = !ns.length;
  $("resb").innerHTML = ns.map((n) => {
    const r = res[n];
    return `<tr><td>${n}</td><td>${fmtTime(r.time)}</td><td>${r.moves}</td><td>${r.date ? new Date(r.date).toLocaleDateString() : "\u2013"}</td></tr>`;
  }).join("");
}

// input.ts
function ptr(e) {
  const r = cv.getBoundingClientRect();
  return { px: (e.clientX - r.left) * (S.W / r.width), py: (e.clientY - r.top) * (S.W / r.height) };
}
var pointers = /* @__PURE__ */ new Map();
var pinch = null;
function pinchState() {
  const [a, b] = [...pointers.values()];
  return { d: Math.hypot(a.px - b.px, a.py - b.py) || 1, mx: (a.px + b.px) / 2, my: (a.py + b.py) / 2 };
}
cv.addEventListener("pointerdown", (e) => {
  const { px, py } = ptr(e);
  pointers.set(e.pointerId, { px, py });
  if (pointers.size === 2) {
    S.drag = -1;
    S.rot = false;
    S.pan = false;
    pinch = pinchState();
    cv.setPointerCapture(e.pointerId);
    e.preventDefault();
    draw();
    return;
  }
  let best = -1, bd = 26 * 26;
  const solid = curSolid();
  S.pos.forEach((p, i) => {
    let sx, sy;
    if (S.mode === "plane") {
      const s = planeToScreen(p);
      sx = s.x;
      sy = s.y;
    } else {
      const v = proj(p);
      if (solid ? !isFront(solid, p) : v.z < 0) return;
      sx = S.W / 2 + R() * v.x;
      sy = S.W / 2 - R() * v.y;
    }
    const d = (sx - px) ** 2 + (sy - py) ** 2;
    if (d < bd) {
      bd = d;
      best = i;
    }
  });
  cv.setPointerCapture(e.pointerId);
  e.preventDefault();
  if (best >= 0) {
    S.drag = best;
    S.moved = false;
  } else if (S.mode === "plane") {
    S.pan = true;
    S.lx = px;
    S.ly = py;
  } else {
    S.rot = true;
    S.lx = px;
    S.ly = py;
  }
  draw();
});
cv.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "touch" && e.buttons === 0 && (S.rot || S.pan || S.drag >= 0 || pointers.size)) {
    pointers.clear();
    pinch = null;
    finishGesture();
    return;
  }
  const { px, py } = ptr(e);
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { px, py });
  if (pinch && pointers.size === 2) {
    const s = pinchState();
    if (S.mode === "plane") {
      S.ox += s.mx - pinch.mx;
      S.oy += s.my - pinch.my;
    }
    zoomAt(s.mx, s.my, s.d / pinch.d);
    pinch = s;
    return;
  }
  if (S.drag >= 0) {
    if (S.mode === "plane") {
      const q = screenToPlane(px, py);
      S.pos[S.drag] = { x: Math.min(0.97, Math.max(0.03, q.x)), y: Math.min(0.97, Math.max(0.03, q.y)) };
    } else if (curSolid()) {
      const q = pickSurface(curSolid(), (px - S.W / 2) / R(), (S.W / 2 - py) / R());
      if (q) S.pos[S.drag] = snap(curSolid(), q, 1 / R(), S.pos.filter((_, i) => i !== S.drag));
    } else {
      let sx = (px - S.W / 2) / R(), sy = (S.W / 2 - py) / R();
      const rr = sx * sx + sy * sy;
      if (rr > 1) {
        const s = Math.sqrt(rr);
        sx /= s;
        sy /= s;
      }
      S.pos[S.drag] = unproj({ x: sx, y: sy, z: Math.sqrt(Math.max(0, 1 - sx * sx - sy * sy)) });
    }
    S.moved = true;
    calc();
    ui();
    draw();
  } else if (S.pan) {
    S.ox += px - S.lx;
    S.oy += py - S.ly;
    clampPan();
    S.lx = px;
    S.ly = py;
    draw();
  } else if (S.rot) {
    const k = 1 / R();
    S.Rv = mul(rotX((py - S.ly) * k), mul(rotY((px - S.lx) * k), S.Rv));
    S.lx = px;
    S.ly = py;
    draw();
  }
});
function finishGesture() {
  S.rot = false;
  S.pan = false;
  if (S.drag < 0) return;
  S.drag = -1;
  if (S.moved) {
    S.moves++;
    calc();
    ui();
    if (S.crossCount === 0) recordSolved();
  }
  draw();
}
function up(e) {
  pointers.delete(e.pointerId);
  if (pointers.size < 2) pinch = null;
  finishGesture();
}
cv.addEventListener("pointerup", up);
cv.addEventListener("pointercancel", up);
cv.addEventListener("lostpointercapture", up);
cv.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  pointers.clear();
  pinch = null;
  finishGesture();
});
window.addEventListener("blur", () => {
  pointers.clear();
  pinch = null;
  finishGesture();
});
cv.addEventListener("wheel", (e) => {
  e.preventDefault();
  const { px, py } = ptr(e), dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
  zoomAt(px, py, Math.exp(-dy * (e.ctrlKey ? 0.01 : 15e-4)));
}, { passive: false });
cv.addEventListener("dblclick", () => {
  resetZoom();
  draw();
});
$("n").addEventListener("input", () => {
  const n = $("n"), c = clampN(+n.value);
  if (c !== +n.value) n.value = String(c);
  if (c !== S.n) newGame();
});
$("nw").onclick = () => {
  if (S.crossCount === 0) {
    const n = $("n");
    n.value = String(S.n + 1);
  }
  newGame();
};
document.addEventListener("keydown", (e) => {
  if (!(e.shiftKey && e.ctrlKey && e.altKey)) return;
  if (e.code === "KeyS") {
    e.preventDefault();
    solveGame();
  } else if (e.code === "KeyD") {
    e.preventDefault();
    if ((S.mode === "plane" || S.mode === "sphere") && S.crossCount === 0) distributeVertices();
  }
});
[1, 2, 3].forEach((k) => $("l" + k).onclick = () => setLevel(k));
for (const [mode, id] of Object.entries(BUTTONS)) $(id).onclick = () => setMode(mode);
$("mx").addEventListener("change", (e) => setMode(e.target.value));
window.addEventListener("resize", resize);
initAuth($("gbtn"));
resize();
readParams();
newGame();
$("signout").onclick = () => {
  $("dd").hidden = true;
  signOut();
};
$("menu").onclick = (e) => {
  e.stopPropagation();
  const d = $("dd");
  d.hidden = !d.hidden;
  $("menu").setAttribute("aria-expanded", String(!d.hidden));
};
document.addEventListener("click", () => {
  $("dd").hidden = true;
  $("menu").setAttribute("aria-expanded", "false");
});
var signedIn = !!getUser();
onUserChange((u) => {
  $("gbtn").hidden = !!u;
  $("who").hidden = !u;
  if (u) {
    adoptAnonProgress(u.sub);
    if (!signedIn) {
      jumpToNext();
      newGame();
    }
  }
  signedIn = !!u;
  if (!u && S.level > 1 && !unlimited()) setLevel(1);
  else syncControls();
  if (u) {
    $("avatar").src = u.picture;
    $("avatar").title = u.name;
  }
});
//# sourceMappingURL=index.js.map
