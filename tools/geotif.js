/* lê só um pedaço de um GeoTIFF enorme pela internet (cabeçalho, blocos pedidos), sem baixar o arquivo */
const https = require('https'), zlib = require('zlib'), fs = require('fs');
const AG = new https.Agent({keepAlive:true, maxSockets:40});
function pega(url, a, b){ return new Promise((ok, er)=>{ const f = (u, n)=>https.get(u, {agent:AG, headers:{Range:'bytes=' + a + '-' + b, 'User-Agent':'curl'}}, r=>{ if(r.statusCode >= 300 && r.statusCode < 400 && n){ r.resume(); return f(r.headers.location, n - 1); } if(r.statusCode !== 206 && r.statusCode !== 200) return er(new Error('HTTP ' + r.statusCode)); const c = []; r.on('data', d=>c.push(d)); r.on('end', ()=>ok(Buffer.concat(c))); }).on('error', er); f(url, 4); }); }
const TAM = {1:1, 2:1, 3:2, 4:4, 5:8, 11:4, 12:8, 13:4, 16:8, 17:8, 18:8};
async function abre(url){
  const h = await pega(url, 0, 65535), le = h.toString('latin1', 0, 2) === 'II', u16 = (b, o)=>le ? b.readUInt16LE(o) : b.readUInt16BE(o), u32 = (b, o)=>le ? b.readUInt32LE(o) : b.readUInt32BE(o), u64 = (b, o)=>Number(le ? b.readBigUInt64LE(o) : b.readBigUInt64BE(o)), big = u16(h, 2) === 43;
  let p = big ? u64(h, 8) : u32(h, 4); const ifds = [];
  while(p && ifds.length < 14){
    const n0 = await pega(url, p, p + 65535), n = big ? u64(n0, 0) : u16(n0, 0), e0 = big ? 8 : 2, es = big ? 20 : 12, T = {};
    for(let i = 0; i < n; i++){ const o = e0 + i*es, tag = u16(n0, o), tp = u16(n0, o + 2), c = big ? u64(n0, o + 4) : u32(n0, o + 4), vo = o + (big ? 12 : 8), bytes = c*TAM[tp]; T[tag] = {tp, c, bytes, pos:bytes <= (big ? 8 : 4) ? null : (big ? u64(n0, vo) : u32(n0, vo)), buf:bytes <= (big ? 8 : 4) ? n0.slice(vo, vo + 8) : null}; }
    const val = (x, b, i)=>{ const s = TAM[x.tp]; return x.tp === 3 ? u16(b, i*s) : (x.tp === 4 || x.tp === 13) ? u32(b, i*s) : (x.tp === 16 || x.tp === 18) ? u64(b, i*s) : x.tp === 12 ? (le ? b.readDoubleLE(i*s) : b.readDoubleBE(i*s)) : b[i*s]; };
    const tudo = async tag=>{ const x = T[tag]; if(!x) return null; const b = x.buf || await pega(url, x.pos, x.pos + x.bytes - 1); return Array.from({length:x.c}, (_, i)=>val(x, b, i)); };
    const um = async tag=>{ const v = T[tag] && T[tag].c < 64 ? await tudo(tag) : null; return v && v[0]; };
    ifds.push({W:await um(256), H:await um(257), bits:await um(258), comp:await um(259), spp:(await um(277)) || 1, tw:await um(322), th:await um(323), rps:await um(278), pred:(await um(317)) || 1, T, val, escala:await (T[33550] ? tudo(33550) : null), ponto:await (T[33922] ? tudo(33922) : null), nd:T[42113] ? (T[42113].buf || await pega(url, T[42113].pos, T[42113].pos + T[42113].bytes - 1)).toString('latin1') : null});
    p = big ? u64(n0, e0 + n*es) : u32(n0, e0 + n*es);
  }
  return {url, ifds, le, big};
}
/* um valor das tabelas de posição/tamanho dos blocos, sem baixar a tabela inteira */
async function item(f, d, tag, i, n){ const x = d.T[tag], s = TAM[x.tp]; if(x.buf) return Array.from({length:n}, (_, k)=>d.val(x, x.buf, i + k)); const b = await pega(f.url, x.pos + i*s, x.pos + (i + n)*s - 1); return Array.from({length:n}, (_, k)=>d.val(x, b, k)); }
function lzw(b){ const out = []; let bits = 9, ac = 0, nb = 0, prox = 258, ant = null, T = []; const cod = ()=>null; let i = 0; for(let k = 0; k < 256; k++) T[k] = Buffer.from([k]);
  for(;;){ while(nb < bits){ if(i >= b.length) return Buffer.concat(out); ac = ((ac << 8) | b[i++]) >>> 0; nb += 8; if(nb > 24) break; } const c = (ac >>> (nb - bits)) & ((1 << bits) - 1); nb -= bits; ac &= (1 << nb) - 1;
    if(c === 257) return Buffer.concat(out); if(c === 256){ bits = 9; prox = 258; T.length = 258; ant = null; continue; }
    let s; if(c < 256 || (c < prox && T[c])) s = T[c]; else s = Buffer.concat([ant, ant.slice(0, 1)]); out.push(s); if(ant){ T[prox++] = Buffer.concat([ant, s.slice(0, 1)]); if(prox + 1 >= (1 << bits) && bits < 12) bits++; } ant = s; } }
