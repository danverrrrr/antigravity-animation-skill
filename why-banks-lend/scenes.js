/**
 * 12-Beat Multi-Style 9:16 Educational Explainer:
 * "Why Banks Are So Eager to Lend You Money"
 *
 * Styles rotated with zero consecutive repeats:
 *   character-acting (B1, B7)
 *   editorial-motion (B2, B6, B10)
 *   sketch-notebook  (B3, B5, B9)
 *   collage-25d      (B4, B8, B11)
 *   spatial-3d       (B12)
 *
 * 9:16 Safe-Zone Discipline (1080x1920):
 *   All foreground cards, labels, charts & titles stay inside x in [70, 1010],
 *   y in [150, 1520], leaving full clearance for push-in zooms & captions (y=1670).
 */

import { anticipateAndGo, clamp, EASING, lerp, seededRnd, spring, SPRING_PRESETS, stagger } from '/engine/core/math.js';
import { colorWithAlpha, drawDustMotes, drawLightVeil, drawVignette } from '/engine/core/lighting.js';
import { ACTED_POSES, CHARACTER_LOOKS, drawCharacter, faceAt } from '/engine/core/rig2d.js';
import { drawSpeechBubble } from '/engine/core/props.js';
import {
  drawAnimatedSplineChart,
  drawBox3D,
  drawCollageBackdrop,
  drawCosmosStage,
  drawDeskProp,
  drawEditorialBackdrop,
  drawHighlightedHeadline,
  drawNotebookBackdrop,
  drawRoomStage,
  drawRoughArrow,
  drawRoughEllipse,
  drawRoughLine,
  drawRoughRect,
  drawRoundedBox,
  drawSafeTopBanner,
  drawSketchNode,
  drawStatSpotlightCard,
  drawTornPaperCard,
  project3D,
} from '/engine/core/styles.js';

const FONT_UI = 'Inter, system-ui, -apple-system, sans-serif';
const FONT_HAND = '"Comic Sans MS", "Segoe Print", cursive, sans-serif';

export function renderBeat(sc) {
  const { ctx, w, h, beatState } = sc;
  switch (beatState.beat.id) {
    case 'B1': renderB1AdvisorHook(sc); break;
    case 'B2': renderB2SurvivalPulse(sc); break;
    case 'B3': renderB3NoVaultSketch(sc); break;
    case 'B4': renderB4IdleCashCollage(sc); break;
    case 'B5': renderB5ReserveBlueprint(sc); break;
    case 'B6': renderB6SpreadBars(sc); break;
    case 'B7': renderB7ProfitEngine3D(sc); break;
    case 'B8': renderB7LendingStops(sc); break;
    case 'B9': renderB9ConsumerLoansCollage(sc); break;
    case 'B10': renderB10BusinessCreditUI(sc); break;
    case 'B11': renderB9DominoSketch(sc); break;
    case 'B12': renderB10MarketCollapse(sc); break;
    case 'B13': renderB13PanicHoardingCollage(sc); break;
    case 'B14': renderB14CreditCrunch2008(sc); break;
    case 'B15': renderB15NotJustModel(sc); break;
    case 'B16': renderB12Circulatory3D(sc); break;
    default: renderB1AdvisorHook(sc);
  }
  drawVignette(ctx, w, h, 0.24);
}

// Helper: draw tilted text safely inside a torn paper card
function drawCardText(ctx, cx, cy, rotDeg, lines, opts = {}) {
  const {
    color = '#0f172a',
    font = FONT_UI,
    fontSize = 36,
    weight = '900',
    lineHeight = 1.24,
  } = opts;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((rotDeg * Math.PI) / 180);
  ctx.fillStyle = color;
  ctx.font = `${weight} ${fontSize}px ${font}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const totalH = (lines.length - 1) * fontSize * lineHeight;
  lines.forEach((line, i) => {
    ctx.fillText(line, 0, -totalH * 0.5 + i * fontSize * lineHeight);
  });
  ctx.restore();
}

// Helper: crisp glowing gold coin icon
function drawCoinIcon(ctx, x, y, r, accent = '#fbbf24') {
  ctx.save();
  ctx.fillStyle = accent;
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = Math.max(2, r * 0.14);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,251,235,0.7)';
  ctx.lineWidth = Math.max(1.5, r * 0.08);
  ctx.beginPath();
  ctx.arc(x, y, r * 0.72, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#78350f';
  ctx.font = `900 ${Math.round(r * 1.15)}px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('$', x, y + 1);
  ctx.restore();
}

// ============================================================================
// B1: Hook — Eager Bank Advisor Offering a Loan (character-acting)
// ============================================================================
function renderB1AdvisorHook(sc) {
  const { ctx, w, h, globalFrame, globalT, beatState, cam, camRig, clock, palette } = sc;
  const { beat, localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  const stage = drawRoomStage(ctx, w, h, globalT, {
    horizonY: h * 0.66,
    wallTop: '#10182b',
    wallBot: '#090f1d',
    skyTop: '#0f172a',
    skyBot: '#f59e0b',
    sunGlow: '#fde68a',
  });

  // Top headline banner safely below crop edge
  drawSafeTopBanner(ctx, w, 'WHY BANKS LEND', 'BANKING SECRET', clamp(localT / 0.45), {
    y: 235,
    accent: palette.accent1 || '#fbbf24',
    fontSize: 56,
  });

  const deskY = stage.horizonY - 26;
  drawDeskProp(ctx, w * 0.56, deskY, w * 0.34, 24, stage.horizonY + 112);

  // Subtle brass bank placard on desk
  drawRoundedBox(ctx, w * 0.61, deskY - 40, 170, 38, 8, {
    fill: '#1e293b',
    stroke: palette.accent1 || '#fbbf24',
    lineWidth: 2.5,
  });
  ctx.fillStyle = palette.accent1 || '#fbbf24';
  ctx.font = `800 18px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('LOAN DESK', w * 0.61 + 85, deskY - 21);

  const cue = clock.cueProgress(globalFrame, 'eager', { beatId: beat.id, leadFrames: 2, durFrames: 14 });
  const eagerSnap = cue > 0 ? anticipateAndGo(cue, { anticipationFrac: 0.18, anticipationAmt: 0.12, overshootAmt: 0.09 }) : clamp(localT / 0.7) * 0.35;

  // Rising golden coin sparkles behind the offered card
  const sparkleFade = clamp((localT - 0.15) / 0.5);
  for (let i = 0; i < 6; i++) {
    const ph = (localT * 0.75 + i * 0.23) % 1;
    const cx = w * 0.58 + Math.sin(localT * 1.9 + i * 1.7) * 95 + (i - 2.5) * 32;
    const cy = lerp(deskY - 50, h * 0.34, ph);
    ctx.save();
    ctx.globalAlpha = sparkleFade * Math.sin(ph * Math.PI) * 0.9;
    drawCoinIcon(ctx, cx, cy, 18 + (i % 2) * 5, palette.accent1 || '#fbbf24');
    ctx.restore();
  }

  // Leo leaning forward eagerly
  const pose = {
    ...ACTED_POSES.present_callout,
    x: w * 0.36,
    y: stage.horizonY + 112,
    scale: 1.95,
    yaw: 0.42,
    lean: lerp(4, 14, eagerSnap),
    headTilt: lerp(-2, -6, eagerSnap),
    squash: Math.sin(localT * 3.1) * 0.018 + (cue > 0 ? Math.sin(clamp(cue) * Math.PI) * -0.07 : 0),
    armL: { a: lerp(18, 28, eagerSnap), b: lerp(-24, -40, eagerSnap) },
    armR: { a: lerp(-58, -96, eagerSnap), b: lerp(-36, -12, eagerSnap) },
    ...faceAt(localT, [[0, 'curious'], [0.65, 'happy']], 11),
  };
  drawCharacter(ctx, pose, CHARACTER_LOOKS.leo, { rimSide: 1, rimColor: '#fde68a' });

  // Speech bubble "NEED CASH?" next to Leo's head
  const bubP = spring(clamp((localT - 0.18) / 0.45) * 0.85, SPRING_PRESETS.bouncy);
  drawSpeechBubble(ctx, w * 0.30, h * 0.36, 'NEED CASH?', bubP, {
    bg: '#fffbeb',
    ink: palette.ink || '#1a1625',
    tailLeft: false,
  });

  // Glowing gold LOAN APPROVED card springing up on the right
  const cardU = clamp((localT - 0.45) / 0.55);
  const cardPop = spring(cardU * 0.8, SPRING_PRESETS.bouncy);
  if (cardU > 0) {
    const floatY = Math.sin(localT * 3.2) * 8;
    ctx.save();
    ctx.translate(w * 0.72, h * 0.46 + (1 - cardU) * 70 + floatY);
    ctx.rotate(lerp(-0.14, 0.04, cardPop));
    ctx.scale(lerp(0.55, 1, cardPop), lerp(0.55, 1, cardPop));
    drawRoundedBox(ctx, -195, -108, 390, 216, 22, {
      fill: '#1e293b',
      stroke: palette.accent1 || '#fbbf24',
      lineWidth: 5,
      shadow: { blur: 32, dy: 14, color: 'rgba(251,191,36,0.32)' },
    });
    drawRoundedBox(ctx, -165, -78, 330, 52, 12, {
      fill: palette.accent1 || '#fbbf24',
    });
    ctx.fillStyle = '#0f172a';
    ctx.font = `900 26px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★ LOAN APPROVED', 0, -52);

    ctx.fillStyle = '#f8fafc';
    ctx.font = `900 44px ${FONT_UI}`;
    ctx.fillText('$50,000', 0, 18);

    ctx.fillStyle = '#34d399';
    ctx.font = `800 22px ${FONT_UI}`;
    ctx.fillText('READY TODAY →', 0, 68);
    ctx.restore();
  }

  drawLightVeil(ctx, w, h, [
    { x: w * 0.72, y: h * 0.46, r: 420, color: palette.accent1 || '#fbbf24', glowAlpha: 0.2 },
    stage.windowLight,
  ].filter(Boolean), 0.34);
  drawDustMotes(ctx, w, h, globalT, { count: 18, color: '#fef08a', alpha: 0.22 });
  ctx.restore();
}

