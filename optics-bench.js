(() => {
  "use strict";

  /* =========================================================
     PALETTE: GLASS LIGHT-BLUE OPTICS · STEEL-BLUE/RED COBOTS · GOLDEN RAY
     ========================================================= */
  const PAL = {
    rail: "rgba(39, 76, 119, 0.18)",
    railTick: "rgba(39, 76, 119, 0.28)",

    // Robotic Cobot Arm (steel blue body, light blue bevel, red gripper)
    armBody: "#2B5380",
    armHighlight: "#5C8FC4",
    armLightPanel: "#C8DFF2",
    armStroke: "#172E4A",
    armJointOuter: "#DCEAF7",
    armJointCenter: "#1B3452",
    gripperRed: "#C83E2B",
    gripperRedDark: "#8F2618",

    // Light-Blue Glass Lenses & Mirrors
    socket: "rgba(56, 138, 198, 0.34)",
    lensGlass: "rgba(130, 198, 245, 0.34)",
    lensGlassLit: "rgba(154, 214, 255, 0.56)",
    lensEdge: "#2B7BB9",
    lensSpecular: "rgba(255, 255, 255, 0.90)",
    lensMount: "#3E6B96",

    mirrorBack: "#4A6D91",
    mirrorHatch: "rgba(43, 83, 128, 0.55)",
    mirrorFace: "#9BD5FA",
    mirrorFaceLit: "#E4F5FF",

    // Continuous Golden Clair-Obscur Ray calibrated for bright ecru linen (#F3EEE4)
    rayHalo: "rgba(218, 152, 34, 0.22)",
    rayEnvelope: "rgba(224, 162, 46, 0.14)",
    rayEnvelopeEdge: "rgba(186, 124, 24, 0.44)",
    rayCore: "#D48E18",
    rayCoreBright: "#FFF4CC",
    moteGold: "rgba(206, 144, 30, 0.85)",
    moteCrimson: "rgba(200, 62, 43, 0.80)"
  };

  /* =========================================================
     MODULE STATE
     ========================================================= */
  let stageEl = null;
  let canvasEl = null;
  let ctx = null;
  let initialized = false;
  let active = true;
  let paused = Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  let simTime = 1.6;
  let lastTs = 0;
  let rafId = null;
  let lastPh = 0;
  let lastTriggerStation = "";

  let stageW = 800;
  let stageH = 960;
  let dpr = 1;
  let blockedRects = [];
  let corridors = [];
  let leftMarginW = 0;
  let rightMarginX = 800;
  let headerBottom = 0;
  let footerTop = 0;
  let bench = null;
  const motes = [];

  let resizeObserver = null;
  let resizeTimer = null;
  let boundOnResize = null;
  let boundOnVisibility = null;

  /* =========================================================
     MATH & IK HELPERS
     ========================================================= */
  function smooth5(u) {
    u = Math.max(0, Math.min(1, u));
    return u * u * u * (u * (u * 6 - 15) + 10);
  }

  function lerp(a, b, u) {
    return a + (b - a) * u;
  }

  function lerpAngle(a, b, u) {
    const diff = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    return a + diff * u;
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function wrapPhase(t, dur) {
    if (!(dur > 0)) return 0;
    return ((t % dur) + dur) % dur;
  }

  function solveIK(bx, by, tx, ty, L1, L2, bendDir) {
    let dx = tx - bx;
    let dy = ty - by;
    let d = Math.hypot(dx, dy);
    const maxR = L1 + L2 - 1.5;
    const minR = Math.abs(L1 - L2) + 2;
    if (d < 1e-4) {
      dx = 1;
      dy = 0;
      d = minR;
    }
    const clampedD = Math.max(minR, Math.min(maxR, d));
    const ux = dx / d;
    const uy = dy / d;
    const ex = bx + ux * clampedD;
    const ey = by + uy * clampedD;
    const baseAng = Math.atan2(uy, ux);
    const cosA = (L1 * L1 + clampedD * clampedD - L2 * L2) / (2 * L1 * clampedD);
    const angA = Math.acos(Math.max(-1, Math.min(1, cosA)));
    const t1 = baseAng + bendDir * angA;
    return {
      jx: bx + Math.cos(t1) * L1,
      jy: by + Math.sin(t1) * L1,
      ex,
      ey
    };
  }

  /* =========================================================
     SERPENTINE OPTICAL BENCH & ZERO-TELEPORT TIMELINE BUILDER
     ========================================================= */
  function buildOpticalBench() {
    if (!corridors.length) {
      bench = null;
      return;
    }

    const rightMarginW = Math.max(0, stageW - rightMarginX);
    const hasMargins = leftMarginW >= 96 && rightMarginW >= 96;
    const minMarginW = Math.min(leftMarginW, rightMarginW);
    const tightMargins = hasMargins && minMarginW < 165;
    const lx = hasMargins
      ? (tightMargins
          ? Math.min(Math.round(leftMarginW * 0.64), Math.max(38, leftMarginW - 44))
          : Math.round(leftMarginW * 0.56))
      : 26;
    const rx = hasMargins
      ? (tightMargins
          ? Math.max(Math.round(rightMarginX + rightMarginW * 0.36), Math.min(stageW - 38, rightMarginX + 44))
          : Math.round(rightMarginX + rightMarginW * 0.44))
      : stageW - 26;

    const firstCor = corridors[0];
    const lastCor = corridors[corridors.length - 1];

    let pts;
    if (hasMargins) {
      const startY = Math.min(
        firstCor.cy - 60,
        Math.max(24, Math.round(headerBottom > 0 ? headerBottom + 26 : Math.max(18, firstCor.y - 120)))
      );
      pts = [{ x: lx, y: startY }];

      for (let i = 0; i < corridors.length; i++) {
        const cy = corridors[i].cy;
        if (i % 2 === 0) {
          pts.push({ x: lx, y: cy });
          pts.push({ x: rx, y: cy });
        } else {
          pts.push({ x: rx, y: cy });
          pts.push({ x: lx, y: cy });
        }
      }

      const lastPt = pts[pts.length - 1];
      const desiredEnd = footerTop > lastPt.y + 44 ? footerTop - 14 : lastPt.y + 130;
      const endY = clamp(Math.round(desiredEnd), lastPt.y + 72, Math.max(lastPt.y + 72, stageH - 22));
      pts.push({ x: lastPt.x, y: endY });
    } else {
      // Clean mobile/narrow fallback: single horizontal beam across corridor 1.
      pts = [
        { x: 18, y: firstCor.cy },
        { x: Math.max(60, stageW - 18), y: firstCor.cy }
      ];
    }

    const segs = [];
    let totalLen = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      const dx = (b.x - a.x) / (len || 1);
      const dy = (b.y - a.y) / (len || 1);
      segs.push({
        a,
        b,
        dx,
        dy,
        angle: Math.atan2(dy, dx),
        len,
        start: totalLen,
        end: totalLen + len
      });
      totalLen += len;
    }

    const rawStations = [];
    let lensCount = 0;
    let mirrorCount = 0;

    const addLens = (segIdx, frac, armId, dockOffset) => {
      const s = segs[segIdx];
      if (!s) return;
      lensCount++;
      const dist = s.start + s.len * frac;
      const x = s.a.x + s.dx * s.len * frac;
      const y = s.a.y + s.dy * s.len * frac;
      rawStations.push({
        id: `L${lensCount}`,
        kind: "lens",
        x,
        y,
        dist,
        angle: s.angle, // strictly perpendicular to ray
        armId,
        dock: { x: x + dockOffset.x, y: y + dockOffset.y }
      });
    };

    const addMirror = (vertexIdx, armId, dockOffset) => {
      const sIn = segs[vertexIdx - 1];
      const sOut = segs[vertexIdx];
      if (!sIn || !sOut) return;
      mirrorCount++;
      const x = pts[vertexIdx].x;
      const y = pts[vertexIdx].y;
      const dist = sIn.end;
      const nx = sOut.dx - sIn.dx;
      const ny = sOut.dy - sIn.dy;
      const nLen = Math.hypot(nx, ny) || 1;
      const normalAng = Math.atan2(ny / nLen, nx / nLen);
      rawStations.push({
        id: `M${mirrorCount}`,
        kind: "mirror",
        x,
        y,
        dist,
        angle: normalAng + Math.PI / 2,
        armId,
        dock: { x: x + dockOffset.x, y: y + dockOffset.y }
      });
    };

    const arms = {};

    if (hasMargins) {
      const leftOffset = tightMargins
        ? Math.min(48, Math.max(24, lx - 36))
        : Math.min(54, Math.max(30, lx - 18));
      const rightOffset = tightMargins
        ? Math.min(48, Math.max(24, stageW - rx - 36))
        : Math.min(54, Math.max(30, stageW - rx - 18));
      const leftRailX = tightMargins ? Math.max(28, lx - leftOffset) : Math.max(18, lx - leftOffset);
      const rightRailX = tightMargins ? Math.min(stageW - 28, rx + rightOffset) : Math.min(stageW - 18, rx + rightOffset);
      const leftDockDx = tightMargins
        ? -Math.min(24, Math.max(14, Math.round(leftOffset * 0.52)))
        : -Math.min(34, Math.max(18, Math.round(leftOffset * 0.62)));
      const rightDockDx = tightMargins
        ? Math.min(24, Math.max(14, Math.round(rightOffset * 0.52)))
        : Math.min(34, Math.max(18, Math.round(rightOffset * 0.62)));
      const leftScale = tightMargins ? clamp(leftOffset / 56, 0.56, 0.90) : 1;
      const rightScale = tightMargins ? clamp(rightOffset / 56, 0.56, 0.90) : 1;

      // First downward left segment lens (only if vertical segment is tall enough for clean spacing)
      if (segs[0] && segs[0].len >= 120) {
        addLens(0, 0.44, "left", { x: leftDockDx, y: -24 });
      }

      // Dynamic stations for any N >= 1 corridors
      for (let i = 0; i < corridors.length; i++) {
        const cor = corridors[i];
        const corId = `c${i + 1}`;
        const enterSegIdx = i * 2;
        const corSegIdx = enterSegIdx + 1;
        const enterVertex = corSegIdx;
        const exitVertex = corSegIdx + 1;
        const isLtoR = (i % 2 === 0);
        const isTopRail = isLtoR;

        // Intermediate vertical lens between previous corridor and this corridor
        if (i > 0 && segs[enterSegIdx] && segs[enterSegIdx].len >= 130) {
          const vertArm = isLtoR ? "left" : "right";
          const vertDx = isLtoR ? leftDockDx : rightDockDx;
          addLens(enterSegIdx, 0.48, vertArm, { x: vertDx, y: -24 });
        }

        // Entry 45° mirror
        addMirror(
          enterVertex,
          isLtoR ? "left" : "right",
          { x: isLtoR ? leftDockDx : rightDockDx, y: i === 0 ? 28 : -26 }
        );

        // Corridor horizontal refocusing lens + compact arm (L1=34, L2=32 keeps elbows inside 136px corridor)
        const dockDx = isTopRail ? -50 : 50;
        const dockDy = isTopRail ? -26 : 26;
        addLens(corSegIdx, 0.50, corId, { x: dockDx, y: dockDy });

        const railY = cor.cy + (isTopRail ? -40 : 40);
        arms[corId] = {
          id: corId,
          railType: "horizontal",
          railY,
          railMin: Math.min(stageW * 0.34, Math.min(lx, rx) + 60),
          railMax: Math.max(stageW * 0.66, Math.max(lx, rx) - 60),
          parkBase: { x: stageW * (isTopRail ? 0.44 : 0.56), y: railY },
          idleOffset: { x: 0, y: isTopRail ? 20 : -20 },
          retractOffset: { x: isTopRail ? -34 : 34, y: isTopRail ? -18 : 18 },
          liftSign: isTopRail ? -1 : 1,
          L1: 34,
          L2: 32,
          bend: isTopRail ? -1 : 1
        };

        // Exit 45° mirror
        addMirror(
          exitVertex,
          isLtoR ? "right" : "left",
          { x: isLtoR ? rightDockDx : leftDockDx, y: i === corridors.length - 1 ? 26 : -26 }
        );
      }

      // Compute vertical rail spans cleanly around each vertical arm's assigned stations.
      const leftTasks = rawStations.filter(s => s.armId === "left");
      const rightTasks = rawStations.filter(s => s.armId === "right");

      if (leftTasks.length) {
        const minY = Math.min(...leftTasks.map(s => s.y));
        const maxY = Math.max(...leftTasks.map(s => s.y));
        const railMin = Math.max(headerBottom > 0 ? headerBottom + 20 : 28, minY - 40);
        const railMax = Math.min(stageH - 28, Math.max(railMin + 40, maxY + 46));
        const desiredParkY = Math.max(railMin, Math.min(railMax, firstCor.cy * 0.50));
        arms.left = {
          id: "left",
          railType: "vertical",
          railX: leftRailX,
          railMin,
          railMax,
          parkBase: { x: leftRailX, y: desiredParkY },
          idleOffset: { x: Math.min(26, Math.max(16, leftOffset * 0.48)), y: 0 },
          retractOffset: { x: Math.round(leftDockDx * 0.72), y: -24 },
          liftSign: -1,
          L1: Math.round(48 * leftScale),
          L2: Math.round(46 * leftScale),
          bend: -1
        };
      }

      if (rightTasks.length) {
        const minY = Math.min(...rightTasks.map(s => s.y));
        const maxY = Math.max(...rightTasks.map(s => s.y));
        const railMin = Math.max(headerBottom > 0 ? headerBottom + 20 : 28, minY - 46);
        const railMax = Math.min(stageH - 28, Math.max(railMin + 40, maxY + 46));
        const desiredParkY = Math.max(railMin, Math.min(railMax, firstCor.cy));
        arms.right = {
          id: "right",
          railType: "vertical",
          railX: rightRailX,
          railMin,
          railMax,
          parkBase: { x: rightRailX, y: desiredParkY },
          idleOffset: { x: -Math.min(26, Math.max(16, rightOffset * 0.48)), y: 0 },
          retractOffset: { x: Math.round(rightDockDx * 0.72), y: -24 },
          liftSign: 1,
          L1: Math.round(48 * rightScale),
          L2: Math.round(46 * rightScale),
          bend: 1
        };
      }
    } else {
      // Narrow / mobile viewport fallback: single lens placed in corridor 1 by compact arm.
      const corH = firstCor.h || 100;
      const railOffset = Math.min(34, Math.max(24, corH * 0.30));
      const dockDy = -Math.min(18, Math.max(12, railOffset * 0.56));
      addLens(0, 0.50, "c1", { x: -40, y: dockDy });

      arms.c1 = {
        id: "c1",
        railType: "horizontal",
        railY: firstCor.cy - railOffset,
        railMin: Math.max(24, stageW * 0.20),
        railMax: Math.min(stageW - 24, stageW * 0.80),
        parkBase: { x: stageW * 0.38, y: firstCor.cy - railOffset },
        idleOffset: { x: 0, y: Math.min(18, railOffset * 0.58) },
        retractOffset: { x: -26, y: -14 },
        liftSign: -1,
        L1: 34,
        L2: 32,
        bend: 1
      };
    }

    // Clamp railMin/railMax consistently and guarantee every station on the same arm
    // has comfortable arrival separation so locks happen strictly before ray arrival.
    const leadIn = 2.8;
    let raySpeed = 72;

    // Check minimum optical path distance between consecutive stations on the same arm.
    let minSameArmDist = Infinity;
    Object.values(arms).forEach(arm => {
      const assigned = rawStations
        .filter(s => s.armId === arm.id)
        .sort((a, b) => a.dist - b.dist);
      for (let i = 1; i < assigned.length; i++) {
        const delta = assigned[i].dist - assigned[i - 1].dist;
        if (delta < minSameArmDist) minSameArmDist = delta;
      }
    });

    if (isFinite(minSameArmDist) && minSameArmDist > 0) {
      // Target >= 1.75s between consecutive stations on the same arm when vertical cards are short.
      const maxSpeedForGap = minSameArmDist / 1.75;
      raySpeed = clamp(maxSpeedForGap, 44, 72);
    }

    const stations = rawStations.map(st => ({
      ...st,
      tArrive: leadIn + st.dist / raySpeed
    }));

    const beamFinishT = leadIn + totalLen / raySpeed;
    const holdDur = 3.0;
    const fadeDur = 4.2;
    const cycleDur = beamFinishT + holdDur + fadeDur;

    // Build STRICTLY MONOTONIC, NON-OVERLAPPING KEYFRAME SPLINES (smooth5 easing) per arm.
    Object.values(arms).forEach(arm => {
      const tasks = stations
        .filter(st => st.armId === arm.id)
        .sort((a, b) => a.tArrive - b.tArrive);
      arm.tasks = tasks;

      const railPosFor = (st) => arm.railType === "vertical"
        ? { x: arm.railX, y: clamp(st.y - 6, arm.railMin, arm.railMax) }
        : { x: clamp(st.x, arm.railMin, arm.railMax), y: arm.railY };

      const parkTip = {
        x: arm.parkBase.x + arm.idleOffset.x,
        y: arm.parkBase.y + arm.idleOffset.y
      };
      const parkAng = Math.atan2(arm.idleOffset.y, arm.idleOffset.x);

      const keys = [{
        t: 0,
        bx: arm.parkBase.x,
        by: arm.parkBase.y,
        tx: parkTip.x,
        ty: parkTip.y,
        ang: parkAng,
        grip: 1,
        carryingId: null
      }];

      let prevEndT = 0.05;

      tasks.forEach((st, idx) => {
        const rp = railPosFor(st);
        const last = keys[keys.length - 1];
        // Reserve lock margin strictly ahead of ray arrival while preserving monotonic ordering.
        const desiredLock = st.tArrive - 0.42;
        const tLock = Math.max(prevEndT + 0.36, desiredLock);
        const tClear = Math.max(tLock + 0.14, Math.min(st.tArrive - 0.06, tLock + 0.36));

        // Scale approach window by rail travel distance so multi-corridor vertical glides stay calm.
        const travelDist = Math.hypot(rp.x - last.bx, rp.y - last.by);
        let approachDur = Math.max(1.95, Math.min(9.5, travelDist / 85 + 1.35));
        if (arm.id === "left" && idx === 0) {
          approachDur = Math.max(approachDur, tLock - 0.65);
        }
        const tStart = Math.max(prevEndT + 0.04, tLock - approachDur);
        const avail = Math.max(0.32, tLock - tStart);

        // Give long rail glides more time in the reach phase while keeping grasp/carry snappy.
        const reachFrac = travelDist > 120 ? 0.64 : 0.40;
        const graspFrac = reachFrac + 0.08;
        const tReachDock = tStart + avail * reachFrac;
        const tGraspDone = tStart + avail * graspFrac;
        const tMidCarry = (tGraspDone + tLock) * 0.5;

        const lift = 10;
        const liftX = arm.railType === "vertical" ? arm.liftSign * lift : 0;
        const liftY = arm.railType === "horizontal" ? arm.liftSign * lift : 0;

        st.tStart = tStart;
        st.tGrasp = tGraspDone;
        st.tLock = tLock;
        st.tClear = tClear;
        st.arcMid = {
          x: (st.dock.x + st.x) * 0.5 + liftX,
          y: (st.dock.y + st.y) * 0.5 + liftY
        };

        // Key 1: Smooth idle wait at previous pose until tStart
        if (tStart > last.t + 0.02) {
          keys.push({ ...last, t: tStart, carryingId: null });
        }

        // Key 2: Smooth glide along rail + reach dock with open red gripper
        keys.push({
          t: tReachDock,
          bx: rp.x,
          by: rp.y,
          tx: st.dock.x,
          ty: st.dock.y,
          ang: st.angle,
          grip: 1,
          carryingId: null
        });

        // Key 3: Close red gripper on mount
        keys.push({
          t: tGraspDone,
          bx: rp.x,
          by: rp.y,
          tx: st.dock.x,
          ty: st.dock.y,
          ang: st.angle,
          grip: 0,
          carryingId: st.id
        });

        // Key 4: Mid-carry smooth arc
        keys.push({
          t: tMidCarry,
          bx: rp.x,
          by: rp.y,
          tx: st.arcMid.x,
          ty: st.arcMid.y,
          ang: st.angle,
          grip: 0,
          carryingId: st.id
        });

        // Key 5: Seat & lock optical element strictly BEFORE ray arrives
        keys.push({
          t: tLock,
          bx: rp.x,
          by: rp.y,
          tx: st.x,
          ty: st.y,
          ang: st.angle,
          grip: 0,
          carryingId: st.id
        });

        // Key 6: Open gripper & retract clear of beam path
        keys.push({
          t: tClear,
          bx: rp.x,
          by: rp.y,
          tx: st.x + arm.retractOffset.x,
          ty: st.y + arm.retractOffset.y,
          ang: st.angle,
          grip: 1,
          carryingId: null
        });

        prevEndT = tClear;
      });

      // Smooth return to park pose during end-of-cycle fade (scaled by return distance so cycle wrap is seamless).
      const lastK = keys[keys.length - 1];
      const returnDist = Math.hypot(arm.parkBase.x - lastK.bx, arm.parkBase.y - lastK.by);
      const returnDur = Math.max(fadeDur, returnDist / 140);
      const returnStart = Math.max(
        prevEndT + 0.4,
        Math.min(beamFinishT + holdDur, cycleDur - returnDur)
      );
      if (returnStart > lastK.t + 0.02 && returnStart < cycleDur - 0.1) {
        keys.push({ ...lastK, t: returnStart, carryingId: null });
      }
      keys.push({
        t: cycleDur,
        bx: arm.parkBase.x,
        by: arm.parkBase.y,
        tx: parkTip.x,
        ty: parkTip.y,
        ang: parkAng,
        grip: 1,
        carryingId: null
      });

      arm.keys = keys;
    });

    const lensDists = stations
      .filter(s => s.kind === "lens")
      .map(s => s.dist)
      .sort((a, b) => a - b);

    bench = {
      pts,
      segs,
      totalLen,
      hasMargins,
      raySpeed,
      leadIn,
      beamFinishT,
      holdDur,
      fadeDur,
      cycleDur,
      stations,
      arms,
      lensDists
    };
  }

  function evaluateArm(arm, ph) {
    const keys = arm.keys;
    if (!keys || !keys.length) {
      return { bx: 0, by: 0, tx: 0, ty: 0, ang: 0, grip: 1, carryingId: null };
    }
    if (ph <= keys[0].t) return keys[0];
    for (let i = 0; i < keys.length - 1; i++) {
      const k0 = keys[i];
      const k1 = keys[i + 1];
      if (ph >= k0.t && ph <= k1.t) {
        const u = smooth5((ph - k0.t) / Math.max(1e-4, k1.t - k0.t));
        return {
          bx: lerp(k0.bx, k1.bx, u),
          by: lerp(k0.by, k1.by, u),
          tx: lerp(k0.tx, k1.tx, u),
          ty: lerp(k0.ty, k1.ty, u),
          ang: lerpAngle(k0.ang, k1.ang, u),
          grip: lerp(k0.grip, k1.grip, u),
          carryingId: k0.carryingId && k1.carryingId === k0.carryingId ? k0.carryingId : null
        };
      }
    }
    return keys[keys.length - 1];
  }

  function samplePathAt(dist) {
    const d = clamp(dist, 0, bench.totalLen);
    const seg = bench.segs.find(s => d >= s.start && d <= s.end) || bench.segs[bench.segs.length - 1];
    const u = (d - seg.start) / (seg.len || 1);
    return {
      x: seg.a.x + (seg.b.x - seg.a.x) * u,
      y: seg.a.y + (seg.b.y - seg.a.y) * u,
      dx: seg.dx,
      dy: seg.dy
    };
  }

  // Thin-lens beam envelope: diverges smoothly into each glass lens, then refocuses to a waist.
  function beamHalfWidthAt(dist) {
    const wWaist = 1.8;
    const wLens = 11.5;
    const focalLen = 96;
    const lenses = bench.lensDists;
    if (!lenses.length) return 4.0;
    if (dist <= lenses[0]) {
      const u = Math.max(0, dist / Math.max(1, lenses[0]));
      return wWaist + (wLens - wWaist) * Math.pow(u, 0.85);
    }
    for (let i = 0; i < lenses.length; i++) {
      const lCur = lenses[i];
      const lNext = i + 1 < lenses.length ? lenses[i + 1] : Infinity;
      if (dist >= lCur && dist <= lNext) {
        const span = isFinite(lNext) ? (lNext - lCur) : 260;
        const waistDist = lCur + Math.min(focalLen, span * 0.42);
        if (dist <= waistDist) {
          const u = (dist - lCur) / Math.max(1, waistDist - lCur);
          return wLens - (wLens - wWaist) * Math.pow(u, 0.9);
        }
        const rem = isFinite(lNext) ? (lNext - waistDist) : 220;
        const u = Math.min(1, (dist - waistDist) / Math.max(1, rem));
        return wWaist + (wLens - wWaist) * Math.pow(u, 0.9);
      }
    }
    return wWaist;
  }

  function beamDistancesAt(ph) {
    let headDist = 0;
    let tailDist = 0;
    if (ph > bench.leadIn) {
      headDist = Math.min(bench.totalLen, (ph - bench.leadIn) * bench.raySpeed);
    }
    const fadeStart = bench.beamFinishT + bench.holdDur;
    if (ph > fadeStart) {
      tailDist = smooth5((ph - fadeStart) / bench.fadeDur) * bench.totalLen;
    }
    return { headDist, tailDist, fadeStart };
  }

  /* =========================================================
     RENDERING: RAILS, COBOT ARMS, GLASS OPTICS, GOLDEN RAY & MOTES
     ========================================================= */
  function drawRail(arm) {
    ctx.save();
    ctx.strokeStyle = PAL.rail;
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (arm.railType === "vertical") {
      ctx.moveTo(arm.railX, arm.railMin - 12);
      ctx.lineTo(arm.railX, arm.railMax + 12);
    } else {
      ctx.moveTo(arm.railMin - 12, arm.railY);
      ctx.lineTo(arm.railMax + 12, arm.railY);
    }
    ctx.stroke();

    ctx.strokeStyle = PAL.railTick;
    ctx.lineWidth = 1;
    if (arm.railType === "vertical") {
      for (let y = arm.railMin; y <= arm.railMax; y += 18) {
        ctx.beginPath();
        ctx.moveTo(arm.railX - 3.5, y);
        ctx.lineTo(arm.railX + 3.5, y);
        ctx.stroke();
      }
    } else {
      for (let x = arm.railMin; x <= arm.railMax; x += 18) {
        ctx.beginPath();
        ctx.moveTo(x, arm.railY - 3.5);
        ctx.lineTo(x, arm.railY + 3.5);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawBlueCobotArm(arm, pose) {
    const ik = solveIK(pose.bx, pose.by, pose.tx, pose.ty, arm.L1, arm.L2, arm.bend);
    ctx.save();

    const drawSegment = (x1, y1, x2, y2, w1, w2) => {
      const ang = Math.atan2(y2 - y1, x2 - x1);
      const len = Math.hypot(x2 - x1, y2 - y1);
      ctx.save();
      ctx.translate(x1, y1);
      ctx.rotate(ang);

      ctx.fillStyle = PAL.armBody;
      ctx.strokeStyle = PAL.armStroke;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(0, -w1 / 2);
      ctx.lineTo(len, -w2 / 2);
      ctx.lineTo(len, w2 / 2);
      ctx.lineTo(0, w1 / 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Light-blue aluminum highlight inlay along link
      ctx.fillStyle = PAL.armLightPanel;
      ctx.fillRect(7, -1.3, Math.max(0, len - 14), 2.6);
      ctx.restore();
    };

    // Rail sliding carriage
    ctx.fillStyle = PAL.armBody;
    ctx.strokeStyle = PAL.armStroke;
    ctx.lineWidth = 1.25;
    if (arm.railType === "vertical") {
      ctx.fillRect(pose.bx - 7, pose.by - 12, 14, 24);
      ctx.strokeRect(pose.bx - 7, pose.by - 12, 14, 24);
      ctx.fillStyle = PAL.armLightPanel;
      ctx.fillRect(pose.bx - 4, pose.by - 8, 2.5, 16);
    } else {
      ctx.fillRect(pose.bx - 12, pose.by - 7, 24, 14);
      ctx.strokeRect(pose.bx - 12, pose.by - 7, 24, 14);
      ctx.fillStyle = PAL.armLightPanel;
      ctx.fillRect(pose.bx - 8, pose.by - 4, 16, 2.5);
    }

    // Articulated upper & lower cobot links
    drawSegment(pose.bx, pose.by, ik.jx, ik.jy, 8.8, 6.4);
    drawSegment(ik.jx, ik.jy, ik.ex, ik.ey, 6.2, 4.2);

    // Rotary servo joints
    [[pose.bx, pose.by, 5.8], [ik.jx, ik.jy, 4.8], [ik.ex, ik.ey, 3.4]].forEach(([cx, cy, r]) => {
      ctx.fillStyle = PAL.armJointOuter;
      ctx.strokeStyle = PAL.armStroke;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PAL.armHighlight;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
      ctx.fill();
    });

    // Vermilion red articulated parallel-jaw gripper
    ctx.save();
    ctx.translate(ik.ex, ik.ey);
    ctx.rotate(pose.ang);
    const gap = 3.2 + pose.grip * 4.5;

    ctx.fillStyle = PAL.gripperRed;
    ctx.strokeStyle = PAL.gripperRedDark;
    ctx.lineWidth = 0.9;
    ctx.fillRect(-2.5, -5, 4.5, 10);
    ctx.strokeRect(-2.5, -5, 4.5, 10);

    ctx.strokeStyle = PAL.gripperRed;
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(1.5, -gap);
    ctx.lineTo(6.5, -gap);
    ctx.lineTo(9, -gap + 2.2);
    ctx.moveTo(1.5, gap);
    ctx.lineTo(6.5, gap);
    ctx.lineTo(9, gap - 2.2);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  function drawGlassOpticalElement(st, x, y, locked, lockPulse, hitPulse, illuminated) {
    ctx.save();

    // Dashed light-blue optical mount target before placement
    if (!locked) {
      ctx.strokeStyle = PAL.socket;
      ctx.lineWidth = 1.1;
      ctx.setLineDash([2.5, 3]);
      ctx.beginPath();
      ctx.arc(st.x, st.y, 13, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Crisp blue lock-in confirmation ring
    if (lockPulse > 0) {
      ctx.strokeStyle = PAL.lensEdge;
      ctx.globalAlpha = lockPulse * 0.65;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(st.x, st.y, 12 + (1 - lockPulse) * 15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    ctx.translate(x, y);
    ctx.rotate(st.angle);

    if (st.kind === "lens") {
      const h = 21;
      const w = 9;
      if (illuminated || hitPulse > 0) {
        const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
        g.addColorStop(0, "rgba(130, 198, 245, 0.40)");
        g.addColorStop(1, "rgba(130, 198, 245, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = illuminated ? PAL.lensGlassLit : PAL.lensGlass;
      ctx.strokeStyle = PAL.lensEdge;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, -h);
      ctx.quadraticCurveTo(w, 0, 0, h);
      ctx.quadraticCurveTo(-w, 0, 0, -h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // White-cyan internal glass specular highlight
      ctx.strokeStyle = PAL.lensSpecular;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(-1.8, -h * 0.68);
      ctx.quadraticCurveTo(-w * 0.48, 0, -1.8, h * 0.68);
      ctx.stroke();

      // Brushed blue-steel edge clamps
      ctx.fillStyle = PAL.lensMount;
      ctx.fillRect(-3.2, -h - 2.8, 6.4, 3.2);
      ctx.fillRect(-3.2, h - 0.4, 6.4, 3.2);
    } else {
      const h = 18;
      // Anodized steel-blue backing plate
      ctx.fillStyle = PAL.mirrorBack;
      ctx.strokeStyle = PAL.armStroke;
      ctx.lineWidth = 1.1;
      ctx.fillRect(-h, 0.5, h * 2, 5.2);
      ctx.strokeRect(-h, 0.5, h * 2, 5.2);

      // Optical rear hatching
      ctx.strokeStyle = PAL.mirrorHatch;
      ctx.lineWidth = 0.9;
      for (let k = -h + 3; k <= h - 3; k += 5) {
        ctx.beginPath();
        ctx.moveTo(k, 5.7);
        ctx.lineTo(k - 3.5, 9.5);
        ctx.stroke();
      }

      // Bright ice-blue glass reflective coating
      ctx.strokeStyle = illuminated ? PAL.mirrorFaceLit : PAL.mirrorFace;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(-h, 0);
      ctx.lineTo(h, 0);
      ctx.stroke();
      ctx.strokeStyle = PAL.lensEdge;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(-h, -1.2);
      ctx.lineTo(h, -1.2);
      ctx.stroke();

      // Golden-white glint when beam strikes mirror
      if (hitPulse > 0) {
        const rg = ctx.createRadialGradient(0, 0, 1, 0, 0, 20 * hitPulse + 6);
        rg.addColorStop(0, PAL.rayCoreBright);
        rg.addColorStop(0.5, PAL.rayHalo);
        rg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(0, 0, 20 * hitPulse + 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function spawnMote(x, y, burst) {
    if (motes.length > 68) return;
    const ang = Math.random() * Math.PI * 2;
    const spd = burst ? (10 + Math.random() * 16) : (3 + Math.random() * 7);
    motes.push({
      x: x + (Math.random() - 0.5) * 6,
      y: y + (Math.random() - 0.5) * 6,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 3.5,
      life: 0,
      maxLife: 1.3 + Math.random() * 1.5,
      size: 1.2 + Math.random() * 2.0,
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 1.4,
      crimson: Math.random() < 0.24
    });
  }

  function drawContinuousGoldenBeam(headDist, tailDist, dt) {
    if (headDist <= tailDist + 1) return;

    const samples = [];
    let d = tailDist;
    while (d < headDist) {
      samples.push({ d, ...samplePathAt(d) });
      const nextCorner = bench.segs.find(s => s.end > d && s.end < Math.min(headDist, d + 12));
      if (nextCorner) {
        samples.push({ d: nextCorner.end - 0.01, ...samplePathAt(nextCorner.end - 0.01) });
        samples.push({ d: nextCorner.end + 0.01, ...samplePathAt(nextCorner.end + 0.01) });
        d = nextCorner.end + 0.5;
      } else {
        d += 12;
      }
    }
    samples.push({ d: headDist, ...samplePathAt(headDist) });

    // 1. Gaussian-like refractive beam envelope
    for (const seg of bench.segs) {
      const s0 = Math.max(tailDist, seg.start);
      const s1 = Math.min(headDist, seg.end);
      if (s1 <= s0 + 0.5) continue;

      const nx = -seg.dy;
      const ny = seg.dx;
      const segPts = [];
      for (let sd = s0; sd < s1; sd += 14) {
        const p = samplePathAt(sd);
        segPts.push({ x: p.x, y: p.y, hw: beamHalfWidthAt(sd) });
      }
      const pEnd = samplePathAt(s1);
      segPts.push({ x: pEnd.x, y: pEnd.y, hw: beamHalfWidthAt(s1) });

      ctx.fillStyle = PAL.rayEnvelope;
      ctx.beginPath();
      segPts.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x + nx * p.hw, p.y + ny * p.hw);
        else ctx.lineTo(p.x + nx * p.hw, p.y + ny * p.hw);
      });
      for (let i = segPts.length - 1; i >= 0; i--) {
        const p = segPts[i];
        ctx.lineTo(p.x - nx * p.hw, p.y - ny * p.hw);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = PAL.rayEnvelopeEdge;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      segPts.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x + nx * p.hw, p.y + ny * p.hw);
        else ctx.lineTo(p.x + nx * p.hw, p.y + ny * p.hw);
      });
      segPts.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x - nx * p.hw, p.y - ny * p.hw);
        else ctx.lineTo(p.x - nx * p.hw, p.y - ny * p.hw);
      });
      ctx.stroke();
    }

    // 2. Soft golden Clair-Obscur halo
    ctx.strokeStyle = PAL.rayHalo;
    ctx.lineWidth = 6.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "miter";
    ctx.beginPath();
    samples.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();

    // 3. Crisp luminous golden core ray
    ctx.strokeStyle = PAL.rayCore;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    samples.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();

    // Inner bright ivory filament
    ctx.strokeStyle = PAL.rayCoreBright;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    samples.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();

    // 4. Traveling wavefront tip glow
    if (headDist < bench.totalLen - 1) {
      const tip = samples[samples.length - 1];
      const g = ctx.createRadialGradient(tip.x, tip.y, 1, tip.x, tip.y, 16);
      g.addColorStop(0, PAL.rayCoreBright);
      g.addColorStop(0.45, PAL.rayHalo);
      g.addColorStop(1, "rgba(218, 152, 34, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(tip.x, tip.y, 16, 0, Math.PI * 2);
      ctx.fill();

      if (!paused && dt > 0 && Math.random() < 0.34) spawnMote(tip.x, tip.y, false);
    }
  }

  function updateAndDrawMotes(dt) {
    for (let i = motes.length - 1; i >= 0; i--) {
      const m = motes[i];
      if (!paused) {
        m.life += dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.rot += m.vrot * dt;
      }
      if (m.life >= m.maxLife) {
        motes.splice(i, 1);
        continue;
      }
      const alpha = Math.sin((m.life / m.maxLife) * Math.PI);
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(m.rot);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = m.crimson ? PAL.moteCrimson : PAL.moteGold;
      ctx.beginPath();
      ctx.ellipse(0, 0, m.size * 1.45, m.size * 0.65, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  /* =========================================================
     FRAME RENDERING & LAYOUT MEASUREMENT
     ========================================================= */
  function clearCanvas() {
    if (!ctx || !canvasEl) return;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, stageW, stageH);
    ctx.restore();
  }

  function renderFrame(t, dt) {
    if (!ctx || !bench || !active) return;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, stageW, stageH);

    // Mask out all .bench-obstacle rects using even-odd clipping
    ctx.beginPath();
    ctx.rect(0, 0, stageW, stageH);
    for (const b of blockedRects) {
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x, b.y + b.h);
      ctx.lineTo(b.x + b.w, b.y + b.h);
      ctx.lineTo(b.x + b.w, b.y);
      ctx.closePath();
    }
    ctx.clip("evenodd");

    const ph = wrapPhase(t, bench.cycleDur);
    if (ph < lastPh - 0.5 || ph < 0.2) lastTriggerStation = "";
    lastPh = ph;

    const { headDist, tailDist, fadeStart } = beamDistancesAt(ph);

    // Emit gentle golden/crimson sparks on optical impact
    for (const st of bench.stations) {
      if (Math.abs(ph - st.tArrive) < 0.06 && lastTriggerStation !== st.id) {
        lastTriggerStation = st.id;
        const count = st.kind === "mirror" ? 5 : 3;
        for (let k = 0; k < count; k++) spawnMote(st.x, st.y, true);
      }
    }

    const armPoses = Object.values(bench.arms).map(arm => ({
      arm,
      pose: evaluateArm(arm, ph)
    }));

    // 1. Graduated rails
    Object.values(bench.arms).forEach(drawRail);

    // 2. Optical laser source housing oriented along first segment
    const entry = bench.pts[0];
    const entrySeg = bench.segs[0];
    ctx.save();
    ctx.translate(entry.x, entry.y);
    if (entrySeg) ctx.rotate(entrySeg.angle - Math.PI / 2);
    ctx.fillStyle = PAL.armBody;
    ctx.strokeStyle = PAL.armStroke;
    ctx.lineWidth = 1.2;
    ctx.fillRect(-8, -6, 16, 8);
    ctx.strokeRect(-8, -6, 16, 8);
    ctx.fillStyle = PAL.gripperRed;
    ctx.fillRect(-3, -4, 6, 2.5);
    ctx.restore();

    // 3. Continuous golden Clair-Obscur beam
    drawContinuousGoldenBeam(headDist, tailDist, dt);

    // 4. Light-blue glass lenses & mirrors (exact lockstep with cobot gripper)
    const resetStart = fadeStart + 0.6;
    const resetU = ph > resetStart
      ? smooth5((ph - resetStart) / Math.max(0.4, bench.cycleDur - resetStart))
      : 0;

    bench.stations.forEach(st => {
      const carryingArm = armPoses.find(ap => ap.pose.carryingId === st.id);
      let sx = st.dock.x;
      let sy = st.dock.y;
      let locked = false;
      let lockPulse = 0;
      let hitPulse = 0;

      if (carryingArm) {
        sx = carryingArm.pose.tx;
        sy = carryingArm.pose.ty;
      } else if (ph >= st.tLock) {
        sx = st.x;
        sy = st.y;
        locked = true;
        const sinceLock = ph - st.tLock;
        if (sinceLock >= 0 && sinceLock < 0.55) lockPulse = 1 - sinceLock / 0.55;
      }

      const sinceHit = ph - st.tArrive;
      if (sinceHit >= 0 && sinceHit < 0.9) hitPulse = 1 - sinceHit / 0.9;

      if (resetU > 0 && locked) {
        sx = lerp(st.x, st.dock.x, resetU);
        sy = lerp(st.y, st.dock.y, resetU);
        if (resetU > 0.25) locked = false;
      }

      const illuminated = ph >= st.tArrive && ph < fadeStart + 0.5;
      drawGlassOpticalElement(st, sx, sy, locked, lockPulse, hitPulse, illuminated);
    });

    // 5. Steel-blue robotic cobot arms with vermilion grippers
    armPoses.forEach(({ arm, pose }) => drawBlueCobotArm(arm, pose));

    // 6. Floating Clair-Obscur golden & vermilion dust motes
    updateAndDrawMotes(dt);

    ctx.restore();
  }

  function measureLayout() {
    if (!stageEl || !canvasEl || !ctx) return;

    dpr = Math.min(window.devicePixelRatio || 1, 2);
    stageW = stageEl.clientWidth || window.innerWidth || 800;
    stageH = Math.max(stageEl.scrollHeight || 0, stageEl.clientHeight || 0, window.innerHeight || 600);

    const targetW = Math.round(stageW * dpr);
    const targetH = Math.round(stageH * dpr);
    if (canvasEl.width !== targetW || canvasEl.height !== targetH) {
      canvasEl.width = targetW;
      canvasEl.height = targetH;
    }
    canvasEl.style.width = `${stageW}px`;
    canvasEl.style.height = `${stageH}px`;

    const sRect = stageEl.getBoundingClientRect();

    const obstacleEls = Array.from(stageEl.querySelectorAll(".bench-obstacle"));
    const headerEl = stageEl.querySelector(".header-inner");
    const footerEl = stageEl.querySelector(".footer-inner");

    headerBottom = headerEl ? Math.max(0, headerEl.getBoundingClientRect().bottom - sRect.top) : 0;
    footerTop = footerEl ? Math.max(0, footerEl.getBoundingClientRect().top - sRect.top) : 0;

    // Measure unobstructed side margins from content column elements.
    const marginEls = obstacleEls.length
      ? obstacleEls
      : Array.from(stageEl.querySelectorAll(".content-block, main"));
    if (marginEls.length) {
      let minLeft = Infinity;
      let maxRight = -Infinity;
      for (const el of marginEls) {
        const r = el.getBoundingClientRect();
        if (r.width <= 0) continue;
        minLeft = Math.min(minLeft, r.left - sRect.left);
        maxRight = Math.max(maxRight, r.right - sRect.left);
      }
      leftMarginW = isFinite(minLeft) ? Math.max(0, minLeft) : 0;
      rightMarginX = isFinite(maxRight) ? Math.min(stageW, maxRight) : stageW;
    } else {
      leftMarginW = 0;
      rightMarginX = stageW;
    }

    const pad = (leftMarginW >= 96 && (stageW - rightMarginX) >= 96) ? 12 : 8;
    blockedRects = obstacleEls.map(el => {
      const r = el.getBoundingClientRect();
      return {
        x: r.left - sRect.left - pad,
        y: r.top - sRect.top - pad,
        w: r.width + pad * 2,
        h: r.height + pad * 2
      };
    });

    corridors = Array.from(stageEl.querySelectorAll(".corridor"))
      .map(el => {
        const r = el.getBoundingClientRect();
        return {
          x: r.left - sRect.left,
          y: r.top - sRect.top,
          w: r.width,
          h: r.height,
          cy: r.top - sRect.top + r.height / 2,
          order: parseInt(el.getAttribute("data-corridor"), 10) || 0
        };
      })
      .filter(c => c.h > 0)
      .sort((a, b) => (a.y - b.y) || (a.order - b.order));

    buildOpticalBench();
    if (bench && active) renderFrame(simTime, 0);
    else clearCanvas();
  }

  /* =========================================================
     LOOP LIFECYCLE
     ========================================================= */
  function shouldRun() {
    return initialized && active && !paused && !document.hidden && Boolean(bench);
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTs = 0;
  }

  function tick(ts) {
    rafId = null;
    if (!shouldRun()) {
      lastTs = 0;
      return;
    }
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;

    simTime += dt;
    renderFrame(simTime, dt);
    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (rafId === null && shouldRun()) {
      lastTs = 0;
      rafId = requestAnimationFrame(tick);
    }
  }

  function scheduleSync() {
    if (resizeTimer !== null) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeTimer = null;
      sync();
    }, 60);
  }

  function teardown() {
    stopLoop();
    if (resizeTimer !== null) {
      clearTimeout(resizeTimer);
      resizeTimer = null;
    }
    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = null;
    }
    if (boundOnResize) {
      window.removeEventListener("resize", boundOnResize);
      boundOnResize = null;
    }
    if (boundOnVisibility) {
      document.removeEventListener("visibilitychange", boundOnVisibility);
      boundOnVisibility = null;
    }
  }

  /* =========================================================
     PUBLIC API
     ========================================================= */
  function init(stageId, canvasId) {
    teardown();

    stageEl = document.getElementById(stageId);
    canvasEl = document.getElementById(canvasId);
    if (!stageEl || !canvasEl) {
      initialized = false;
      ctx = null;
      bench = null;
      return;
    }

    ctx = canvasEl.getContext("2d");
    if (!ctx) {
      initialized = false;
      bench = null;
      return;
    }

    initialized = true;
    simTime = 1.6;
    lastPh = 0;
    lastTriggerStation = "";
    motes.length = 0;

    boundOnResize = () => scheduleSync();
    boundOnVisibility = () => {
      if (document.hidden) stopLoop();
      else if (shouldRun()) {
        lastTs = 0;
        startLoop();
      }
    };

    window.addEventListener("resize", boundOnResize, { passive: true });
    document.addEventListener("visibilitychange", boundOnVisibility);

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => scheduleSync());
      resizeObserver.observe(stageEl);
    }

    measureLayout();
    startLoop();
  }

  function setActive(activeBool) {
    active = Boolean(activeBool);
    if (!initialized) return;
    if (!active) {
      stopLoop();
      clearCanvas();
      return;
    }
    measureLayout();
    startLoop();
  }

  function sync() {
    if (!initialized || !active) return;
    measureLayout();
    if (shouldRun()) startLoop();
    else stopLoop();
  }

  function togglePause() {
    paused = !paused;
    if (paused) {
      stopLoop();
      if (initialized && active && bench) renderFrame(simTime, 0);
    } else if (initialized && active) {
      lastTs = 0;
      startLoop();
    }
    return paused;
  }

  function isPaused() {
    return Boolean(paused);
  }

  function _debugSampleArms(t) {
    if (!bench) return { ph: 0, headDist: 0, arms: [] };
    const ph = wrapPhase(typeof t === "number" ? t : simTime, bench.cycleDur);
    const { headDist } = beamDistancesAt(ph);
    const arms = Object.values(bench.arms).map(arm => {
      const p = evaluateArm(arm, ph);
      return { id: arm.id, bx: p.bx, by: p.by, tx: p.tx, ty: p.ty };
    });
    return { ph, headDist, arms };
  }

  function _debugInfo() {
    if (!bench) {
      return {
        active: Boolean(active),
        paused: Boolean(paused),
        cycleDur: 0,
        stationCount: 0,
        minLockMargin: 0,
        hasMargins: false,
        stations: []
      };
    }

    const stations = bench.stations.map(s => ({
      id: s.id,
      kind: s.kind,
      armId: s.armId,
      tStart: s.tStart,
      tLock: s.tLock,
      tArrive: s.tArrive
    }));

    const minLockMargin = stations.length
      ? Math.min(...stations.map(s => s.tArrive - s.tLock))
      : 0;

    return {
      active: Boolean(active),
      paused: Boolean(paused),
      cycleDur: bench.cycleDur,
      stationCount: stations.length,
      minLockMargin,
      hasMargins: Boolean(bench.hasMargins),
      stations
    };
  }

  window.OpticsBench = {
    init,
    setActive,
    sync,
    togglePause,
    isPaused,
    _debugSampleArms,
    _debugInfo
  };
})();
