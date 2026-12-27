import * as THREE from "three";
import { createArchitecturalTextures } from "./textures";

export type FinishPalette = "travertine" | "walnut" | "alabaster";

export interface BuiltVilla {
  scene: THREE.Scene;
  pivotDoor: THREE.Group;
  slidingDoorLeft: THREE.Group;
  slidingDoorRight: THREE.Group;
  waterMesh: THREE.Mesh;
  waterBasePositions: Float32Array;
  pendantGroup: THREE.Group;
  applyPalette: (palette: FinishPalette) => void;
  dispose: () => void;
}

/**
 * Helper to create rounded/chamfered architectural cushions and organic forms.
 */
function makeOliveTree(
  x: number,
  z: number,
  scale = 1,
  trunkMat: THREE.Material,
  foliageMat: THREE.Material,
  foliageLightMat: THREE.Material
): THREE.Group {
  const tree = new THREE.Group();
  tree.position.set(x, 0, z);
  tree.scale.setScalar(scale);

  // Main trunk
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.22, 2.1, 10),
    trunkMat
  );
  trunk.position.y = 1.05;
  trunk.rotation.z = 0.06;
  trunk.castShadow = true;
  tree.add(trunk);

  // Branch forks
  const branches: [number, number, number, number, number][] = [
    [0.18, 2.1, 0.05, 0.45, 0.2],
    [-0.18, 2.0, -0.08, -0.48, -0.15],
    [0.02, 2.15, -0.18, 0.12, -0.52],
    [-0.04, 2.05, 0.18, -0.15, 0.45],
  ];
  branches.forEach(([bx, by, bz, rz, rx]) => {
    const b = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.09, 1.15, 8),
      trunkMat
    );
    b.position.set(bx, by, bz);
    b.rotation.set(rx, 0, rz);
    b.castShadow = true;
    tree.add(b);
  });

  // Layered sage-olive foliage clusters
  const puffs: [number, number, number, number, boolean][] = [
    [0, 2.85, 0, 0.92, false],
    [0.65, 2.65, 0.35, 0.68, true],
    [-0.72, 2.58, -0.25, 0.72, false],
    [0.35, 2.75, -0.65, 0.66, true],
    [-0.35, 2.85, 0.58, 0.62, true],
    [0.92, 2.45, -0.2, 0.52, false],
    [-0.55, 3.05, 0.18, 0.55, true],
    [0.2, 3.22, 0.15, 0.6, false],
  ];
  const puffGeo = new THREE.IcosahedronGeometry(1, 2);
  puffs.forEach(([px, py, pz, pr, light]) => {
    const mesh = new THREE.Mesh(
      puffGeo,
      light ? foliageLightMat : foliageMat
    );
    mesh.position.set(px, py, pz);
    mesh.scale.set(pr * 1.15, pr * 0.72, pr * 1.05);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    tree.add(mesh);
  });

  return tree;
}

/**
 * Constructs a complete, proportionally accurate, real-time 3D luxury villa:
 * - Exterior twilight walkway + olive trees + bollard lights
 * - Animated walnut pivot front door (z = +6)
 * - Double-height warm limewash foyer (z = +6 .. +1)
 * - Bouclé living salon with curved sofa, coffee table, abstract canvas art (z = +1 .. -6.5)
 * - Open-plan Calacatta marble & fluted walnut kitchen (z = -6.5 .. -13.2)
 * - Animated sliding bronze glass patio doors (z = -13.2)
 * - Mirror-still animated twilight reflecting pool & olive terrace (z = -13.2 .. -23)
 */
