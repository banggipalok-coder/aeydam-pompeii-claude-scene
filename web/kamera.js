// kamera.js — daftar shot (waktu = detik VO). Kunci: [detik, posisi, target, fov, roll]; di antaranya kurva halus + getar tangan tipis.
import { klem, campur } from './util.js';
import { AKHIR, GUNCANG } from './animasi.js';
import { X } from './dunia.js';
const lunak = k => k * k * k * (k * (k * 6 - 15) + 10), keluar = k => 1 - (1 - k) ** 3, rata = k => k * k * (3 - 2 * k) * .55 + k * .45;
export const DURASI = AKHIR, FPS = 30, FRAME = AKHIR * 30;
const XU = X.udara, XF = X.forum, XT = X.termo, XK = X.kebun, XR = X.runtuh, XI = X.irisan, XH = X.rumah, XG = X.galian;
export const SHOT = [
  { nama: 'udara: kota Romawi', a: 0, b: 1.50, gaya: k => k, fokus: [XU, 6, -50], R: 95, k: [[0, [XU + 2.2, 26.6, 26.6], [XU - .1, 24.0, 0], 58, .04], [1.5, [XU + .2, 25.4, 24.0], [XU - .15, 24.2, 0], 58, 0]] },
  { nama: 'membeku dalam waktu', a: 1.50, b: 2.95, gaya: rata, fokus: [0, 2, -5], R: 20, k: [[1.5, [.9, 1.5, 10.2], [0, 1.95, 0], 50, .015], [2.95, [-.2, 1.45, 8.6], [-.05, 1.85, 0], 50, -.02]] },
  { nama: 'jam matahari', a: 2.95, b: 4.62, gaya: rata, fokus: [0, 1, -3], R: 16, tajam: .2, k: [[2.95, [.5, 1.5, 8.3], [.04, 1.62, 0], 46, -.01], [4.62, [-.1, 1.5, 7.9], [.04, 1.60, 0], 46, .012]] },
  { nama: 'dolly jalan Romawi', a: 4.62, b: 6.97, gaya: rata, fokus: [0, 2, -5], R: 24, k: [[4.62, [-.9, 1.9, 8.6], [.2, 2.1, -4], 52, .02], [6.97, [.35, 1.5, 3.7], [.05, 1.95, -4], 52, -.015]] },
  { nama: 'low angle Vesuvius', a: 6.97, b: 9.05, gaya: rata, fokus: [0, 3, -8], R: 26, k: [[6.97, [-.5, .6, 8.8], [-.05, 2.58, 0], 51, -.02], [9.05, [.4, .45, 8.2], [.05, 2.60, 0], 52, .02]] },
  { nama: 'forum: toko, pemandian, kuil', a: 9.05, b: 11.17, gaya: rata, fokus: [XF, 3, -8], R: 25, k: [[9.05, [XF - .7, 1.5, 11.6], [XF, 2.9, 0], 53, .012], [11.17, [XF + .5, 1.9, 10.6], [XF, 3.1, 0], 53, -.012]] },
  { nama: 'kedai makanan panas', a: 11.17, b: 13.22, gaya: rata, fokus: [XT, 1.5, -1], R: 9, tajam: .15, k: [[11.17, [XT + .9, 1.6, 9.7], [XT + .22, 1.80, -.6], 48, .015], [13.22, [XT - .3, 1.55, 9.0], [XT + .2, 1.76, -.6], 48, -.012]] },
  { nama: 'kaki gunung: tidak tahu', a: 13.22, b: 15.27, gaya: rata, fokus: [XK, 1, -4], R: 20, k: [[13.22, [XK - .8, 1.3, 10.2], [XK, 2.45, 0], 51, -.012], [15.27, [XK + .4, 1.0, 9.6], [XK, 2.6, 0], 52, .012]] },
  { nama: 'ternyata gunung api', a: 15.27, b: 16.93, gaya: k => k, fokus: [XK, 1, 0], R: 12, tajam: .10, k: [[15.27, [XK + .5, 1.2, 8.3], [XK - .05, 1.95, 1.2], 50, .02], [16.93, [XK + .1, 1.1, 7.5], [XK - .1, 1.82, 1.2], 50, -.01]] },
  { nama: 'tak ada kata Latinnya', a: 16.93, b: 19.33, gaya: rata, fokus: [XF, 1, -2], R: 14, tajam: .2, k: [[16.93, [XF + .7, 1.6, 8.9], [XF + .05, 1.68, 0], 46, -.012], [19.33, [XF - .3, 1.55, 8.1], [XF - .02, 1.66, 0], 46, .012]] },
  { nama: 'tahun 79', a: 19.33, b: 20.78, gaya: rata, fokus: [XK, 1, -2], R: 14, k: [[19.33, [XK - .4, 1.2, 9.2], [XK - .05, 2.35, 0], 50, .01], [20.78, [XK + .1, 1.1, 8.7], [XK - .05, 2.4, 0], 50, -.01]] },
  { nama: 'Vesuvius meletus', a: 20.78, b: 22.02, gaya: keluar, fokus: [XK, 1, -2], R: 16, k: [[20.78, [XK + .2, .9, 7.9], [XK, 2.4, 0], 54, .01], [22.02, [XK - .1, .65, 9.6], [XK, 3.35, 0], 63, -.025]] },
  { nama: 'wajah kaget', a: 22.02, b: 22.95, gaya: k => k, fokus: [XK, 1, 2], R: 8, tajam: .25, k: [[22.02, [XK + .1, 1.2, 7.1], [XK - .12, 1.40, 2.6], 46, .03], [22.95, [XK - .1, 1.15, 6.5], [XK - .14, 1.32, 2.6], 46, -.03]] },
  { nama: 'bukan lava', a: 22.95, b: 25.02, gaya: rata, fokus: [0, 1, -3], R: 16, tajam: .1, k: [[22.95, [.6, 1.4, 8.6], [.02, 1.78, 0], 47, .012], [25.02, [-.2, 1.5, 8.0], [.02, 1.76, 0], 47, -.012]] },
  { nama: 'hujan batu apung', a: 25.02, b: 27.64, gaya: rata, fokus: [0, 2, -6], R: 24, k: [[25.02, [.9, .8, 9.6], [-.05, 2.6, 0], 57, -.02], [27.64, [-.5, 1.2, 8.6], [-.05, 2.5, 0], 57, .02]] },
  { nama: 'atap runtuh', a: 27.64, b: 28.88, gaya: rata, fokus: [XR, 1, -3], R: 13, k: [[27.64, [XR + .5, 1.5, 9.7], [XR, 2.15, -1], 51, .015], [28.88, [XR + .1, 1.6, 10.4], [XR, 2.2, -1], 51, -.01]] },
  { nama: 'tiga meter batu', a: 28.88, b: 30.66, gaya: rata, fokus: [XI, 2, 0], R: 15, k: [[28.88, [XI - .3, 1.4, 11.4], [XI + .15, 2.45, 0], 50, -.01], [30.66, [XI + .5, 1.7, 10.8], [XI + .15, 2.4, 0], 50, .01]] },
  { nama: 'kebanyakan selamat', a: 30.66, b: 31.87, gaya: k => k, fokus: [XK, 1, -1], R: 14, k: [[30.66, [XK - .4, 1.3, 10.2], [XK - .1, 2.5, 0], 53, .012], [31.87, [XK + .4, 1.2, 9.8], [XK + .05, 2.5, 0], 53, -.012]] },
  { nama: 'bersembunyi di rumah', a: 31.87, b: 34.57, gaya: rata, fokus: [XH, 1, -1], R: 9, tajam: .12, k: [[31.87, [XH - .3, 1.8, 10.2], [XH + .32, 1.50, -.4], 48, -.012], [34.57, [XH + .45, 1.6, 9.2], [XH + .32, 1.44, -.4], 48, .014]] },
  { nama: 'awan gas panas dari udara', a: 34.57, b: 37.32, gaya: rata, fokus: [XU, 6, -50], R: 95, k: [[34.57, [XU - .9, 25.0, 23.6], [XU - .1, 24.6, 0], 58, -.02], [37.32, [XU + .4, 25.3, 24.6], [XU - .1, 24.7, 0], 60, .025]] },
  { nama: 'menyapu jalan', a: 37.32, b: 38.80, gaya: k => k, fokus: [0, 2, -6], R: 24, k: [[37.32, [.5, 1.2, 9.4], [0, 2.55, 0], 56, .02], [38.80, [.1, 1.4, 8.4], [-.1, 2.2, 0], 55, -.03]] },
  { nama: 'hening berselimut abu', a: 38.80, b: 41.75, gaya: rata, fokus: [0, 1, -3], R: 16, k: [[38.80, [.4, 1.7, 9.2], [-.1, 2.0, 0], 48, .008], [41.75, [-.1, 1.6, 7.9], [-.2, 1.92, 0], 48, -.008]] },
  { nama: 'enam meter abu', a: 41.75, b: 44.63, gaya: rata, fokus: [XI, 3, 0], R: 16, k: [[41.75, [XI + .4, 1.7, 11.4], [XI + .15, 2.7, 0], 51, .01], [44.63, [XI - .1, 2.2, 13.4], [XI + .1, 3.0, 0], 52, -.01]] },
  { nama: 'terlupakan 1600 tahun', a: 44.63, b: 47.32, gaya: rata, fokus: [XI, 6, -2], R: 16, k: [[44.63, [XI + .3, 7.9, 9.4], [XI + .02, 7.35, 0], 50, -.01], [47.32, [XI - .2, 7.7, 8.7], [XI + .02, 7.5, 0], 50, .01]] },
  { nama: 'arkeolog menggali', a: 47.32, b: 49.14, gaya: rata, fokus: [XG + 60, 1, -2], R: 14, k: [[47.32, [XG + 60.7, 1.5, 9.6], [XG + 60.1, 2.05, 0], 48, .012], [49.14, [XG + 59.6, 1.5, 9.0], [XG + 60.05, 2.0, 0], 48, -.01]] },
  { nama: 'roti di dalam oven', a: 49.14, b: 50.60, gaya: rata, fokus: [XG + 90, 1, -1], R: 9, tajam: .1, jarak: 6.4, k: [[49.14, [XG + 89.7, 2.1, 8.6], [XG + 89.86, 1.78, -1], 46, -.012], [50.60, [XG + 90.2, 2.3, 7.4], [XG + 89.84, 1.62, -1], 46, .012]] },
  { nama: 'grafiti di dinding', a: 50.60, b: 53.22, gaya: rata, fokus: [XG + 120, 1, -1], R: 10, k: [[50.60, [XG + 119.5, 1.6, 9.0], [XG + 119.85, 2.35, -1], 48, .01], [53.22, [XG + 120.5, 1.6, 8.6], [XG + 120.1, 2.3, -1], 48, -.012]] },
  { nama: 'rongga di dalam abu', a: 53.22, b: 56.83, gaya: rata, fokus: [XG + 150, 1, -1], R: 9, tajam: .1, jarak: 8, k: [[53.22, [XG + 149.6, 1.7, 9.2], [XG + 150.08, 1.62, -.6], 48, -.01], [56.83, [XG + 150.3, 1.6, 7.9], [XG + 150.08, 1.52, -.6], 48, .012]] },
  { nama: 'plester dituang', a: 56.83, b: 60.32, gaya: rata, fokus: [XG + 150, 1, -1], R: 9, k: [[56.83, [XG + 150.5, 1.7, 8.6], [XG + 150.12, 1.66, -.6], 48, .012], [60.32, [XG + 149.8, 1.6, 7.9], [XG + 150.1, 1.56, -.6], 48, -.012]] },
  { nama: 'detik terakhir', a: 60.32, b: 62.55, gaya: rata, fokus: [XG + 180, 1, -2], R: 12, k: [[60.32, [XG + 178.9, 1.9, 8.8], [XG + 180.1, 1.7, -1], 50, .01], [62.55, [XG + 180.6, 1.8, 8.3], [XG + 180.15, 1.62, -1], 50, -.01]] },
  { nama: 'pria menutup wajah', a: 62.55, b: 64.38, gaya: k => k, fokus: [XG + 180, 1, -1], R: 8, tajam: .3, jarak: 6.6, k: [[62.55, [XG + 180.5, 1.5, 7.2], [XG + 180.1, 1.45, -.4], 47, -.012], [64.38, [XG + 180.3, 1.4, 6.6], [XG + 180.12, 1.40, -.4], 47, .012]] },
  { nama: 'anjing berantai', a: 64.38, b: 68.02, gaya: rata, fokus: [XG + 210.6, 1, -1], R: 8, tajam: .1, jarak: 7.4, k: [[64.38, [XG + 211.5, 1.8, 9.2], [XG + 210.72, 1.55, -.6], 47, .012], [68.02, [XG + 210.7, 1.6, 8.4], [XG + 210.70, 1.48, -.6], 47, -.01]] },
  { nama: 'bukan sekadar reruntuhan', a: 68.02, b: 69.78, gaya: k => k, fokus: [XG, 2, -6], R: 24, k: [[68.02, [XG + .5, 1.4, 9.4], [XG, 2.45, 0], 53, .01], [69.78, [XG + .1, 1.35, 8.9], [XG, 2.4, 0], 53, 0]] },
  { nama: 'satu hari Romawi utuh', a: 69.78, b: 71.44, gaya: k => k, fokus: [0, 2, -6], R: 24, k: [[69.78, [.1, 1.35, 8.9], [0, 2.4, 0], 53, 0], [71.44, [-.4, 1.4, 8.3], [0, 2.3, 0], 53, -.012]] },
  { nama: 'abadi selamanya: udara', a: 71.44, b: 73.36, gaya: rata, fokus: [XU, 6, -50], R: 95, k: [[71.44, [XU - .6, 25.2, 23.2], [XU - .1, 24.3, 0], 57, -.01], [73.36, [XU + 1.8, 26.8, 26.0], [XU - .05, 24.2, 0], 58, .03]] },
  { nama: 'penutup: spanduk follow', a: 73.36, b: AKHIR, gaya: keluar, fokus: [0, 1.5, -3], R: 18, k: [[73.36, [.6, 1.4, 9.2], [0, 1.9, .4], 48, 0], [74.9, [.15, 1.6, 10.3], [0, 2.3, 0], 49, 0], [AKHIR, [-.2, 1.65, 10.7], [0, 2.4, 0], 49, 0]] },
];
const cr = (a, b, c, d, t) => .5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
export function kameraPada(t, ikut) {
  const S = SHOT.find(s => t < s.b) || SHOT[SHOT.length - 1], K = S.k, q = S.gaya(klem((t - S.a) / (S.b - S.a))) * (K.length - 1), i = Math.min(K.length - 2, Math.floor(q)), u = q - i;
  const A = K[Math.max(0, i - 1)], B = K[i], C = K[i + 1], D = K[Math.min(K.length - 1, i + 2)], g = (n, j) => cr(A[n][j], B[n][j], C[n][j], D[n][j], u), jauh = Math.hypot(...B[1].map((v, j) => v - B[2][j])) * .0011 * (S.ikut ? 3 : 1), dx = S.ikut && ikut ? ikut(S.ikut) : 0;
  let gc = 0; for (const [a, w, d] of GUNCANG) if (t >= a && t < a + d) gc = Math.max(gc, w * (1 - (t - a) / d) ** 1.5); const jr = Math.min(9, Math.hypot(...B[1].map((v, j) => v - B[2][j]))) * gc;   // guncangan ledakan
  const gt = (s, f) => (Math.sin(t * 31 + s * 3) + Math.sin(t * 43 + s)) * jr + (Math.sin(t * 1.7 * f + s) + .6 * Math.sin(t * 2.9 * f + s * 2.3)) * jauh;
  return { S, geser: dx, pos: [0, 1, 2].map(j => g(1, j) + gt(j * 2.1, 1) + (j ? 0 : dx)), lihat: [0, 1, 2].map(j => g(2, j) + gt(j * 1.3 + 4, .8) + (j ? 0 : dx)), fov: campur(B[3], C[3], u), roll: campur(B[4], C[4], u) };
}