// ============================================================================
// B2: Editorial Motion — "NOT HELPFUL" -> Live ECG "SURVIVAL ENGINE"
// ============================================================================
function renderB2SurvivalPulse(sc) {
  const { ctx, w, h, globalFrame, globalT, beatState, cam, camRig, clock, palette } = sc;
  const { beat, localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  drawEditorialBackdrop(ctx, w, h, globalT, { bg: palette.bgDark || '#0b1020', accent: palette.accent2 || '#38bdf8' });

  drawSafeTopBanner(ctx, w, 'NOT GENEROSITY', 'REAL MOTIVE', clamp(localT / 0.45), {
    y: 230,
    accent: palette.danger || '#fb7185',
    fontSize: 54,
  });

  // Top myth pill "BEING HELPFUL" slashed with coral bar
  const mythPop = spring(clamp(localT / 0.45) * 0.8, SPRING_PRESETS.snappy);
  const slashP = clamp((localT - 0.38) / 0.42);
  ctx.save();
  ctx.translate(w * 0.5, h * 0.29);
  ctx.scale(lerp(0.84, 1, mythPop), lerp(0.84, 1, mythPop));
  drawRoundedBox(ctx, -310, -56, 620, 112, 56, {
    fill: '#172033',
    stroke: slashP > 0.3 ? (palette.danger || '#fb7185') : '#475569',
    lineWidth: 3.5,
  });
  ctx.fillStyle = slashP > 0.3 ? '#94a3b8' : '#e2e8f0';
  ctx.font = `900 42px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('“BEING HELPFUL”', 0, 0);

  if (slashP > 0) {
    const sw = 540 * EASING.entranceSharp(slashP);
    ctx.strokeStyle = palette.danger || '#fb7185';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-270, 22);
    ctx.lineTo(-270 + sw, lerp(22, -22, EASING.entranceSharp(slashP)));
    ctx.stroke();
  }
  ctx.restore();

  // ECG Survival Engine Monitor Card
  const cardIn = spring(clamp((localT - 0.5) / 0.55) * 0.75, SPRING_PRESETS.snappy);
  const surviveCue = clock.cueProgress(globalFrame, 'survive', { beatId: beat.id, leadFrames: 2, durFrames: 16 });
  const pulseGlow = 0.65 + 0.35 * Math.sin(localT * 6.5);

  const cw = 840;
  const ch = 430;
  const cx = w * 0.5 - cw * 0.5;
  const cy = h * 0.39;

  ctx.save();
  ctx.translate(w * 0.5, cy + ch * 0.5 + (1 - clamp(localT / 0.7)) * 60);
  ctx.scale(lerp(0.86, 1, cardIn), lerp(0.86, 1, cardIn));
  ctx.translate(-w * 0.5, -(cy + ch * 0.5));

  drawRoundedBox(ctx, cx, cy, cw, ch, 28, {
    fill: '#0f172a',
    stroke: surviveCue > 0.2 ? (palette.accent1 || '#fbbf24') : (palette.accent2 || '#38bdf8'),
    lineWidth: 4,
    shadow: { blur: 40, dy: 14, color: 'rgba(0,0,0,0.5)' },
  });

  // Header row inside card
  ctx.fillStyle = palette.accent1 || '#fbbf24';
  ctx.beginPath();
  ctx.arc(cx + 46, cy + 48, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = `800 26px ${FONT_UI}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('SURVIVAL ENGINE · LIVE PULSE', cx + 70, cy + 48);

  // Subtle horizontal scope grid inside card
  ctx.strokeStyle = 'rgba(56,189,248,0.12)';
  ctx.lineWidth = 1.5;
  for (let i = 1; i <= 4; i++) {
    const gy = cy + 90 + i * 62;
    ctx.beginPath();
    ctx.moveTo(cx + 36, gy);
    ctx.lineTo(cx + cw - 36, gy);
    ctx.stroke();
  }

  // Animated scrolling ECG heartbeat waveform
  const ecgX0 = cx + 44;
  const ecgW = cw - 88;
  const ecgMidY = cy + 258;
  const drawProg = clamp((localT - 0.55) / 1.1, 0.08, 1);
  const phase = localT * 1.65;

  const ecgVal = (t) => {
    const u = ((t % 1) + 1) % 1;
    if (u > 0.14 && u < 0.22) return -Math.sin(((u - 0.14) / 0.08) * Math.PI) * 28;
    if (u >= 0.34 && u < 0.38) return ((u - 0.34) / 0.04) * 34;
    if (u >= 0.38 && u < 0.43) return lerp(34, -128, (u - 0.38) / 0.05);
    if (u >= 0.43 && u < 0.48) return lerp(-128, 54, (u - 0.43) / 0.05);
    if (u >= 0.48 && u < 0.53) return lerp(54, 0, (u - 0.48) / 0.05);
    if (u >= 0.62 && u < 0.74) return -Math.sin(((u - 0.62) / 0.12) * Math.PI) * 32;
    return 0;
  };

  ctx.save();
  ctx.strokeStyle = palette.accent1 || '#fbbf24';
  ctx.lineWidth = 7;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.shadowColor = colorWithAlpha(palette.accent1 || '#fbbf24', 0.65 * pulseGlow);
  ctx.shadowBlur = 18;
  ctx.beginPath();
  const samples = 110;
  const maxS = Math.floor(samples * drawProg);
  let tipX = ecgX0;
  let tipY = ecgMidY;
  for (let i = 0; i <= maxS; i++) {
    const frac = i / samples;
    const px = ecgX0 + frac * ecgW;
    const py = ecgMidY + ecgVal(frac * 2.2 - phase * 0.45);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
    tipX = px;
    tipY = py;
  }
  ctx.stroke();
  ctx.shadowColor = 'transparent';

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(tipX, tipY, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#94a3b8';
  ctx.font = `700 24px ${FONT_UI}`;
  ctx.textAlign = 'right';
  ctx.fillText('LENDING = LIFELINE', cx + cw - 40, cy + ch - 38);
  ctx.restore();

  // Punchy highlighter headline clear of captions
  drawHighlightedHeadline(ctx, "IT'S HOW THEY SURVIVE", w * 0.5, h * 0.70, Math.max(surviveCue, clamp((localT - 0.5) / 0.45)), {
    fontSize: 56,
    highlightWord: 'SURVIVE',
    highlightColor: palette.accent1 || '#fbbf24',
  });

  drawDustMotes(ctx, w, h, globalT, { count: 14, color: '#38bdf8', alpha: 0.16 });
  ctx.restore();
}

// ============================================================================
// B3: Sketch-Notebook — "$1,000 DEPOSIT" -> Steel Vault Slashed with Red X
// ============================================================================
function renderB3NoVaultSketch(sc) {
  const { ctx, w, h, globalFrame, globalT, beatState, cam, camRig, clock, palette } = sc;
  const { beat, localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  drawNotebookBackdrop(ctx, w, h, { paper: palette.bgLight || '#f7f2e7' });

  // Hand-drawn header inside safe zone
  ctx.fillStyle = '#0f172a';
  ctx.font = `900 48px ${FONT_HAND}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('WHERE DOES YOUR CASH GO?', w * 0.5, 225);

  drawRoughLine(ctx, 165, 268, 915, 268, {
    stroke: palette.accent1 || '#f59e0b',
    lineWidth: 6,
    progress: clamp(localT / 0.55),
    seed: 14,
  });

  // Top deposit node
  drawSketchNode(ctx, 190, 330, 700, 150, '$1,000 DEPOSIT', clamp(localT / 0.65), {
    fill: '#fef3c7',
    stroke: '#1e293b',
    textColor: '#0f172a',
    seed: 21,
    fontSize: 44,
  });

  // Arrow pointing down to steel vault
  const arrowP = clamp((localT - 0.5) / 0.55);
  drawRoughArrow(ctx, w * 0.5, 494, w * 0.5, 622, {
    stroke: '#1e293b',
    lineWidth: 6,
    progress: arrowP,
    seed: 28,
  });

  // Animated coin traveling down arrow
  if (arrowP > 0.3) {
    const coinU = (localT * 0.9) % 1;
    drawCoinIcon(ctx, w * 0.5 + 70, lerp(510, 610, coinU), 24, '#fbbf24');
  }

  // Hand-drawn Steel Bank Vault Door
  const vaultP = clamp((localT - 0.72) / 0.75);
  const vx = 250;
  const vy = 650;
  const vw = 580;
  const vh = 500;
  const vcx = vx + vw * 0.5;
  const vcy = vy + vh * 0.5;

  drawRoughRect(ctx, vx, vy, vw, vh, {
    fill: '#cbd5e1',
    stroke: '#1e293b',
    lineWidth: 6,
    seed: 41,
    progress: vaultP,
  });
  drawRoughRect(ctx, vx + 36, vy + 36, vw - 72, vh - 72, {
    fill: '#94a3b8',
    stroke: '#0f172a',
    lineWidth: 4,
    seed: 42,
    progress: clamp((vaultP - 0.15) / 0.85),
  });

  // Steel hinges on left
  if (vaultP > 0.35) {
    drawRoughRect(ctx, vx - 20, vy + 95, 42, 70, { fill: '#475569', stroke: '#0f172a', lineWidth: 3.5, seed: 44, progress: 1 });
    drawRoughRect(ctx, vx - 20, vy + vh - 165, 42, 70, { fill: '#475569', stroke: '#0f172a', lineWidth: 3.5, seed: 45, progress: 1 });
  }

  // Spoked vault wheel spinning gently
  if (vaultP > 0.25) {
    drawRoughEllipse(ctx, vcx, vcy, 210, 210, {
      fill: '#e2e8f0',
      stroke: '#0f172a',
      lineWidth: 6,
      seed: 48,
      progress: clamp((vaultP - 0.25) / 0.6),
    });
    const spin = localT * 0.65;
    ctx.save();
    ctx.translate(vcx, vcy);
    ctx.rotate(spin);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * -90, Math.sin(a) * -90);
      ctx.lineTo(Math.cos(a) * 90, Math.sin(a) * 90);
      ctx.stroke();
    }
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Giant red X slashing over the vault on "vault"
  const xCue = clock.cueProgress(globalFrame, 'vault', { beatId: beat.id, leadFrames: 2, durFrames: 18 });
  const xp = Math.max(xCue, clamp((localT - 1.55) / 0.65));
  if (xp > 0) {
    drawRoughLine(ctx, vx - 28, vy - 18, vx + vw + 28, vy + vh + 18, {
      stroke: '#e11d48',
      lineWidth: 18,
      roughness: 2.2,
      progress: clamp(xp * 1.9),
      seed: 91,
    });
    drawRoughLine(ctx, vx + vw + 28, vy - 18, vx - 28, vy + vh + 18, {
      stroke: '#e11d48',
      lineWidth: 18,
      roughness: 2.2,
      progress: clamp((xp - 0.35) * 1.9),
      seed: 92,
    });
  }

  // Bold handwritten stamp below vault (safe above captions)
  if (xp > 0.4) {
    const sp = spring(clamp((xp - 0.4) / 0.5) * 0.85, SPRING_PRESETS.bouncy);
    ctx.save();
    ctx.translate(w * 0.5, 1300);
    ctx.rotate(-0.04);
    ctx.scale(lerp(1.3, 1, sp), lerp(1.3, 1, sp));
    drawRoughRect(ctx, -310, -64, 620, 128, {
      fill: '#ffe4e6',
      stroke: '#e11d48',
      lineWidth: 6,
      seed: 96,
      progress: 1,
    });
    ctx.fillStyle = '#be123c';
    ctx.font = `900 50px ${FONT_HAND}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('NOT LOCKED UP!', 0, 2);
    ctx.restore();
  }

  drawDustMotes(ctx, w, h, globalT, { count: 10, color: '#94a3b8', alpha: 0.16 });
  ctx.restore();
}

// ============================================================================
// B4: Collage-25D — Idle Money Costs (Receipts + Draining Cost Gauge)
// ============================================================================
function renderB4IdleCashCollage(sc) {
  const { ctx, w, h, globalT, beatState, cam, camRig, palette } = sc;
  const { localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 0.8);
  drawCollageBackdrop(ctx, w, h, { bg: '#1a1618', halftoneAlpha: 0.13 });
  ctx.restore();

  drawSafeTopBanner(ctx, w, 'IDLE CASH COSTS', 'WHY BANKS MUST LEND', clamp(localT / 0.4), {
    y: 225,
    accent: palette.danger || '#fb7185',
    fontSize: 52,
  });

  // Three staggered torn-paper ledger receipts
  const cards = [
    { x: 110, y: 340, w: 800, h: 195, rot: -2.2, fill: '#ffe4e6', title: 'IDLE CASH = LOSS', sub: 'UNLENT DEPOSITS DRAIN REVENUE', pDepth: 0.95, seed: 101, titleColor: '#be123c' },
    { x: 170, y: 585, w: 770, h: 195, rot: 2.0, fill: '#f5efe2', title: '1% INTEREST PAID', sub: 'OWED TO DEPOSITORS EVERY YEAR', pDepth: 1.05, seed: 102, titleColor: '#0f172a' },
    { x: 105, y: 830, w: 815, h: 205, rot: -1.4, fill: '#fef3c7', title: 'MASSIVE OPERATING COSTS', sub: 'BRANCHES  ·  STAFF  ·  SERVERS', pDepth: 1.12, seed: 103, titleColor: '#78350f' },
  ];

  cards.forEach((c, idx) => {
    const u = stagger(localT, idx, 0.55, 0.55);
    if (u <= 0) return;
    const sp = spring(u * 0.78, SPRING_PRESETS.snappy);
    const drift = Math.sin(localT * 1.4 + idx * 1.8) * 5;
    ctx.save();
    camRig.applyParallax(ctx, cam, c.pDepth);
    ctx.translate(c.x + c.w * 0.5, c.y + c.h * 0.5 + (1 - u) * 80 + drift);
    ctx.scale(lerp(0.82, 1, sp), lerp(0.82, 1, sp));
    ctx.translate(-(c.x + c.w * 0.5), -(c.y + c.h * 0.5));
    drawTornPaperCard(ctx, c.x, c.y, c.w, c.h, { fill: c.fill, rotDeg: c.rot, seed: c.seed, tape: true });
    drawCardText(ctx, c.x + c.w * 0.5, c.y + c.h * 0.5 - 18, c.rot, [c.title], {
      color: c.titleColor,
      fontSize: 40,
      weight: '900',
    });
    drawCardText(ctx, c.x + c.w * 0.5, c.y + c.h * 0.5 + 34, c.rot, [c.sub], {
      color: '#334155',
      fontSize: 22,
      weight: '800',
    });
    ctx.restore();
  });

  // Animated red draining cost gauge bar near y = 1230 (well above captions)
  const barP = clamp((localT - 1.2) / 1.8);
  const remain = lerp(0.95, 0.24, EASING.settleSoft(barP));
  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  const bx = 120;
  const by = 1170;
  const bw = 840;
  const bh = 160;
  drawRoundedBox(ctx, bx, by, bw, bh, 22, {
    fill: 'rgba(15, 23, 42, 0.92)',
    stroke: palette.danger || '#fb7185',
    lineWidth: 3.5,
  });
  ctx.fillStyle = '#f8fafc';
  ctx.font = `900 28px ${FONT_UI}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('BANK RESERVE PROFIT MARGIN', bx + 36, by + 46);
  ctx.fillStyle = palette.danger || '#fb7185';
  ctx.textAlign = 'right';
  ctx.fillText(`-${Math.round((1 - remain) * 100)}% DRAIN`, bx + bw - 36, by + 46);

  drawRoundedBox(ctx, bx + 36, by + 84, bw - 72, 42, 21, { fill: '#1e293b' });
  drawRoundedBox(ctx, bx + 36, by + 84, Math.max(40, (bw - 72) * remain), 42, 21, {
    fill: palette.danger || '#fb7185',
  });
  ctx.restore();
}

// ============================================================================
// B5: Dark Blueprint Sketch — Fractional Reserve Split (~10% vs ~90%)
// ============================================================================
function renderB5ReserveBlueprint(sc) {
  const { ctx, w, h, globalT, beatState, cam, camRig, palette } = sc;
  const { localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  drawNotebookBackdrop(ctx, w, h, {
    paper: '#0f172a',
    grid: 'rgba(56,189,248,0.12)',
    margin: 'rgba(251,191,36,0.28)',
  });

  ctx.fillStyle = palette.accent2 || '#38bdf8';
  ctx.font = `800 38px monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('FRACTIONAL RESERVE FLOW', w * 0.5, 225);

  // Top 100% Deposits Node
  drawSketchNode(ctx, 190, 310, 700, 155, '100% DEPOSITS', clamp(localT / 0.65), {
    fill: '#1e293b',
    stroke: palette.accent2 || '#38bdf8',
    textColor: '#f8fafc',
    seed: 51,
    fontSize: 44,
  });

  // Splitting arrows
  const leftArrP = clamp((localT - 0.55) / 0.65);
  const rightArrP = clamp((localT - 0.72) / 0.65);
  drawRoughArrow(ctx, 410, 480, 260, 680, {
    stroke: palette.accent2 || '#38bdf8',
    lineWidth: 6,
    progress: leftArrP,
    seed: 52,
  });
  drawRoughArrow(ctx, 670, 480, 730, 680, {
    stroke: palette.accent1 || '#fbbf24',
    lineWidth: 10,
    progress: rightArrP,
    seed: 53,
  });

  // Animated flow dots streaming continuously along both branches
  if (rightArrP > 0.3) {
    for (let i = 0; i < 4; i++) {
      const u = (localT * 0.75 + i * 0.25) % 1;
      const rx = lerp(670, 730, u);
      const ry = lerp(480, 680, u);
      ctx.fillStyle = palette.accent1 || '#fbbf24';
      ctx.beginPath();
      ctx.arc(rx, ry, 11, 0, Math.PI * 2);
      ctx.fill();
    }
    const lu = (localT * 0.55) % 1;
    ctx.fillStyle = palette.accent2 || '#38bdf8';
    ctx.beginPath();
    ctx.arc(lerp(410, 260, lu), lerp(480, 680, lu), 9, 0, Math.PI * 2);
    ctx.fill();
  }

  // Left small reserve node
  const leftNodeP = clamp((localT - 0.9) / 0.6);
  drawSketchNode(ctx, 90, 710, 320, 230, '~10% RESERVE', leftNodeP, {
    fill: '#172554',
    stroke: palette.accent2 || '#38bdf8',
    textColor: '#bae6fd',
    seed: 54,
    fontSize: 32,
  });
  if (leftNodeP > 0.45) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = `700 24px monospace`;
    ctx.fillText('Daily Withdrawals', 250, 990);
  }

  // Right large glowing lending node
  const rightNodeP = clamp((localT - 1.05) / 0.65);
  drawSketchNode(ctx, 450, 710, 540, 410, '~90% LENT OUT', rightNodeP, {
    fill: '#422006',
    stroke: palette.accent1 || '#fbbf24',
    textColor: '#fef3c7',
    seed: 55,
    fontSize: 44,
  });
  if (rightNodeP > 0.45) {
    ctx.fillStyle = palette.accent1 || '#fbbf24';
    ctx.font = `800 30px monospace`;
    ctx.fillText('HIGHER INTEREST RATES', 720, 1005);
    ctx.fillStyle = '#fde68a';
    ctx.font = `700 24px monospace`;
    ctx.fillText('→ PROFIT ENGINE', 720, 1055);
  }

  // Visual proportional bar below (clear of captions)
  const propP = clamp((localT - 1.45) / 0.7);
  if (propP > 0) {
    const bw = 900 * EASING.entranceSharp(propP);
    drawRoundedBox(ctx, 90, 1210, 900, 74, 18, { fill: '#1e293b', stroke: '#334155', lineWidth: 2 });
    drawRoundedBox(ctx, 90, 1210, Math.max(20, bw * 0.1), 74, 18, { fill: palette.accent2 || '#38bdf8' });
    drawRoundedBox(ctx, 90 + bw * 0.1 + 6, 1210, Math.max(20, bw * 0.9 - 6), 74, 18, { fill: palette.accent1 || '#fbbf24' });
    ctx.fillStyle = '#0f172a';
    ctx.font = `900 28px ${FONT_UI}`;
    if (propP > 0.4) {
      ctx.fillText('10%', 135, 1247);
      ctx.fillText('90% WORKING AS LOANS', 590, 1247);
    }
  }

  // Subtle summary note
  ctx.fillStyle = '#cbd5e1';
  ctx.font = `700 26px monospace`;
  ctx.fillText('YOUR MONEY NEVER SITS STILL', w * 0.5, 1360);

  drawDustMotes(ctx, w, h, globalT, { count: 16, color: '#38bdf8', alpha: 0.2 });
  ctx.restore();
}

// ============================================================================
// B6: Editorial Motion — 8% Loan vs 1% Deposit = 7% Spread + Origination Fees
// ============================================================================
function renderB6SpreadBars(sc) {
  const { ctx, w, h, globalFrame, globalT, beatState, cam, camRig, clock, palette } = sc;
  const { beat, localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  drawEditorialBackdrop(ctx, w, h, globalT, { bg: palette.bgDark || '#0b1020', accent: palette.accent1 || '#fbbf24' });

  const rateCue = clock.cueProgress(globalFrame, '8%', { beatId: beat.id, leadFrames: 2, durFrames: 16 });
  drawHighlightedHeadline(ctx, '8% LOAN VS 1% DEPOSIT', w * 0.5, 235, Math.max(rateCue, clamp((localT - 0.5) / 0.5)), {
    fontSize: 50,
    highlightWord: '8%',
    highlightColor: palette.accent1 || '#fbbf24',
  });

  // Chart baseline container
  const baseY = 1040;
  const maxBarH = 620;
  const barW = 240;
  const leftBarX = 160;
  const rightBarX = 680;

  ctx.strokeStyle = 'rgba(148,163,184,0.28)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(100, baseY);
  ctx.lineTo(980, baseY);
  ctx.stroke();

  // Horizontal dashed guide lines
  ctx.strokeStyle = 'rgba(148,163,184,0.12)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([8, 8]);
  for (let i = 1; i <= 4; i++) {
    const gy = baseY - (i / 4) * maxBarH;
    ctx.beginPath();
    ctx.moveTo(100, gy);
    ctx.lineTo(980, gy);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // 1% Deposit Bar (cool blue)
  const p1 = EASING.settleSoft(clamp(localT / 0.85));
  const h1 = maxBarH * (1 / 8) * p1;
  drawRoundedBox(ctx, leftBarX, baseY - h1, barW, Math.max(8, h1), 16, {
    fill: palette.accent2 || '#38bdf8',
    stroke: '#bae6fd',
    lineWidth: 2,
  });
  ctx.fillStyle = palette.accent2 || '#38bdf8';
  ctx.font = `900 58px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.fillText('1%', leftBarX + barW * 0.5, baseY - h1 - 52);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = `800 24px ${FONT_UI}`;
  ctx.fillText('DEPOSIT RATE', leftBarX + barW * 0.5, baseY + 38);
  ctx.fillStyle = '#64748b';
  ctx.font = `700 20px ${FONT_UI}`;
  ctx.fillText('(PAID TO YOU)', leftBarX + barW * 0.5, baseY + 68);

  // 8% Loan Bar (amber)
  const p8 = EASING.entranceSharp(clamp((localT - 0.35) / 1.0));
  const h8 = maxBarH * p8;
  drawRoundedBox(ctx, rightBarX, baseY - h8, barW, Math.max(8, h8), 16, {
    fill: palette.accent1 || '#fbbf24',
    stroke: '#fef08a',
    lineWidth: 2,
    shadow: { blur: 32, dy: 0, color: 'rgba(251,191,36,0.28)' },
  });
  ctx.fillStyle = palette.accent1 || '#fbbf24';
  ctx.font = `900 58px ${FONT_UI}`;
  ctx.fillText('8%', rightBarX + barW * 0.5, baseY - h8 - 52);
  ctx.fillStyle = '#f8fafc';
  ctx.font = `800 24px ${FONT_UI}`;
  ctx.fillText('LOAN RATE', rightBarX + barW * 0.5, baseY + 38);
  ctx.fillStyle = '#94a3b8';
  ctx.font = `700 20px ${FONT_UI}`;
  ctx.fillText('(CHARGED)', rightBarX + barW * 0.5, baseY + 68);

  // Glowing 7% SPREAD bracket between 1% and 8%
  const brP = clamp((localT - 1.35) / 0.65);
  if (brP > 0) {
    const topY = baseY - maxBarH;
    const botY = baseY - maxBarH * (1 / 8);
    const midX = w * 0.5;
    ctx.save();
    ctx.globalAlpha = brP;
    ctx.strokeStyle = palette.mint || '#34d399';
    ctx.lineWidth = 4;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.moveTo(leftBarX + barW + 14, botY);
    ctx.lineTo(rightBarX - 14, botY);
    ctx.moveTo(midX, botY);
    ctx.lineTo(midX, topY);
    ctx.moveTo(midX - 18, topY);
    ctx.lineTo(rightBarX - 14, topY);
    ctx.stroke();
    ctx.setLineDash([]);

    const pillY = (topY + botY) * 0.5;
    drawRoundedBox(ctx, midX - 110, pillY - 40, 220, 80, 20, {
      fill: '#064e3b',
      stroke: palette.mint || '#34d399',
      lineWidth: 3.5,
    });
    ctx.fillStyle = palette.mint || '#34d399';
    ctx.font = `900 32px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('7% GAP', midX, pillY);
    ctx.restore();
  }

  // Single crisp KPI spotlight card highlighting the 7% gap (above captions)
  const kpi1 = clamp((localT - 1.1) / 0.5);
  drawStatSpotlightCard(ctx, 250, 1185, 580, 215, '+7%', 'INTEREST RATE GAP', kpi1, {
    fill: '#111827',
    accent: palette.mint || '#34d399',
  });

  ctx.restore();
}

// ============================================================================
// B7: Character-Acting — "WHAT IF BANKS STOPPED LENDING?" (Bank Shutter Slams)
// ============================================================================
function renderB7LendingStops(sc) {
  const { ctx, w, h, globalFrame, globalT, beatState, cam, camRig, clock, palette } = sc;
  const { beat, localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  const stage = drawRoomStage(ctx, w, h, globalT, {
    horizonY: h * 0.66,
    wallTop: '#161426',
    wallBot: '#090b14',
    skyTop: '#0f172a',
    skyBot: '#9f1239',
    sunGlow: '#fda4af',
  });

  drawSafeTopBanner(ctx, w, 'WHAT IF IT STOPS?', 'THOUGHT EXPERIMENT', clamp(localT / 0.45), {
    y: 235,
    accent: palette.danger || '#fb7185',
    fontSize: 52,
  });

  // Bank Teller Window Frame on right side
  const wx = 505;
  const wy = 450;
  const ww = 470;
  const wh = 560;
  drawRoundedBox(ctx, wx - 16, wy - 16, ww + 32, wh + 32, 20, {
    fill: '#1e293b',
    stroke: '#475569',
    lineWidth: 4,
  });
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(wx, wy, ww, wh);

  // Rolling metallic shutter slamming down on "stopped"
  const stopCue = clock.cueProgress(globalFrame, 'stopped', { beatId: beat.id, leadFrames: 2, durFrames: 12 });
  const slam = Math.max(stopCue, clamp((localT - 0.35) / 0.55));
  const shutterH = wh * EASING.power4In(clamp(slam));
  ctx.save();
  ctx.beginPath();
  ctx.rect(wx, wy, ww, wh);
  ctx.clip();

  // Warm interior bank sign visible before shutter drops
  ctx.fillStyle = '#fbbf24';
  ctx.font = `900 42px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('LOANS OPEN', wx + ww * 0.5, wy + wh * 0.45);

  // Metallic horizontal shutter slats
  ctx.fillStyle = '#334155';
  ctx.fillRect(wx, wy, ww, shutterH);
  for (let sy = wy; sy < wy + shutterH; sy += 28) {
    ctx.fillStyle = sy % 56 === 0 ? '#475569' : '#1e293b';
    ctx.fillRect(wx, sy, ww, 14);
  }
  ctx.fillStyle = '#fb7185';
  ctx.fillRect(wx, wy + shutterH - 12, ww, 12);
  ctx.restore();

  // Flashing red "LENDING FROZEN" sign once shutter drops
  if (slam > 0.5) {
    const blink = 0.72 + 0.28 * Math.sin(localT * 11);
    ctx.save();
    ctx.globalAlpha = clamp((slam - 0.5) / 0.35) * blink;
    drawRoundedBox(ctx, wx + 35, wy + wh * 0.5 - 56, ww - 70, 112, 16, {
      fill: '#4c0519',
      stroke: palette.danger || '#fb7185',
      lineWidth: 5,
      shadow: { blur: 28, dy: 0, color: 'rgba(251,113,133,0.6)' },
    });
    ctx.fillStyle = '#fecdd3';
    ctx.font = `900 40px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('LENDING', wx + ww * 0.5, wy + wh * 0.5 - 20);
    ctx.fillStyle = '#fb7185';
    ctx.fillText('FROZEN', wx + ww * 0.5, wy + wh * 0.5 + 24);
    ctx.restore();
  }

  // Aria recoiling in shock on the left
  const shockSnap = slam > 0.1 ? anticipateAndGo(clamp(slam), { anticipationFrac: 0.2, anticipationAmt: 0.14, overshootAmt: 0.1 }) : 0;
  const pose = {
    ...ACTED_POSES.idle_engaged,
    x: 270,
    y: stage.horizonY + 112,
    scale: 1.9,
    yaw: 0.44,
    lean: lerp(4, -12, shockSnap),
    headTilt: lerp(2, -10, shockSnap),
    squash: shockSnap < 0 ? -shockSnap * 0.9 : Math.sin(clamp(slam) * Math.PI) * -0.1,
    armL: { a: lerp(18, -94, shockSnap), b: lerp(-22, -62, shockSnap) },
    armR: { a: lerp(-18, -106, shockSnap), b: lerp(-28, 66, shockSnap) },
    ...faceAt(localT, [[0, 'curious'], [0.45, 'shocked']], 29),
  };
  drawCharacter(ctx, pose, CHARACTER_LOOKS.aria, { rimSide: 1, rimColor: '#fda4af' });

  drawLightVeil(ctx, w, h, [
    { x: wx + ww * 0.5, y: wy + wh * 0.5, r: 440, color: palette.danger || '#fb7185', glowAlpha: slam > 0.4 ? 0.3 : 0.12 },
    stage.windowLight,
  ].filter(Boolean), 0.36);
  drawDustMotes(ctx, w, h, globalT, { count: 16, color: '#fecdd3', alpha: 0.2 });
  ctx.restore();
}

// ============================================================================
// B8: Collage-25D — Real-World Business Credit (Inventory & Payroll)
// ============================================================================
function renderB8RealWorldCollage(sc) {
  const { ctx, w, h, globalT, beatState, cam, camRig, palette } = sc;
  const { localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 0.8);
  drawCollageBackdrop(ctx, w, h, { bg: '#181a1f', halftoneAlpha: 0.12 });
  ctx.restore();

  drawSafeTopBanner(ctx, w, 'BEYOND MORTGAGES', 'REAL WORLD CREDIT', clamp(localT / 0.45), {
    y: 225,
    accent: palette.accent1 || '#fbbf24',
    fontSize: 52,
  });

  // Top two smaller dimmed/crossed cards ("HOME MORTGAGES" & "CAR LOANS")
  const dimCards = [
    { x: 90, y: 340, w: 420, h: 165, rot: -3.2, title: 'HOME', sub: 'MORTGAGES', seed: 201 },
    { x: 570, y: 355, w: 420, h: 165, rot: 2.8, title: 'CAR', sub: 'LOANS', seed: 202 },
  ];
  dimCards.forEach((c, idx) => {
    const u = stagger(localT, idx, 0.2, 0.45);
    ctx.save();
    camRig.applyParallax(ctx, cam, 0.92);
    ctx.globalAlpha = lerp(1, 0.72, clamp((localT - 1.1) / 0.6)) * u;
    drawTornPaperCard(ctx, c.x, c.y, c.w, c.h, { fill: '#e2e8f0', rotDeg: c.rot, seed: c.seed, tape: true });
    drawCardText(ctx, c.x + c.w * 0.5, c.y + c.h * 0.5, c.rot, [c.title, c.sub], {
      color: '#0f172a',
      fontSize: 34,
      weight: '900',
    });
    ctx.restore();
  });

  // Label pill bridging to business reality
  const bridgeP = clamp((localT - 0.9) / 0.5);
  if (bridgeP > 0) {
    ctx.save();
    camRig.applyParallax(ctx, cam, 1.0);
    ctx.globalAlpha = bridgeP;
    drawRoundedBox(ctx, 140, 565, 800, 68, 34, {
      fill: palette.accent1 || '#fbbf24',
      shadow: { blur: 20, dy: 8, color: 'rgba(251,191,36,0.28)' },
    });
    ctx.fillStyle = '#0f172a';
    ctx.font = `900 28px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SHORT-TERM BUSINESS CREDIT LINES', w * 0.5, 599);
    ctx.restore();
  }

  // Two large hero foreground taped cards: INVENTORY & PAYROLL
  const invU = clamp((localT - 1.1) / 0.55);
  if (invU > 0) {
    const sp = spring(invU * 0.8, SPRING_PRESETS.bouncy);
    ctx.save();
    camRig.applyParallax(ctx, cam, 1.08);
    ctx.translate(300, 960 + (1 - invU) * 90);
    ctx.scale(lerp(0.75, 1, sp), lerp(0.75, 1, sp));
    drawTornPaperCard(ctx, -210, -245, 420, 490, { fill: '#fef3c7', rotDeg: -2.2, seed: 210, tape: true });

    // Drawn shipping crates icon
    drawRoundedBox(ctx, -95, -155, 92, 86, 10, { fill: '#d97706', stroke: '#451a03', lineWidth: 4 });
    drawRoundedBox(ctx, 5, -155, 92, 86, 10, { fill: '#f59e0b', stroke: '#451a03', lineWidth: 4 });
    drawRoundedBox(ctx, -45, -62, 92, 86, 10, { fill: '#b45309', stroke: '#451a03', lineWidth: 4 });

    drawCardText(ctx, 0, 105, -2.2, ['BUY', 'INVENTORY'], {
      color: '#1c1917',
      fontSize: 42,
      weight: '900',
    });
    drawCardText(ctx, 0, 185, -2.2, ['STOCK & SUPPLIES'], {
      color: '#78350f',
      fontSize: 21,
      weight: '800',
    });
    ctx.restore();
  }

  const payU = clamp((localT - 1.55) / 0.55);
  if (payU > 0) {
    const sp = spring(payU * 0.8, SPRING_PRESETS.bouncy);
    ctx.save();
    camRig.applyParallax(ctx, cam, 1.12);
    ctx.translate(775, 1015 + (1 - payU) * 90);
    ctx.scale(lerp(0.75, 1, sp), lerp(0.75, 1, sp));
    drawTornPaperCard(ctx, -210, -245, 420, 490, { fill: '#dcfce7', rotDeg: 2.5, seed: 211, tape: true });

    // Drawn paycheck icon
    drawRoundedBox(ctx, -125, -120, 250, 130, 12, { fill: '#ffffff', stroke: '#14532d', lineWidth: 4 });
    ctx.fillStyle = '#16a34a';
    ctx.font = `900 44px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$$$', 0, -68);
    ctx.fillStyle = '#86efac';
    ctx.fillRect(-90, -24, 180, 10);

    drawCardText(ctx, 0, 105, 2.5, ['MAKE', 'PAYROLL'], {
      color: '#052e16',
      fontSize: 42,
      weight: '900',
    });
    drawCardText(ctx, 0, 185, 2.5, ['WORKER SALARIES'], {
      color: '#166534',
      fontSize: 21,
      weight: '800',
    });
    ctx.restore();
  }

  drawDustMotes(ctx, w, h, globalT, { count: 12, color: '#fde68a', alpha: 0.16 });
  ctx.restore();
}

// ============================================================================
// B9: Sketch-Notebook — Credit Domino Flowchart (4 Escalating Nodes)
// ============================================================================
function renderB9DominoSketch(sc) {
  const { ctx, w, h, globalT, beatState, cam, camRig } = sc;
  const { localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  drawNotebookBackdrop(ctx, w, h, { paper: '#f7f2e7' });

  ctx.fillStyle = '#0f172a';
  ctx.font = `900 50px ${FONT_HAND}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('THE CREDIT DOMINO', w * 0.5, 215);

  const nodes = [
    { label: '1. PROFITABLE COMPANY', fill: '#dcfce7', stroke: '#15803d', text: '#14532d', y: 315 },
    { label: '2. CREDIT LINE CUT', fill: '#fef3c7', stroke: '#b45309', text: '#78350f', y: 585 },
    { label: '3. WORKER LAYOFFS', fill: '#ffedd5', stroke: '#c2410c', text: '#7c2d12', y: 855 },
    { label: '4. FORCED SHUTDOWN', fill: '#ffe4e6', stroke: '#be123c', text: '#881337', y: 1125 },
  ];

  nodes.forEach((n, i) => {
    const p = clamp((localT - i * 0.3) / 0.48);
    drawSketchNode(ctx, 130, n.y, 820, 155, n.label, p, {
      fill: n.fill,
      stroke: n.stroke,
      textColor: n.text,
      seed: 300 + i * 7,
      fontSize: 40,
    });
    if (i === 1 && p > 0.65) {
      const sp = clamp((p - 0.65) / 0.35);
      // Clean red cut badge on the right side instead of crossing over the text
      drawRoughLine(ctx, 845, n.y + 42, 912, n.y + 112, {
        stroke: '#e11d48',
        lineWidth: 10,
        progress: sp,
        seed: 340,
      });
      drawRoughLine(ctx, 912, n.y + 42, 845, n.y + 112, {
        stroke: '#e11d48',
        lineWidth: 10,
        progress: clamp((sp - 0.25) / 0.75),
        seed: 341,
      });
    }
    if (i < nodes.length - 1) {
      const ap = clamp((localT - i * 0.3 - 0.22) / 0.3);
      drawRoughArrow(ctx, w * 0.5, n.y + 168, w * 0.5, nodes[i + 1].y - 16, {
        stroke: i === 2 ? '#e11d48' : '#1e293b',
        lineWidth: 6,
        progress: ap,
        seed: 350 + i,
      });
    }
  });

  // Bottom warning underline
  const footP = clamp((localT - 1.45) / 0.45);
  if (footP > 0) {
    ctx.save();
    ctx.globalAlpha = footP;
    ctx.fillStyle = '#be123c';
    ctx.font = `900 32px ${FONT_HAND}`;
    ctx.fillText('EVEN HEALTHY BUSINESSES FALL', w * 0.5, 1365);
    ctx.restore();
  }

  drawDustMotes(ctx, w, h, globalT, { count: 10, color: '#94a3b8', alpha: 0.14 });
  ctx.restore();
}

// ============================================================================
// B10: Editorial Motion — Real Estate & Auto Sales Overnight Collapse
// ============================================================================
function renderB10MarketCollapse(sc) {
  const { ctx, w, h, globalFrame, globalT, beatState, cam, camRig, clock, palette } = sc;
  const { beat, localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  drawEditorialBackdrop(ctx, w, h, globalT, { bg: palette.bgDark || '#0b1020', accent: palette.danger || '#fb7185' });

  const colCue = clock.cueProgress(globalFrame, 'collapse', { beatId: beat.id, leadFrames: 2, durFrames: 16 });
  drawHighlightedHeadline(ctx, 'OVERNIGHT COLLAPSE', w * 0.5, 240, Math.max(colCue, clamp((localT - 0.5) / 0.7)), {
    fontSize: 54,
    highlightWord: 'COLLAPSE',
    highlightColor: palette.danger || '#fb7185',
    highlightTextColor: '#ffffff',
  });

  // Chart card framing
  drawRoundedBox(ctx, 88, 355, 904, 710, 26, {
    fill: 'rgba(15, 23, 42, 0.88)',
    stroke: 'rgba(251,113,133,0.45)',
    lineWidth: 3,
  });

  ctx.fillStyle = '#94a3b8';
  ctx.font = `800 24px ${FONT_UI}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('MARKET SALES & ASSET INDEX', 130, 405);
  ctx.fillStyle = palette.danger || '#fb7185';
  ctx.textAlign = 'right';
  ctx.fillText('LIVE DROP ▼', 950, 405);

  // Clean separated legend pills inside chart card header (zero tip overlap)
  drawRoundedBox(ctx, 130, 434, 210, 40, 20, { fill: 'rgba(251,113,133,0.18)', stroke: palette.danger || '#fb7185', lineWidth: 2 });
  ctx.fillStyle = palette.danger || '#fb7185';
  ctx.beginPath();
  ctx.arc(154, 454, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffe4e6';
  ctx.font = `800 18px ${FONT_UI}`;
  ctx.textAlign = 'left';
  ctx.fillText('REAL ESTATE', 170, 455);

  drawRoundedBox(ctx, 358, 434, 205, 40, 20, { fill: 'rgba(251,191,36,0.16)', stroke: palette.accent1 || '#fbbf24', lineWidth: 2 });
  ctx.fillStyle = palette.accent1 || '#fbbf24';
  ctx.beginPath();
  ctx.arc(382, 454, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fef3c7';
  ctx.fillText('AUTO SALES', 398, 455);

  // Dual plunging spline charts (separated endings, no overlapping tip badges)
  const chartP1 = clamp(localT / 1.35);
  const chartP2 = clamp((localT - 0.3) / 1.35);
  drawAnimatedSplineChart(
    ctx,
    130, 505, 820, 490,
    [0.88, 0.84, 0.60, 0.36, 0.22, 0.16],
    chartP1,
    { stroke: palette.danger || '#fb7185', fillBottom: 'rgba(251,113,133,0.20)', label: '' }
  );
  drawAnimatedSplineChart(
    ctx,
    130, 505, 820, 490,
    [0.74, 0.66, 0.42, 0.20, 0.10, 0.04],
    chartP2,
    { stroke: palette.accent1 || '#fbbf24', fillBottom: 'rgba(251,191,36,0.12)', label: '' }
  );

  // Two custom-sized crisp drop KPI cards below chart (generous inner padding)
  const kpiCards = [
    { x: 90, title: '▼ FALL', sub: 'REAL ESTATE & AUTOS', fill: '#1e1018', accent: palette.danger || '#fb7185', p: clamp((localT - 0.9) / 0.5) },
    { x: 565, title: '▼ DROP', sub: 'ALL ASSET PRICES', fill: '#1f170c', accent: palette.accent1 || '#fbbf24', p: clamp((localT - 1.15) / 0.5) },
  ];
  kpiCards.forEach((kc) => {
    if (kc.p <= 0) return;
    const sp = spring(kc.p * 0.78, SPRING_PRESETS.snappy);
    ctx.save();
    ctx.globalAlpha = clamp(kc.p * 1.4, 0, 1);
    ctx.translate(kc.x + 212.5, 1135 + 115);
    ctx.scale(lerp(0.84, 1, sp), lerp(0.84, 1, sp));
    drawRoundedBox(ctx, -212.5, -115, 425, 230, 22, {
      fill: kc.fill,
      stroke: kc.accent,
      lineWidth: 3.5,
      shadow: { blur: 28, dy: 12, color: 'rgba(0,0,0,0.42)' },
    });
    ctx.fillStyle = kc.accent;
    ctx.font = `900 72px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(kc.title, 0, -22);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `800 24px ${FONT_UI}`;
    ctx.fillText(kc.sub, 0, 60);
    ctx.restore();
  });

  drawDustMotes(ctx, w, h, globalT, { count: 16, color: '#fb7185', alpha: 0.16 });
  ctx.restore();
}

// ============================================================================
// B11: Collage-25D — Frozen Economy & 2008 Credit Crunch Stamp
// ============================================================================
function renderB11CreditCrunch2008(sc) {
  const { ctx, w, h, globalFrame, globalT, beatState, cam, camRig, clock, palette } = sc;
  const { beat, localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 0.8);
  drawCollageBackdrop(ctx, w, h, { bg: '#0f1724', halftoneAlpha: 0.15 });
  ctx.restore();

  // Top newspaper clippings
  const clip1U = clamp(localT / 0.55);
  ctx.save();
  camRig.applyParallax(ctx, cam, 0.96);
  ctx.translate(290, 320 + (1 - clip1U) * -40);
  drawTornPaperCard(ctx, -210, -100, 420, 200, { fill: '#dbeafe', rotDeg: -3.2, seed: 401, tape: true });
  drawCardText(ctx, 0, 0, -3.2, ['PANIC &', 'CASH HOARDING'], { color: '#0f172a', fontSize: 34 });
  ctx.restore();

  const clip2U = clamp((localT - 0.5) / 0.55);
  if (clip2U > 0) {
    ctx.save();
    camRig.applyParallax(ctx, cam, 1.04);
    ctx.translate(770, 355 + (1 - clip2U) * -40);
    drawTornPaperCard(ctx, -210, -100, 420, 200, { fill: '#e2e8f0', rotDeg: 2.8, seed: 402, tape: true });
    drawCardText(ctx, 0, 0, 2.8, ['SPENDING', 'DRIES UP'], { color: '#1e293b', fontSize: 34 });
    ctx.restore();
  }

  // Central frosted padlock with radiating crystalline cracks
  const lockX = w * 0.5;
  const lockY = 735;
  const crackP = clamp((localT - 0.95) / 0.95);

  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  if (crackP > 0) {
    ctx.strokeStyle = 'rgba(186,230,253,0.68)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.2;
      const len = (190 + seededRnd(88, i) * 140) * EASING.entranceSharp(crackP);
      const midLen = len * 0.52;
      const mx = lockX + Math.cos(a + 0.08) * midLen;
      const my = lockY + Math.sin(a + 0.08) * midLen;
      ctx.beginPath();
      ctx.moveTo(lockX, lockY);
      ctx.lineTo(mx, my);
      ctx.lineTo(lockX + Math.cos(a - 0.05) * len, lockY + Math.sin(a - 0.05) * len);
      ctx.stroke();
    }
  }

  // Glowing ice aura
  const iceG = ctx.createRadialGradient(lockX, lockY, 20, lockX, lockY, 260);
  iceG.addColorStop(0, 'rgba(56,189,248,0.38)');
  iceG.addColorStop(1, 'rgba(56,189,248,0)');
  ctx.fillStyle = iceG;
  ctx.beginPath();
  ctx.arc(lockX, lockY, 260, 0, Math.PI * 2);
  ctx.fill();

  // Padlock shackle
  ctx.strokeStyle = '#bae6fd';
  ctx.lineWidth = 28;
  ctx.beginPath();
  ctx.arc(lockX, lockY - 68, 72, Math.PI, 0, false);
  ctx.stroke();

  // Padlock body
  drawRoundedBox(ctx, lockX - 115, lockY - 72, 230, 198, 28, {
    fill: '#0284c7',
    stroke: '#e0f2fe',
    lineWidth: 6,
    shadow: { blur: 32, dy: 14, color: 'rgba(0,0,0,0.5)' },
  });
  ctx.fillStyle = '#0c4a6e';
  ctx.beginPath();
  ctx.arc(lockX, lockY + 12, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(lockX - 10, lockY + 20, 20, 52);

  ctx.fillStyle = '#e0f2fe';
  ctx.font = `900 28px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.fillText('ECONOMY LOCKED', lockX, lockY + 172);
  ctx.restore();

  // Red archival cutout "2008 CREDIT CRUNCH" slamming in on "2008"
  const stampCue = clock.cueProgress(globalFrame, '2008', { beatId: beat.id, leadFrames: 2, durFrames: 14 });
  const stampP = Math.max(stampCue, clamp((localT - 1.9) / 0.55));
  if (stampP > 0) {
    const sp = spring(stampP * 0.85, SPRING_PRESETS.bouncy);
    ctx.save();
    camRig.applyParallax(ctx, cam, 1.15);
    ctx.translate(w * 0.5, 1215);
    ctx.scale(lerp(1.45, 1, sp), lerp(1.45, 1, sp));
    drawTornPaperCard(ctx, -380, -120, 760, 240, { fill: '#9f1239', rotDeg: -2.5, seed: 420, tape: true, tapeColor: 'rgba(254,240,138,0.8)' });
    drawCardText(ctx, 0, -28, -2.5, ['2008'], { color: '#fef08a', fontSize: 82, weight: '900' });
    drawCardText(ctx, 0, 48, -2.5, ['GLOBAL CREDIT CRUNCH'], { color: '#ffffff', fontSize: 36, weight: '900' });
    ctx.restore();
  }

  drawDustMotes(ctx, w, h, globalT, { count: 22, color: '#bae6fd', alpha: 0.28 });
  ctx.restore();
}

// ============================================================================
// B12: Spatial-3D — Lending as the Economy's Circulatory System
// ============================================================================
function renderB12Circulatory3D(sc) {
  const { ctx, w, h, globalFrame, globalT, beatState, cam, camRig, clock, palette } = sc;
  const { beat, localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  drawCosmosStage(ctx, w, h, globalT, {
    skyTop: '#050914',
    skyBot: '#0d1930',
    accent: palette.accent2 || '#38bdf8',
    gold: palette.accent1 || '#fbbf24',
    horizonY: h * 0.68,
  });

  const circCue = clock.cueProgress(globalFrame, 'circulatory', { beatId: beat.id, leadFrames: 2, durFrames: 16 });
  drawSafeTopBanner(ctx, w, 'CIRCULATORY SYSTEM', 'THE TAKEAWAY', clamp(localT / 0.5), {
    y: 235,
    accent: palette.accent1 || '#fbbf24',
    fontSize: 52,
  });

  const cam3d = {
    x: 0,
    y: 12,
    z: -740,
    yawDeg: -14 + Math.sin(localT * 0.65) * 14,
    pitchDeg: 20 + Math.cos(localT * 0.45) * 4,
  };

  // Assemble the 3 triangular ecosystem nodes in 3D space
  const assemble = EASING.settleSoft(clamp(localT / 0.95));
  const rad = lerp(290, 215, assemble);
  const nodes3d = [
    { name: 'BANKS', color: '#f59e0b', pos: { x: 0, y: -150, z: 0 }, size: { w: 190, h: 120, d: 160 } },
    { name: 'BUSINESSES', color: '#38bdf8', pos: { x: -rad, y: 125, z: -90 }, size: { w: 175, h: 105, d: 150 } },
    { name: 'HOUSEHOLDS', color: '#34d399', pos: { x: rad, y: 125, z: 90 }, size: { w: 175, h: 105, d: 150 } },
  ];

  // Glowing golden circulation ring connecting all 3 nodes
  const ringPts = [];
  const ringSegs = 48;
  for (let i = 0; i <= ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    ringPts.push(project3D({
      x: Math.cos(a) * rad * 1.05,
      y: Math.sin(a) * 165 - 10,
      z: Math.sin(a) * 105,
    }, cam3d, w, h, 860));
  }
  ctx.save();
  ctx.strokeStyle = colorWithAlpha(palette.accent1 || '#fbbf24', 0.55 + 0.25 * Math.sin(localT * 4));
  ctx.lineWidth = 6;
  ctx.beginPath();
  ringPts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
  ctx.stroke();

  // Pulsing golden money-flow orbs circulating continuously around the ring
  for (let k = 0; k < 6; k++) {
    const a = localT * 1.35 + (k / 6) * Math.PI * 2;
    const orb = project3D({
      x: Math.cos(a) * rad * 1.05,
      y: Math.sin(a) * 165 - 10,
      z: Math.sin(a) * 105,
    }, cam3d, w, h, 860);
    ctx.fillStyle = k % 2 === 0 ? '#fbbf24' : '#34d399';
    ctx.shadowColor = k % 2 === 0 ? '#fbbf24' : '#34d399';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(orb.x, orb.y, Math.max(8, 12 * orb.scale), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowColor = 'transparent';
  ctx.restore();

  // Sort 3D boxes back-to-front by projected depth
  const sortedNodes = nodes3d
    .map((n) => ({ ...n, proj: project3D(n.pos, cam3d, w, h, 860) }))
    .sort((a, b) => b.proj.z - a.proj.z);

  sortedNodes.forEach((n, idx) => {
    const bob = Math.sin(localT * 2.2 + idx * 1.9) * 10;
    const center = { x: n.pos.x, y: n.pos.y + bob, z: n.pos.z };
    drawBox3D(ctx, center, n.size, { x: 0, y: localT * 16 + idx * 35 }, cam3d, w, h, {
      color: n.color,
      stroke: 'rgba(255,255,255,0.45)',
      lineWidth: 2,
    });
    const lp = project3D({ x: center.x, y: center.y - n.size.h * 0.94, z: center.z }, cam3d, w, h, 860);
    drawRoundedBox(ctx, lp.x - 102, lp.y - 24, 204, 48, 24, {
      fill: 'rgba(15,23,42,0.9)',
      stroke: n.color,
      lineWidth: 2.5,
    });
    ctx.fillStyle = '#f8fafc';
    ctx.font = `900 22px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(n.name, lp.x, lp.y + 1);
  });

  // Closing highlight pill well above captions
  const footP = Math.max(circCue, clamp((localT - 0.85) / 0.5));
  drawHighlightedHeadline(ctx, 'KEEPING THE ECONOMY ALIVE', w * 0.5, 1410, footP, {
    fontSize: 48,
    highlightWord: 'ALIVE',
    highlightColor: palette.mint || '#34d399',
    highlightTextColor: '#052e16',
  });

  drawDustMotes(ctx, w, h, globalT, { count: 24, color: '#fef08a', alpha: 0.28 });
  ctx.restore();
}

// ============================================================================
// B7: Spatial-3D — Spread + Origination Fees = Bank's Profit Engine
// ============================================================================
function renderB7ProfitEngine3D(sc) {
  const { ctx, w, h, globalFrame, globalT, beatState, cam, camRig, clock, palette } = sc;
  const { beat, localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  drawCosmosStage(ctx, w, h, globalT, {
    skyTop: '#060a18',
    skyBot: '#101c34',
    accent: palette.mint || '#34d399',
    gold: palette.accent1 || '#fbbf24',
    horizonY: h * 0.68,
  });

  drawSafeTopBanner(ctx, w, 'PROFIT ENGINE', 'INTEREST SPREAD + FEES', clamp(localT / 0.45), {
    y: 235,
    accent: palette.accent1 || '#fbbf24',
    fontSize: 54,
  });

  const spreadCue = clock.cueProgress(globalFrame, 'spread', { beatId: beat.id, leadFrames: 2, durFrames: 16 });
  const merge = Math.max(EASING.settleSoft(clamp((localT - 0.35) / 1.1)), spreadCue);
  const cam3d = {
    x: 0,
    y: 10,
    z: -700,
    yawDeg: -14 + Math.sin(localT * 0.75) * 12,
    pitchDeg: 20,
  };

  // Flowing beams feeding from top slabs into bottom emerald PROFIT ENGINE
  const spreadPos = { x: lerp(-215, -155, merge), y: lerp(-155, -125, merge), z: 0 };
  const feesPos = { x: lerp(215, 155, merge), y: lerp(-155, -125, merge), z: 0 };
  const enginePos = { x: 0, y: 145, z: 0 };

  const pSpread = project3D({ x: spreadPos.x, y: spreadPos.y + 50, z: 0 }, cam3d, w, h, 860);
  const pFees = project3D({ x: feesPos.x, y: feesPos.y + 50, z: 0 }, cam3d, w, h, 860);
  const pEng = project3D({ x: 0, y: enginePos.y - 45, z: 0 }, cam3d, w, h, 860);

  ctx.save();
  [
    { from: pSpread, color: palette.accent1 || '#fbbf24' },
    { from: pFees, color: palette.accent2 || '#38bdf8' },
  ].forEach((beam, bi) => {
    ctx.strokeStyle = colorWithAlpha(beam.color, 0.55);
    ctx.lineWidth = 6;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(beam.from.x, beam.from.y);
    ctx.lineTo(pEng.x, pEng.y);
    ctx.stroke();
    ctx.setLineDash([]);

    for (let k = 0; k < 3; k++) {
      const u = (localT * 0.95 + k * 0.33 + bi * 0.16) % 1;
      const fx = lerp(beam.from.x, pEng.x, u);
      const fy = lerp(beam.from.y, pEng.y, u);
      ctx.fillStyle = beam.color;
      ctx.beginPath();
      ctx.arc(fx, fy, 10, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  ctx.restore();

  // Base emerald PROFIT ENGINE slab
  drawBox3D(ctx, enginePos, { w: 340, h: 105, d: 210 }, { x: 0, y: Math.sin(localT * 0.8) * 14 }, cam3d, w, h, {
    color: '#10b981',
    stroke: 'rgba(255,255,255,0.45)',
    lineWidth: 2,
  });

  // Upper feeding slabs
  drawBox3D(ctx, spreadPos, { w: 185, h: 110, d: 150 }, { x: 0, y: localT * 18 }, cam3d, w, h, {
    color: '#f59e0b',
    stroke: 'rgba(255,255,255,0.45)',
    lineWidth: 2,
  });
  drawBox3D(ctx, feesPos, { w: 185, h: 110, d: 150 }, { x: 0, y: -localT * 18 }, cam3d, w, h, {
    color: '#38bdf8',
    stroke: 'rgba(255,255,255,0.45)',
    lineWidth: 2,
  });

  // Clean lifted 3D pill labels
  [
    { pt: { x: spreadPos.x, y: spreadPos.y - 108, z: 0 }, text: '7% SPREAD', color: '#fbbf24', w: 205 },
    { pt: { x: feesPos.x, y: feesPos.y - 108, z: 0 }, text: 'LOAN FEES', color: '#38bdf8', w: 205 },
    { pt: { x: 0, y: enginePos.y + 108, z: 0 }, text: 'PROFIT ENGINE', color: '#34d399', w: 255 },
  ].forEach((lb) => {
    const p = project3D(lb.pt, cam3d, w, h, 860);
    drawRoundedBox(ctx, p.x - lb.w * 0.5, p.y - 25, lb.w, 50, 25, {
      fill: 'rgba(15,23,42,0.92)',
      stroke: lb.color,
      lineWidth: 2.5,
    });
    ctx.fillStyle = '#f8fafc';
    ctx.font = `900 22px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(lb.text, p.x, p.y + 1);
  });

  drawHighlightedHeadline(ctx, 'MAIN ENGINE FOR PROFIT', w * 0.5, 1410, Math.max(spreadCue, clamp((localT - 0.85) / 0.5)), {
    fontSize: 48,
    highlightWord: 'PROFIT',
    highlightColor: palette.accent1 || '#fbbf24',
  });

  drawDustMotes(ctx, w, h, globalT, { count: 20, color: '#fef08a', alpha: 0.22 });
  ctx.restore();
}

// ============================================================================
// B9: Collage-25D — Familiar Consumer Loans (Mortgages & Car Loans)
// ============================================================================
function renderB9ConsumerLoansCollage(sc) {
  const { ctx, w, h, globalT, beatState, cam, camRig, palette } = sc;
  const { localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 0.8);
  drawCollageBackdrop(ctx, w, h, { bg: '#181a20', halftoneAlpha: 0.12 });
  ctx.restore();

  drawSafeTopBanner(ctx, w, 'NOT JUST PERSONAL LOANS', 'FAMILIAR EXAMPLES', clamp(localT / 0.45), {
    y: 230,
    accent: palette.accent1 || '#fbbf24',
    fontSize: 48,
  });

  // Card 1: HOME MORTGAGES
  const c1U = clamp(localT / 0.5);
  const c1Sp = spring(c1U * 0.82, SPRING_PRESETS.bouncy);
  ctx.save();
  camRig.applyParallax(ctx, cam, 1.04);
  ctx.translate(w * 0.5, 585 + (1 - c1U) * 70);
  ctx.scale(lerp(0.8, 1, c1Sp), lerp(0.8, 1, c1Sp));
  drawTornPaperCard(ctx, -370, -175, 740, 350, { fill: '#fef3c7', rotDeg: -2.0, seed: 501, tape: true });

  // Drawn house icon on left side
  ctx.save();
  ctx.translate(-210, 10);
  ctx.fillStyle = '#d97706';
  ctx.beginPath();
  ctx.moveTo(-88, -10);
  ctx.lineTo(0, -82);
  ctx.lineTo(88, -10);
  ctx.closePath();
  ctx.fill();
  drawRoundedBox(ctx, -64, -14, 128, 96, 8, { fill: '#fffbeb', stroke: '#78350f', lineWidth: 5 });
  drawRoundedBox(ctx, -18, 22, 36, 60, 4, { fill: '#b45309' });
  ctx.restore();

  drawCardText(ctx, 110, -24, -2.0, ['HOME'], { color: '#78350f', fontSize: 54 });
  drawCardText(ctx, 110, 40, -2.0, ['MORTGAGES'], { color: '#1c1917', fontSize: 46 });
  ctx.restore();

  // Card 2: CAR LOANS
  const c2U = clamp((localT - 0.35) / 0.5);
  if (c2U > 0) {
    const c2Sp = spring(c2U * 0.82, SPRING_PRESETS.bouncy);
    ctx.save();
    camRig.applyParallax(ctx, cam, 1.1);
    ctx.translate(w * 0.5, 1005 + (1 - c2U) * 70);
    ctx.scale(lerp(0.8, 1, c2Sp), lerp(0.8, 1, c2Sp));
    drawTornPaperCard(ctx, -370, -175, 740, 350, { fill: '#dbeafe', rotDeg: 2.0, seed: 502, tape: true });

    // Drawn clean car icon on left side
    ctx.save();
    ctx.translate(-205, 22);
    drawRoundedBox(ctx, -105, -24, 210, 56, 16, { fill: '#0284c7', stroke: '#0c4a6e', lineWidth: 5 });
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(-66, -24);
    ctx.lineTo(-34, -74);
    ctx.lineTo(42, -74);
    ctx.lineTo(74, -24);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#0c4a6e';
    ctx.lineWidth = 4;
    ctx.stroke();
    [-58, 58].forEach((wx) => {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(wx, 34, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(wx, 34, 11, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    drawCardText(ctx, 115, -22, 2.0, ['CAR'], { color: '#0c4a6e', fontSize: 54 });
    drawCardText(ctx, 115, 42, 2.0, ['LOANS'], { color: '#0f172a', fontSize: 50 });
    ctx.restore();
  }

  // Bottom amber transition ribbon
  const ribP = clamp((localT - 0.85) / 0.45);
  if (ribP > 0) {
    ctx.save();
    ctx.globalAlpha = ribP;
    drawRoundedBox(ctx, 215, 1300, 650, 76, 38, {
      fill: palette.accent1 || '#fbbf24',
      shadow: { blur: 24, dy: 8, color: 'rgba(251,191,36,0.35)' },
    });
    ctx.fillStyle = '#0f172a';
    ctx.font = `900 32px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('IT GOES MUCH DEEPER →', w * 0.5, 1338);
    ctx.restore();
  }

  drawDustMotes(ctx, w, h, globalT, { count: 14, color: '#fde68a', alpha: 0.16 });
  ctx.restore();
}

// ============================================================================
// B10: Editorial Motion — Business Credit Lines Powering Inventory & Payroll
// ============================================================================
function renderB10BusinessCreditUI(sc) {
  const { ctx, w, h, globalFrame, globalT, beatState, cam, camRig, clock, palette } = sc;
  const { beat, localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  drawEditorialBackdrop(ctx, w, h, globalT, { bg: palette.bgDark || '#0b1020', accent: palette.accent2 || '#38bdf8' });

  drawSafeTopBanner(ctx, w, 'EVERYDAY BUSINESSES', 'HOW THEY STAY OPEN', clamp(localT / 0.45), {
    y: 230,
    accent: palette.accent2 || '#38bdf8',
    fontSize: 50,
  });

  // Top hub card: SHORT-TERM CREDIT LINE
  const hubP = spring(clamp(localT / 0.5) * 0.8, SPRING_PRESETS.snappy);
  ctx.save();
  ctx.translate(w * 0.5, 505);
  ctx.scale(lerp(0.84, 1, hubP), lerp(0.84, 1, hubP));
  drawRoundedBox(ctx, -405, -108, 810, 216, 26, {
    fill: '#131d33',
    stroke: palette.accent1 || '#fbbf24',
    lineWidth: 4.5,
    shadow: { blur: 36, dy: 12, color: 'rgba(251,191,36,0.22)' },
  });
  ctx.fillStyle = palette.accent1 || '#fbbf24';
  ctx.font = `800 24px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('● ACTIVE LIFELINE', 0, -48);
  ctx.fillStyle = '#f8fafc';
  ctx.font = `900 44px ${FONT_UI}`;
  ctx.fillText('SHORT-TERM CREDIT LINE', 0, 12);
  ctx.fillStyle = '#94a3b8';
  ctx.font = `700 24px ${FONT_UI}`;
  ctx.fillText('WORKING CAPITAL ON DEMAND', 0, 66);
  ctx.restore();

  // Flowing arrows fanning down to Inventory and Payroll
  const arrP = clamp((localT - 0.35) / 0.55);
  drawRoughArrow(ctx, 390, 628, 300, 792, { stroke: palette.accent1 || '#fbbf24', lineWidth: 6, progress: arrP, seed: 601 });
  drawRoughArrow(ctx, 690, 628, 780, 792, { stroke: palette.mint || '#34d399', lineWidth: 6, progress: arrP, seed: 602 });
  if (arrP > 0.35) {
    const du = (localT * 0.9) % 1;
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(lerp(390, 300, du), lerp(628, 792, du), 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.arc(lerp(690, 780, du), lerp(628, 792, du), 10, 0, Math.PI * 2);
    ctx.fill();
  }

  // Left card: BUY INVENTORY
  const invP = spring(clamp((localT - 0.55) / 0.5) * 0.82, SPRING_PRESETS.snappy);
  ctx.save();
  ctx.translate(300, 1055);
  ctx.scale(lerp(0.84, 1, invP), lerp(0.84, 1, invP));
  drawRoundedBox(ctx, -205, -225, 410, 450, 24, {
    fill: '#1e1912',
    stroke: palette.accent1 || '#fbbf24',
    lineWidth: 4,
    shadow: { blur: 28, dy: 12, color: 'rgba(0,0,0,0.4)' },
  });
  drawRoundedBox(ctx, -90, -140, 84, 78, 10, { fill: '#d97706', stroke: '#fde68a', lineWidth: 3 });
  drawRoundedBox(ctx, 6, -140, 84, 78, 10, { fill: '#f59e0b', stroke: '#fde68a', lineWidth: 3 });
  drawRoundedBox(ctx, -42, -56, 84, 78, 10, { fill: '#b45309', stroke: '#fde68a', lineWidth: 3 });
  ctx.fillStyle = '#fef3c7';
  ctx.font = `900 40px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BUY', 0, 88);
  ctx.fillText('INVENTORY', 0, 136);
  ctx.fillStyle = '#fbbf24';
  ctx.font = `800 20px ${FONT_UI}`;
  ctx.fillText('STOCK & SUPPLIES', 0, 184);
  ctx.restore();

  // Right card: MAKE PAYROLL
  const payCue = clock.cueProgress(globalFrame, 'payroll', { beatId: beat.id, leadFrames: 2, durFrames: 14 });
  const payP = spring(Math.max(payCue, clamp((localT - 0.85) / 0.5)) * 0.82, SPRING_PRESETS.snappy);
  ctx.save();
  ctx.translate(780, 1055);
  ctx.scale(lerp(0.84, 1, payP), lerp(0.84, 1, payP));
  drawRoundedBox(ctx, -205, -225, 410, 450, 24, {
    fill: '#0e241f',
    stroke: palette.mint || '#34d399',
    lineWidth: 4,
    shadow: { blur: 28, dy: 12, color: 'rgba(0,0,0,0.4)' },
  });
  drawRoundedBox(ctx, -118, -125, 236, 128, 14, { fill: '#064e3b', stroke: '#6ee7b7', lineWidth: 3.5 });
  ctx.fillStyle = '#34d399';
  ctx.font = `900 46px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('$$$', 0, -68);
  ctx.fillStyle = '#6ee7b7';
  ctx.fillRect(-78, -24, 156, 8);
  ctx.fillStyle = '#ecfdf5';
  ctx.font = `900 40px ${FONT_UI}`;
  ctx.fillText('MAKE', 0, 88);
  ctx.fillText('PAYROLL', 0, 136);
  ctx.fillStyle = '#34d399';
  ctx.font = `800 20px ${FONT_UI}`;
  ctx.fillText('WORKER SALARIES', 0, 184);
  ctx.restore();

  drawHighlightedHeadline(ctx, 'NO CREDIT = NO OPERATIONS', w * 0.5, 1410, clamp((localT - 1.2) / 0.5), {
    fontSize: 44,
    highlightWord: 'NO',
    highlightColor: palette.danger || '#fb7185',
    highlightTextColor: '#ffffff',
  });

  drawDustMotes(ctx, w, h, globalT, { count: 16, color: '#38bdf8', alpha: 0.16 });
  ctx.restore();
}

// ============================================================================
// B13: Collage-25D — Panic, Cash Hoarding & Spending Dries Up
// ============================================================================
function renderB13PanicHoardingCollage(sc) {
  const { ctx, w, h, globalT, beatState, cam, camRig, palette } = sc;
  const { localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 0.8);
  drawCollageBackdrop(ctx, w, h, { bg: '#101827', halftoneAlpha: 0.14 });
  ctx.restore();

  drawSafeTopBanner(ctx, w, 'FEAR TAKES OVER', 'PSYCHOLOGICAL FREEZE', clamp(localT / 0.45), {
    y: 230,
    accent: palette.accent2 || '#38bdf8',
    fontSize: 50,
  });

  // Top clipping: PANIC & CASH HOARDING
  const c1U = clamp(localT / 0.5);
  ctx.save();
  camRig.applyParallax(ctx, cam, 0.96);
  ctx.translate(w * 0.5, 515 + (1 - c1U) * -40);
  drawTornPaperCard(ctx, -395, -135, 790, 270, { fill: '#dbeafe', rotDeg: -2.4, seed: 701, tape: true });
  drawCardText(ctx, 0, -24, -2.4, ['PANIC & CASH HOARDING'], { color: '#0f172a', fontSize: 44 });
  drawCardText(ctx, 0, 42, -2.4, ['EVERYONE HOLDS BACK MONEY'], { color: '#1e3a8a', fontSize: 24, weight: '800' });
  ctx.restore();

  // Middle clipping: SPENDING DRIES UP
  const c2U = clamp((localT - 0.4) / 0.5);
  if (c2U > 0) {
    ctx.save();
    camRig.applyParallax(ctx, cam, 1.06);
    ctx.translate(w * 0.5, 845 + (1 - c2U) * 50);
    drawTornPaperCard(ctx, -395, -125, 790, 250, { fill: '#ffe4e6', rotDeg: 2.2, seed: 702, tape: true });
    drawCardText(ctx, 0, -20, 2.2, ['SPENDING DRIES UP'], { color: '#881337', fontSize: 46 });
    drawCardText(ctx, 0, 42, 2.2, ['DEMAND FALLS OFF A CLIFF'], { color: '#9f1239', fontSize: 24, weight: '800' });
    ctx.restore();
  }

  // Consumer spending gauge plunging toward 0%
  const drain = EASING.entranceSharp(clamp((localT - 0.65) / 1.4));
  const pct = Math.round(lerp(100, 8, drain));
  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  drawRoundedBox(ctx, 115, 1130, 850, 210, 24, {
    fill: 'rgba(15, 23, 42, 0.92)',
    stroke: palette.danger || '#fb7185',
    lineWidth: 4,
  });
  ctx.fillStyle = '#f8fafc';
  ctx.font = `900 30px ${FONT_UI}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('CONSUMER SPENDING', 155, 1192);
  ctx.fillStyle = palette.danger || '#fb7185';
  ctx.textAlign = 'right';
  ctx.font = `900 42px ${FONT_UI}`;
  ctx.fillText(`${pct}%`, 925, 1192);

  drawRoundedBox(ctx, 155, 1244, 770, 50, 25, { fill: '#1e293b' });
  drawRoundedBox(ctx, 155, 1244, Math.max(48, 770 * (pct / 100)), 50, 25, {
    fill: palette.danger || '#fb7185',
  });
  ctx.restore();

  drawDustMotes(ctx, w, h, globalT, { count: 18, color: '#bae6fd', alpha: 0.22 });
  ctx.restore();
}

// ============================================================================
// B14: Sketch-Notebook (Icy Blueprint) — Severe Credit Crunch & 2008 Freeze
// ============================================================================
function renderB14CreditCrunch2008(sc) {
  const { ctx, w, h, globalFrame, globalT, beatState, cam, camRig, clock } = sc;
  const { beat, localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  drawNotebookBackdrop(ctx, w, h, {
    paper: '#0f1724',
    grid: 'rgba(56,189,248,0.12)',
    margin: 'rgba(186,230,253,0.28)',
  });

  ctx.fillStyle = '#bae6fd';
  ctx.font = `900 42px monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('GLOBAL MARKET FREEZE', w * 0.5, 225);

  // Hand-drawn radiating frost cracks
  const lockX = w * 0.5;
  const lockY = 670;
  const crackP = clamp((localT - 0.35) / 0.85);
  if (crackP > 0) {
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.15;
      const len = (210 + seededRnd(88, i) * 145) * EASING.entranceSharp(crackP);
      drawRoughLine(ctx, lockX, lockY, lockX + Math.cos(a) * len, lockY + Math.sin(a) * len, {
        stroke: '#bae6fd',
        lineWidth: 4,
        roughness: 2.0,
        progress: crackP,
        seed: 810 + i,
      });
    }
  }

  // Hand-drawn frosted padlock diagram
  drawRoughEllipse(ctx, lockX, lockY - 70, 148, 148, {
    stroke: '#e0f2fe',
    lineWidth: 18,
    seed: 830,
    progress: clamp(localT / 0.55),
  });
  drawRoughRect(ctx, lockX - 125, lockY - 68, 250, 210, {
    fill: '#0369a1',
    stroke: '#e0f2fe',
    lineWidth: 6,
    seed: 831,
    progress: clamp(localT / 0.6),
  });
  ctx.fillStyle = '#0c4a6e';
  ctx.beginPath();
  ctx.arc(lockX, lockY + 18, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(lockX - 11, lockY + 28, 22, 54);

  ctx.fillStyle = '#e0f2fe';
  ctx.font = `900 34px monospace`;
  ctx.fillText('ECONOMY LOCKED', lockX, lockY + 205);

  // Crimson hand-drawn 2008 CREDIT CRUNCH stamp
  const stampCue = clock.cueProgress(globalFrame, '2008', { beatId: beat.id, leadFrames: 2, durFrames: 14 });
  const stampP = Math.max(stampCue, clamp((localT - 1.1) / 0.55));
  if (stampP > 0) {
    const sp = spring(stampP * 0.85, SPRING_PRESETS.bouncy);
    ctx.save();
    ctx.translate(w * 0.5, 1185);
    ctx.rotate(-0.04);
    ctx.scale(lerp(1.38, 1, sp), lerp(1.38, 1, sp));
    drawRoughRect(ctx, -370, -120, 740, 240, {
      fill: '#9f1239',
      stroke: '#fef08a',
      lineWidth: 7,
      seed: 840,
      progress: 1,
    });
    ctx.fillStyle = '#fef08a';
    ctx.font = `900 84px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('2008', 0, -28);
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 36px ${FONT_UI}`;
    ctx.fillText('GLOBAL CREDIT CRUNCH', 0, 50);
    ctx.restore();
  }

  drawDustMotes(ctx, w, h, globalT, { count: 22, color: '#bae6fd', alpha: 0.28 });
  ctx.restore();
}

// ============================================================================
// B15: Editorial Motion — "NOT JUST A BANK'S BUSINESS MODEL"
// ============================================================================
function renderB15NotJustModel(sc) {
  const { ctx, w, h, globalFrame, globalT, beatState, cam, camRig, clock, palette } = sc;
  const { beat, localT } = beatState;

  ctx.save();
  camRig.applyParallax(ctx, cam, 1.0);
  drawEditorialBackdrop(ctx, w, h, globalT, { bg: palette.bgDark || '#0b1020', accent: palette.accent1 || '#fbbf24' });

  drawSafeTopBanner(ctx, w, 'THE BIGGER PICTURE', 'RETHINKING LENDING', clamp(localT / 0.4), {
    y: 235,
    accent: palette.accent2 || '#38bdf8',
    fontSize: 52,
  });

  // Card: BANK'S BUSINESS MODEL with subtle amber/coral strike-through
  const modelCue = clock.cueProgress(globalFrame, 'model', { beatId: beat.id, leadFrames: 2, durFrames: 14 });
  const cardP = spring(clamp(localT / 0.45) * 0.82, SPRING_PRESETS.snappy);
  const strikeP = Math.max(modelCue, clamp((localT - 0.5) / 0.45));

  ctx.save();
  ctx.translate(w * 0.5, 640);
  ctx.scale(lerp(0.84, 1, cardP), lerp(0.84, 1, cardP));
  drawRoundedBox(ctx, -390, -110, 780, 220, 30, {
    fill: '#131d33',
    stroke: strikeP > 0.2 ? (palette.accent1 || '#fbbf24') : '#475569',
    lineWidth: 4,
    shadow: { blur: 32, dy: 12, color: 'rgba(0,0,0,0.45)' },
  });
  ctx.fillStyle = '#94a3b8';
  ctx.font = `800 24px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('COMMON VIEW', 0, -52);
  ctx.fillStyle = strikeP > 0.4 ? '#94a3b8' : '#f8fafc';
  ctx.font = `900 44px ${FONT_UI}`;
  ctx.fillText("A BANK'S BUSINESS MODEL", 0, 14);

  if (strikeP > 0) {
    const sw = 620 * EASING.entranceSharp(strikeP);
    ctx.strokeStyle = palette.danger || '#fb7185';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-310, 28);
    ctx.lineTo(-310 + sw, lerp(28, 0, EASING.entranceSharp(strikeP)));
    ctx.stroke();
  }
  ctx.restore();

  // Animated downward reveal badge
  const nextP = clamp((localT - 0.7) / 0.5);
  if (nextP > 0) {
    const sp = spring(nextP * 0.85, SPRING_PRESETS.bouncy);
    ctx.save();
    ctx.translate(w * 0.5, 975);
    ctx.scale(lerp(0.76, 1, sp), lerp(0.76, 1, sp));
    drawRoundedBox(ctx, -310, -58, 620, 116, 58, {
      fill: '#064e3b',
      stroke: palette.mint || '#34d399',
      lineWidth: 4,
      shadow: { blur: 30, dy: 10, color: 'rgba(52,211,153,0.28)' },
    });
    ctx.fillStyle = palette.mint || '#34d399';
    ctx.font = `900 38px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SO MUCH BIGGER →', 0, 2);
    ctx.restore();
  }

  drawHighlightedHeadline(ctx, 'IT KEEPS MONEY MOVING', w * 0.5, 1340, clamp((localT - 0.9) / 0.5), {
    fontSize: 50,
    highlightWord: 'MOVING',
    highlightColor: palette.accent1 || '#fbbf24',
  });

  drawDustMotes(ctx, w, h, globalT, { count: 16, color: '#38bdf8', alpha: 0.18 });
  ctx.restore();
}