export function buildArchitecturalVilla(): BuiltVilla {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#141c2c");
  scene.fog = new THREE.FogExp2("#182132", 0.016);

  const tex = createArchitecturalTextures();

  // Shared materials (stored for live palette switching)
  const travertineMat = new THREE.MeshStandardMaterial({
    map: tex.travertineMap,
    bumpMap: tex.travertineBump,
    bumpScale: 0.025,
    color: new THREE.Color("#ebe2d4"),
    roughness: 0.42,
    metalness: 0.04,
  });

  const plasterMat = new THREE.MeshStandardMaterial({
    map: tex.limewashMap,
    bumpMap: tex.limewashBump,
    bumpScale: 0.03,
    color: new THREE.Color("#efe6d8"),
    roughness: 0.88,
    metalness: 0.0,
  });

  const exteriorStoneMat = new THREE.MeshStandardMaterial({
    map: tex.travertineMap,
    bumpMap: tex.travertineBump,
    bumpScale: 0.035,
    color: new THREE.Color("#d9ccb8"),
    roughness: 0.65,
    metalness: 0.02,
  });

  const walnutMat = new THREE.MeshStandardMaterial({
    map: tex.walnutMap,
    bumpMap: tex.walnutBump,
    bumpScale: 0.04,
    color: new THREE.Color("#8a6142"),
    roughness: 0.52,
    metalness: 0.06,
  });

  const bronzeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#2a221b"),
    roughness: 0.35,
    metalness: 0.78,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#c9a566"),
    roughness: 0.24,
    metalness: 0.9,
  });

  const marbleMat = new THREE.MeshStandardMaterial({
    map: tex.marbleMap,
    color: new THREE.Color("#f3eee6"),
    roughness: 0.16,
    metalness: 0.06,
  });

  const boucleMat = new THREE.MeshStandardMaterial({
    map: tex.boucleMap,
    bumpMap: tex.boucleBump,
    bumpScale: 0.035,
    color: new THREE.Color("#f0e8dc"),
    roughness: 0.94,
    metalness: 0.0,
  });

  const cushionDarkMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#564c42"),
    roughness: 0.92,
  });

  const cushionWarmMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#b89e7c"),
    roughness: 0.9,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#dce8f0"),
    transparent: true,
    opacity: 0.24,
    roughness: 0.05,
    metalness: 0.15,
    reflectivity: 0.9,
    depthWrite: false,
  });

  const coveGlowMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#ffe0ad"),
  });

  const trunkMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#59493b"),
    roughness: 0.95,
  });

  const foliageMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#4a5d42"),
    roughness: 0.85,
  });

  const foliageLightMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#687c5d"),
    roughness: 0.82,
  });

  const darkGardenMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#1f281d"),
    roughness: 0.98,
  });

  // Helper to place solid walls cleanly
  const addBox = (
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    mat: THREE.Material,
    parent: THREE.Object3D = scene,
    shadow = true
  ) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (shadow) {
      m.castShadow = true;
      m.receiveShadow = true;
    }
    parent.add(m);
    return m;
  };

  // =========================================================================
  // 1. TWILIGHT SKY DOME & LIGHTING RIG
  // =========================================================================
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(75, 32, 24),
    new THREE.MeshBasicMaterial({
      map: tex.skyMap,
      side: THREE.BackSide,
      fog: false,
    })
  );
  scene.add(skyDome);

  // Soft twilight ambient hemisphere light
  const hemiLight = new THREE.HemisphereLight("#8da8d4", "#6e5842", 0.72);
  scene.add(hemiLight);

  // Soft moonlight / dusk directional fill
  const moonLight = new THREE.DirectionalLight("#adc6ec", 0.65);
  moonLight.position.set(14, 22, 18);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(1024, 1024);
  moonLight.shadow.camera.near = 2;
  moonLight.shadow.camera.far = 65;
  moonLight.shadow.camera.left = -20;
  moonLight.shadow.camera.right = 20;
  moonLight.shadow.camera.top = 20;
  moonLight.shadow.camera.bottom = -20;
  moonLight.shadow.bias = -0.0005;
  scene.add(moonLight);

  // Warm interior glow pools guiding you inside through every room
  const warmLights: [number, number, number, number, number][] = [
    [0, 3.6, 8.2, 26, 14], // Exterior canopy downlight spilling out front door
    [0, 3.85, 3.5, 38, 14], // Foyer cove light
    [0, 3.75, -2.5, 48, 16], // Main living salon glow
    [-3.8, 3.4, -2.5, 22, 10], // Painting gallery spotlight bounce
    [1.8, 3.65, -9.8, 44, 14], // Kitchen ceiling warmth
    [1.5, 0.7, -9.6, 16, 7], // Under-island LED floor wash
    [0, 2.2, -16.2, 18, 14], // Exterior terrace spill light
  ];
  warmLights.forEach(([lx, ly, lz, intensity, distance]) => {
    const p = new THREE.PointLight("#ffcf8f", intensity, distance, 1.8);
    p.position.set(lx, ly, lz);
    scene.add(p);
  });

  // Subtle aqua-gold pool underwater light
  const poolLight = new THREE.PointLight("#5bb5b8", 22, 14, 1.6);
  poolLight.position.set(0, -0.1, -18.2);
  scene.add(poolLight);

  // =========================================================================
  // 2. CONTINUOUS GROUND, WALKWAY & SURROUNDING GARDEN
  // =========================================================================
  // Outer dark lawn/landscape plane
  const lawn = new THREE.Mesh(
    new THREE.PlaneGeometry(120, 120),
    darkGardenMat
  );
  lawn.rotation.x = -Math.PI / 2;
  lawn.position.y = -0.18;
  lawn.receiveShadow = true;
  scene.add(lawn);

  // Continuous interior + entrance + terrace travertine floor
  // Exterior approach walkway (z = +18 .. +6)
  addBox(4.8, 0.22, 12.2, 0, -0.11, 12.1, exteriorStoneMat);
  // Subtle wide landing step before doorway
  addBox(8.6, 0.14, 3.2, 0, -0.04, 7.6, exteriorStoneMat);
  // Interior main continuous slab (z = +6 .. -13.4, x = -7.2 .. +7.2)
  addBox(14.4, 0.16, 19.6, 0, -0.08, -3.7, travertineMat);
  // Rear terrace around reflecting pool (z = -13.4 .. -24)
  addBox(16.0, 0.16, 2.2, 0, -0.08, -14.3, exteriorStoneMat); // near strip
  addBox(4.2, 0.16, 8.8, -5.9, -0.08, -19.8, exteriorStoneMat); // left deck
  addBox(4.2, 0.16, 8.8, 5.9, -0.08, -19.8, exteriorStoneMat); // right deck
  addBox(16.0, 0.16, 2.4, 0, -0.08, -24.4, exteriorStoneMat); // far coping

  // Path brass bollard lights along entrance walkway
  [9.5, 12.8, 15.8].forEach((bz) => {
    [-2.75, 2.75].forEach((bx) => {
      addBox(0.1, 0.58, 0.1, bx, 0.29, bz, bronzeMat);
      const bulb = new THREE.Mesh(
        new THREE.BoxGeometry(0.11, 0.08, 0.11),
        coveGlowMat
      );
      bulb.position.set(bx, 0.5, bz);
      scene.add(bulb);
      const bl = new THREE.PointLight("#ffd292", 3.2, 4.5, 2);
      bl.position.set(bx, 0.5, bz);
      scene.add(bl);
    });
  });

  // Low landscaped hedges flanking entrance walkway
  [-3.8, 3.8].forEach((hx) => {
    addBox(1.8, 0.55, 10.5, hx, 0.25, 12.6, foliageMat);
    addBox(1.2, 0.85, 6.2, hx + (hx < 0 ? -0.9 : 0.9), 0.35, 11.4, foliageLightMat);
  });

  // Sculptural olive trees (front + rear courtyard)
  scene.add(makeOliveTree(-5.2, 10.5, 1.05, trunkMat, foliageMat, foliageLightMat));
  scene.add(makeOliveTree(5.2, 10.5, 1.0, trunkMat, foliageMat, foliageLightMat));
  scene.add(makeOliveTree(-5.9, -18.5, 1.15, trunkMat, foliageMat, foliageLightMat));
  scene.add(makeOliveTree(5.9, -19.2, 1.05, trunkMat, foliageMat, foliageLightMat));

  // =========================================================================
  // 3. ARCHITECTURAL SHELL, CANOPY, WALLS & RECESSED LED COVE CEILING
  // =========================================================================
  const WALL_H = 4.25;

  // Front facade left & right limestone piers (leaving wide central doorway x = -2.2 .. +2.2)
  addBox(1.3, WALL_H, 1.1, -2.85, WALL_H / 2, 6.2, exteriorStoneMat);
  addBox(1.3, WALL_H, 1.1, 2.85, WALL_H / 2, 6.2, exteriorStoneMat);
  // Left & right wing exterior walls + glazing
  addBox(3.7, WALL_H, 0.35, -5.35, WALL_H / 2, 6.0, exteriorStoneMat);
  addBox(3.7, WALL_H, 0.35, 5.35, WALL_H / 2, 6.0, exteriorStoneMat);
  // Front canopy overhang
  addBox(8.2, 0.55, 3.6, 0, WALL_H + 0.12, 7.2, exteriorStoneMat);
  // Flat cantilevered wing rooflines
  addBox(16.0, 0.42, 20.0, 0, WALL_H + 0.21, -3.7, exteriorStoneMat);
  // Warm soffit glow strip under front canopy
  addBox(5.2, 0.04, 0.12, 0, WALL_H - 0.14, 8.2, coveGlowMat, scene, false);

  // Interior ceiling plane (warm matte alabaster)
  const ceilMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#f0e9dd"),
    roughness: 0.92,
  });
  addBox(14.0, 0.12, 19.2, 0, WALL_H - 0.06, -3.7, ceilMat, scene, false);

  // Recessed LED cove glowing halo frames inside Foyer, Living Salon, and Kitchen
  const addCoveRect = (w: number, d: number, cx: number, cz: number) => {
    const t = 0.09;
    const y = WALL_H - 0.16;
    addBox(w, 0.05, t, cx, y, cz - d / 2, coveGlowMat, scene, false);
    addBox(w, 0.05, t, cx, y, cz + d / 2, coveGlowMat, scene, false);
    addBox(t, 0.05, d, cx - w / 2, y, cz, coveGlowMat, scene, false);
    addBox(t, 0.05, d, cx + w / 2, y, cz, coveGlowMat, scene, false);
  };
  addCoveRect(4.4, 3.6, 0, 3.4); // Foyer cove
  addCoveRect(7.4, 5.4, -0.6, -2.6); // Salon cove
  addCoveRect(6.2, 4.4, 1.4, -9.8); // Kitchen cove

  // Side interior walls (continuous limewash plaster)
  addBox(0.35, WALL_H, 19.6, -7.0, WALL_H / 2, -3.7, plasterMat);
  addBox(0.35, WALL_H, 19.6, 7.0, WALL_H / 2, -3.7, plasterMat);

  // Subtle architectural wing-wall pillar defining foyer -> living room (leaving generous open center!)
  addBox(1.8, WALL_H, 0.45, -4.6, WALL_H / 2, 0.9, plasterMat);
  addBox(1.8, WALL_H, 0.45, 4.6, WALL_H / 2, 0.9, plasterMat);

  // Front Doorway Bronze Frame + Side Glass Panels
  addBox(0.14, 3.7, 0.22, -2.18, 1.85, 6.0, bronzeMat);
  addBox(0.14, 3.7, 0.22, 2.18, 1.85, 6.0, bronzeMat);
  addBox(4.5, 0.16, 0.24, 0, 3.72, 6.0, bronzeMat);
  // Fixed sidelights
  addBox(0.08, 3.65, 0.12, -1.05, 1.825, 6.0, bronzeMat);
  addBox(0.08, 3.65, 0.12, 1.05, 1.825, 6.0, bronzeMat);
  const leftSideGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(1.06, 3.6),
    glassMat
  );
  leftSideGlass.position.set(-1.62, 1.82, 6.0);
  scene.add(leftSideGlass);
  const rightSideGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(1.06, 3.6),
    glassMat
  );
  rightSideGlass.position.set(1.62, 1.82, 6.0);
  scene.add(rightSideGlass);

  // ANIMATED GRAND WALNUT PIVOT FRONT DOOR (swings open on scroll!)
  const pivotDoor = new THREE.Group();
  pivotDoor.position.set(0.65, 0, 6.0); // offset hinge pivot
  const doorSlab = new THREE.Mesh(
    new THREE.BoxGeometry(1.98, 3.62, 0.1),
    walnutMat
  );
  doorSlab.position.set(-0.65, 1.81, 0);
  doorSlab.castShadow = true;
  doorSlab.receiveShadow = true;
  pivotDoor.add(doorSlab);
  // Vertical brushed brass door pull (both sides)
  const pullFront = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.02, 1.35, 12),
    brassMat
  );
  pullFront.position.set(-1.42, 1.55, 0.09);
  pivotDoor.add(pullFront);
  const pullBack = pullFront.clone();
  pullBack.position.z = -0.09;
  pivotDoor.add(pullBack);
  scene.add(pivotDoor);

  // =========================================================================
  // 4. FOYER CONSOLE TABLES & BRASS SCONCES (z = +3.5)
  // =========================================================================
  [-3.8, 3.8].forEach((cx) => {
    const isLeft = cx < 0;
    // Console slab + fluted legs
    addBox(0.55, 0.08, 1.7, cx + (isLeft ? -2.7 : 2.7), 0.84, 3.5, travertineMat);
    addBox(0.42, 0.82, 0.22, cx + (isLeft ? -2.7 : 2.7), 0.41, 2.9, travertineMat);
    addBox(0.42, 0.82, 0.22, cx + (isLeft ? -2.7 : 2.7), 0.41, 4.1, travertineMat);
    // Ceramic vessel on console
    const vase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.16, 0.44, 16),
      plasterMat
    );
    vase.position.set(cx + (isLeft ? -2.7 : 2.7), 1.1, 3.5);
    vase.castShadow = true;
    scene.add(vase);
    // Warm alabaster wall sconce
    addBox(0.1, 0.5, 0.16, isLeft ? -6.78 : 6.78, 2.15, 3.5, coveGlowMat, scene, false);
  });

  // =========================================================================
  // 5. MAIN BOUCLÉ LIVING SALON (z = +1 .. -6.5)
  // =========================================================================
  // Woven wool area rug
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.03, 4.6),
    new THREE.MeshStandardMaterial({
      map: tex.rugMap,
      roughness: 0.96,
    })
  );
  rug.position.set(-1.6, 0.015, -2.5);
  rug.receiveShadow = true;
  scene.add(rug);

  // Sculptural Abstract Canvas Art on Hero Left Wall (x = -6.76)
  const artFrame = new THREE.Group();
  artFrame.position.set(-6.76, 2.15, -2.5);
  const frameBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 2.15, 2.95),
    bronzeMat
  );
  artFrame.add(frameBox);
  const canvasMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.8, 2.0),
    new THREE.MeshStandardMaterial({
      map: tex.artworkMap,
      roughness: 0.78,
    })
  );
  canvasMesh.rotation.y = Math.PI / 2;
  canvasMesh.position.x = 0.045;
  artFrame.add(canvasMesh);
  scene.add(artFrame);

  // Sculptural Low-Profile Bouclé Sofa (facing right toward open view)
  const sofa = new THREE.Group();
  sofa.position.set(-3.4, 0, -2.5);
  addBox(1.15, 0.42, 3.3, 0, 0.23, 0, boucleMat, sofa); // base seat
  addBox(0.32, 0.78, 3.3, -0.45, 0.45, 0, boucleMat, sofa); // backrest
  addBox(1.15, 0.62, 0.3, 0, 0.36, -1.55, boucleMat, sofa); // left arm
  addBox(1.15, 0.62, 0.3, 0, 0.36, 1.55, boucleMat, sofa); // right arm
  // Accent pillows
  [
    [-0.18, 0.58, -1.05, 0.22, cushionDarkMat],
    [-0.16, 0.56, -0.58, -0.14, cushionWarmMat],
    [-0.18, 0.58, 1.05, -0.22, cushionDarkMat],
    [-0.16, 0.56, 0.52, 0.16, cushionWarmMat],
  ].forEach(([px, py, pz, ry, mat]) => {
    const p = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.42, 0.44),
      mat as THREE.Material
    );
    p.position.set(px as number, py as number, pz as number);
    p.rotation.y = ry as number;
    p.rotation.z = 0.18;
    p.castShadow = true;
    sofa.add(p);
  });
  scene.add(sofa);

  // Secondary Bouclé Chaise / Lounge Chair
  const chair = new THREE.Group();
  chair.position.set(-1.3, 0, -4.4);
  chair.rotation.y = 0.55;
  addBox(0.95, 0.4, 0.95, 0, 0.22, 0, boucleMat, chair);
  addBox(0.28, 0.76, 0.95, -0.35, 0.42, 0, boucleMat, chair);
  scene.add(chair);

  // Monolithic Round Travertine & Walnut Coffee Table
  const table = new THREE.Group();
  table.position.set(-1.5, 0, -2.25);
  const topSlab = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92, 0.92, 0.1, 32),
    travertineMat
  );
  topSlab.position.y = 0.39;
  topSlab.castShadow = true;
  topSlab.receiveShadow = true;
  table.add(topSlab);
  [
    [-0.36, -0.24],
    [0.36, -0.24],
    [0, 0.38],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.18, 0.36, 16),
      walnutMat
    );
    leg.position.set(lx, 0.18, lz);
    leg.castShadow = true;
    table.add(leg);
  });
  // Sculptural ceramic bowl & art books on coffee table
  const bowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.12, 0.12, 20),
    plasterMat
  );
  bowl.position.set(-0.2, 0.5, -0.1);
  table.add(bowl);
  addBox(0.36, 0.045, 0.28, 0.26, 0.46, 0.15, cushionDarkMat, table);
  addBox(0.28, 0.035, 0.22, 0.26, 0.5, 0.15, boucleMat, table);
  scene.add(table);

  // Minimalist Glowing Brass Ring Chandelier
  const chandelier = new THREE.Group();
  chandelier.position.set(-1.4, 3.25, -2.4);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.85, 0.025, 16, 64),
    brassMat
  );
  ring.rotation.x = Math.PI / 2;
  chandelier.add(ring);
  const ringGlow = new THREE.Mesh(
    new THREE.TorusGeometry(0.83, 0.014, 10, 64),
    coveGlowMat
  );
  ringGlow.rotation.x = Math.PI / 2;
  ringGlow.position.y = -0.02;
  chandelier.add(ringGlow);
  scene.add(chandelier);

  // Tall floor brass lamp beside sofa
  const floorLamp = new THREE.Group();
  floorLamp.position.set(-4.0, 0, -0.65);
  const lampStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.022, 1.55, 12),
    brassMat
  );
  lampStem.position.y = 0.78;
  floorLamp.add(lampStem);
  const lampShade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.24, 0.28, 24),
    coveGlowMat
  );
  lampShade.position.y = 1.6;
  floorLamp.add(lampShade);
  scene.add(floorLamp);

  // =========================================================================
  // 6. OPEN-PLAN KITCHEN & CALACATTA MARBLE ISLAND (z = -7.5 .. -12.8)
  // =========================================================================
  // Full-height Fluted American Walnut Cabinetry Wall (right side x = +5.95)
  addBox(0.85, 3.65, 5.4, 6.42, 1.825, -9.8, walnutMat);
  // Warm backlit marble backsplash niche
  addBox(0.12, 1.05, 3.2, 5.96, 1.48, -9.8, marbleMat);
  addBox(0.06, 0.05, 3.15, 5.94, 1.98, -9.8, coveGlowMat, scene, false);

  // Monolithic Calacatta Marble Waterfall Island
  const island = new THREE.Group();
  island.position.set(2.3, 0, -9.8);
  addBox(1.25, 0.94, 4.0, 0, 0.47, 0, marbleMat, island);
  // Warm recessed under-counter LED strip
  addBox(0.05, 0.06, 3.8, -0.64, 0.86, 0, coveGlowMat, island, false);
  // Minimalist brushed brass gooseneck faucet
  const faucet = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.02, 0.38, 12),
    brassMat
  );
  faucet.position.set(0.15, 1.12, -0.5);
  island.add(faucet);
  const spout = new THREE.Mesh(
    new THREE.TorusGeometry(0.12, 0.02, 10, 20, Math.PI),
    brassMat
  );
  spout.position.set(0.03, 1.29, -0.5);
  island.add(spout);
  scene.add(island);

  // 4 Sculptural Walnut & Linen Bar Stools
  [-11.15, -10.25, -9.35, -8.45].forEach((sz) => {
    const stool = new THREE.Group();
    stool.position.set(1.3, 0, sz);
    const seat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.21, 0.2, 0.08, 18),
      boucleMat
    );
    seat.position.y = 0.66;
    seat.castShadow = true;
    stool.add(seat);
    [
      [-0.12, -0.12],
      [0.12, -0.12],
      [-0.12, 0.12],
      [0.12, 0.12],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02, 0.016, 0.65, 8),
        walnutMat
      );
      leg.position.set(lx, 0.325, lz);
      stool.add(leg);
    });
    scene.add(stool);
  });

  // 3 Minimalist Brass Pendant Lights above Island
  const pendantGroup = new THREE.Group();
  [-10.9, -9.8, -8.7].forEach((pz) => {
    const rod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 1.75, 8),
      brassMat
    );
    rod.position.set(2.3, 3.35, pz);
    pendantGroup.add(rod);
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.26, 0.06, 24),
      brassMat
    );
    disc.position.set(2.3, 2.48, pz);
    pendantGroup.add(disc);
    const glow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.03, 20),
      coveGlowMat
    );
    glow.position.set(2.3, 2.44, pz);
    pendantGroup.add(glow);
  });
  scene.add(pendantGroup);

  // =========================================================================
  // 7. REAR WALL & ANIMATED SLIDING BRONZE GLASS PATIO DOORS (z = -13.2)
  // =========================================================================
  addBox(3.4, WALL_H, 0.35, -5.3, WALL_H / 2, -13.2, plasterMat);
  addBox(3.4, WALL_H, 0.35, 5.3, WALL_H / 2, -13.2, plasterMat);
  addBox(7.6, 0.65, 0.36, 0, WALL_H - 0.325, -13.2, plasterMat);

  // Sliding door panels (slide open sideways smoothly as camera approaches!)
  const makeSlidingPanel = (x: number) => {
    const g = new THREE.Group();
    g.position.set(x, 0, -13.2);
    addBox(0.1, 3.6, 0.12, -1.0, 1.8, 0, bronzeMat, g, false);
    addBox(0.1, 3.6, 0.12, 1.0, 1.8, 0, bronzeMat, g, false);
    addBox(2.1, 0.1, 0.12, 0, 3.55, 0, bronzeMat, g, false);
    addBox(2.1, 0.08, 0.12, 0, 0.04, 0, bronzeMat, g, false);
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(1.92, 3.45), glassMat);
    pane.position.set(0, 1.8, 0);
    g.add(pane);
    return g;
  };
  const slidingDoorLeft = makeSlidingPanel(-1.0);
  const slidingDoorRight = makeSlidingPanel(1.0);
  scene.add(slidingDoorLeft);
  scene.add(slidingDoorRight);

  // Sheer linen curtains flanking rear patio portal
  addBox(0.55, 3.7, 0.25, -3.55, 1.85, -12.95, boucleMat, scene, false);
  addBox(0.55, 3.7, 0.25, 3.55, 1.85, -12.95, boucleMat, scene, false);

  // =========================================================================
  // 8. TWILIGHT REFLECTING POOL & COURTYARD SANCTUARY (z = -15 .. -24)
  // =========================================================================
  // Pool recessed dark stone basin
  const poolBasin = new THREE.Mesh(
    new THREE.BoxGeometry(7.6, 0.65, 8.8),
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1b3f47"),
      roughness: 0.7,
    })
  );
  poolBasin.position.set(0, -0.52, -19.8);
  scene.add(poolBasin);

  // Animated Rippling Mirror Water Surface
  const waterGeo = new THREE.PlaneGeometry(7.5, 8.7, 28, 28);
  waterGeo.rotateX(-Math.PI / 2);
  const waterBasePositions = new Float32Array(
    waterGeo.attributes.position.array
  );
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#2b6e78"),
    roughness: 0.06,
    metalness: 0.25,
    transmission: 0.35,
    transparent: true,
    opacity: 0.86,
    reflectivity: 1.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });
  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.position.set(0, -0.06, -19.8);
  scene.add(waterMesh);

  // Low monolithic travertine poolside bench
  addBox(0.75, 0.52, 3.0, -5.2, 0.26, -16.8, exteriorStoneMat);
  // Warm glow strip beneath rear bench
  addBox(0.06, 0.06, 2.85, -4.85, 0.04, -16.8, coveGlowMat, scene, false);

  // Distant low architectural limestone courtyard boundary wall with uplight strip
  addBox(20.0, 2.2, 0.45, 0, 1.05, -26.2, exteriorStoneMat);
  addBox(12.0, 0.06, 0.08, 0, 0.14, -25.9, coveGlowMat, scene, false);

  // Live Palette Switcher
  const applyPalette = (palette: FinishPalette) => {
    if (palette === "travertine") {
      travertineMat.color.set("#ebe2d4");
      plasterMat.color.set("#efe6d8");
      exteriorStoneMat.color.set("#d9ccb8");
      walnutMat.color.set("#8a6142");
      marbleMat.color.set("#f3eee6");
      brassMat.color.set("#c9a566");
      boucleMat.color.set("#f0e8dc");
    } else if (palette === "walnut") {
      travertineMat.color.set("#bfb09c");
      plasterMat.color.set("#d6c7b4");
      exteriorStoneMat.color.set("#b3a18b");
      walnutMat.color.set("#5c3a23");
      marbleMat.color.set("#ded4c5");
      brassMat.color.set("#d4a45c");
      boucleMat.color.set("#dfd4c4");
    } else {
      travertineMat.color.set("#f5f3ef");
      plasterMat.color.set("#f9f7f3");
      exteriorStoneMat.color.set("#eae6df");
      walnutMat.color.set("#a8896d");
      marbleMat.color.set("#ffffff");
      brassMat.color.set("#d8c298");
      boucleMat.color.set("#faf8f5");
    }
  };

  const dispose = () => {
    tex.dispose();
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
  };

  return {
    scene,
    pivotDoor,
    slidingDoorLeft,
    slidingDoorRight,
    waterMesh,
    waterBasePositions,
    pendantGroup,
    applyPalette,
    dispose,
  };
}
