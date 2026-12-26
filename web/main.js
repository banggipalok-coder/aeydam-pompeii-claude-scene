// main.js — merakit scene. window.renderFrame(f) menggambar frame ke-f secara deterministik (30 fps, 2340 frame).
import * as T from './lib/three.module.js';
import { U, KABUT } from './bahan.js';
import { buatTekstur, teksturRoma } from './tekstur.js';
import { buatLangit, buatCahaya } from './langit.js';
import { buatDunia, zona } from './dunia.js';
import { buatLetusan } from './letusan.js';
import { Tokoh, Kerumunan } from './karakter.js';
import { tokohPada, duniaPada } from './animasi.js';
import { kameraPada, SHOT, FPS, FRAME, DURASI } from './kamera.js';
import { buatProperti } from './properti.js';
import { buatEfek } from './efek.js';
import { buatPasca, PAJANAN } from './pasca.js';

const CERAH = KABUT.clone(), KELAM = new T.Color(.30, .275, .26), SENJA = new T.Color(.95, .16, .05), MALAM = new T.Color(.050, .046, .050), EMAS = new T.Color('#e8c9a0'), NAMA = ['hero', 'warga', 'wanita', 'cendekia', 'arkeolog', 'anjing'];
async function mulai() {
  const arg = new URLSearchParams(location.search), W = Math.round(+(arg.get('w') || window.LEBAR || 1080) / 4) * 4, H = Math.round(W * 16 / 9 / 4) * 4, kanvas = document.getElementById('c'); kanvas.width = W; kanvas.height = H;
  const r = new T.WebGLRenderer({ canvas: kanvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); r.setPixelRatio(1); r.setSize(W, H, false); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.LinearSRGBColorSpace; r.info.autoReset = false;
  const adegan = new T.Scene(); adegan.fog = new T.Fog(KABUT, 60, 1500); const kam = new T.PerspectiveCamera(50, W / H, .06, 5000);
  const catat = m => { window.kabar?.(m); }; catat('textures…'); await document.fonts?.load?.('40px Anton').catch(() => 0); const tex = await buatTekstur(), RO = teksturRoma(); U.derau.value = tex.derau;
  catat('sky…'); const langit = buatLangit(r, adegan), cahaya = buatCahaya(adegan); catat('Pompeii…'); const dunia = buatDunia(adegan, tex, RO); catat('Vesuvius…'); const letusan = buatLetusan(adegan, W, H); catat('props…');
  const properti = await buatProperti(adegan, tex, RO, dunia), tokoh = Object.fromEntries(NAMA.map(n => [n, new Tokoh(adegan, n, PAJANAN)])), kerumunan = new Kerumunan(adegan, PAJANAN, ['warga', 'wanita', 'warga', 'warga', 'wanita', 'warga']), efek = buatEfek(adegan, tex, []), pasca = buatPasca(r, W, H);
  window.renderFrame = f => {
    const t = f / FPS, K0 = kameraPada(t), K = window.UJI?.[f] || K0, S = K0.S; U.waktu.value = t; kam.position.set(...K.pos); kam.up.set(Math.sin(K.roll || 0), Math.cos(K.roll || 0), 0); kam.fov = K.fov; kam.lookAt(...K.lihat); kam.updateProjectionMatrix(); kam.updateMatrixWorld();
    const P = tokohPada(t), D = duniaPada(t), ada = NAMA.filter(n => P[n]).map(n => P[n]); for (const n in tokoh) tokoh[n].atur(P[n], kam); kerumunan.atur(P.kerumunan, kam);
    // suasana: siang -> langit tertutup abu -> gelap pekat -> siang masa kini; kabut, langit, dan cahaya bergerak bersama
    const gl = Math.min(1, D.gelap * 2.1), mlm = Math.max(0, (D.gelap - .7) / .3), n = D.zona || zona(K.pos[0]); KABUT.copy(CERAH).lerp(EMAS, D.emas || 0).lerp(KELAM, gl).lerp(MALAM, mlm).lerp(SENJA, D.merah || 0); if (D.kabutWarna) KABUT.lerp(new T.Color(...D.kabutWarna), D.kabutK ?? 1); adegan.fog.color.copy(KABUT); adegan.fog.near = D.kabutDekat ?? 60; adegan.fog.far = D.kabutJauh ?? 1500; cahaya.nada(gl, D.merah || 0, mlm, D.emas || 0); cahaya.fokus(S.fokus, S.R, D.arahCahaya); langit.set(t + 40 + (D.lompatAwan || 0), gl, D.merah || 0, D.senja, mlm, D.kabutLangit || 0); U.abu.value = D.abu || 0; U.bukit.value = D.debu || 0;
    dunia.atur(n); const kw = letusan.set(D.L || {}, t); if (D.L?.awan) { D.L.awan.pusat ??= kw; D.L.awan.gelap = Math.max(D.L.awan.gelap || 0, gl * .5); } letusan.awan.gambar(r, kam, D.L?.awan, t); properti(D, t, H, kam);
    efek(t, kam, ada[0]?.pos[1] ?? Math.max(0, K.pos[1] - 2.4), ada.map(q => new T.Vector3(q.pos[0], q.pos[1] + 1.6, q.pos[2])), D);
    const o = ada[0]?.pos, z = S.jarak || (o ? kam.position.distanceTo(new T.Vector3(o[0], o[1] + 1.5, o[2])) : 60); r.info.reset(); pasca(adegan, kam, { fokus: z, tajam: S.tajam ? .55 * S.tajam : 0, kilat: D.kilat || 0 });
  };
  window.ADEGAN = adegan; window.INFO = { FRAME, FPS, DURASI, SHOT, r }; catat(''); window.ready = true;
  if (!arg.has('w') && !window.TANPA_PUTAR) { let a = null; const main = n => { a ??= n; window.renderFrame(((n - a) / 1000 * FPS) % FRAME); requestAnimationFrame(main); }; requestAnimationFrame(main); }   // pratinjau langsung di peramban ber-GPU
}
mulai().catch(e => { window.err = String(e.stack || e); console.log('ERR ' + window.err); window.kabar?.('Error: ' + e.message); });
