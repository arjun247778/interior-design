import * as THREE from "three";

export interface ProceduralTextureSet {
  travertineMap: THREE.CanvasTexture;
  travertineBump: THREE.CanvasTexture;
  limewashMap: THREE.CanvasTexture;
  limewashBump: THREE.CanvasTexture;
  walnutMap: THREE.CanvasTexture;
  walnutBump: THREE.CanvasTexture;
  marbleMap: THREE.CanvasTexture;
  boucleMap: THREE.CanvasTexture;
  boucleBump: THREE.CanvasTexture;
  rugMap: THREE.CanvasTexture;
  artworkMap: THREE.CanvasTexture;
  skyMap: THREE.CanvasTexture;
  dispose: () => void;
}

function seededRand(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function configureTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates lightweight procedural PBR textures on offscreen canvases
 * so the 3D villa loads instantaneously with zero external texture network requests.
 */
export function createArchitecturalTextures(): ProceduralTextureSet {
  const textures: THREE.CanvasTexture[] = [];
  const track = (t: THREE.CanvasTexture) => {
    textures.push(t);
    return t;
  };

  // 1. Honed Warm Travertine Stone Tile (Color + Bump)
  const travCanvas = document.createElement("canvas");
  travCanvas.width = 512;
  travCanvas.height = 512;
  const tCtx = travCanvas.getContext("2d")!;
  tCtx.fillStyle = "#D8CCBA";
  tCtx.fillRect(0, 0, 512, 512);
  const randT = seededRand(101);
  // Subtle linear sedimentary veins
  for (let i = 0; i < 420; i++) {
    const y = randT() * 512;
    const h = 1 + randT() * 5;
    const shade = randT() > 0.5 ? "rgba(182, 165, 141, 0.24)" : "rgba(241, 234, 222, 0.28)";
    tCtx.fillStyle = shade;
    tCtx.fillRect(0, y, 512, h);
  }
  // Subtle tile joints (2x4 running bond)
  const travBumpCanvas = document.createElement("canvas");
  travBumpCanvas.width = 512;
  travBumpCanvas.height = 512;
  const tbCtx = travBumpCanvas.getContext("2d")!;
  tbCtx.fillStyle = "#C8C8C8";
  tbCtx.fillRect(0, 0, 512, 512);
  tCtx.strokeStyle = "rgba(130, 118, 102, 0.35)";
  tCtx.lineWidth = 2;
  tbCtx.strokeStyle = "#404040";
  tbCtx.lineWidth = 3;
  for (let row = 0; row < 4; row++) {
    const y = row * 128;
    tCtx.beginPath();
    tCtx.moveTo(0, y);
    tCtx.lineTo(512, y);
    tCtx.stroke();
    tbCtx.beginPath();
    tbCtx.moveTo(0, y);
    tbCtx.lineTo(512, y);
    tbCtx.stroke();
    const offset = row % 2 === 0 ? 0 : 128;
    for (let x = offset; x < 512; x += 256) {
      tCtx.beginPath();
      tCtx.moveTo(x, y);
      tCtx.lineTo(x, y + 128);
      tCtx.stroke();
      tbCtx.beginPath();
      tbCtx.moveTo(x, y);
      tbCtx.lineTo(x, y + 128);
      tbCtx.stroke();
    }
  }
  const travertineMap = track(configureTexture(travCanvas, 6, 9, true));
  const travertineBump = track(configureTexture(travBumpCanvas, 6, 9, false));

  // 2. Mineral Limewash Plaster (Color + Bump)
  const lwCanvas = document.createElement("canvas");
  lwCanvas.width = 512;
  lwCanvas.height = 512;
  const lwCtx = lwCanvas.getContext("2d")!;
  lwCtx.fillStyle = "#DCD2C3";
  lwCtx.fillRect(0, 0, 512, 512);
  const randLW = seededRand(202);
  for (let i = 0; i < 240; i++) {
    const x = randLW() * 512;
    const y = randLW() * 512;
    const r = 28 + randLW() * 75;
    const grad = lwCtx.createRadialGradient(x, y, 2, x, y, r);
    if (randLW() > 0.45) {
      grad.addColorStop(0, "rgba(242, 236, 226, 0.14)");
      grad.addColorStop(1, "rgba(242, 236, 226, 0)");
    } else {
      grad.addColorStop(0, "rgba(181, 166, 146, 0.13)");
      grad.addColorStop(1, "rgba(181, 166, 146, 0)");
    }
    lwCtx.fillStyle = grad;
    lwCtx.beginPath();
    lwCtx.arc(x, y, r, 0, Math.PI * 2);
    lwCtx.fill();
  }
  const lwBumpCanvas = document.createElement("canvas");
  lwBumpCanvas.width = 256;
  lwBumpCanvas.height = 256;
  const lwbCtx = lwBumpCanvas.getContext("2d")!;
  lwbCtx.fillStyle = "#909090";
  lwbCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 180; i++) {
    const x = randLW() * 256;
    const y = randLW() * 256;
    const r = 10 + randLW() * 34;
    const v = randLW() > 0.5 ? 210 : 95;
    const g = lwbCtx.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, `rgba(${v},${v},${v},0.16)`);
    g.addColorStop(1, `rgba(${v},${v},${v},0)`);
    lwbCtx.fillStyle = g;
    lwbCtx.beginPath();
    lwbCtx.arc(x, y, r, 0, Math.PI * 2);
    lwbCtx.fill();
  }
  const limewashMap = track(configureTexture(lwCanvas, 2, 1.2, true));
  const limewashBump = track(configureTexture(lwBumpCanvas, 3, 2, false));

  // 3. Fluted American Walnut Wood (Color + Bump)
  const wCanvas = document.createElement("canvas");
  wCanvas.width = 512;
  wCanvas.height = 512;
  const wCtx = wCanvas.getContext("2d")!;
  wCtx.fillStyle = "#5B3E2A";
  wCtx.fillRect(0, 0, 512, 512);
  const wBumpCanvas = document.createElement("canvas");
  wBumpCanvas.width = 512;
  wBumpCanvas.height = 512;
  const wbCtx = wBumpCanvas.getContext("2d")!;
  wbCtx.fillStyle = "#808080";
  wbCtx.fillRect(0, 0, 512, 512);
  const randW = seededRand(303);
  // Subtle wood fibers
  for (let i = 0; i < 280; i++) {
    const x = randW() * 512;
    wCtx.fillStyle =
      randW() > 0.5 ? "rgba(62, 40, 25, 0.28)" : "rgba(122, 86, 58, 0.24)";
    wCtx.fillRect(x, 0, 1 + randW() * 3, 512);
  }
  // Vertical fluting grooves
  for (let x = 0; x < 512; x += 16) {
    const g = wCtx.createLinearGradient(x, 0, x + 16, 0);
    g.addColorStop(0, "rgba(25, 16, 10, 0.42)");
    g.addColorStop(0.5, "rgba(255, 220, 185, 0.08)");
    g.addColorStop(1, "rgba(25, 16, 10, 0.42)");
    wCtx.fillStyle = g;
    wCtx.fillRect(x, 0, 16, 512);

    const bg = wbCtx.createLinearGradient(x, 0, x + 16, 0);
    bg.addColorStop(0, "#202020");
    bg.addColorStop(0.5, "#ECECEC");
    bg.addColorStop(1, "#202020");
    wbCtx.fillStyle = bg;
    wbCtx.fillRect(x, 0, 16, 512);
  }
  const walnutMap = track(configureTexture(wCanvas, 2, 1, true));
  const walnutBump = track(configureTexture(wBumpCanvas, 2, 1, false));

  // 4. Calacatta Marble (Warm cream base with organic gold/charcoal veining)
  const mCanvas = document.createElement("canvas");
  mCanvas.width = 512;
  mCanvas.height = 512;
  const mCtx = mCanvas.getContext("2d")!;
  mCtx.fillStyle = "#EAE4DA";
  mCtx.fillRect(0, 0, 512, 512);
  const randM = seededRand(404);
  for (let i = 0; i < 42; i++) {
    mCtx.beginPath();
    let x = randM() * 512;
    let y = randM() * 512;
    mCtx.moveTo(x, y);
    for (let s = 0; s < 14; s++) {
      x += (randM() - 0.35) * 70;
      y += (randM() - 0.5) * 52;
      mCtx.lineTo(x, y);
    }
    const isGold = randM() > 0.65;
    mCtx.strokeStyle = isGold
      ? `rgba(176, 141, 86, ${0.15 + randM() * 0.25})`
      : `rgba(110, 102, 92, ${0.14 + randM() * 0.28})`;
    mCtx.lineWidth = 1 + randM() * 4.5;
    mCtx.stroke();
  }
  const marbleMap = track(configureTexture(mCanvas, 1.5, 1.5, true));

  // 5. Woven Bouclé Linen (Color + Bump)
  const bCanvas = document.createElement("canvas");
  bCanvas.width = 256;
  bCanvas.height = 256;
  const bCtx = bCanvas.getContext("2d")!;
  bCtx.fillStyle = "#E8DFD2";
  bCtx.fillRect(0, 0, 256, 256);
  const bBumpCanvas = document.createElement("canvas");
  bBumpCanvas.width = 256;
  bBumpCanvas.height = 256;
  const bbCtx = bBumpCanvas.getContext("2d")!;
  bbCtx.fillStyle = "#888888";
  bbCtx.fillRect(0, 0, 256, 256);
  const randB = seededRand(505);
  for (let i = 0; i < 2400; i++) {
    const x = randB() * 256;
    const y = randB() * 256;
    const r = 1 + randB() * 2.2;
    bCtx.fillStyle =
      randB() > 0.5 ? "rgba(255, 250, 244, 0.45)" : "rgba(196, 183, 166, 0.42)";
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();

    const bv = randB() > 0.5 ? 215 : 85;
    bbCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bbCtx.fillRect(x, y, 2, 2);
  }
  const boucleMap = track(configureTexture(bCanvas, 4, 4, true));
  const boucleBump = track(configureTexture(bBumpCanvas, 4, 4, false));

  // 6. Woven Wool Area Rug
  const rCanvas = document.createElement("canvas");
  rCanvas.width = 256;
  rCanvas.height = 256;
  const rCtx = rCanvas.getContext("2d")!;
  rCtx.fillStyle = "#CBBFA9";
  rCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) {
    rCtx.fillStyle =
      y % 8 === 0 ? "rgba(250, 244, 234, 0.28)" : "rgba(145, 130, 108, 0.22)";
    rCtx.fillRect(0, y, 256, 2);
  }
  for (let x = 0; x < 256; x += 6) {
    rCtx.fillStyle = "rgba(110, 98, 82, 0.14)";
    rCtx.fillRect(x, 0, 2, 256);
  }
  const rugMap = track(configureTexture(rCanvas, 3, 2, true));

  // 7. Minimalist Sculptural Abstract Canvas Art
  const aCanvas = document.createElement("canvas");
  aCanvas.width = 512;
  aCanvas.height = 384;
  const aCtx = aCanvas.getContext("2d")!;
  const aGrad = aCtx.createLinearGradient(0, 0, 512, 384);
  aGrad.addColorStop(0, "#E7DDD0");
  aGrad.addColorStop(0.55, "#CFC0AB");
  aGrad.addColorStop(1, "#B89E7C");
  aCtx.fillStyle = aGrad;
  aCtx.fillRect(0, 0, 512, 384);
  // Subtle geometric impasto blocks
  aCtx.fillStyle = "rgba(248, 242, 232, 0.65)";
  aCtx.fillRect(42, 46, 220, 286);
  aCtx.fillStyle = "rgba(145, 118, 84, 0.34)";
  aCtx.fillRect(210, 110, 248, 198);
  aCtx.fillStyle = "rgba(42, 38, 34, 0.22)";
  aCtx.beginPath();
  aCtx.arc(320, 175, 88, 0, Math.PI * 2);
  aCtx.fill();
  aCtx.strokeStyle = "rgba(184, 149, 88, 0.55)";
  aCtx.lineWidth = 3;
  aCtx.beginPath();
  aCtx.moveTo(64, 290);
  aCtx.quadraticCurveTo(240, 140, 448, 220);
  aCtx.stroke();
  const artworkMap = track(configureTexture(aCanvas, 1, 1, true));
  artworkMap.wrapS = THREE.ClampToEdgeWrapping;
  artworkMap.wrapT = THREE.ClampToEdgeWrapping;

  // 8. Twilight Architectural Sky Dome Gradient
  const sCanvas = document.createElement("canvas");
  sCanvas.width = 64;
  sCanvas.height = 512;
  const sCtx = sCanvas.getContext("2d")!;
  const skyGrad = sCtx.createLinearGradient(0, 0, 0, 512);
  skyGrad.addColorStop(0.0, "#101B33"); // Deep dusk indigo zenith
  skyGrad.addColorStop(0.28, "#21365A"); // Calm twilight blue
  skyGrad.addColorStop(0.46, "#586D8E"); // Dusty slate horizon
  skyGrad.addColorStop(0.54, "#C5A894"); // Warm champagne dusk glow
  skyGrad.addColorStop(0.62, "#8D7563"); // Soft ground bounce
  skyGrad.addColorStop(1.0, "#1A1815");
  sCtx.fillStyle = skyGrad;
  sCtx.fillRect(0, 0, 64, 512);
  const skyMap = track(configureTexture(sCanvas, 1, 1, true));
  skyMap.wrapS = THREE.RepeatWrapping;
  skyMap.wrapT = THREE.ClampToEdgeWrapping;

  return {
    travertineMap,
    travertineBump,
    limewashMap,
    limewashBump,
    walnutMap,
    walnutBump,
    marbleMap,
    boucleMap,
    boucleBump,
    rugMap,
    artworkMap,
    skyMap,
    dispose: () => {
      textures.forEach((t) => t.dispose());
    },
  };
}
