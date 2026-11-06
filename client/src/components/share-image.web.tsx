import { palettes, font } from '@/theme';

export type ShareCard = { kicker: string; title: string; label: string; line: string; foot: string };

const W = 1080, H = 1350, P = 88;

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number) {
  let line = '';
  for (const w of text.split(' ')) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > max && line) { ctx.fillText(line, x, y); y += lh; line = w; } else line = t;
  }
  ctx.fillText(line, x, y);
  return y + lh;
}

async function draw(card: ShareCard) {
  const c = palettes.light, cv = document.createElement('canvas'), ctx = cv.getContext('2d')!;
  cv.width = W; cv.height = H;
  await Promise.all([`72px ${font.displayBold}`, `32px ${font.display}`, `48px ${font.text}`].map(f => document.fonts.load(f)));
  ctx.fillStyle = c.prussian; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
  for (let i = 0; i <= W; i += 54) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, H); ctx.stroke(); }
  for (let i = 0; i <= H; i += 54) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(W, i); ctx.stroke(); }
  ctx.textBaseline = 'top';
  ctx.fillStyle = c.hi; ctx.font = `32px ${font.display}`; ctx.fillText(card.kicker.toUpperCase(), P, P);
  ctx.fillStyle = c.prussianInk; ctx.font = `72px ${font.displayBold}`;
  let y = wrap(ctx, card.title, P, P + 80, W - 2 * P, 84) + 24;
  ctx.fillStyle = c.hi; ctx.fillRect(P, y, 128, 10); y += 56;
  ctx.globalAlpha = 0.75; ctx.fillStyle = c.prussianInk; ctx.font = `30px ${font.display}`; ctx.fillText(card.label.toUpperCase(), P, y); ctx.globalAlpha = 1;
  ctx.font = `48px ${font.text}`; wrap(ctx, card.line, P, y + 56, W - 2 * P, 68);
  ctx.globalAlpha = 0.14; ctx.fillStyle = c.hi; ctx.font = `360px ${font.displayBold}`; ctx.fillText('¿?', W - P - ctx.measureText('¿?').width, H - P - 420);
  ctx.globalAlpha = 0.75; ctx.fillStyle = c.prussianInk; ctx.font = `30px ${font.display}`; ctx.fillText(card.foot, P, H - P - 30);
  return new Promise<Blob>(r => cv.toBlob(b => r(b!), 'image/png'));
}

/* Web Share with files when supported; otherwise downloads the PNG and returns true. */
export function useShareImage(card: ShareCard) {
  const share = async () => {
    const blob = await draw(card), file = new File([blob], 'la-pregunta-correcta.png', { type: 'image/png' });
    if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], title: card.title }); return false; } catch { /* cancelled */ } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    return true;
  };
  return { node: null, share };
}
