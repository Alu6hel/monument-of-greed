/**
 * Monument of Greed — Autonomous Seamless 3D Cyber-Piggy Mascot ("Minty")
 *
 * High-detail procedural canvas companion modeled directly on the Minty cyber-treasury
 * piggy bank turnaround sheet:
 * - Side Profile (screen rims & Header docked mode): satin emerald-mint metallic ceramic
 *   body with Federal Reserve gold filigree trim, crown brass coin slot, curly gold spring
 *   tail, glowing cyan-mint LED eyes, swiveling brass jeweler's loupe casting an optical
 *   cyan scan cone, articulated arms inspecting a crisp miniature banknote, gold coin-soled
 *   feet, and live glowing emerald belly survival gauge ("100% ✓").
 * - Top-Down Bird's-Eye View (crawling across the actual page): oval emerald banknote dome
 *   with engraved gold corner scrollwork, central dorsal brass coin slot, curled gold tail,
 *   symmetrical mint ears, forward arms holding the miniature banknote under the loupe beam,
 *   and alternating 3D waddle limbs with foot-lift shadows & serpentine turn-bend kinematics.
 * - Seamless C1 90-deg corner arcs, 3D yaw turnarounds, continuous 3D Edge <-> Page roll
 *   morphs, smooth sleep/wake morph with upright Zzz, silky drag & settle, soft obstacle
 *   avoidance around the currency orb & camera viewfinder, and festive Dec 1–31 Santa hat.
 */