/* recorta x0..x1, y0..y1 (pontos do nível d) num Uint8Array cinza */
async function recorta(f, d, x0, y0, w, h, banda){
  const B = d.bits/8, out = new Float32Array(w*h).fill(NaN), faixa = !d.tw, tw = d.tw || d.W, th = d.th || d.rps, nx = Math.ceil(d.W/tw), pos = faixa ? 273 : 324, tam = faixa ? 279 : 325, L = [];
  for(let ty = Math.max(0, Math.floor(y0/th)); ty <= Math.floor((y0 + h - 1)/th) && ty*th < d.H; ty++) L.push(ty);
  const faz = async ty=>{ const a = Math.max(0, Math.floor(x0/tw)), b = Math.min(nx - 1, Math.floor((x0 + w - 1)/tw)); if(b < a) return; const P = await item(f, d, pos, ty*nx + a, b - a + 1), S = await item(f, d, tam, ty*nx + a, b - a + 1);
    for(let tx = a; tx <= b; tx++){ if(!S[tx - a]) continue; let r = await pega(f.url, P[tx - a], P[tx - a] + S[tx - a] - 1); if(d.comp === 5) r = lzw(r); else if(d.comp === 8 || d.comp === 32946) r = zlib.inflateSync(r); else if(d.comp !== 1) throw new Error('compressão ' + d.comp);
      const ln = tw*d.spp*B; if(d.pred === 2 && B === 1) for(let y = 0; y*ln < r.length; y++) for(let x = d.spp; x < ln; x++) r[y*ln + x] = (r[y*ln + x] + r[y*ln + x - d.spp]) & 255;
      for(let y = 0; y < th; y++){ const Y = ty*th + y - y0; if(Y < 0 || Y >= h) continue; for(let x = 0; x < tw; x++){ const X = tx*tw + x - x0; if(X < 0 || X >= w) continue; const o = (y*tw + x)*d.spp*B + (banda || 0)*B; if(o + B <= r.length) out[Y*w + X] = B === 1 ? r[o] : B === 2 ? (f.le ? r.readUInt16LE(o) : r.readUInt16BE(o)) : (f.le ? r.readFloatLE(o) : r.readFloatBE(o)); } } } };
  for(let i = 0; i < L.length; i += 12) await Promise.all(L.slice(i, i + 12).map(faz)); return out;
}
module.exports = {abre, recorta, pega};
if(require.main === module) (async ()=>{ for(const u of process.argv.slice(2)){ const f = await abre(u); console.log(u.split('/').pop(), 'big', f.big); for(const d of f.ifds) console.log('  ', d.W + 'x' + d.H, 'bits', d.bits, 'comp', d.comp, 'spp', d.spp, 'bloco', d.tw, d.th, 'rps', d.rps, 'pred', d.pred, 'nd', d.nd, d.escala ? 'esc ' + d.escala.slice(0, 2) + ' pt ' + d.ponto.slice(3, 5) : ''); } })();