(function(root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MonumentMinty = factory();
  }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function() {
  'use strict';

  var STORAGE_MODE_KEY = 'mog_minty_mode';
  var STORAGE_ROAM_AREA_KEY = 'mog_minty_roam_area';
  var CANVAS_SIZE = 104;
  var HALF_CANVAS = CANVAS_SIZE / 2;
  var EDGE_INSET = 22.5;
  var CORNER_RADIUS = 28;

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(t) {
    var x = clamp(t, 0, 1);
    return x * x * (3 - 2 * x);
  }

  function easeOutCubic(t) {
    var x = 1 - clamp(t, 0, 1);
    return 1 - x * x * x;
  }

  function normalizeAngle(rad) {
    while (rad > Math.PI) rad -= Math.PI * 2;
    while (rad < -Math.PI) rad += Math.PI * 2;
    return rad;
  }

  function lerpAngle(from, to, t) {
    var diff = normalizeAngle(to - from);
    return normalizeAngle(from + diff * t);
  }

  function getEdgeAngle(edge) {
    if (edge === 'right') return -Math.PI / 2;
    if (edge === 'top') return Math.PI;
    if (edge === 'left') return Math.PI / 2;
    return 0;
  }

  function getEdgeHeading(edge, dir) {
    var ea = getEdgeAngle(edge);
    return dir >= 0 ? ea : normalizeAngle(ea + Math.PI);
  }

  function getNextEdgeForCorner(edge, dir) {
    if (dir >= 0) {
      if (edge === 'bottom') return 'right';
      if (edge === 'right') return 'top';
      if (edge === 'top') return 'left';
      return 'bottom';
    } else {
      if (edge === 'bottom') return 'left';
      if (edge === 'left') return 'top';
      if (edge === 'top') return 'right';
      return 'bottom';
    }
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
    } else {
      var rad = Math.min(r || 0, w / 2, h / 2);
      ctx.moveTo(x + rad, y);
      ctx.lineTo(x + w - rad, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
      ctx.lineTo(x + w, y + h - rad);
      ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
      ctx.lineTo(x + rad, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
      ctx.lineTo(x, y + rad);
      ctx.quadraticCurveTo(x, y, x + rad, y);
      ctx.closePath();
    }
  }

  // Draw crisp miniature engraved $1 Federal Reserve banknote held by Minty
  function drawMiniBanknote(ctx, x, y, w, h, rot, glowAlpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    // Subtle paper drop shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    drawRoundRect(ctx, -w / 2 + 0.5, -h / 2 + 0.7, w, h, 1.2);
    ctx.fill();

    // Crisp cotton-linen rag substrate
    var noteGrad = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    noteGrad.addColorStop(0, '#F3F0DF');
    noteGrad.addColorStop(0.5, '#E4E2CC');
    noteGrad.addColorStop(1, '#D3D5BA');
    ctx.fillStyle = noteGrad;
    ctx.strokeStyle = '#2B4C38';
    ctx.lineWidth = 0.9;
    drawRoundRect(ctx, -w / 2, -h / 2, w, h, 1.15);
    ctx.fill();
    ctx.stroke();

    // Outer engraved treasury guilloche border frame
    ctx.strokeStyle = '#3B674B';
    ctx.lineWidth = 0.65;
    ctx.strokeRect(-w / 2 + 1.5, -h / 2 + 1.4, w - 3.0, h - 2.8);

    // Corner denomination badges ("1")
    ctx.fillStyle = '#285239';
    ctx.fillRect(-w / 2 + 1.9, -h / 2 + 1.7, 1.2, 1.2);
    ctx.fillRect(w / 2 - 3.1, h / 2 - 2.9, 1.2, 1.2);

    // Central engraved portrait oval cameo
    ctx.fillStyle = '#3F654B';
    ctx.beginPath();
    ctx.ellipse(0, 0, w * 0.16, h * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#24422E';
    ctx.lineWidth = 0.45;
    ctx.stroke();

    // Miniature Treasury Seal & serial hint
    ctx.fillStyle = '#188557';
    ctx.beginPath();
    ctx.arc(w * 0.28, 0.1, 1.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(40, 82, 57, 0.55)';
    ctx.lineWidth = 0.45;
    ctx.beginPath();
    ctx.moveTo(-w * 0.32, -h * 0.18);
    ctx.lineTo(-w * 0.16, -h * 0.18);
    ctx.stroke();

    // Optical verification laser sweep across banknote surface
    if (glowAlpha > 0.05) {
      ctx.strokeStyle = 'rgba(90, 245, 232, ' + Math.min(1, glowAlpha).toFixed(2) + ')';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-w / 2 + 0.8, 0);
      ctx.lineTo(w / 2 - 0.8, 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw intricate engraved circular Treasury Seal medallion
  function drawTreasuryRosette(ctx, x, y, r, goldMain, goldBright, bodyDark) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(9, 36, 27, 0.42)';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = goldMain;
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = goldBright;
    ctx.globalAlpha = 0.72;
    ctx.lineWidth = 0.55;
    ctx.setLineDash([1.3, 1.1]);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = goldBright;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // =========================================================================
  // 1. HIGH-DETAIL SIDE PROFILE SPRITE (Strictly 4 Limbs: 2 Hind Legs + 2 Arms)
  //    Faithfully matches LEFT / RIGHT SIDE & 3/4 VIEW of Minty Turnaround
  // =========================================================================
  function drawMintySideLocal(ctx, opts) {
    var tick = opts.tick || 0;
    var walkPhase = opts.walkPhase || 0;
    var walkBlend = clamp(opts.walkBlend || 0, 0, 1);
    var sleepBlend = clamp(opts.sleepBlend || 0, 0, 1);
    var dragLift = clamp(opts.dragLift || 0, 0, 1);
    var scanPulse = clamp(opts.scanPulse || 0, 0, 1);
    var blink = clamp(opts.blink || 0, 0, 1);
    var lookX = clamp(opts.lookX || 0, -1, 1);
    var lookY = clamp(opts.lookY || 0, -1, 1);
    var survivalPct = typeof opts.survivalPct === 'number' ? opts.survivalPct : 100;
    var isCovered = opts.isCovered !== false;
    var bodyHi = opts.bodyHi || '#74EBC0';
    var bodyMain = opts.bodyMain || '#2C8C68';
    var bodyDark = opts.bodyDark || '#124231';
    var goldBright = opts.goldBright || '#FCE29B';
    var goldMain = opts.goldMain || '#DDA442';
    var goldDark = opts.goldDark || '#8A5B14';
    var eyeGlow = opts.eyeGlow || '#5AF5E8';
    var statusColor = isCovered ? '#34D399' : '#F59E0B';
    var isChristmas = Boolean(opts.isChristmas);
    var hopY = opts.hopY || 0;
    var showShadow = opts.showShadow !== false;

    ctx.save();
    ctx.scale(1.22, 1.22);

    var sleepDrop = 2.6 * sleepBlend;
    var walkBob = -Math.abs(Math.sin(walkPhase * 2)) * 1.9 * walkBlend;
    var idleBob = Math.sin(tick * 1.4) * 0.55 * (1 - walkBlend * 0.6);
    var cx = -2.2;
    var cy = -0.6 + walkBob + idleBob + hopY + sleepDrop - dragLift * 2.2;
    var footBaseY = 18.4;
    var eyeClose = Math.max(blink, sleepBlend);
    var glowScale = 1.0 - 0.55 * sleepBlend;

    // Ground contact shadow
    if (showShadow) {
      ctx.save();
      var shAlpha = Math.max(0.08, 0.30 * (1 - dragLift * 0.55));
      ctx.fillStyle = 'rgba(0, 0, 0, ' + shAlpha.toFixed(2) + ')';
      ctx.beginPath();
      ctx.ellipse(cx + 1.2, footBaseY + 1.0 + dragLift * 3.4, 18.8 + 1.8 * sleepBlend - dragLift * 2.4, 3.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // --- A. 3D COILED GOLD SPRING TAIL (Rear / -X) ---
    ctx.save();
    var tailBounce = Math.sin(walkPhase * 2) * 0.16 * walkBlend + Math.sin(tick * 1.8) * 0.06 + Math.sin(tick * 6.0) * 0.14 * dragLift;
    ctx.translate(cx - 14.6, cy + 5.4);
    ctx.rotate(tailBounce - 0.15 * sleepBlend);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.strokeStyle = goldDark;
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(1.5, 0);
    ctx.bezierCurveTo(-4.8, 2.5, -8.2, -5.6, -3.6, -7.4);
    ctx.bezierCurveTo(0.4, -8.8, -1.6, -2.0, -7.4, -1.8);
    ctx.bezierCurveTo(-11.6, -1.6, -12.6, -7.6, -9.4, -9.2);
    ctx.stroke();

    ctx.strokeStyle = goldMain;
    ctx.lineWidth = 2.1;
    ctx.stroke();

    ctx.strokeStyle = goldBright;
    ctx.lineWidth = 1.0;
    ctx.stroke();
    ctx.restore();

    // --- B. TWO HIND COIN-SOLED LEGS ONLY (1 Far + 1 Near; Never 4 bottom legs!) ---
    var airKickA = dragLift * Math.sin(tick * 8.5) * 3.2;
    var airKickB = dragLift * Math.sin(tick * 8.5 + Math.PI) * 3.2;
    var legFarSwing = Math.sin(walkPhase + Math.PI) * 4.6 * walkBlend * (1 - sleepBlend) + airKickB;
    var legNearSwing = Math.sin(walkPhase) * 4.6 * walkBlend * (1 - sleepBlend) + airKickA;
    var legFarLift = Math.max(0, -Math.cos(walkPhase + Math.PI)) * 2.7 * walkBlend * (1 - sleepBlend) + dragLift * 2.0;
    var legNearLift = Math.max(0, -Math.cos(walkPhase)) * 2.7 * walkBlend * (1 - sleepBlend) + dragLift * 2.0;

    function drawHindCoinLeg(hipX, swingX, liftY, isFar) {
      ctx.save();
      var fx = hipX + swingX;
      var fy = footBaseY - liftY - 0.4 * sleepBlend;

      // Sculpted rounded thigh & calf
      var thighGrad = ctx.createRadialGradient(fx - 2.0, fy - 5.5, 1.0, fx - 1.5, fy - 4.0, 6.2);
      thighGrad.addColorStop(0, isFar ? bodyMain : bodyHi);
      thighGrad.addColorStop(1, isFar ? '#0B281E' : bodyDark);
      ctx.fillStyle = thighGrad;
      ctx.strokeStyle = '#092017';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(fx - 1.4, fy - 4.5, 5.2, 4.6, -0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Ankle bronze seam ring
      ctx.strokeStyle = isFar ? goldDark : goldMain;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(fx + 0.6, fy - 3.6, 3.6, -0.9, 0.9);
      ctx.stroke();

      // Engraved gold $1 coin sole disc
      ctx.fillStyle = isFar ? goldDark : goldMain;
      ctx.strokeStyle = '#4E3107';
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.ellipse(fx + 2.8, fy - 2.8, 2.9, 4.6, 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (!isFar) {
        // Milled gold coin rim highlight & engraved vertical "$" bar
        ctx.strokeStyle = goldBright;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.ellipse(fx + 2.8, fy - 2.8, 2.0, 3.5, 0.12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(fx + 2.8, fy - 5.2);
        ctx.lineTo(fx + 2.8, fy - 0.5);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 1. Far hind coin leg (left hind)
    drawHindCoinLeg(cx + 0.8, legFarSwing, legFarLift, true);

    // 2. Far front arm & metallic fingers gripping the top edge of the miniature bill
    var noteLift = -scanPulse * 2.2 + Math.sin(walkPhase * 2) * 0.65 * walkBlend;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = bodyDark;
    ctx.strokeStyle = '#092017';
    ctx.lineWidth = 0.95;
    ctx.beginPath();
    ctx.ellipse(15.2, 1.8 + noteLift * 0.5, 3.8, 2.1, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#192925';
    ctx.beginPath();
    ctx.arc(18.6, 1.6 + noteLift * 0.6, 1.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // --- C. CHUBBY METALLIC EMERALD PIGGY BANK BODY ---
    ctx.save();
    var bodyTilt = 0.05 * Math.sin(walkPhase) * walkBlend + 0.07 * sleepBlend;
    ctx.translate(cx, cy);
    ctx.rotate(bodyTilt);

    var bodyGrad = ctx.createRadialGradient(4.5, -7.5, 2.2, -1, 1, 22.5);
    bodyGrad.addColorStop(0, bodyHi);
    bodyGrad.addColorStop(0.42, bodyMain);
    bodyGrad.addColorStop(0.84, bodyDark);
    bodyGrad.addColorStop(1, '#0B281E');

    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = '#081D15';
    ctx.lineWidth = 1.45;
    ctx.beginPath();
    ctx.ellipse(0, 0, 16.8, 16.3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Engraved Federal Reserve banknote armor & filigree scrollwork
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, 16.0, 15.5, 0, 0, Math.PI * 2);
    ctx.clip();

    // Subtle lighter parchment-mint banknote overlay on upper flank
    ctx.fillStyle = 'rgba(186, 248, 224, 0.14)';
    drawRoundRect(ctx, -15.5, -13.5, 21.8, 11.8, 4.2);
    ctx.fill();

    // Fine diagonal guilloche banknote security hatching
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.lineWidth = 0.55;
    for (var g = -18; g <= 10; g += 2.6) {
      ctx.beginPath();
      ctx.moveTo(g, -14.5);
      ctx.lineTo(g + 8.5, -1.5);
      ctx.stroke();
    }

    // Specular crown ceramic gloss highlight arc
    ctx.fillStyle = 'rgba(232, 255, 246, 0.16)';
    ctx.beginPath();
    ctx.ellipse(2.5, -10.8, 9.2, 2.6, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // Gold decorative mid-waist belt & inner bevel highlight
    ctx.strokeStyle = goldDark;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-17.5, 3.4);
    ctx.quadraticCurveTo(0, 6.2, 17.5, 1.6);
    ctx.stroke();

    ctx.strokeStyle = goldMain;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-17.5, 3.2);
    ctx.quadraticCurveTo(0, 5.9, 17.5, 1.4);
    ctx.stroke();

    ctx.strokeStyle = goldBright;
    ctx.lineWidth = 0.65;
    ctx.beginPath();
    ctx.moveTo(-17.5, 2.5);
    ctx.quadraticCurveTo(0, 5.1, 17.5, 0.7);
    ctx.stroke();

    // Curved gold shoulder banknote frame
    ctx.strokeStyle = goldMain;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-14.2, -4.5);
    ctx.quadraticCurveTo(-5, -13.8, 7.2, -11.6);
    ctx.quadraticCurveTo(10.4, -3.8, 6.8, 2.4);
    ctx.stroke();

    // Ornate Treasury Seal Rosette medallion on side flank
    drawTreasuryRosette(ctx, -5.0, -4.2, 4.1, goldMain, goldBright, bodyDark);

    // Lower chassis rim bounce glint
    ctx.strokeStyle = 'rgba(116, 235, 192, 0.22)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(0, 1.2, 14.5, 0.25 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
    ctx.restore();

    // --- D. TOP BRASS COIN SLOT ON CROWN ---
    ctx.save();
    ctx.fillStyle = goldMain;
    ctx.strokeStyle = goldDark;
    ctx.lineWidth = 0.95;
    drawRoundRect(ctx, -5.4, -16.9, 10.0, 3.3, 1.4);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = goldBright;
    ctx.lineWidth = 0.6;
    drawRoundRect(ctx, -4.7, -16.4, 8.6, 2.3, 1.0);
    ctx.stroke();
    ctx.fillStyle = '#07130E';
    drawRoundRect(ctx, -3.5, -15.9, 6.2, 1.3, 0.6);
    ctx.fill();
    ctx.restore();

    // --- E. SCULPTED EMERALD PIGGY EAR ---
    ctx.save();
    ctx.translate(4.8, -13.6);
    ctx.rotate(0.22 - 0.12 * sleepBlend);
    ctx.fillStyle = bodyMain;
    ctx.strokeStyle = goldMain;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-3.4, 2.6);
    ctx.quadraticCurveTo(-1.0, -5.6, 4.7, -2.2);
    ctx.quadraticCurveTo(4.2, 2.9, -1.2, 3.8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = bodyDark;
    ctx.beginPath();
    ctx.ellipse(1.0, 0.2, 1.9, 1.15, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // --- F. LIVE GLOWING EMERALD BELLY GAUGE ("100% ✓") ---
    ctx.save();
    ctx.translate(10.8, 8.2);
    ctx.scale(0.68, 1.0);
    ctx.fillStyle = '#071B15';
    ctx.strokeStyle = goldMain;
    ctx.lineWidth = 1.45;
    ctx.beginPath();
    ctx.arc(0, 0, 5.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = statusColor;
    ctx.shadowColor = statusColor;
    ctx.shadowBlur = 5.5 * glowScale;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(0, 0, 4.1, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(survivalPct / 100, 0.15, 1));
    ctx.stroke();

    // Crisp status checkmark inside belly gauge
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    if (isCovered) {
      ctx.moveTo(-1.9, 0.2);
      ctx.lineTo(-0.3, 1.8);
      ctx.lineTo(2.2, -1.5);
    } else {
      ctx.moveTo(0, -1.9);
      ctx.lineTo(0, 0.9);
    }
    ctx.stroke();
    ctx.restore();

    // --- G. SCULPTED GOLD SNOUT & GLOWING CYAN DIGITAL EYE ---
    ctx.save();
    var snoutGrad = ctx.createLinearGradient(13.8, -4.8, 19.2, 1.2);
    snoutGrad.addColorStop(0, goldBright);
    snoutGrad.addColorStop(0.55, goldMain);
    snoutGrad.addColorStop(1, goldDark);
    ctx.fillStyle = snoutGrad;
    ctx.strokeStyle = '#5C3B09';
    ctx.lineWidth = 1.0;
    drawRoundRect(ctx, 13.8, -4.8, 5.4, 6.0, 2.4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#331F04';
    ctx.beginPath();
    ctx.ellipse(17.3, -2.5, 0.95, 1.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0A251B';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(13.3, 1.6, 2.6, 0.15 * Math.PI, 0.72 * Math.PI);
    ctx.stroke();
    ctx.restore();

    // Recessed glossy digital cyan-mint eye socket
    var eyeX = 11.4;
    var eyeY = -6.1;
    ctx.save();
    ctx.fillStyle = '#061515';
    ctx.strokeStyle = '#0B241A';
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.ellipse(eyeX, eyeY, 3.7, 4.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(eyeX, eyeY, 3.3, 4.0, 0, 0, Math.PI * 2);
    ctx.clip();

    if (eyeClose < 0.92) {
      var ex = eyeX + lookX * 0.95;
      var ey = eyeY + lookY * 0.9;
      ctx.fillStyle = eyeGlow;
      ctx.shadowColor = eyeGlow;
      ctx.shadowBlur = 6.5 * glowScale;
      ctx.beginPath();
      ctx.ellipse(ex, ey, 2.3, 3.0, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#E8FFFF';
      ctx.beginPath();
      ctx.ellipse(ex, ey, 1.05, 1.45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex - 0.85, ey - 1.25, 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
    if (eyeClose > 0.04) {
      ctx.fillStyle = bodyDark;
      ctx.fillRect(eyeX - 4.2, eyeY - 4.6, 8.4, 9.2 * eyeClose);
      if (eyeClose > 0.72) {
        ctx.strokeStyle = goldBright;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(eyeX, eyeY + 0.5, 2.2, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
      }
    }
    ctx.restore();

    // --- H. BRASS JEWELER'S LOUPE & VOLUMETRIC CYAN SCAN CONE ---
    var loupeActive = (1 - sleepBlend) * (0.28 + 0.56 * scanPulse);
    ctx.save();
    ctx.translate(15.2, -6.3);
    if (loupeActive > 0.06) {
      var beamGrad = ctx.createLinearGradient(0, 0, 12.5, 7.5);
      beamGrad.addColorStop(0, 'rgba(90, 245, 232, ' + (loupeActive * 0.68).toFixed(2) + ')');
      beamGrad.addColorStop(1, 'rgba(90, 245, 232, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(1.5, -1.5);
      ctx.lineTo(14.0, 3.0);
      ctx.lineTo(9.0, 12.0);
      ctx.lineTo(0.5, 2.6);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = goldMain;
    ctx.lineWidth = 1.45;
    ctx.beginPath();
    ctx.moveTo(-4.0, -3.4);
    ctx.lineTo(0, -1.8);
    ctx.stroke();
    // Hinged brass stud
    ctx.fillStyle = goldBright;
    ctx.beginPath();
    ctx.arc(-3.6, -3.2, 1.0, 0, Math.PI * 2);
    ctx.fill();
    // Optical lens frame + glass glint
    ctx.fillStyle = 'rgba(90, 245, 232, 0.34)';
    ctx.strokeStyle = goldBright;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.ellipse(1.0, 0.2, 2.6, 3.7, 0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 0.65;
    ctx.beginPath();
    ctx.arc(0.4, -1.1, 1.2, 3.4, 5.2);
    ctx.stroke();
    ctx.restore();

    // --- I. SECRET CHRISTMAS SANTA HAT (Dec 1 – Dec 31 ONLY) ---
    if (isChristmas) {
      ctx.save();
      ctx.translate(1.0, -15.6);
      ctx.rotate(-0.14);
      ctx.fillStyle = '#C82828';
      ctx.beginPath();
      ctx.moveTo(-7.4, 2.0);
      ctx.quadraticCurveTo(0, -10.8, 10.0, -7.0);
      ctx.quadraticCurveTo(4.0, -1.6, 6.4, 2.0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFFDF7';
      drawRoundRect(ctx, -8.2, 0.3, 15.4, 3.5, 1.75);
      ctx.fill();
      ctx.fillStyle = '#FCE29B';
      ctx.beginPath();
      ctx.arc(10.2, -6.5, 2.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // --- J. NEAR ARTICULATED ARM HOLDING CRISP MINIATURE $1 BANKNOTE ---
    ctx.save();
    drawMiniBanknote(ctx, 22.0, 3.6 + noteLift, 9.8, 5.8, -0.45 - scanPulse * 0.18, scanPulse);
    // Shoulder ball joint + brass collar
    ctx.fillStyle = goldMain;
    ctx.beginPath();
    ctx.arc(4.8, 4.0 + noteLift * 0.2, 2.8, 0, Math.PI * 2);
    ctx.fill();
    // Emerald forearm
    ctx.fillStyle = bodyMain;
    ctx.strokeStyle = '#092218';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(9.8, 4.4 + noteLift * 0.4, 6.2, 3.2, 0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = goldMain;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(13.6, 2.2 + noteLift * 0.5);
    ctx.lineTo(13.6, 6.8 + noteLift * 0.5);
    ctx.stroke();
    // Metallic paw gripping banknote
    ctx.fillStyle = '#1B2B27';
    ctx.beginPath();
    ctx.arc(16.8, 4.7 + noteLift * 0.7, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore(); // end body

    // 3 & 4: Near hind coin-soled leg (right hind) — strictly 2 bottom hind legs + 2 front arms = 4 limbs total!
    drawHindCoinLeg(cx - 3.6, legNearSwing, legNearLift, false);

    ctx.restore(); // end 1.22x scale
  }

  // =========================================================================
  // 2. HIGH-DETAIL TOP-DOWN 3D SPRITE (Strictly 4 Limbs: 2 Hind Legs + 2 Arms)
  //    - 2 rear coin-soled hind legs at -X
  //    - 2 forward articulated arms at +X holding the crisp $1 banknote
  //    - Smooth rounded lateral dome with piggy ears tucked cleanly INSIDE
  //      the dorsal cranial bevel so they never read as middle legs!
  // =========================================================================
  function drawMintyTopDownLocal(ctx, opts) {
    var tick = opts.tick || 0;
    var walkPhase = opts.walkPhase || 0;
    var walkBlend = clamp(opts.walkBlend || 0, 0, 1);
    var sleepBlend = clamp(opts.sleepBlend || 0, 0, 1);
    var dragLift = clamp(opts.dragLift || 0, 0, 1);
    var turnBend = clamp(opts.turnBend || 0, -1, 1);
    var scanPulse = clamp(opts.scanPulse || 0, 0, 1);
    var survivalPct = typeof opts.survivalPct === 'number' ? opts.survivalPct : 100;
    var bodyHi = opts.bodyHi || '#74EBC0';
    var bodyMain = opts.bodyMain || '#2C8C68';
    var bodyDark = opts.bodyDark || '#124231';
    var goldBright = opts.goldBright || '#FCE29B';
    var goldMain = opts.goldMain || '#DDA442';
    var goldDark = opts.goldDark || '#8A5B14';
    var eyeGlow = opts.eyeGlow || '#5AF5E8';
    var isChristmas = Boolean(opts.isChristmas);
    var popScale = (1 + (opts.hopY ? Math.abs(opts.hopY) * 0.024 : 0) + dragLift * 0.075) * 1.22;
    var showShadow = opts.showShadow !== false;

    var waddle = Math.sin(walkPhase) * 0.085 * walkBlend * (1 - sleepBlend);
    var breath = Math.sin(tick * 1.45) * 0.35;
    var glowScale = 1.0 - 0.56 * sleepBlend;

    ctx.save();
    ctx.scale(popScale, popScale);
    ctx.rotate(waddle);

    // Ambient page shadow
    if (showShadow) {
      ctx.save();
      var shOff = 2.0 + dragLift * 4.5;
      var shAlpha = Math.max(0.10, 0.26 - dragLift * 0.08);
      ctx.fillStyle = 'rgba(0, 0, 0, ' + shAlpha.toFixed(2) + ')';
      ctx.beginPath();
      ctx.ellipse(0.5 + dragLift * 1.5, shOff, 18.8 - 1.2 * sleepBlend, 15.6 - 1.2 * sleepBlend, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // --- A. TRAILING 3D COILED GOLD SPRING TAIL (Rear / -X) ---
    ctx.save();
    var tailWag = Math.sin(walkPhase * 2) * 0.22 * walkBlend * (1 - sleepBlend) + Math.sin(tick * 1.2) * 0.06;
    ctx.translate(-15.8, -turnBend * 1.4);
    ctx.rotate(tailWag - turnBend * 0.38 + sleepBlend * 0.45);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = goldDark;
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(1.5, 0);
    ctx.bezierCurveTo(-4.8, 2.3, -7.6, -5.0, -3.2, -6.5);
    ctx.bezierCurveTo(0.8, -7.6, -1.0, -1.2, -7.0, -0.5);
    ctx.bezierCurveTo(-11.0, 0.2, -11.6, -5.4, -8.8, -6.8);
    ctx.stroke();
    ctx.strokeStyle = goldMain;
    ctx.lineWidth = 2.1;
    ctx.stroke();
    ctx.strokeStyle = goldBright;
    ctx.lineWidth = 0.95;
    ctx.stroke();
    ctx.restore();

    // --- B. FOUR LIMBS TOTAL (2 REAR HIND COIN-LEGS + 2 FRONT ARMS) ---
    var airWigA = dragLift * Math.sin(tick * 8.2) * 0.65;
    var airWigB = dragLift * Math.sin(tick * 8.2 + Math.PI) * 0.65;
    var diagA = Math.sin(walkPhase) * walkBlend * (1 - sleepBlend) + airWigA;
    var diagB = Math.sin(walkPhase + Math.PI) * walkBlend * (1 - sleepBlend) + airWigB;
    var liftA = Math.max(0, Math.cos(walkPhase)) * walkBlend * (1 - sleepBlend) + dragLift * 0.7;
    var liftB = Math.max(0, Math.cos(walkPhase + Math.PI)) * walkBlend * (1 - sleepBlend) + dragLift * 0.7;
    var tuck = 1.0 - 0.45 * sleepBlend;

    function drawTopHindCoinLeg(sideSign, swing, lift) {
      ctx.save();
      var fx = -11.5 + swing * 3.8;
      var fy = sideSign * (13.4 * tuck + lift * 1.1);
      var sh = 1.2 + lift * 2.4 + dragLift * 2.0;

      // Ground shadow
      ctx.fillStyle = 'rgba(0, 0, 0, ' + (0.24 - lift * 0.06).toFixed(2) + ')';
      ctx.beginPath();
      ctx.ellipse(fx + sh * 0.7, fy + sh * 0.7, 4.4, 3.0, sideSign * 0.28, 0, Math.PI * 2);
      ctx.fill();

      // Sculpted emerald hind leg
      ctx.fillStyle = bodyMain;
      ctx.strokeStyle = '#092218';
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.ellipse(fx, fy, 4.5, 3.0, sideSign * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Milled gold $1 coin heel pad peeking at rear
      ctx.fillStyle = goldMain;
      ctx.strokeStyle = goldDark;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.ellipse(fx - 2.6, fy + sideSign * 1.2, 2.5, 2.1, sideSign * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = goldBright;
      ctx.lineWidth = 0.65;
      ctx.beginPath();
      ctx.moveTo(fx - 2.6, fy + sideSign * 0.2);
      ctx.lineTo(fx - 2.6, fy + sideSign * 2.2);
      ctx.stroke();
      ctx.restore();
    }

    // Limbs 1 & 2: Two rear coin-soled hind legs ONLY
    drawTopHindCoinLeg(-1, diagB, liftB);
    drawTopHindCoinLeg(1, diagA, liftA);

    // Limbs 3 & 4: Two forward articulated arms holding miniature $1 Federal Reserve bill
    ctx.save();
    ctx.rotate(turnBend * 0.16);
    var armReach = 18.2 * (1 - 0.18 * sleepBlend) + scanPulse * 1.6;
    for (var aSide = -1; aSide <= 1; aSide += 2) {
      var aSw = (aSide === -1 ? diagA : diagB) * 1.45;
      ctx.fillStyle = bodyMain;
      ctx.strokeStyle = '#092218';
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.ellipse(13.6 + aSw, aSide * (9.8 * tuck), 5.8, 3.0, aSide * -0.40, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Gold wrist cuff
      ctx.strokeStyle = goldMain;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.moveTo(15.6 + aSw, aSide * (7.3 * tuck));
      ctx.lineTo(17.6 + aSw, aSide * (10.7 * tuck));
      ctx.stroke();
      // Metallic paw gripping note
      ctx.fillStyle = '#1B2B27';
      ctx.beginPath();
      ctx.arc(18.0 + aSw, aSide * (8.2 * tuck), 1.65, 0, Math.PI * 2);
      ctx.fill();
    }

    // Forward miniature $1 Federal Reserve banknote held across paws (exact TOP VIEW!)
    drawMiniBanknote(ctx, armReach + 1.4, 0, 5.8, 15.8, 0, scanPulse);

    // Peeking gold snout + glowing cyan eyes + brass loupe scan beam
    ctx.fillStyle = goldMain;
    ctx.strokeStyle = goldDark;
    ctx.lineWidth = 0.95;
    drawRoundRect(ctx, 13.8, -3.3, 4.4, 6.6, 2.1);
    ctx.fill();
    ctx.stroke();

    if (sleepBlend < 0.7) {
      ctx.fillStyle = eyeGlow;
      ctx.shadowColor = eyeGlow;
      ctx.shadowBlur = 5.5 * glowScale;
      ctx.beginPath();
      ctx.ellipse(15.0, -5.5, 1.35, 2.15, 0.25, 0, Math.PI * 2);
      ctx.ellipse(15.0, 5.5, 1.35, 2.15, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Brass loupe turret peeking on right-front side (+Y)
    ctx.fillStyle = 'rgba(90, 245, 232, 0.35)';
    ctx.strokeStyle = goldBright;
    ctx.lineWidth = 1.45;
    ctx.beginPath();
    ctx.ellipse(15.6, 7.6, 2.6, 1.65, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (scanPulse > 0.08 && sleepBlend < 0.6) {
      var topBeam = ctx.createLinearGradient(16, 7, 22, 0);
      topBeam.addColorStop(0, 'rgba(90, 245, 232, ' + (scanPulse * 0.62).toFixed(2) + ')');
      topBeam.addColorStop(1, 'rgba(90, 245, 232, 0)');
      ctx.fillStyle = topBeam;
      ctx.beginPath();
      ctx.moveTo(16.5, 6.5);
      ctx.lineTo(23.0, -5.2);
      ctx.lineTo(23.0, 8.2);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // --- C. OVAL SATIN EMERALD BANKNOTE DOME (TOP VIEW) ---
    ctx.save();
    ctx.rotate(turnBend * 0.05);

    var sheenShift = clamp(turnBend * 2.5, -2.5, 2.5);
    var domeGrad = ctx.createRadialGradient(2.2, -3.2 + sheenShift, 2.6, 0, 0, 19.5);
    domeGrad.addColorStop(0, bodyHi);
    domeGrad.addColorStop(0.42, bodyMain);
    domeGrad.addColorStop(0.84, bodyDark);
    domeGrad.addColorStop(1, '#0A251B');

    ctx.fillStyle = domeGrad;
    ctx.strokeStyle = '#082017';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 16.8 + breath * 0.4, 14.2 + breath * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Engraved Federal Reserve gold perimeter filigree, guilloche hatching & twin Treasury rosettes
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, 15.9, 13.4, 0, 0, Math.PI * 2);
    ctx.clip();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.065)';
    ctx.lineWidth = 0.55;
    for (var gd = -14; gd <= 14; gd += 2.8) {
      ctx.beginPath();
      ctx.moveTo(-12, gd - 4);
      ctx.lineTo(12, gd + 4);
      ctx.stroke();
    }

    // Gold transverse shoulder & hip bands
    ctx.strokeStyle = goldMain;
    ctx.lineWidth = 1.55;
    ctx.beginPath();
    ctx.moveTo(-8.6, -14.5); ctx.quadraticCurveTo(-11.4, 0, -8.6, 14.5);
    ctx.moveTo(8.6, -14.5);  ctx.quadraticCurveTo(11.4, 0, 8.6, 14.5);
    ctx.stroke();

    // Subtle engraved inner banknote border frame
    ctx.strokeStyle = goldBright;
    ctx.globalAlpha = 0.72;
    ctx.lineWidth = 0.85;
    drawRoundRect(ctx, -9.4, -10.8, 18.8, 21.6, 4.6);
    ctx.stroke();
    ctx.globalAlpha = 1.0;

    // Symmetrical left & right Treasury rosette medallions on dorsal dome
    drawTreasuryRosette(ctx, 0, -8.0, 2.7, goldMain, goldBright, bodyDark);
    drawTreasuryRosette(ctx, 0, 8.0, 2.7, goldMain, goldBright, bodyDark);
    ctx.restore();

    // --- D. PROMINENT CENTRAL BRASS COIN SLOT DOWN DORSAL SPINE ---
    ctx.save();
    ctx.fillStyle = goldMain;
    ctx.strokeStyle = goldDark;
    ctx.lineWidth = 1.0;
    drawRoundRect(ctx, -6.6, -2.6, 13.2, 5.2, 2.3);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = goldBright;
    ctx.lineWidth = 0.7;
    drawRoundRect(ctx, -5.8, -1.9, 11.6, 3.8, 1.6);
    ctx.stroke();

    ctx.fillStyle = '#07130E';
    drawRoundRect(ctx, -4.8, -1.1, 9.6, 2.2, 0.9);
    ctx.fill();

    if (scanPulse > 0.1) {
      ctx.fillStyle = survivalPct > 50 ? 'rgba(52, 211, 153, ' + (scanPulse * 0.85).toFixed(2) + ')' : 'rgba(245, 158, 11, 0.85)';
      drawRoundRect(ctx, -3.6, -0.55, 7.2, 1.1, 0.5);
      ctx.fill();
    }
    ctx.restore();

    // --- E. FOLDED PIGGY EARS ON UPPER HEAD DOME (Neatly Inside Lateral Silhouette!) ---
    for (var earSide = -1; earSide <= 1; earSide += 2) {
      ctx.save();
      ctx.translate(7.4, earSide * 6.4);
      ctx.rotate(earSide * (0.28 - 0.1 * sleepBlend) + turnBend * 0.12);
      ctx.fillStyle = bodyMain;
      ctx.strokeStyle = goldMain;
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(-2.6, -earSide * 1.4);
      ctx.quadraticCurveTo(0.8, earSide * 3.0, 3.4, -earSide * 0.6);
      ctx.quadraticCurveTo(0.6, -earSide * 2.4, -2.6, -earSide * 1.4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = bodyDark;
      ctx.beginPath();
      ctx.ellipse(0.4, 0, 1.5, 0.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // --- F. TOP-DOWN SANTA HAT (Dec 1 – Dec 31 ONLY) ---
    if (isChristmas) {
      ctx.save();
      ctx.translate(5.0, 0);
      ctx.fillStyle = '#FFFDF7';
      ctx.beginPath();
      ctx.ellipse(0, 0, 5.2, 6.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#C82828';
      ctx.beginPath();
      ctx.ellipse(-1.2, 0, 4.3, 4.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-2.0, -3.5);
      ctx.quadraticCurveTo(-9.0, -4.5, -11.2, 1.6);
      ctx.quadraticCurveTo(-6.0, 4.5, -2.0, 3.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FCE29B';
      ctx.beginPath();
      ctx.arc(-11.4, 1.9, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore(); // end dome
    ctx.restore(); // end popScale
  }

  // Upright screen-space floating Zzz sleep indicators
  function drawSleepZzz(ctx, cx, cy, tick, sleepBlend, accent) {
    if (sleepBlend < 0.6) return;
    var fade = clamp((sleepBlend - 0.6) / 0.4, 0, 1);
    var z1 = (tick * 0.46) % 1;
    var z2 = ((tick * 0.46) + 0.5) % 1;
    ctx.save();
    ctx.fillStyle = accent;
    ctx.font = '800 8.5px monospace';
    ctx.globalAlpha = Math.sin(z1 * Math.PI) * fade;
    ctx.fillText('z', cx + 10 + z1 * 5, cy - 15 - z1 * 10);
    ctx.font = '800 10.5px monospace';
    ctx.globalAlpha = Math.sin(z2 * Math.PI) * 0.88 * fade;
    ctx.fillText('Z', cx + 15 + z2 * 6, cy - 19 - z2 * 11);
    ctx.restore();
  }

  // =========================================================================
  // 3. SEAMLESS FREE-ROAMING AUTONOMOUS MINTY CONTROLLER
  // =========================================================================
  var MintyMascot = {
    mode: 'roaming',     // 'roaming' | 'docked' | 'off'
    roamArea: 'all',     // 'all' (Edges & Page) | 'edges' (Screen Edges Only)
    initialized: false,
    overlayEl: null,
    actorEl: null,
    canvasEl: null,
    ctx: null,
    bubbleEl: null,
    bubbleTimer: null,
    animFrame: null,
    dockAnimFrame: null,
    dockTick: 0,
    dockScanPulse: 0,
    dockHopPhase: 0,
    lastTs: 0,
    isHidden: false,
    isModalDodging: false,
    isChristmas: false,
    activeTheme: 'theme-obsidian-oled',
    survival: { pct: 100, isCovered: true },

    // Continuous Surface & Motion State
    surface: 'edge',
    surfaceBlend: 0,
    sleepBlend: 0,
    walkBlend: 0,
    dragLift: 0,
    state: 'perch',
    edge: 'bottom',
    dir: -1,
    visualDir: -1,
    edgeAngle: 0,
    heading: Math.PI,
    turnBend: 0,
    x: 260,
    y: 620,
    currentSpeed: 0,
    edgeCruiseSpeed: 34,
    pageCruiseSpeed: 32,
    targetX: 200,
    targetY: 360,
    exitingToEdge: null,
    pageTripsCount: 0,
    stateTimer: 2.2,
    idleSeconds: 0,
    walkPhase: 0,
    tick: 0,
    scanPulse: 0,
    blink: 0,
    nextBlink: 0,
    hopPhase: 0,
    lookX: 0,
    lookY: 0,
    targetLookX: 0,
    targetLookY: 0,
    tipIndex: 0,
    wanderSeed: 0,

    corner: null,
    yawTurn: null,
    climb: null,
    settle: null,

    drag: {
      active: false,
      moved: false,
      pointerId: null,
      startX: 0,
      startY: 0,
      origX: 0,
      origY: 0,
      targetX: 0,
      targetY: 0
    },

    init: function() {
      if (this.initialized || typeof document === 'undefined') return;
      this.initialized = true;

      try {
        var saved = localStorage.getItem(STORAGE_MODE_KEY);
        if (saved === 'roaming' || saved === 'docked' || saved === 'off') {
          this.mode = saved;
        }
        var savedArea = localStorage.getItem(STORAGE_ROAM_AREA_KEY);
        if (savedArea === 'all' || savedArea === 'edges') {
          this.roamArea = savedArea;
        }
      } catch (e) {}

      this.buildDom();
      this.bindEvents();
      this.snapToInitialPerch();
      this.applyModeVisibility();
      this.nextBlink = Date.now() + 2600;
      this.startLoop();
      if (this.mode === 'docked') this.startDockedLoop();
    },

    buildDom: function() {
      var existing = document.getElementById('minty-roamer-layer');
      if (existing) existing.remove();

      var layer = document.createElement('div');
      layer.id = 'minty-roamer-layer';
      layer.setAttribute('aria-hidden', 'false');

      var actor = document.createElement('div');
      actor.id = 'minty-roamer-actor';
      actor.setAttribute('role', 'button');
      actor.setAttribute('tabindex', '0');
      actor.setAttribute('aria-label', 'Minty Currency Salvage Mascot — Tap for status or drag onto page or screen rim');
      actor.title = 'Tap Minty for statutory status, or drag onto the page or any screen rim';

      var canvas = document.createElement('canvas');
      canvas.id = 'canvas-minty-roamer';
      var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      canvas.width = Math.round(CANVAS_SIZE * dpr);
      canvas.height = Math.round(CANVAS_SIZE * dpr);
      canvas.style.width = CANVAS_SIZE + 'px';
      canvas.style.height = CANVAS_SIZE + 'px';
      actor.appendChild(canvas);

      var bubble = document.createElement('div');
      bubble.id = 'minty-speech-bubble';
      bubble.setAttribute('role', 'status');
      bubble.setAttribute('aria-live', 'polite');

      layer.appendChild(actor);
      layer.appendChild(bubble);
      document.body.appendChild(layer);

      this.overlayEl = layer;
      this.actorEl = actor;
      this.canvasEl = canvas;
      this.ctx = canvas.getContext('2d');
      this.bubbleEl = bubble;
    },

    getSafeBounds: function() {
      var vw = window.innerWidth || 412;
      var vh = window.innerHeight || 720;
      var header = document.querySelector('.top-bar');
      var nav = document.querySelector('.bottom-nav');
      var topRim = header ? Math.max(48, Math.round(header.getBoundingClientRect().bottom)) : 56;
      var bottomRim = nav ? Math.min(vh - 48, Math.round(nav.getBoundingClientRect().top)) : (vh - 60);
      var cornerMargin = EDGE_INSET + CORNER_RADIUS;
      return {
        vw: vw,
        vh: vh,
        topRim: topRim,
        bottomRim: bottomRim,
        edgeBottomY: bottomRim - EDGE_INSET,
        edgeTopY: topRim + EDGE_INSET,
        edgeLeftX: EDGE_INSET,
        edgeRightX: vw - EDGE_INSET,
        cornerMinX: cornerMargin,
        cornerMaxX: Math.max(cornerMargin + 8, vw - cornerMargin),
        cornerMinY: topRim + cornerMargin,
        cornerMaxY: Math.max(topRim + cornerMargin + 8, bottomRim - cornerMargin),
        pageMinX: 48,
        pageMaxX: Math.max(56, vw - 48),
        pageMinY: topRim + 48,
        pageMaxY: Math.max(topRim + 58, bottomRim - 48)
      };
    },

    // Keep-out rectangles: live camera viewfinder on Scanner + interactive currency orb on Home
    getKeepOutRects: function() {
      var rects = [];
      var homeTab = document.getElementById('tab-home');
      if (homeTab && homeTab.classList.contains('active')) {
        var orb = document.getElementById('tactile-tray-dish');
        if (orb) {
          var or = orb.getBoundingClientRect();
          if (or.width > 40 && or.height > 40 && or.bottom > 0 && or.top < window.innerHeight) {
            rects.push({ left: or.left - 20, right: or.right + 20, top: or.top - 20, bottom: or.bottom + 20 });
          }
        }
      }
      var scannerTab = document.getElementById('tab-scanner');
      if (scannerTab && scannerTab.classList.contains('active')) {
        var vf = scannerTab.querySelector('.viewfinder-stage, .camera-viewfinder-wrap, #scanner-canvas');
        if (vf) {
          var vr = vf.getBoundingClientRect();
          if (vr.width > 40 && vr.height > 40) {
            rects.push({ left: vr.left - 24, right: vr.right + 24, top: vr.top - 24, bottom: vr.bottom + 24 });
          }
        }
      }
      return rects;
    },

    isPointInKeepOut: function(px, py) {
      var rects = this.getKeepOutRects();
      for (var i = 0; i < rects.length; i++) {
        var r = rects[i];
        if (px >= r.left && px <= r.right && py >= r.top && py <= r.bottom) return true;
      }
      return false;
    },

    getAvoidanceForce: function(px, py) {
      var rects = this.getKeepOutRects();
      var fx = 0, fy = 0, pad = 34;
      for (var i = 0; i < rects.length; i++) {
        var r = rects[i];
        var cx = clamp(px, r.left, r.right);
        var cy = clamp(py, r.top, r.bottom);
        var dx = px - cx;
        var dy = py - cy;
        var dist = Math.hypot(dx, dy);
        if (dist < pad) {
          if (dist < 0.5) {
            var dLeft = px - r.left, dRight = r.right - px, dTop = py - r.top, dBot = r.bottom - py;
            var minF = Math.min(dLeft, dRight, dTop, dBot);
            if (minF === dBot) fy += 2.2;
            else if (minF === dTop) fy -= 2.2;
            else if (minF === dLeft) fx -= 2.2;
            else fx += 2.2;
          } else {
            var strength = Math.pow((pad - dist) / pad, 1.5) * 2.1;
            fx += (dx / dist) * strength;
            fy += (dy / dist) * strength;
          }
        }
      }
      return { x: fx, y: fy };
    },

    pickSafePageWaypoint: function() {
      var b = this.getSafeBounds();
      for (var attempt = 0; attempt < 22; attempt++) {
        var candX = b.pageMinX + Math.random() * Math.max(12, b.pageMaxX - b.pageMinX);
        var candY = b.pageMinY + Math.random() * Math.max(12, b.pageMaxY - b.pageMinY);
        if (Math.hypot(candX - this.x, candY - this.y) > 72 && !this.isPointInKeepOut(candX, candY)) {
          return { x: candX, y: candY };
        }
      }
      return {
        x: b.pageMinX + Math.random() * Math.max(12, b.pageMaxX - b.pageMinX),
        y: Math.min(b.pageMaxY, Math.max(b.pageMinY, b.bottomRim - 78))
      };
    },

    startCornerTurn: function(nextEdge) {
      var b = this.getSafeBounds();
      var pair = this.edge + '_' + nextEdge;
      var pivotX = b.cornerMaxX, pivotY = b.cornerMaxY;
      if (pair === 'bottom_right' || pair === 'right_bottom') { pivotX = b.cornerMaxX; pivotY = b.cornerMaxY; }
      else if (pair === 'right_top' || pair === 'top_right') { pivotX = b.cornerMaxX; pivotY = b.cornerMinY; }
      else if (pair === 'top_left' || pair === 'left_top') { pivotX = b.cornerMinX; pivotY = b.cornerMinY; }
      else { pivotX = b.cornerMinX; pivotY = b.cornerMaxY; }

      var startAngle = getEdgeAngle(this.edge);
      var delta = -this.dir * (Math.PI / 2);
      this.corner = {
        nextEdge: nextEdge,
        pivotX: pivotX,
        pivotY: pivotY,
        startAngle: startAngle,
        endAngle: startAngle + delta,
        delta: delta,
        traveled: 0,
        arcLen: CORNER_RADIUS * (Math.PI / 2)
      };
      this.state = 'corner_turn';
    },

    startEdgeReverse: function() {
      this.yawTurn = { fromDir: this.dir, toDir: -this.dir, t: 0, duration: 0.36 };
      this.state = 'yaw_turn';
    },

    startClimbOntoPage: function(destX, destY) {
      if (this.roamArea === 'edges') {
        this.state = 'patrol';
        this.stateTimer = 3.6 + Math.random() * 3.5;
        return;
      }
      var b = this.getSafeBounds();
      var wp = (typeof destX === 'number' && typeof destY === 'number')
        ? { x: clamp(destX, b.pageMinX, b.pageMaxX), y: clamp(destY, b.pageMinY, b.pageMaxY) }
        : this.pickSafePageWaypoint();

      var ea = this.edgeAngle;
      var inX = Math.sin(ea), inY = -Math.cos(ea);
      var curHeading = getEdgeHeading(this.edge, this.dir);
      this.heading = curHeading;

      var climbEndX = clamp(this.x + inX * 26 + Math.cos(curHeading) * 14, b.pageMinX - 8, b.pageMaxX + 8);
      var climbEndY = clamp(this.y + inY * 26 + Math.sin(curHeading) * 14, b.pageMinY - 8, b.pageMaxY + 8);
      if (this.isPointInKeepOut(climbEndX, climbEndY)) {
        this.state = 'patrol';
        this.stateTimer = 2.4 + Math.random() * 2.0;
        return;
      }

      this.targetX = wp.x;
      this.targetY = wp.y;
      this.exitingToEdge = null;
      this.pageTripsCount = 1;
      this.wanderSeed = Math.random() * Math.PI * 2;
      this.climb = {
        to: 'page',
        t: 0,
        duration: 0.56,
        startX: this.x,
        startY: this.y,
        endX: climbEndX,
        endY: climbEndY,
        startBlend: this.surfaceBlend,
        endBlend: 1,
        targetHeading: Math.atan2(wp.y - climbEndY, wp.x - climbEndX)
      };
      this.state = 'climb_onto_page';
    },

    beginExitToEdge: function(preferredEdge) {
      var b = this.getSafeBounds();
      var choices = [
        { edge: 'bottom', x: clamp(this.x, b.cornerMinX, b.cornerMaxX), y: b.edgeBottomY - 20, d: Math.abs(b.edgeBottomY - this.y) },
        { edge: 'left',   x: b.edgeLeftX + 20, y: clamp(this.y, b.cornerMinY, b.cornerMaxY), d: Math.abs(this.x - b.edgeLeftX) },
        { edge: 'right',  x: b.edgeRightX - 20, y: clamp(this.y, b.cornerMinY, b.cornerMaxY), d: Math.abs(b.edgeRightX - this.x) }
      ];
      var chosen = choices[0];
      if (preferredEdge) {
        for (var i = 0; i < choices.length; i++) {
          if (choices[i].edge === preferredEdge) { chosen = choices[i]; break; }
        }
      } else {
        choices.sort(function(a, c) { return a.d - c.d; });
        chosen = Math.random() < 0.72 ? choices[0] : choices[Math.floor(Math.random() * choices.length)];
      }
      this.exitingToEdge = chosen.edge;
      this.targetX = chosen.x;
      this.targetY = chosen.y;
      this.state = 'page_crawl';
      this.stateTimer = 9.0;
    },

    startClimbOntoEdge: function(edgeName) {
      var b = this.getSafeBounds();
      var targetEdge = edgeName || 'bottom';
      var endX = this.x, endY = this.y;
      if (targetEdge === 'bottom') { endX = clamp(this.x, b.cornerMinX, b.cornerMaxX); endY = b.edgeBottomY; }
      else if (targetEdge === 'top') { endX = clamp(this.x, b.cornerMinX, b.cornerMaxX); endY = b.edgeTopY; }
      else if (targetEdge === 'left') { endX = b.edgeLeftX; endY = clamp(this.y, b.cornerMinY, b.cornerMaxY); }
      else { targetEdge = 'right'; endX = b.edgeRightX; endY = clamp(this.y, b.cornerMinY, b.cornerMaxY); }

      var hPos = getEdgeHeading(targetEdge, 1);
      var hNeg = getEdgeHeading(targetEdge, -1);
      var chosenDir = Math.abs(normalizeAngle(hPos - this.heading)) <= Math.abs(normalizeAngle(hNeg - this.heading)) ? 1 : -1;
      var targetHeading = (chosenDir === 1) ? hPos : hNeg;

      this.dir = chosenDir;
      this.visualDir = chosenDir;
      this.exitingToEdge = null;
      this.climb = {
        to: 'edge',
        t: 0,
        duration: 0.56,
        startX: this.x,
        startY: this.y,
        endX: endX,
        endY: endY,
        targetEdge: targetEdge,
        targetDir: chosenDir,
        targetHeading: targetHeading,
        startBlend: this.surfaceBlend,
        endBlend: 0
      };
      this.state = 'climb_onto_edge';
    },

    snapToEdgeImmediate: function(edgeName) {
      var b = this.getSafeBounds();
      this.surface = 'edge';
      this.surfaceBlend = 0;
      this.exitingToEdge = null;
      this.edge = edgeName || 'bottom';
      this.edgeAngle = getEdgeAngle(this.edge);
      if (this.edge === 'bottom') { this.y = b.edgeBottomY; this.x = clamp(this.x, b.cornerMinX, b.cornerMaxX); this.dir = this.x > b.vw / 2 ? -1 : 1; }
      else if (this.edge === 'top') { this.y = b.edgeTopY; this.x = clamp(this.x, b.cornerMinX, b.cornerMaxX); this.dir = this.x > b.vw / 2 ? 1 : -1; }
      else if (this.edge === 'left') { this.x = b.edgeLeftX; this.y = clamp(this.y, b.cornerMinY, b.cornerMaxY); this.dir = this.y > (b.topRim + b.bottomRim) / 2 ? -1 : 1; }
      else { this.edge = 'right'; this.x = b.edgeRightX; this.y = clamp(this.y, b.cornerMinY, b.cornerMaxY); this.dir = this.y > (b.topRim + b.bottomRim) / 2 ? 1 : -1; }
      this.visualDir = this.dir;
      this.heading = getEdgeHeading(this.edge, this.dir);
      this.currentSpeed = 0;
      this.state = 'perch';
      this.stateTimer = 2.0 + Math.random() * 2.2;
      this.positionActorDom();
    },

    snapToInitialPerch: function() {
      var b = this.getSafeBounds();
      this.surface = 'edge';
      this.surfaceBlend = 0;
      this.edge = 'bottom';
      this.edgeAngle = 0;
      this.x = Math.max(b.cornerMinX, b.vw - 74);
      this.y = b.edgeBottomY;
      this.dir = -1;
      this.visualDir = -1;
      this.heading = Math.PI;
      this.currentSpeed = 0;
      this.state = 'perch';
      this.stateTimer = 2.2;
      this.positionActorDom();
    },

    getThemePalette: function() {
      if (this.isChristmas) {
        return {
          bodyHi: '#6CE3BA', bodyMain: '#1E7A5C', bodyDark: '#0B3325',
          goldBright: '#FEF0B8', goldMain: '#E6B84F', goldDark: '#8B5D10',
          eyeGlow: '#6EE7B7'
        };
      }
      if (this.activeTheme === 'theme-royal-gold') {
        return {
          bodyHi: '#85EBC7', bodyMain: '#298566', bodyDark: '#103B2E',
          goldBright: '#FEF08A', goldMain: '#F5B942', goldDark: '#925F11',
          eyeGlow: '#67E8F9'
        };
      }
      if (this.activeTheme === 'theme-cyber-mint') {
        return {
          bodyHi: '#7BF4DF', bodyMain: '#1B8B7C', bodyDark: '#0A3936',
          goldBright: '#FDE68A', goldMain: '#D8A348', goldDark: '#7C5312',
          eyeGlow: '#22D3EE'
        };
      }
      return {
        bodyHi: '#74EBC0', bodyMain: '#2C8C68', bodyDark: '#124231',
        goldBright: '#FCE29B', goldMain: '#DDA442', goldDark: '#8A5B14',
        eyeGlow: '#5AF5E8'
      };
    },

    bindEvents: function() {
      var self = this;
      var actor = this.actorEl;
      if (!actor) return;

      actor.addEventListener('pointerdown', function(e) {
        if (self.mode !== 'roaming') return;
        e.stopPropagation();
        self.idleSeconds = 0;
        self.drag.active = true;
        self.drag.moved = false;
        self.drag.pointerId = e.pointerId;
        self.drag.startX = e.clientX;
        self.drag.startY = e.clientY;
        self.drag.origX = self.x;
        self.drag.origY = self.y;
        self.drag.targetX = self.x;
        self.drag.targetY = self.y;
        try { actor.setPointerCapture(e.pointerId); } catch (err) {}
      });

      actor.addEventListener('pointermove', function(e) {
        if (!self.drag.active || e.pointerId !== self.drag.pointerId) return;
        var dx = e.clientX - self.drag.startX;
        var dy = e.clientY - self.drag.startY;
        if (!self.drag.moved && (Math.abs(dx) > 7 || Math.abs(dy) > 7)) {
          self.drag.moved = true;
          self.state = 'drag';
          self.corner = null;
          self.yawTurn = null;
          self.climb = null;
          self.settle = null;
          self.hideBubble();
        }
        if (self.drag.moved) {
          var b = self.getSafeBounds();
          self.drag.targetX = clamp(self.drag.origX + dx, EDGE_INSET, b.vw - EDGE_INSET);
          self.drag.targetY = clamp(self.drag.origY + dy, b.edgeTopY, b.edgeBottomY);
        }
      });

      function endPointer(e) {
        if (!self.drag.active) return;
        var wasMoved = self.drag.moved;
        self.drag.active = false;
        self.drag.moved = false;
        try { actor.releasePointerCapture(e.pointerId); } catch (err) {}
        if (wasMoved) {
          self.dropAtCurrentPosition();
          if (window.audio && typeof window.audio.tap === 'function') window.audio.tap();
        } else {
          self.onTap();
        }
      }

      actor.addEventListener('pointerup', endPointer);
      actor.addEventListener('pointercancel', endPointer);
      actor.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          self.onTap();
        }
      });

      window.addEventListener('pointermove', function(e) {
        if (self.mode !== 'roaming' || self.isHidden) return;
        var dx = e.clientX - self.x;
        var dy = e.clientY - self.y;
        var cosH = Math.cos(-self.heading);
        var sinH = Math.sin(-self.heading);
        self.targetLookX = clamp((dx * cosH - dy * sinH) / 200, -1, 1);
        self.targetLookY = clamp((dx * sinH + dy * cosH) / 200, -1, 1);
      }, { passive: true });

      window.addEventListener('pointerdown', function() {
        self.idleSeconds = 0;
        if (self.state === 'sleep') {
          self.state = (self.surface === 'page') ? 'page_perch' : 'perch';
          self.stateTimer = 2.0;
        }
      }, { passive: true });

      window.addEventListener('resize', function() {
        self.clampToBounds();
        self.positionActorDom();
      }, { passive: true });

      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', function() {
          self.checkAutoDodge();
        }, { passive: true });
      }

      document.addEventListener('visibilitychange', function() {
        self.isHidden = Boolean(document.hidden);
        if (!self.isHidden && self.mode === 'roaming' && !self.animFrame) {
          self.lastTs = performance.now();
          self.startLoop();
        }
      });
    },

    dropAtCurrentPosition: function() {
      var b = this.getSafeBounds();
      var dBottom = Math.abs(this.y - b.edgeBottomY);
      var dTop = Math.abs(this.y - b.edgeTopY);
      var dLeft = Math.abs(this.x - b.edgeLeftX);
      var dRight = Math.abs(this.x - b.edgeRightX);
      var minD = Math.min(dBottom, dTop, dLeft, dRight);

      var snapToEdge = (this.roamArea === 'edges') || minD <= 42 || this.isPointInKeepOut(this.x, this.y);
      if (snapToEdge) {
        var targetEdge = (minD === dBottom) ? 'bottom' : (minD === dLeft ? 'left' : (minD === dRight ? 'right' : 'top'));
        var endX = this.x, endY = this.y;
        if (targetEdge === 'bottom') { endX = clamp(this.x, b.cornerMinX, b.cornerMaxX); endY = b.edgeBottomY; }
        else if (targetEdge === 'top') { endX = clamp(this.x, b.cornerMinX, b.cornerMaxX); endY = b.edgeTopY; }
        else if (targetEdge === 'left') { endX = b.edgeLeftX; endY = clamp(this.y, b.cornerMinY, b.cornerMaxY); }
        else { endX = b.edgeRightX; endY = clamp(this.y, b.cornerMinY, b.cornerMaxY); }

        var hPos = getEdgeHeading(targetEdge, 1);
        var hNeg = getEdgeHeading(targetEdge, -1);
        var chosenDir = Math.abs(normalizeAngle(hPos - this.heading)) <= Math.abs(normalizeAngle(hNeg - this.heading)) ? 1 : -1;
        this.dir = chosenDir;
        this.visualDir = chosenDir;
        this.settle = {
          to: 'edge', t: 0, duration: 0.30,
          startX: this.x, startY: this.y, endX: endX, endY: endY,
          startBlend: this.surfaceBlend, endBlend: 0,
          startHeading: this.heading, endHeading: getEdgeHeading(targetEdge, chosenDir),
          startEdgeAngle: this.edgeAngle, endEdgeAngle: getEdgeAngle(targetEdge),
          targetEdge: targetEdge, targetDir: chosenDir
        };
        this.state = 'settle_edge';
      } else {
        this.settle = {
          to: 'page', t: 0, duration: 0.26,
          startX: this.x, startY: this.y,
          endX: clamp(this.x, b.pageMinX, b.pageMaxX),
          endY: clamp(this.y, b.pageMinY, b.pageMaxY),
          startBlend: this.surfaceBlend, endBlend: 1,
          startHeading: this.heading, endHeading: this.heading
        };
        this.state = 'settle_page';
      }
    },

    clampToBounds: function() {
      var b = this.getSafeBounds();
      if (this.surface === 'page' || this.surfaceBlend > 0.5) {
        this.x = clamp(this.x, b.pageMinX, b.pageMaxX);
        this.y = clamp(this.y, b.pageMinY, b.pageMaxY);
        if (this.isPointInKeepOut(this.x, this.y)) {
          var wp = this.pickSafePageWaypoint();
          this.targetX = wp.x;
          this.targetY = wp.y;
          this.state = 'page_crawl';
          this.stateTimer = 6.0;
        }
        return;
      }
      if (this.edge === 'bottom') { this.y = b.edgeBottomY; this.x = clamp(this.x, b.cornerMinX, b.cornerMaxX); }
      else if (this.edge === 'top') { this.y = b.edgeTopY; this.x = clamp(this.x, b.cornerMinX, b.cornerMaxX); }
      else if (this.edge === 'left') { this.x = b.edgeLeftX; this.y = clamp(this.y, b.cornerMinY, b.cornerMaxY); }
      else { this.x = b.edgeRightX; this.y = clamp(this.y, b.cornerMinY, b.cornerMaxY); }
    },

    checkAutoDodge: function() {
      if (!this.overlayEl) return;
      var drawer = document.getElementById('app-drawer');
      var modalOpen = Boolean(drawer && drawer.classList.contains('active'));
      if (!modalOpen) {
        var overlays = document.querySelectorAll('.modal-overlay');
        for (var i = 0; i < overlays.length; i++) {
          if (overlays[i].classList.contains('active') || overlays[i].style.display === 'flex') {
            modalOpen = true;
            break;
          }
        }
      }
      var keyboardOpen = window.visualViewport && (window.innerHeight - window.visualViewport.height > 150);
      var shouldDodge = Boolean(modalOpen || keyboardOpen);
      if (shouldDodge !== this.isModalDodging) {
        this.isModalDodging = shouldDodge;
        this.overlayEl.classList.toggle('minty-dodged', shouldDodge);
        if (shouldDodge) this.hideBubble();
      }

      if (!shouldDodge && this.surface === 'page' && this.state !== 'drag' && this.isPointInKeepOut(this.x, this.y)) {
        var wp = this.pickSafePageWaypoint();
        this.targetX = wp.x;
        this.targetY = wp.y;
        this.state = 'page_crawl';
        this.stateTimer = 6.0;
      }
    },

    onTap: function() {
      this.idleSeconds = 0;
      this.corner = null;
      this.yawTurn = null;
      this.state = 'celebrate';
      this.stateTimer = 1.65;
      this.scanPulse = 1.0;
      this.hopPhase = 1.0;

      if (window.audio && typeof window.audio.successChime === 'function') {
        window.audio.successChime();
      }
      if (window.AndroidBridge && typeof window.AndroidBridge.vibrate === 'function') {
        try { window.AndroidBridge.vibrate(22); } catch (e) {}
      }
      this.showBubble(this.getContextualMessage(), 3400);
    },

    getContextualMessage: function() {
      var curr = (window.state && window.state.activeCurrency) ? window.state.activeCurrency : 'USD';
      var pct = Math.round(this.survival.pct || 100);
      var tips = [];

      if (this.isChristmas) {
        tips.push('🎄 Minty: Happy Holidays! Your ' + curr + ' par-value vault is ready.');
      }
      if (!this.survival.isCovered) {
        tips.push('🔍 Measured ' + pct + '% — ≤50% needs a Sworn Destruction Affidavit.');
      } else {
        tips.push('✓ ' + pct + '% Par Value Protected — ' + curr + ' >50% statutory replacement!');
      }
      tips.push('🏧 ATM Tip: Always feed the intact, good edge first!');
      tips.push('🐷 Minty: Drag me onto the page or any screen rim!');
      tips.push('🔒 100% offline on-device — zero photos leave your phone.');
      var chosen = tips[this.tipIndex % tips.length];
      this.tipIndex++;
      return chosen;
    },

    celebrate: function(customMsg) {
      if (this.mode === 'docked') {
        this.dockScanPulse = 1.0;
        this.dockHopPhase = 1.0;
        return;
      }
      if (this.mode !== 'roaming') return;
      this.idleSeconds = 0;
      this.corner = null;
      this.yawTurn = null;
      this.state = 'celebrate';
      this.stateTimer = 1.5;
      this.scanPulse = 1.0;
      this.hopPhase = 1.0;
      if (customMsg) this.showBubble(customMsg, 2600);
    },

    showBubble: function(text, duration) {
      if (!this.bubbleEl || this.mode !== 'roaming' || this.isModalDodging) return;
      this.bubbleEl.textContent = text;
      this.bubbleEl.classList.add('visible');
      this.positionBubble();
      var self = this;
      if (this.bubbleTimer) clearTimeout(this.bubbleTimer);
      this.bubbleTimer = setTimeout(function() { self.hideBubble(); }, duration || 3000);
    },

    hideBubble: function() {
      if (this.bubbleTimer) { clearTimeout(this.bubbleTimer); this.bubbleTimer = null; }
      if (this.bubbleEl) this.bubbleEl.classList.remove('visible');
    },

    positionBubble: function() {
      if (!this.bubbleEl) return;
      var b = this.getSafeBounds();
      var bw = Math.min(238, b.vw - 24);
      var bx = clamp(this.x - bw / 2, 12, b.vw - bw - 12);
      var preferBelow = (this.surface === 'edge' && this.edge === 'top') || (this.y < b.topRim + 95);
      var by = preferBelow ? (this.y + 44) : Math.max(b.topRim + 8, this.y - 80);
      this.bubbleEl.style.left = Math.round(bx) + 'px';
      this.bubbleEl.style.top = Math.round(by) + 'px';
      this.bubbleEl.style.maxWidth = bw + 'px';
    },

    positionActorDom: function() {
      if (!this.actorEl) return;
      var tx = (this.x - HALF_CANVAS).toFixed(2);
      var ty = (this.y - HALF_CANVAS).toFixed(2);
      this.actorEl.style.transform = 'translate3d(' + tx + 'px, ' + ty + 'px, 0)';
      if (this.bubbleEl && this.bubbleEl.classList.contains('visible')) {
        this.positionBubble();
      }
    },

    updateBehavior: function(dt) {
      this.tick += dt * 2.5;
      this.idleSeconds += dt;
      this.lookX += (this.targetLookX - this.lookX) * Math.min(1, dt * 8.5);
      this.lookY += (this.targetLookY - this.lookY) * Math.min(1, dt * 8.5);

      var targetSleep = (this.state === 'sleep') ? 1 : 0;
      var sleepRate = targetSleep > this.sleepBlend ? 1.25 : 3.4;
      this.sleepBlend += (targetSleep - this.sleepBlend) * Math.min(1, dt * sleepRate);
      if (Math.abs(this.sleepBlend - targetSleep) < 0.004) this.sleepBlend = targetSleep;

      var targetLift = (this.state === 'drag') ? 1 : 0;
      this.dragLift += (targetLift - this.dragLift) * Math.min(1, dt * 11);

      var now = Date.now();
      if (now > this.nextBlink) {
        this.blink = 1.0;
        this.nextBlink = now + 2600 + Math.random() * 3200;
      }
      if (this.blink > 0) this.blink = Math.max(0, this.blink - dt * 5.8);
      if (this.scanPulse > 0) this.scanPulse = Math.max(0, this.scanPulse - dt * 1.15);
      if (this.hopPhase > 0) this.hopPhase = Math.max(0, this.hopPhase - dt * 2.3);

      var prevX = this.x, prevY = this.y, prevHeading = this.heading;
      var b = this.getSafeBounds();

      // 1. DRAGGING
      if (this.state === 'drag') {
        var follow = 1 - Math.exp(-dt * 24);
        var dxDrag = this.drag.targetX - this.x;
        var dyDrag = this.drag.targetY - this.y;
        this.x += dxDrag * follow;
        this.y += dyDrag * follow;
        if (Math.hypot(dxDrag, dyDrag) > 2.5) {
          this.heading = lerpAngle(this.heading, Math.atan2(dyDrag, dxDrag), Math.min(1, dt * 8));
        }
        var ddB = Math.abs(this.y - b.edgeBottomY), ddT = Math.abs(this.y - b.edgeTopY);
        var ddL = Math.abs(this.x - b.edgeLeftX), ddR = Math.abs(this.x - b.edgeRightX);
        var minDD = Math.min(ddB, ddT, ddL, ddR);
        var wantPageDrag = (this.roamArea === 'all') && minDD > 46 && !this.isPointInKeepOut(this.x, this.y);
        this.surfaceBlend += ((wantPageDrag ? 1 : 0) - this.surfaceBlend) * Math.min(1, dt * 8.5);
        if (!wantPageDrag) {
          var nearEdge = (minDD === ddB) ? 'bottom' : (minDD === ddL ? 'left' : (minDD === ddR ? 'right' : 'top'));
          this.edgeAngle = lerpAngle(this.edgeAngle, getEdgeAngle(nearEdge), Math.min(1, dt * 10));
        }
        this.currentSpeed = 0;
        this.walkBlend += (0 - this.walkBlend) * Math.min(1, dt * 10);
        this.turnBend += (0 - this.turnBend) * Math.min(1, dt * 8);
        return;
      }

      // 2. SETTLE AFTER DRAG
      if ((this.state === 'settle_edge' || this.state === 'settle_page') && this.settle) {
        var st = this.settle;
        st.t += dt;
        var e = easeOutCubic(st.t / st.duration);
        this.x = lerp(st.startX, st.endX, e);
        this.y = lerp(st.startY, st.endY, e);
        this.surfaceBlend = lerp(st.startBlend, st.endBlend, e);
        this.heading = lerpAngle(st.startHeading, st.endHeading, e);
        if (typeof st.startEdgeAngle === 'number' && typeof st.endEdgeAngle === 'number') {
          this.edgeAngle = lerpAngle(st.startEdgeAngle, st.endEdgeAngle, e);
        }
        if (st.t >= st.duration) {
          this.x = st.endX; this.y = st.endY;
          this.surfaceBlend = st.endBlend; this.heading = st.endHeading;
          if (st.to === 'edge') {
            this.surface = 'edge'; this.edge = st.targetEdge;
            this.dir = st.targetDir; this.visualDir = st.targetDir;
            this.edgeAngle = getEdgeAngle(this.edge);
            this.state = 'perch'; this.stateTimer = 1.6 + Math.random() * 1.8;
          } else {
            this.surface = 'page'; this.state = 'page_perch'; this.stateTimer = 1.6 + Math.random() * 1.8;
          }
          this.settle = null;
        }
        this.walkBlend += (0 - this.walkBlend) * Math.min(1, dt * 9);
        this.turnBend += (0 - this.turnBend) * Math.min(1, dt * 8);
        return;
      }

      this.stateTimer -= dt;

      // 3. CELEBRATE
      if (this.state === 'celebrate') {
        this.currentSpeed += (0 - this.currentSpeed) * Math.min(1, dt * 10);
        this.walkBlend += (0 - this.walkBlend) * Math.min(1, dt * 10);
        this.turnBend += (0 - this.turnBend) * Math.min(1, dt * 8);
        if (this.stateTimer <= 0) {
          this.state = (this.surface === 'page') ? 'page_perch' : 'perch';
          this.stateTimer = 1.8 + Math.random() * 2.0;
        }
        return;
      }

      // 4. SLEEP
      if (this.state === 'sleep') {
        this.currentSpeed = 0;
        this.walkBlend += (0 - this.walkBlend) * Math.min(1, dt * 8);
        this.turnBend += (0 - this.turnBend) * Math.min(1, dt * 6);
        if (this.stateTimer <= 0 && Math.random() < 0.018) {
          if (this.surface === 'page') {
            var wakeWp = this.pickSafePageWaypoint();
            this.targetX = wakeWp.x; this.targetY = wakeWp.y;
            this.state = 'page_crawl'; this.stateTimer = 7.5;
          } else {
            this.state = 'patrol'; this.stateTimer = 4.2 + Math.random() * 4.0;
          }
        }
        return;
      }

      // 5. SEAMLESS 3D ROLL: EDGE -> PAGE
      if (this.state === 'climb_onto_page' && this.climb) {
        var cl = this.climb;
        cl.t += dt;
        var p = clamp(cl.t / cl.duration, 0, 1);
        var s = smoothstep(p);
        this.surfaceBlend = lerp(cl.startBlend, cl.endBlend, s);
        this.x = lerp(cl.startX, cl.endX, s);
        this.y = lerp(cl.startY, cl.endY, s);
        this.heading = lerpAngle(this.heading, cl.targetHeading, Math.min(1, dt * 4.5));
        this.currentSpeed = lerp(this.currentSpeed, this.pageCruiseSpeed * 0.85, Math.min(1, dt * 5));
        if (p >= 1) {
          this.surface = 'page'; this.surfaceBlend = 1;
          this.climb = null; this.state = 'page_crawl'; this.stateTimer = 8.5;
        }
      }

      // 6. SEAMLESS 3D ROLL: PAGE -> EDGE
      else if (this.state === 'climb_onto_edge' && this.climb) {
        var ce = this.climb;
        ce.t += dt;
        var pe = clamp(ce.t / ce.duration, 0, 1);
        var se = smoothstep(pe);
        this.surfaceBlend = lerp(ce.startBlend, ce.endBlend, se);
        this.x = lerp(ce.startX, ce.endX, se);
        this.y = lerp(ce.startY, ce.endY, se);
        this.heading = lerpAngle(this.heading, ce.targetHeading, Math.min(1, dt * 6.5));
        this.currentSpeed = lerp(this.currentSpeed, this.edgeCruiseSpeed * 0.72, Math.min(1, dt * 5));
        if (pe >= 1) {
          this.surface = 'edge'; this.surfaceBlend = 0;
          this.edge = ce.targetEdge; this.dir = ce.targetDir; this.visualDir = ce.targetDir;
          this.edgeAngle = getEdgeAngle(this.edge); this.heading = ce.targetHeading;
          this.x = ce.endX; this.y = ce.endY;
          this.climb = null; this.state = 'patrol'; this.stateTimer = 3.2 + Math.random() * 3.5;
        }
      }

      // 7. TOP-DOWN PAGE STATES
      else if (this.surface === 'page') {
        this.surfaceBlend += (1 - this.surfaceBlend) * Math.min(1, dt * 8);

        if (this.state === 'page_perch') {
          this.currentSpeed += (0 - this.currentSpeed) * Math.min(1, dt * 7.5);
          if (this.roamArea === 'edges') { this.beginExitToEdge(); return; }
          if (this.idleSeconds > 20) { this.state = 'sleep'; this.stateTimer = 10; return; }
          var curious = Math.sin(this.tick * 0.65) * 0.25;
          this.turnBend += (curious - this.turnBend) * Math.min(1, dt * 3.5);
          if (this.stateTimer <= 0) {
            if (this.pageTripsCount >= 3 || (this.pageTripsCount >= 2 && Math.random() < 0.55)) {
              this.beginExitToEdge();
            } else {
              var nextWp = this.pickSafePageWaypoint();
              this.targetX = nextWp.x; this.targetY = nextWp.y;
              this.pageTripsCount++; this.wanderSeed = Math.random() * Math.PI * 2;
              this.state = 'page_crawl'; this.stateTimer = 9.0;
            }
          }
        } else if (this.state === 'page_crawl') {
          var dx = this.targetX - this.x, dy = this.targetY - this.y;
          var dist = Math.hypot(dx, dy);
          if (dist < 12 || this.stateTimer <= 0) {
            if (this.exitingToEdge) this.startClimbOntoEdge(this.exitingToEdge);
            else { this.state = 'page_perch'; this.stateTimer = 2.0 + Math.random() * 2.5; }
          } else {
            var ux = dx / dist, uy = dy / dist;
            var avoid = this.exitingToEdge ? { x: 0, y: 0 } : this.getAvoidanceForce(this.x, this.y);
            var arcWeight = this.exitingToEdge ? 0 : (clamp((dist - 40) / 140, 0, 1) * 0.28);
            var arcSway = Math.sin(this.tick * 0.55 + this.wanderSeed) * arcWeight;
            var desiredAngle = Math.atan2(uy + ux * arcSway + avoid.y, ux - uy * arcSway + avoid.x);
            var angleDiff = normalizeAngle(desiredAngle - this.heading);
            var maxTurn = 2.75 * dt;
            this.heading = normalizeAngle(this.heading + clamp(angleDiff, -maxTurn, maxTurn));

            var arrivalFactor = this.exitingToEdge ? clamp(dist / 32, 0.55, 1) : clamp(dist / 54, 0.24, 1);
            var turnSlowdown = 1 - Math.min(0.38, Math.abs(angleDiff) * 0.28);
            var cadenceSurge = 1 + 0.11 * Math.sin(this.walkPhase * 2);
            var targetSpeed = this.pageCruiseSpeed * arrivalFactor * turnSlowdown * cadenceSurge;
            this.currentSpeed += (targetSpeed - this.currentSpeed) * Math.min(1, dt * 5.2);

            var stepP = Math.min(dist + 2, this.currentSpeed * dt);
            this.x = clamp(this.x + Math.cos(this.heading) * stepP, b.edgeLeftX + 6, b.edgeRightX - 6);
            this.y = clamp(this.y + Math.sin(this.heading) * stepP, b.edgeTopY + 6, b.edgeBottomY - 6);

            if (!this.exitingToEdge && this.isPointInKeepOut(this.targetX, this.targetY)) {
              var altWp = this.pickSafePageWaypoint();
              this.targetX = altWp.x; this.targetY = altWp.y;
            }
          }
        }
      }

      // 8. SIDE-PROFILE SCREEN EDGE STATES
      else {
        this.surfaceBlend += (0 - this.surfaceBlend) * Math.min(1, dt * 8);

        if (this.state === 'yaw_turn' && this.yawTurn) {
          var yt = this.yawTurn;
          yt.t += dt;
          var yp = clamp(yt.t / yt.duration, 0, 1);
          this.visualDir = Math.cos(smoothstep(yp) * Math.PI) * yt.fromDir;
          this.currentSpeed += (0 - this.currentSpeed) * Math.min(1, dt * 11);
          if (yp >= 1) {
            this.dir = yt.toDir; this.visualDir = yt.toDir;
            this.heading = getEdgeHeading(this.edge, this.dir);
            this.yawTurn = null; this.state = 'patrol'; this.stateTimer = 3.2 + Math.random() * 3.8;
          }
        } else if (this.state === 'corner_turn' && this.corner) {
          var cn = this.corner;
          this.currentSpeed += (this.edgeCruiseSpeed * 0.92 - this.currentSpeed) * Math.min(1, dt * 6);
          cn.traveled += this.currentSpeed * dt;
          var cp = clamp(cn.traveled / cn.arcLen, 0, 1);
          this.edgeAngle = cn.startAngle + cn.delta * cp;
          this.x = cn.pivotX - CORNER_RADIUS * Math.sin(this.edgeAngle);
          this.y = cn.pivotY + CORNER_RADIUS * Math.cos(this.edgeAngle);
          this.heading = this.dir >= 0 ? this.edgeAngle : normalizeAngle(this.edgeAngle + Math.PI);
          if (cp >= 1) {
            this.edge = cn.nextEdge; this.edgeAngle = getEdgeAngle(this.edge);
            this.heading = getEdgeHeading(this.edge, this.dir);
            this.clampToBounds(); this.corner = null; this.state = 'patrol';
            if (this.stateTimer < 1.2) this.stateTimer = 2.4 + Math.random() * 2.8;
          }
        } else if (this.state === 'perch') {
          this.currentSpeed += (0 - this.currentSpeed) * Math.min(1, dt * 7.5);
          if (this.idleSeconds > 20) { this.state = 'sleep'; this.stateTimer = 10; return; }
          if (this.stateTimer <= 0) {
            if (this.roamArea === 'all' && Math.random() < 0.46) this.startClimbOntoPage();
            else if (Math.random() < 0.30) this.startEdgeReverse();
            else { this.state = 'patrol'; this.stateTimer = 3.2 + Math.random() * 4.0; }
          }
        } else if (this.state === 'patrol') {
          this.edgeAngle = getEdgeAngle(this.edge);
          this.heading = getEdgeHeading(this.edge, this.dir);
          this.visualDir = this.dir;

          var edgeCadence = 1 + 0.10 * Math.sin(this.walkPhase * 2);
          var desiredSpd = this.edgeCruiseSpeed * (this.edge === 'left' || this.edge === 'right' ? 0.9 : 1.0) * edgeCadence;
          this.currentSpeed += (desiredSpd - this.currentSpeed) * Math.min(1, dt * 5.0);

          this.x += Math.cos(this.heading) * this.currentSpeed * dt;
          this.y += Math.sin(this.heading) * this.currentSpeed * dt;

          var hitCorner = false;
          if (this.edge === 'bottom') {
            this.y = b.edgeBottomY;
            if (this.dir > 0 && this.x >= b.cornerMaxX) { this.x = b.cornerMaxX; hitCorner = true; }
            else if (this.dir < 0 && this.x <= b.cornerMinX) { this.x = b.cornerMinX; hitCorner = true; }
          } else if (this.edge === 'right') {
            this.x = b.edgeRightX;
            if (this.dir > 0 && this.y <= b.cornerMinY) { this.y = b.cornerMinY; hitCorner = true; }
            else if (this.dir < 0 && this.y >= b.cornerMaxY) { this.y = b.cornerMaxY; hitCorner = true; }
          } else if (this.edge === 'top') {
            this.y = b.edgeTopY;
            if (this.dir > 0 && this.x <= b.cornerMinX) { this.x = b.cornerMinX; hitCorner = true; }
            else if (this.dir < 0 && this.x >= b.cornerMaxX) { this.x = b.cornerMaxX; hitCorner = true; }
          } else if (this.edge === 'left') {
            this.x = b.edgeLeftX;
            if (this.dir > 0 && this.y >= b.cornerMaxY) { this.y = b.cornerMaxY; hitCorner = true; }
            else if (this.dir < 0 && this.y <= b.cornerMinY) { this.y = b.cornerMinY; hitCorner = true; }
          }

          if (hitCorner) {
            if (Math.random() < 0.78) this.startCornerTurn(getNextEdgeForCorner(this.edge, this.dir));
            else this.startEdgeReverse();
          } else if (this.stateTimer <= 0) {
            if (this.roamArea === 'all' && Math.random() < 0.52) this.startClimbOntoPage();
            else { this.state = 'perch'; this.stateTimer = 2.0 + Math.random() * 2.6; }
          }
        }
      }

      // 9. STRIDE-LOCKED PHASE & SERPENTINE CURVE BEND
      var movedDist = Math.hypot(this.x - prevX, this.y - prevY);
      if (movedDist > 0.02) this.walkPhase += movedDist * 0.22;
      var speedRatio = clamp((movedDist / Math.max(dt, 0.004)) / this.edgeCruiseSpeed, 0, 1);
      var targetWalkBlend = (this.state === 'patrol' || this.state === 'corner_turn' || this.state === 'page_crawl' || this.state === 'climb_onto_page' || this.state === 'climb_onto_edge')
        ? clamp(speedRatio * 1.15, 0.25, 1) : 0;
      this.walkBlend += (targetWalkBlend - this.walkBlend) * Math.min(1, dt * 8.5);

      if (this.state !== 'page_perch') {
        var angVel = normalizeAngle(this.heading - prevHeading) / Math.max(dt, 0.008);
        this.turnBend += (clamp(angVel / 2.2, -1, 1) - this.turnBend) * Math.min(1, dt * 7.5);
      }
    },

    renderFrame: function() {
      if (!this.ctx || !this.canvasEl) return;
      var ctx = this.ctx;
      var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      var pal = this.getThemePalette();

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

      var renderOpts = {
        tick: this.tick,
        walkPhase: this.walkPhase,
        walkBlend: this.walkBlend,
        sleepBlend: this.sleepBlend,
        dragLift: this.dragLift,
        turnBend: this.turnBend,
        scanPulse: this.scanPulse,
        blink: this.blink,
        lookX: this.lookX,
        lookY: this.lookY,
        hopY: this.hopPhase > 0 ? -Math.sin(this.hopPhase * Math.PI) * 6.5 : 0,
        survivalPct: this.survival.pct,
        isCovered: this.survival.isCovered,
        bodyHi: pal.bodyHi,
        bodyMain: pal.bodyMain,
        bodyDark: pal.bodyDark,
        goldBright: pal.goldBright,
        goldMain: pal.goldMain,
        goldDark: pal.goldDark,
        eyeGlow: pal.eyeGlow,
        isChristmas: this.isChristmas,
        showShadow: true
      };

      var sb = clamp(this.surfaceBlend, 0, 1);
      ctx.save();
      ctx.translate(HALF_CANVAS, HALF_CANVAS);

      if (sb <= 0.005) {
        ctx.rotate(this.edgeAngle);
        var vDir = this.visualDir;
        var absV = Math.abs(vDir);
        var safeSx = (vDir >= 0 ? 1 : -1) * Math.max(0.16, absV);
        var yawSy = 1 + (1 - Math.min(1, absV)) * 0.06;
        ctx.scale(safeSx, yawSy);
        drawMintySideLocal(ctx, renderOpts);
      } else if (sb >= 0.995) {
        ctx.rotate(this.heading);
        drawMintyTopDownLocal(ctx, renderOpts);
      } else {
        ctx.rotate(this.heading);
        var sideAlpha = clamp(1 - sb * 1.12, 0, 1);
        var topAlpha = clamp(sb * 1.12, 0, 1);
        if (sideAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = sideAlpha;
          ctx.scale(1, (this.dir >= 0 ? 1 : -1) * (1 - sb * 0.56));
          drawMintySideLocal(ctx, renderOpts);
          ctx.restore();
        }
        if (topAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = topAlpha;
          ctx.scale(1, 0.44 + 0.56 * sb);
          drawMintyTopDownLocal(ctx, renderOpts);
          ctx.restore();
        }
      }
      ctx.restore();

      if (this.sleepBlend >= 0.6) {
        drawSleepZzz(ctx, HALF_CANVAS, HALF_CANVAS, this.tick, this.sleepBlend, pal.goldBright);
      }
      ctx.restore();
    },

    startLoop: function() {
      var self = this;
      if (this.animFrame) cancelAnimationFrame(this.animFrame);
      this.lastTs = (typeof performance !== 'undefined' ? performance.now() : Date.now());
      var frameCounter = 0;

      function loop(now) {
        if (self.isHidden || self.mode !== 'roaming') {
          self.animFrame = null;
          return;
        }
        frameCounter++;
        if (self.state === 'sleep' && self.sleepBlend >= 0.99 && frameCounter % 2 !== 0) {
          self.animFrame = requestAnimationFrame(loop);
          return;
        }
        var dt = Math.min(0.065, Math.max(0.004, (now - self.lastTs) / 1000));
        self.lastTs = now;
        if (frameCounter % 15 === 0) self.checkAutoDodge();

        if (!self.isModalDodging) {
          self.updateBehavior(dt);
          self.positionActorDom();
          self.renderFrame();
        }
        self.animFrame = requestAnimationFrame(loop);
      }

      if (typeof requestAnimationFrame !== 'undefined' && this.mode === 'roaming' && !this.isHidden) {
        this.animFrame = requestAnimationFrame(loop);
      }
    },

    // Docked Header Mode live animation loop (blinking, gentle idle bob, loupe flash on celebrate)
    startDockedLoop: function() {
      var self = this;
      if (this.dockAnimFrame) cancelAnimationFrame(this.dockAnimFrame);
      var canvas = document.getElementById('canvas-minty-header');
      if (!canvas) return;
      var lastT = performance.now();
      var nextBlinkD = Date.now() + 2600;
      var blinkD = 0;

      function tickDock(now) {
        if (self.mode !== 'docked' || self.isHidden) {
          self.dockAnimFrame = null;
          return;
        }
        var dt = Math.min(0.065, Math.max(0.004, (now - lastT) / 1000));
        lastT = now;
        self.dockTick += dt * 2.4;
        if (Date.now() > nextBlinkD) { blinkD = 1; nextBlinkD = Date.now() + 2600 + Math.random() * 3200; }
        if (blinkD > 0) blinkD = Math.max(0, blinkD - dt * 5.8);
        if (self.dockScanPulse > 0) self.dockScanPulse = Math.max(0, self.dockScanPulse - dt * 1.2);
        if (self.dockHopPhase > 0) self.dockHopPhase = Math.max(0, self.dockHopPhase - dt * 2.4);

        self.drawDockedOnCanvas(canvas, self.dockTick, {
          blink: blinkD,
          scanPulse: self.dockScanPulse,
          hopY: self.dockHopPhase > 0 ? -Math.sin(self.dockHopPhase * Math.PI) * 4.5 : 0
        });
        self.dockAnimFrame = requestAnimationFrame(tickDock);
      }
      this.dockAnimFrame = requestAnimationFrame(tickDock);
    },

    drawDockedOnCanvas: function(canvas, tickVal, extraOpts) {
      if (!canvas) return;
      var ctx = canvas.getContext('2d');
      if (!ctx) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var rect = canvas.getBoundingClientRect();
      var cssW = rect.width || 38;
      var cssH = rect.height || 38;
      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      var ex = extraOpts || {};
      var pal = this.getThemePalette();

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, cssW, cssH);
      var sc = Math.min(cssW / 64, cssH / 64) * 0.94;
      ctx.translate(cssW / 2 - 1, cssH / 2 + 1.5);
      ctx.scale(sc, sc);

      drawMintySideLocal(ctx, {
        tick: tickVal || 0,
        walkPhase: 0, walkBlend: 0, sleepBlend: 0, dragLift: 0,
        scanPulse: ex.scanPulse || 0,
        blink: ex.blink || 0,
        lookX: 0.25, lookY: 0,
        hopY: ex.hopY || 0,
        survivalPct: this.survival.pct,
        isCovered: this.survival.isCovered,
        bodyHi: pal.bodyHi, bodyMain: pal.bodyMain, bodyDark: pal.bodyDark,
        goldBright: pal.goldBright, goldMain: pal.goldMain, goldDark: pal.goldDark,
        eyeGlow: pal.eyeGlow,
        isChristmas: this.isChristmas,
        showShadow: false
      });
      ctx.restore();
    },

    crawlOnPage: function(x, y) {
      this.idleSeconds = 0;
      this.sleepBlend = 0;
      if (typeof x === 'number' && typeof y === 'number') {
        this.surface = 'page';
        this.surfaceBlend = 1;
        this.x = x; this.y = y;
        var wp = this.pickSafePageWaypoint();
        this.targetX = wp.x; this.targetY = wp.y;
        this.heading = Math.atan2(wp.y - y, wp.x - x);
        this.state = 'page_crawl'; this.stateTimer = 7.0;
        this.positionActorDom(); this.renderFrame();
      } else {
        this.startClimbOntoPage(); this.renderFrame();
      }
    },

    returnToEdge: function(edgeName) {
      if (this.surface === 'page') this.beginExitToEdge(edgeName || 'bottom');
      else { this.snapToEdgeImmediate(edgeName || 'bottom'); this.renderFrame(); }
    },

    getState: function() {
      return {
        mode: this.mode,
        roamArea: this.roamArea,
        surface: this.surface,
        surfaceBlend: Number(this.surfaceBlend.toFixed(2)),
        state: this.state,
        edge: this.edge,
        dir: this.dir,
        x: Math.round(this.x),
        y: Math.round(this.y),
        angleDeg: Math.round((this.heading * 180) / Math.PI),
        sleepBlend: Number(this.sleepBlend.toFixed(2)),
        survivalPct: this.survival.pct,
        isChristmas: this.isChristmas,
        isModalDodging: this.isModalDodging
      };
    },

    setMode: function(newMode) {
      if (newMode !== 'roaming' && newMode !== 'docked' && newMode !== 'off') return;
      this.mode = newMode;
      try { localStorage.setItem(STORAGE_MODE_KEY, newMode); } catch (e) {}
      this.applyModeVisibility();
      if (newMode === 'roaming') {
        if (this.dockAnimFrame) { cancelAnimationFrame(this.dockAnimFrame); this.dockAnimFrame = null; }
        this.checkAutoDodge();
        if (!this.animFrame && !this.isHidden) { this.clampToBounds(); this.startLoop(); }
      } else if (newMode === 'docked') {
        if (this.animFrame) { cancelAnimationFrame(this.animFrame); this.animFrame = null; this.hideBubble(); }
        this.startDockedLoop();
      } else {
        if (this.animFrame) { cancelAnimationFrame(this.animFrame); this.animFrame = null; this.hideBubble(); }
        if (this.dockAnimFrame) { cancelAnimationFrame(this.dockAnimFrame); this.dockAnimFrame = null; }
      }
    },

    getMode: function() { return this.mode; },

    setRoamArea: function(area) {
      if (area !== 'all' && area !== 'edges') return;
      this.roamArea = area;
      try { localStorage.setItem(STORAGE_ROAM_AREA_KEY, area); } catch (e) {}
      if (area === 'edges' && (this.surface === 'page' || this.state === 'climb_onto_page')) {
        this.climb = null;
        this.beginExitToEdge();
      }
    },

    getRoamArea: function() { return this.roamArea; },

    applyModeVisibility: function() {
      if (this.overlayEl) this.overlayEl.style.display = (this.mode === 'roaming') ? 'block' : 'none';
      var headerWrap = document.getElementById('minty-header-wrap');
      if (headerWrap) headerWrap.style.display = (this.mode === 'docked') ? 'flex' : 'none';
    },

    setTheme: function(themeKey) {
      this.activeTheme = themeKey || 'theme-obsidian-oled';
      this.isChristmas = (themeKey === 'theme-secret-christmas');
    },

    setChristmasMode: function(enabled) {
      this.isChristmas = Boolean(enabled);
    },

    setSurvivalStatus: function(pct, isCovered) {
      var prev = this.survival.isCovered;
      if (typeof pct === 'number' && !isNaN(pct)) this.survival.pct = clamp(pct, 0, 100);
      this.survival.isCovered = (typeof isCovered === 'boolean') ? isCovered : (this.survival.pct > 50);
      if (!prev && this.survival.isCovered) this.celebrate();
    },

    destroy: function() {
      if (this.animFrame) { cancelAnimationFrame(this.animFrame); this.animFrame = null; }
      if (this.dockAnimFrame) { cancelAnimationFrame(this.dockAnimFrame); this.dockAnimFrame = null; }
      this.hideBubble();
      if (this.overlayEl && this.overlayEl.parentNode) this.overlayEl.parentNode.removeChild(this.overlayEl);
      this.initialized = false;
    }
  };

  if (typeof window !== 'undefined') {
    window.MonumentMinty = MintyMascot;
  }

  return MintyMascot;
});
