/**
 * SARTHAK CHAUDHARY — PROFESSIONAL EDITORIAL PORTFOLIO
 * Luxury Futuristic Design System: Obsidian Black × Wine Red × Crimson × Metallic Gold
 * 
 * Features:
 * 1. 3×3×3 Mechanical Smoked-Glass Cube Opening Sequence:
 *    - 27 individual smaller cube sections (cubies) in a physically convincing 3×3×3 grid
 *    - Semi-transparent smoked glass (PBR MeshPhysicalMaterial with refraction & 65% transparency)
 *    - Black chrome metallic frames with thin shining metallic gold light strips
 *    - Internal mechanical framework with gold connector nodes visible through glass
 *    - Glowing crimson-red internal core illumination shining through the translucent sections
 *    - Coordinated mechanical separation & symmetrical outer panel unfolding
 * 2. Realistic Anatomical Human Hand & Luxury Portfolio Folder Reveal:
 *    - Natural skin PBR shader, natural finger positioning supporting the folder securely
 *    - Dark walnut & embossed metallic gold "PORTFOLIO" typography
 * 3. Consistent Luxury Futuristic Design System Across Website & Hero Sculpture
 * 4. Interactive Controls: Skip Intro (ESC), SessionStorage Memory, Reduced Motion, Footer Replay
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // Check user reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --------------------------------------------------------------------------
  // 1. PROCEDURAL TEXTURE GENERATORS
  // --------------------------------------------------------------------------

  /**
   * Generates a high-resolution dark walnut wood texture procedurally
   */
  const createWalnutWoodTexture = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Base espresso & deep wine-tinted walnut gradient
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, '#1c0d08');
    grad.addColorStop(0.35, '#2e160d');
    grad.addColorStop(0.7, '#3e1d10');
    grad.addColorStop(1, '#150904');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Procedural organic wood grain lines
    ctx.lineWidth = 1.2;
    for (let y = 0; y < 512; y += 4) {
      const alpha = 0.08 + Math.sin(y * 0.05) * 0.04;
      ctx.strokeStyle = y % 8 === 0 ? `rgba(14, 6, 3, ${alpha * 1.6})` : `rgba(164, 102, 54, ${alpha})`;
      ctx.beginPath();
      for (let x = 0; x < 512; x += 16) {
        const noise = Math.sin(x * 0.02 + y * 0.03) * 6 + Math.cos(x * 0.04) * 3;
        if (x === 0) ctx.moveTo(x, y + noise);
        else ctx.lineTo(x, y + noise);
      }
      ctx.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1.5, 1.5);
    return texture;
  };

  /**
   * Generates the embossed metallic gold & dark walnut cover for the PORTFOLIO folder
   */
  const createPortfolioCoverTexture = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    // 1. Rich roasted walnut background
    const bgGrad = ctx.createLinearGradient(0, 0, 1024, 1024);
    bgGrad.addColorStop(0, '#160a05');
    bgGrad.addColorStop(0.35, '#241209');
    bgGrad.addColorStop(0.7, '#32190d');
    bgGrad.addColorStop(1, '#110603');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle natural wood grain
    ctx.lineWidth = 1.5;
    for (let y = 0; y < 1024; y += 6) {
      const alpha = 0.06 + Math.sin(y * 0.03) * 0.04;
      ctx.strokeStyle = `rgba(180, 115, 65, ${alpha})`;
      ctx.beginPath();
      for (let x = 0; x < 1024; x += 32) {
        const noise = Math.sin(x * 0.015 + y * 0.02) * 8;
        if (x === 0) ctx.moveTo(x, y + noise);
        else ctx.lineTo(x, y + noise);
      }
      ctx.stroke();
    }

    // 2. Polished Shining Metallic Gold Frame
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#D4AF37';
    ctx.strokeRect(34, 34, 956, 956);

    // Inner delicate gold-leaf pinstripe
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(242, 210, 122, 0.85)';
    ctx.strokeRect(58, 58, 908, 908);

    // Secondary hairline border
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.4)';
    ctx.strokeRect(72, 72, 880, 880);

    // 3. Shining Metallic Corner Brackets with Rivets
    const drawCornerBracket = (x, y, flipX, flipY) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(flipX, flipY);
      const bGrad = ctx.createLinearGradient(0, 0, 60, 60);
      bGrad.addColorStop(0, '#F2D27A');
      bGrad.addColorStop(0.5, '#D4AF37');
      bGrad.addColorStop(1, '#8B6508');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(64, 0);
      ctx.lineTo(64, 16);
      ctx.lineTo(16, 16);
      ctx.lineTo(16, 64);
      ctx.lineTo(0, 64);
      ctx.closePath();
      ctx.fill();

      // Precision Rivet
      ctx.fillStyle = '#FFF5D6';
      ctx.beginPath();
      ctx.arc(30, 30, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    drawCornerBracket(42, 42, 1, 1);
    drawCornerBracket(982, 42, -1, 1);
    drawCornerBracket(42, 982, 1, -1);
    drawCornerBracket(982, 982, -1, -1);

    // 4. Center Monogram Crest & Octagonal Emblem
    ctx.save();
    ctx.translate(512, 335);

    // Octagonal seal outline
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    const r = 60;
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();

    // Monogram initials "SC"
    ctx.fillStyle = '#F2D27A';
    ctx.font = '700 40px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SC', 0, 2);
    ctx.restore();

    // 5. EMBOSSED SHINING METALLIC GOLD TYPOGRAPHY: "PORTFOLIO"
    ctx.save();
    const textY = 512;
    ctx.font = '800 84px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.letterSpacing = '14px';

    // Deep Burgundy & Black Drop Shadow
    ctx.fillStyle = 'rgba(8, 2, 4, 0.9)';
    ctx.fillText('PORTFOLIO', 514, textY + 6);

    // Specular Light Highlight (Top Bevel)
    ctx.fillStyle = 'rgba(255, 245, 220, 0.95)';
    ctx.fillText('PORTFOLIO', 510, textY - 3);

    // Shining Polished Metallic Gold Face
    const goldGrad = ctx.createLinearGradient(280, textY - 45, 744, textY + 45);
    goldGrad.addColorStop(0, '#B8860B');
    goldGrad.addColorStop(0.25, '#F2D27A');
    goldGrad.addColorStop(0.5, '#FFFFFF');
    goldGrad.addColorStop(0.75, '#D4AF37');
    goldGrad.addColorStop(1, '#8B6508');
    ctx.fillStyle = goldGrad;
    ctx.fillText('PORTFOLIO', 512, textY);
    ctx.restore();

    // 6. Subtitle & Rules
    ctx.fillStyle = '#D4AF37';
    ctx.fillRect(350, 585, 324, 2);

    ctx.fillStyle = '#F2D27A';
    ctx.font = '600 21px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SARTHAK CHAUDHARY', 512, 625);

    ctx.fillStyle = 'rgba(212, 175, 55, 0.85)';
    ctx.font = '500 15px "JetBrains Mono", monospace';
    ctx.fillText('SYSTEMS \u2022 AI/ML \u2022 ARCHIVE 2026', 512, 655);

    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = 4;
    return texture;
  };

  /**
   * Generates the luminous golden-crimson portal inside the portfolio folder
   */
  const createFolderInnerTexture = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    // Deep obsidian & wine-red paper
    ctx.fillStyle = '#080809';
    ctx.fillRect(0, 0, 1024, 1024);

    // Fine technical grid
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.09)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 1024; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0); ctx.lineTo(i, 1024);
      ctx.moveTo(0, i); ctx.lineTo(1024, i);
      ctx.stroke();
    }

    // Glowing golden-crimson portal in center
    ctx.save();
    ctx.translate(512, 512);

    const portalGlow = ctx.createRadialGradient(0, 0, 20, 0, 0, 380);
    portalGlow.addColorStop(0, 'rgba(242, 210, 122, 0.95)');
    portalGlow.addColorStop(0.25, 'rgba(212, 175, 55, 0.75)');
    portalGlow.addColorStop(0.55, 'rgba(181, 18, 50, 0.4)');
    portalGlow.addColorStop(0.8, 'rgba(74, 16, 34, 0.2)');
    portalGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = portalGlow;
    ctx.beginPath();
    ctx.arc(0, 0, 380, 0, Math.PI * 2);
    ctx.fill();

    // Concentric precision dials
    ctx.strokeStyle = 'rgba(242, 210, 122, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 230, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(181, 18, 50, 0.6)';
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.arc(0, 0, 260, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Central system readout
    ctx.fillStyle = '#F4F0EA';
    ctx.font = '700 28px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SYSTEM READY', 0, -22);

    ctx.fillStyle = '#F2D27A';
    ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillText('ACCESS GRANTED \u2022 ENTERING PORTFOLIO', 0, 24);

    ctx.restore();
    return new THREE.CanvasTexture(canvas);
  };

  // --------------------------------------------------------------------------
  // 2. CINEMATIC 3D OPENING SEQUENCE (3×3×3 SMOKED-GLASS MECHANICAL CUBE)
  // --------------------------------------------------------------------------
  const initCinematicIntro = () => {
    const overlay = document.getElementById('cinematic-intro-overlay');
    const canvas = document.getElementById('intro-canvas');
    const skipBtn = document.getElementById('skip-intro-btn');
    const progressFill = document.getElementById('intro-progress-fill');
    const captionEl = document.getElementById('intro-timeline-caption');
    const replayBtn = document.getElementById('replay-intro-btn');

    if (!overlay || !canvas || typeof THREE === 'undefined') {
      document.body.classList.remove('intro-active');
      if (overlay) overlay.classList.add('intro-hidden');
      return;
    }

    // Check if user has already viewed the sequence during this browser session
    const hasSeenIntro = sessionStorage.getItem('portfolio_intro_seen');
    if (hasSeenIntro === 'true' || prefersReducedMotion) {
      document.body.classList.remove('intro-active');
      overlay.classList.add('intro-hidden');
      return;
    }

    // Ensure overlay is active on initial view
    document.body.classList.add('intro-active');
    overlay.classList.remove('intro-hidden');

    let renderer, scene, camera, animFrameId;
    let isIntroRunning = false;
    let introStartTime = 0;
    const TOTAL_DURATION = 8.5; // Seconds

    // Scene References for 3×3×3 Cube
    let cubeMasterGroup;
    let cubieList = []; // Array of 27 cubie objects
    let centralCorePointLight, gyroCoreGroup;
    let handAndFolderGroup, folderCoverGroup, folderBackGroup;
    let warmKeyLight, crimsonRimLight, wineAmbientLight, specularGoldLight;

    const setupThreeScene = () => {
      // Scene Setup
      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x080809); // Obsidian Black

      const width = window.innerWidth;
      const height = window.innerHeight;

      // Camera: Positioned for crisp 3D isometric view of the 3×3×3 cube
      camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
      camera.position.set(0, 0, 11);

      // WebGL Renderer
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.35;

      // ======================================================================
      // LIGHTING RIG: Obsidian Black × Wine Red × Crimson × Metallic Gold
      // ======================================================================
      // 1. Directional Golden Studio Light (Key Light)
      warmKeyLight = new THREE.DirectionalLight(0xF2D27A, 0);
      warmKeyLight.position.set(10, 14, 12);
      scene.add(warmKeyLight);

      // 2. Selective Crimson Red Rim Light (Dramatic Silhouette & Internal Backlight)
      crimsonRimLight = new THREE.DirectionalLight(0xB51232, 0);
      crimsonRimLight.position.set(-12, -6, 8);
      scene.add(crimsonRimLight);

      // 3. Deep Wine Red Ambient Atmosphere Fill
      wineAmbientLight = new THREE.AmbientLight(0x4A1022, 0.55);
      scene.add(wineAmbientLight);

      // 4. Specular Champagne Gold Highlights Light
      specularGoldLight = new THREE.PointLight(0xF2D27A, 0, 16);
      specularGoldLight.position.set(4, 6, 8);
      scene.add(specularGoldLight);

      // Shared Textures
      const walnutTexture = createWalnutWoodTexture();
      const portfolioCoverTexture = createPortfolioCoverTexture();
      const folderInnerTexture = createFolderInnerTexture();

      // ======================================================================
      // PBR MATERIALS FOR THE 3×3×3 MECHANICAL CUBE
      // ======================================================================
      // 1. Semi-Transparent Smoked Glass / Acrylic (55-70% visual transparency)
      const smokedGlassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x141118,              // Smoked charcoal tint
        transparent: true,
        opacity: 0.65,                // ~60-65% visual transparency as requested
        roughness: 0.08,              // Polished glass
        metalness: 0.12,
        transmission: 0.72,           // Refractive transmission
        ior: 1.52,                    // Realistic glass refraction index
        clearcoat: 1.0,               // Reflective outer glass surface
        clearcoatRoughness: 0.03,
        reflectivity: 0.95,
        depthWrite: false             // Prevents transparency sorting artifacts in Three.js
      });

      // 2. Black Chrome Metallic Frame
      const blackChromeMaterial = new THREE.MeshStandardMaterial({
        color: 0x1c1a22,
        metalness: 0.95,
        roughness: 0.22
      });

      // 3. Shining Polished Metallic Gold Details
      const metallicGoldMaterial = new THREE.MeshStandardMaterial({
        color: 0xD4AF37,
        metalness: 0.98,
        roughness: 0.12,
        emissive: 0xD4AF37,
        emissiveIntensity: 0.2
      });

      // 4. Thin Golden Light Strip Material
      const goldLightStripMaterial = new THREE.MeshStandardMaterial({
        color: 0xF2D27A,
        emissive: 0xD4AF37,
        emissiveIntensity: 0.8,
        metalness: 0.9,
        roughness: 0.15
      });

      // 5. Deep Burgundy / Walnut Inlay Material
      const wineInlayMaterial = new THREE.MeshStandardMaterial({
        color: 0x360d18,
        metalness: 0.8,
        roughness: 0.35
      });

      // 6. Walnut Wood Material
      const walnutWoodMaterial = new THREE.MeshStandardMaterial({
        map: walnutTexture,
        roughness: 0.4,
        metalness: 0.08,
        color: 0x8a5530
      });

      // ======================================================================
      // SCENE 1: THE REALISTIC 3×3×3 MECHANICAL SMOKED-GLASS CUBE
      // ======================================================================
      cubeMasterGroup = new THREE.Group();
      // Precise isometric relief angle: Displays Top, Front, and Right 3×3 faces clearly
      cubeMasterGroup.rotation.set(0.42, -0.58, 0);
      scene.add(cubeMasterGroup);

      // Geometric Constants for 3×3×3 Cube
      const unit = 1.20;       // Center-to-center distance between divisions
      const cubieSize = 1.15;  // Physical size of each cubie (0.05 hairline mechanical seam)
      cubieList = [];

      // Generate the 27 Individual Smaller Cube Sections (Cubies)
      for (let ix = -1; ix <= 1; ix++) {
        for (let iy = -1; iy <= 1; iy++) {
          for (let iz = -1; iz <= 1; iz++) {
            const cubieGroup = new THREE.Group();
            
            // Base closed position
            const baseX = ix * unit;
            const baseY = iy * unit;
            const baseZ = iz * unit;
            cubieGroup.position.set(baseX, baseY, baseZ);

            // 1. Smoked Glass Translucent Box Body
            const glassGeo = new THREE.BoxGeometry(cubieSize, cubieSize, cubieSize);
            const glassMesh = new THREE.Mesh(glassGeo, smokedGlassMaterial);
            cubieGroup.add(glassMesh);

            // 2. Black Chrome Beveled Edges
            const edgeGeo = new THREE.EdgesGeometry(glassGeo);
            const edgeLine = new THREE.LineSegments(
              edgeGeo,
              new THREE.LineBasicMaterial({ color: 0x221f28, transparent: true, opacity: 0.85 })
            );
            cubieGroup.add(edgeLine);

            // 3. Subtle Metallic Internal Framework (Visible through smoked glass!)
            // Internal titanium node in center of each cubie
            const nodeGeo = new THREE.SphereGeometry(0.18, 12, 12);
            const nodeMesh = new THREE.Mesh(nodeGeo, blackChromeMaterial);
            cubieGroup.add(nodeMesh);

            // Gold connector axis pins extending towards adjacent division axes
            const pinGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.45, 8);
            if (ix !== 0) {
              const pinX = new THREE.Mesh(pinGeo, metallicGoldMaterial);
              pinX.rotation.z = Math.PI / 2;
              pinX.position.x = -Math.sign(ix) * 0.3;
              cubieGroup.add(pinX);
            }
            if (iy !== 0) {
              const pinY = new THREE.Mesh(pinGeo, metallicGoldMaterial);
              pinY.position.y = -Math.sign(iy) * 0.3;
              cubieGroup.add(pinY);
            }
            if (iz !== 0) {
              const pinZ = new THREE.Mesh(pinGeo, metallicGoldMaterial);
              pinZ.rotation.x = Math.PI / 2;
              pinZ.position.z = -Math.sign(iz) * 0.3;
              cubieGroup.add(pinZ);
            }

            // 4. Thin Golden Light Strips along outer boundary edges
            // Highlight exterior 3x3 grid lines with metallic gold strips
            const stripThick = 0.04;
            const isOuterFace = (Math.abs(ix) === 1 || Math.abs(iy) === 1 || Math.abs(iz) === 1);
            if (isOuterFace) {
              // Add refined gold edge strip on selected corners
              if (Math.abs(ix) === 1 && Math.abs(iz) === 1) {
                const stripMesh = new THREE.Mesh(
                  new THREE.BoxGeometry(stripThick, cubieSize - 0.1, stripThick),
                  goldLightStripMaterial
                );
                stripMesh.position.set((ix * (cubieSize - stripThick)) / 2, 0, (iz * (cubieSize - stripThick)) / 2);
                cubieGroup.add(stripMesh);
              }
            }

            // 5. Special Elements for Central Core Cubie (0, 0, 0)
            if (ix === 0 && iy === 0 && iz === 0) {
              // Internal Crimson Crystal Power Core
              const crystalGeo = new THREE.OctahedronGeometry(0.72, 0);
              const crystalMat = new THREE.MeshStandardMaterial({
                color: 0xB51232,
                emissive: 0xB51232,
                emissiveIntensity: 0.9,
                roughness: 0.15,
                metalness: 0.85
              });
              const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
              cubieGroup.add(crystalMesh);

              // Triple Concentric Gyroscopic Rings (Gold, Black Chrome, Wine Red)
              gyroCoreGroup = new THREE.Group();
              const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.04, 16, 36), metallicGoldMaterial);
              const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.035, 16, 36), blackChromeMaterial);
              r2.rotation.x = Math.PI / 3;
              const r3 = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.035, 16, 36), wineInlayMaterial);
              r3.rotation.y = Math.PI / 4;
              gyroCoreGroup.add(r1, r2, r3);
              cubieGroup.add(gyroCoreGroup);

              // Soft Crimson Internal Illumination shining outward through the 26 translucent cubies
              centralCorePointLight = new THREE.PointLight(0xB51232, 0, 14);
              cubieGroup.add(centralCorePointLight);
            }

            cubeMasterGroup.add(cubieGroup);

            cubieList.push({
              group: cubieGroup,
              ix, iy, iz,
              baseX, baseY, baseZ,
              isCenter: (ix === 0 && iy === 0 && iz === 0),
              isTop: (iy === 1),
              isBottom: (iy === -1),
              isFront: (iz === 1),
              isBack: (iz === -1),
              isLeft: (ix === -1),
              isRight: (ix === 1)
            });
          }
        }
      }

      // ======================================================================
      // SCENE 2: ANATOMICALLY REALISTIC HUMAN HAND & PORTFOLIO FOLDER
      // ======================================================================
      handAndFolderGroup = new THREE.Group();
      handAndFolderGroup.position.set(0, -9.5, -2); // Starts below view
      scene.add(handAndFolderGroup);

      // Folder Structure
      const folderGroup = new THREE.Group();
      handAndFolderGroup.add(folderGroup);

      const folderW = 5.2;
      const folderH = 6.8;
      const folderD = 0.22;

      // 1. Folder Spine (Polished Gold Cylindrical Hinge on left edge)
      const spineGeo = new THREE.CylinderGeometry(0.16, 0.16, folderH, 24);
      const spineMesh = new THREE.Mesh(spineGeo, metallicGoldMaterial);
      spineMesh.position.set(-folderW / 2, 0, 0);
      folderGroup.add(spineMesh);

      // 2. Folder Back Cover (Dark Walnut Wood)
      folderBackGroup = new THREE.Group();
      folderBackGroup.position.set(0, 0, -folderD / 2);
      folderGroup.add(folderBackGroup);

      const backCoverGeo = new THREE.BoxGeometry(folderW, folderH, 0.08);
      const backCoverMesh = new THREE.Mesh(backCoverGeo, walnutWoodMaterial);
      folderBackGroup.add(backCoverMesh);

      // Inside Document Portal
      const portalPlaneGeo = new THREE.PlaneGeometry(folderW - 0.4, folderH - 0.4);
      const portalPlaneMat = new THREE.MeshBasicMaterial({
        map: folderInnerTexture,
        transparent: true,
        opacity: 0.96
      });
      const portalPlaneMesh = new THREE.Mesh(portalPlaneGeo, portalPlaneMat);
      portalPlaneMesh.position.z = 0.05;
      folderBackGroup.add(portalPlaneMesh);

      // 3. Folder Front Cover (Hinged at Spine x = -folderW / 2)
      folderCoverGroup = new THREE.Group();
      folderCoverGroup.position.set(-folderW / 2, 0, folderD / 2);
      folderGroup.add(folderCoverGroup);

      const frontCoverMeshGroup = new THREE.Group();
      frontCoverMeshGroup.position.set(folderW / 2, 0, 0);
      folderCoverGroup.add(frontCoverMeshGroup);

      const frontCoverGeo = new THREE.BoxGeometry(folderW, folderH, 0.08);
      const frontCoverMaterials = [
        wineInlayMaterial,       // +X
        wineInlayMaterial,       // -X
        wineInlayMaterial,       // +Y
        wineInlayMaterial,       // -Y
        new THREE.MeshStandardMaterial({ // +Z (Front Face: Embossed PORTFOLIO Texture)
          map: portfolioCoverTexture,
          roughness: 0.24,
          metalness: 0.55
        }),
        walnutWoodMaterial       // -Z (Inside Face)
      ];
      const frontCoverMesh = new THREE.Mesh(frontCoverGeo, frontCoverMaterials);
      frontCoverMeshGroup.add(frontCoverMesh);

      // ======================================================================
      // REALISTIC HUMAN HAND (Anatomically Proportioned & Articulated)
      // ======================================================================
      const realisticHandGroup = new THREE.Group();
      handAndFolderGroup.add(realisticHandGroup);

      // Realistic Human Skin Material: Soft matte reflection, warm skin tone
      const humanSkinMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xcd967c,           // Authentic warm skin tone
        roughness: 0.58,           // Matte natural skin diffusion
        metalness: 0.0,            // Non-metallic
        clearcoat: 0.08,           // Subtle natural epidermal sheen
        clearcoatRoughness: 0.45
      });

      // Translucent Keratin Nail Material
      const keratinNailMaterial = new THREE.MeshStandardMaterial({
        color: 0xdec2b6,           // Natural nail bed
        roughness: 0.26,
        metalness: 0.04
      });

      // 1. Forearm: Tapered anatomical forearm entering naturally from lower-left
      const forearmGeo = new THREE.CylinderGeometry(0.72, 0.95, 6.2, 24);
      const forearmMesh = new THREE.Mesh(forearmGeo, humanSkinMaterial);
      forearmMesh.position.set(-3.2, -6.0, -0.8);
      forearmMesh.rotation.z = Math.PI / 4.4;
      forearmMesh.rotation.x = -Math.PI / 10;
      realisticHandGroup.add(forearmMesh);

      // 2. Wrist Joint with natural anatomical styloid contours
      const wristGeo = new THREE.CylinderGeometry(0.66, 0.72, 0.9, 20);
      const wristMesh = new THREE.Mesh(wristGeo, humanSkinMaterial);
      wristMesh.position.set(-1.6, -2.5, -0.4);
      wristMesh.rotation.z = Math.PI / 4.5;
      realisticHandGroup.add(wristMesh);

      // 3. Palm with Thenar (thumb mound) and Hypothenar contours
      const palmGroup = new THREE.Group();
      palmGroup.position.set(-0.8, -3.2, -0.3);
      palmGroup.rotation.z = Math.PI / 18;
      realisticHandGroup.add(palmGroup);

      const palmBody = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.6, 0.75), humanSkinMaterial);
      palmGroup.add(palmBody);

      // Thenar Eminence (fleshy thumb muscle mound)
      const thenarEminence = new THREE.Mesh(new THREE.SphereGeometry(0.62, 16, 16), humanSkinMaterial);
      thenarEminence.position.set(-1.0, 0.2, 0.2);
      thenarEminence.scale.set(1.1, 1.4, 0.9);
      palmGroup.add(thenarEminence);

      // Hypothenar Eminence (pinky side muscle mound)
      const hypothenarEminence = new THREE.Mesh(new THREE.SphereGeometry(0.48, 14, 14), humanSkinMaterial);
      hypothenarEminence.position.set(0.9, -0.1, -0.1);
      hypothenarEminence.scale.set(0.9, 1.3, 0.8);
      palmGroup.add(hypothenarEminence);

      // 4. Four Fingers (Index, Middle, Ring, Pinky)
      // Supporting the bottom edge of the folder (y = -3.4) firmly
      const fingerData = [
        { name: 'index',  x: -1.4,  len: 0.94, radius: 0.18 },
        { name: 'middle', x: -0.65, len: 1.05, radius: 0.19 },
        { name: 'ring',   x: 0.1,   len: 0.98, radius: 0.18 },
        { name: 'pinky',  x: 0.8,   len: 0.78, radius: 0.15 }
      ];

      fingerData.forEach(f => {
        const fingerRoot = new THREE.Group();
        fingerRoot.position.set(f.x, -3.4, -0.2);

        // Metacarpal knuckle
        const knuckle = new THREE.Mesh(new THREE.SphereGeometry(f.radius * 1.15, 12, 12), humanSkinMaterial);
        fingerRoot.add(knuckle);

        // Proximal phalanx: angles forward under the folder base
        const prox = new THREE.Mesh(new THREE.CylinderGeometry(f.radius * 0.95, f.radius, f.len * 0.45, 12), humanSkinMaterial);
        prox.position.set(0, -f.len * 0.2, 0.12);
        prox.rotation.x = Math.PI / 3.4;
        fingerRoot.add(prox);

        // Interphalangeal joint
        const midJoint = new THREE.Mesh(new THREE.SphereGeometry(f.radius * 0.9, 10, 10), humanSkinMaterial);
        midJoint.position.set(0, -f.len * 0.38, 0.28);
        fingerRoot.add(midJoint);

        // Middle and Distal phalanx: curves upward to form the supporting finger pad
        const midDistal = new THREE.Mesh(new THREE.CylinderGeometry(f.radius * 0.8, f.radius * 0.9, f.len * 0.45, 12), humanSkinMaterial);
        midDistal.position.set(0, -f.len * 0.22, 0.45);
        midDistal.rotation.x = -Math.PI / 4.2;
        fingerRoot.add(midDistal);

        // Rounded fleshy fingertip pad pressing against the bottom folder edge
        const tipPad = new THREE.Mesh(new THREE.SphereGeometry(f.radius * 0.85, 12, 12), humanSkinMaterial);
        tipPad.position.set(0, -f.len * 0.05, 0.52);
        tipPad.scale.set(1.1, 0.8, 1.0);
        fingerRoot.add(tipPad);

        // Translucent fingernail on dorsal surface
        const nail = new THREE.Mesh(new THREE.BoxGeometry(f.radius * 1.1, f.radius * 1.2, 0.03), keratinNailMaterial);
        nail.position.set(0, -f.len * 0.06, 0.6);
        nail.rotation.x = -Math.PI / 6;
        fingerRoot.add(nail);

        realisticHandGroup.add(fingerRoot);
      });

      // 5. Opposable Thumb: Wrapping naturally around the left spine edge onto the front cover
      const thumbGroup = new THREE.Group();
      thumbGroup.position.set(-2.4, -2.4, -0.1);
      realisticHandGroup.add(thumbGroup);

      const thumbBaseJoint = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 12), humanSkinMaterial);
      thumbGroup.add(thumbBaseJoint);

      const thumbProx = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.95, 12), humanSkinMaterial);
      thumbProx.position.set(0.35, 0.35, 0.18);
      thumbProx.rotation.z = -Math.PI / 3.8;
      thumbProx.rotation.y = Math.PI / 7;
      thumbGroup.add(thumbProx);

      const thumbDistal = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 0.85, 12), humanSkinMaterial);
      thumbDistal.position.set(0.82, 0.68, 0.28);
      thumbDistal.rotation.z = -Math.PI / 5.5;
      thumbDistal.rotation.y = -Math.PI / 12;
      thumbGroup.add(thumbDistal);

      const thumbPad = new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 12), humanSkinMaterial);
      thumbPad.position.set(1.05, 0.85, 0.28);
      thumbPad.scale.set(1.1, 0.8, 1.0);
      thumbGroup.add(thumbPad);

      const thumbNail = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.26, 0.03), keratinNailMaterial);
      thumbNail.position.set(1.02, 0.85, 0.38);
      thumbNail.rotation.y = Math.PI / 12;
      thumbGroup.add(thumbNail);
    };

    setupThreeScene();

    // ========================================================================
    // CHOREOGRAPHED 3×3×3 MECHANICAL ANIMATION LOOP
    // ========================================================================
    const animateIntro = (timestamp) => {
      if (!isIntroRunning) return;

      if (!introStartTime) introStartTime = timestamp;
      const elapsed = (timestamp - introStartTime) / 1000;
      const progress = Math.min(elapsed / TOTAL_DURATION, 1.0);

      // Update timeline progress bar
      if (progressFill) {
        progressFill.style.width = `${(progress * 100).toFixed(1)}%`;
      }

      // ----------------------------------------------------------------------
      // PHASE 1 & 2: 0.0s - 3.8s — THE 3×3×3 MECHANICAL SMOKED-GLASS CUBE
      // ----------------------------------------------------------------------
      if (elapsed < 3.8) {
        // Timeline caption update
        if (elapsed < 1.4) {
          if (captionEl) captionEl.textContent = 'THE 3×3×3 MECHANICAL CUBE';
        } else if (elapsed < 2.5) {
          if (captionEl) captionEl.textContent = 'LAYER SEPARATION';
        } else {
          if (captionEl) captionEl.textContent = 'MECHANICAL DEPLOYMENT';
        }

        // Studio lighting ramp-up: Key Gold & Crimson Rim
        const lightFade = Math.min(elapsed / 1.5, 1.0);
        warmKeyLight.intensity = lightFade * 4.8;
        crimsonRimLight.intensity = lightFade * 3.4;
        specularGoldLight.intensity = lightFade * 2.2;

        // Slow, controlled isometric rotation of the 3×3×3 assembly
        cubeMasterGroup.rotation.y = -0.58 + elapsed * 0.32;
        cubeMasterGroup.rotation.x = 0.42 + Math.sin(elapsed * 0.4) * 0.06;

        // Soft crimson internal illumination pulsing from central core
        if (centralCorePointLight) {
          centralCorePointLight.intensity = 1.5 + Math.sin(elapsed * 3.0) * 0.8 + lightFade * 2.2;
        }
        if (gyroCoreGroup) {
          gyroCoreGroup.rotation.y += 0.02;
          gyroCoreGroup.rotation.x -= 0.015;
        }

        // STEP 1: Coordinated Radial Separation of the 27 Sections (1.4s – 2.5s)
        let sepAmount = 0;
        if (elapsed >= 1.4) {
          const sepProgress = Math.min((elapsed - 1.4) / 1.1, 1.0);
          sepAmount = 1 - Math.pow(1 - sepProgress, 3); // Cubic ease-out
        }

        // STEP 2: Symmetrical Mechanical Unfolding of Outer Layers (2.5s – 3.8s)
        let unfoldAmount = 0;
        if (elapsed >= 2.5) {
          const unfoldProgress = Math.min((elapsed - 2.5) / 1.3, 1.0);
          unfoldAmount = 1 - Math.pow(1 - unfoldProgress, 3);
        }

        // Apply synchronized transformations to each of the 27 cubies
        cubieList.forEach(c => {
          // Radial separation along grid axes
          const radialDist = sepAmount * 0.65;
          let posX = c.baseX + c.ix * radialDist;
          let posY = c.baseY + c.iy * radialDist;
          let posZ = c.baseZ + c.iz * radialDist;

          let rotX = 0;
          let rotZ = 0;

          // Symmetrical unfolding
          if (unfoldAmount > 0) {
            // Top layer (iy = 1) glides upward as an elevated canopy
            if (c.isTop) {
              posY += unfoldAmount * 1.8;
            }
            // Bottom layer (iy = -1) lowers slightly as plinth
            else if (c.isBottom) {
              posY -= unfoldAmount * 0.35;
            }

            // Outer Face Hinges (80 degrees outward):
            // Front face cubies (iz = 1) hinge forward-down
            if (c.isFront && !c.isTop && !c.isBottom) {
              rotX = unfoldAmount * (Math.PI * 0.44);
              posZ += unfoldAmount * 0.4;
            }
            // Back face cubies (iz = -1) hinge backward-down
            else if (c.isBack && !c.isTop && !c.isBottom) {
              rotX = -unfoldAmount * (Math.PI * 0.44);
              posZ -= unfoldAmount * 0.4;
            }
            // Left face cubies (ix = -1) hinge left-down
            if (c.isLeft && !c.isTop && !c.isBottom) {
              rotZ = -unfoldAmount * (Math.PI * 0.44);
              posX -= unfoldAmount * 0.4;
            }
            // Right face cubies (ix = 1) hinge right-down
            else if (c.isRight && !c.isTop && !c.isBottom) {
              rotZ = unfoldAmount * (Math.PI * 0.44);
              posX += unfoldAmount * 0.4;
            }
          }

          c.group.position.set(posX, posY, posZ);
          c.group.rotation.set(rotX, 0, rotZ);
        });
      }

      // ----------------------------------------------------------------------
      // PHASE 3: 3.8s - 6.0s — REALISTIC HAND & PORTFOLIO REVEAL
      // ----------------------------------------------------------------------
      else if (elapsed >= 3.8 && elapsed < 6.0) {
        if (captionEl) captionEl.textContent = 'PRESENTING PORTFOLIO';

        // 3×3×3 cube assembly recedes smoothly into the deep wine-red ambient atmosphere
        const cubeFadeOut = Math.min((elapsed - 3.8) / 0.8, 1.0);
        cubeMasterGroup.scale.setScalar(Math.max(1.0 - cubeFadeOut * 0.95, 0.001));
        cubeMasterGroup.position.z = -cubeFadeOut * 8;

        // Hand & Folder enter smoothly upward into the golden studio spotlight
        const enterProgress = Math.min((elapsed - 3.8) / 1.8, 1.0);
        const easeEnter = 1 - Math.pow(1 - enterProgress, 3);

        handAndFolderGroup.position.y = -9.5 + easeEnter * 9.5;
        handAndFolderGroup.position.z = -2 + easeEnter * 3.8;
        handAndFolderGroup.rotation.y = Math.sin(elapsed * 0.7) * 0.06 - 0.04;
        handAndFolderGroup.rotation.x = 0.04;

        // Directional golden lighting highlights the embossed PORTFOLIO lettering
        warmKeyLight.position.set(10, 12, 15);
        warmKeyLight.intensity = 5.2;
        crimsonRimLight.intensity = 2.8;
      }

      // ----------------------------------------------------------------------
      // PHASE 4: 6.0s - 7.6s — FOLDER OPENS & REVEALS PORTAL
      // ----------------------------------------------------------------------
      else if (elapsed >= 6.0 && elapsed < 7.6) {
        if (captionEl) captionEl.textContent = 'PORTAL ACCESS';

        // Hand gently extends folder forward
        handAndFolderGroup.position.z = 1.8 + Math.sin((elapsed - 6.0) * 0.8) * 0.25;

        // Front Cover smoothly rotates open along left spine (0 to -115 degrees)
        const openProgress = Math.min((elapsed - 6.0) / 1.25, 1.0);
        const easeOpen = 1 - Math.pow(1 - openProgress, 3);
        const openAngle = -easeOpen * (Math.PI * 0.64); // -115 degrees

        folderCoverGroup.rotation.y = openAngle;
      }

      // ----------------------------------------------------------------------
      // PHASE 5: 7.6s - 8.5s — CAMERA PUSH-IN & SEAMLESS TRANSITION
      // ----------------------------------------------------------------------
      else if (elapsed >= 7.6) {
        if (captionEl) captionEl.textContent = 'ENTERING SYSTEM';

        // Camera rushes into illuminated golden-crimson portal
        const zoomProgress = Math.min((elapsed - 7.6) / 0.85, 1.0);
        const easeZoom = Math.pow(zoomProgress, 2);

        camera.position.z = 11 - easeZoom * 8.2;
        camera.position.x = easeZoom * 0.08;
        camera.position.y = easeZoom * 0.08;

        // Overlay fades out at t = 8.1s
        if (elapsed >= 8.1 && !overlay.classList.contains('intro-hidden')) {
          overlay.classList.add('intro-hidden');
          document.body.classList.remove('intro-active');
          sessionStorage.setItem('portfolio_intro_seen', 'true');
        }
      }

      // Complete intro sequence
      if (elapsed >= TOTAL_DURATION) {
        completeIntro();
        return;
      }

      renderer.render(scene, camera);
      animFrameId = requestAnimationFrame(animateIntro);
    };

    const startIntro = () => {
      isIntroRunning = true;
      introStartTime = 0;
      animFrameId = requestAnimationFrame(animateIntro);
    };

    const completeIntro = () => {
      isIntroRunning = false;
      if (animFrameId) cancelAnimationFrame(animFrameId);
      overlay.classList.add('intro-hidden');
      document.body.classList.remove('intro-active');
      sessionStorage.setItem('portfolio_intro_seen', 'true');
    };

    // User controls: Skip Intro on button click or ESC key
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        completeIntro();
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isIntroRunning) {
        completeIntro();
      }
    });

    // Replay Opening sequence when triggered from footer
    if (replayBtn) {
      replayBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        overlay.classList.remove('intro-hidden');
        document.body.classList.add('intro-active');
        if (progressFill) progressFill.style.width = '0%';
        if (captionEl) captionEl.textContent = 'THE 3×3×3 MECHANICAL CUBE';

        // Reset transforms
        if (cubeMasterGroup) {
          cubeMasterGroup.scale.set(1, 1, 1);
          cubeMasterGroup.position.set(0, 0, 0);
          cubeMasterGroup.rotation.set(0.42, -0.58, 0);
        }
        if (handAndFolderGroup) {
          handAndFolderGroup.position.set(0, -9.5, -2);
          handAndFolderGroup.rotation.set(0, 0, 0);
        }
        if (folderCoverGroup) {
          folderCoverGroup.rotation.y = 0;
        }
        if (camera) {
          camera.position.set(0, 0, 11);
        }

        // Reset all 27 cubie positions
        cubieList.forEach(c => {
          c.group.position.set(c.baseX, c.baseY, c.baseZ);
          c.group.rotation.set(0, 0, 0);
        });

        startIntro();
      });
    }

    // Window Resize Handler
    window.addEventListener('resize', () => {
      if (!renderer || !camera) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }, { passive: true });

    // Begin sequence
    startIntro();
  };

  // Launch Intro Sequence
  initCinematicIntro();

  // --------------------------------------------------------------------------
  // 3. SIGNATURE THREE.JS 3D KINETIC SCULPTURE (HERO SECTION)
  // Smoked Transparent Glass × Black Chrome × Metallic Gold × Crimson Core
  // --------------------------------------------------------------------------
  const sculptureCanvas = document.getElementById('hero-sculpture-canvas');
  const sculptureFrame = document.getElementById('sculpture-viewport');

  if (sculptureCanvas && sculptureFrame && typeof THREE !== 'undefined' && !prefersReducedMotion) {
    try {
      const scene = new THREE.Scene();

      const width = sculptureFrame.clientWidth || 400;
      const height = sculptureFrame.clientHeight || 290;

      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 1.5, 15);

      const renderer = new THREE.WebGLRenderer({
        canvas: sculptureCanvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;

      // Studio Lighting Rig
      const warmGoldKey = new THREE.DirectionalLight(0xF2D27A, 2.2);
      warmGoldKey.position.set(12, 16, 10);
      scene.add(warmGoldKey);

      const crimsonRim = new THREE.DirectionalLight(0xB51232, 1.8);
      crimsonRim.position.set(-14, -10, -6);
      scene.add(crimsonRim);

      const wineFill = new THREE.AmbientLight(0x4A1022, 0.85);
      scene.add(wineFill);

      // Materials matching the luxury futuristic system
      const smokedGlassRingMat = new THREE.MeshPhysicalMaterial({
        color: 0x141118,
        transparent: true,
        opacity: 0.65,
        roughness: 0.1,
        metalness: 0.15,
        transmission: 0.7,
        clearcoat: 1.0,
        depthWrite: false
      });

      const shiningGoldMat = new THREE.MeshStandardMaterial({
        color: 0xD4AF37,
        roughness: 0.12,
        metalness: 0.98,
        emissive: 0xD4AF37,
        emissiveIntensity: 0.15
      });

      const blackChromeMat = new THREE.MeshStandardMaterial({
        color: 0x1c1a22,
        roughness: 0.22,
        metalness: 0.95
      });

      const crimsonCrystalMat = new THREE.MeshStandardMaterial({
        color: 0xB51232,
        emissive: 0xB51232,
        emissiveIntensity: 0.6,
        roughness: 0.18,
        metalness: 0.85
      });

      // Master Sculpture Group
      const sculpture = new THREE.Group();
      scene.add(sculpture);

      // 1. Smoked Glass Segment: Outer Beveled Ring
      const glassRingGeo = new THREE.TorusGeometry(4.6, 0.42, 24, 64);
      const glassRing = new THREE.Mesh(glassRingGeo, smokedGlassRingMat);
      sculpture.add(glassRing);

      // 2. Shining Metallic Gold Segment: Intersecting Gold Ring
      const goldRingGeo = new THREE.TorusGeometry(5.2, 0.18, 20, 64);
      const goldRing = new THREE.Mesh(goldRingGeo, shiningGoldMat);
      goldRing.rotation.x = Math.PI / 2.8;
      goldRing.rotation.y = Math.PI / 5;
      sculpture.add(goldRing);

      // 3. Central Faceted Crimson & Chrome Kinetic Prism
      const prismGeo = new THREE.OctahedronGeometry(2.1, 0);
      const prism = new THREE.Mesh(prismGeo, crimsonCrystalMat);
      sculpture.add(prism);

      // 4. Precision Mechanical Black Chrome & Gold Pins
      const pinGeo = new THREE.CylinderGeometry(0.12, 0.12, 5.8, 16);
      const pin1 = new THREE.Mesh(pinGeo, blackChromeMat);
      pin1.rotation.z = Math.PI / 4;
      sculpture.add(pin1);

      const pin2 = new THREE.Mesh(pinGeo, shiningGoldMat);
      pin2.rotation.z = -Math.PI / 4;
      sculpture.add(pin2);

      // Mouse Parallax Lerping
      const mousePos = { x: 0, y: 0, targetX: 0, targetY: 0 };
      sculptureFrame.addEventListener('mousemove', (e) => {
        const rect = sculptureFrame.getBoundingClientRect();
        mousePos.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mousePos.targetY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      }, { passive: true });

      sculptureFrame.addEventListener('mouseleave', () => {
        mousePos.targetX = 0;
        mousePos.targetY = 0;
      });

      // Render Loop with Visibility Check
      let isVisible = true;
      let animId;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          isVisible = entry.isIntersecting;
        });
      }, { threshold: 0.1 });
      observer.observe(sculptureFrame);

      const animateSculpture = () => {
        animId = requestAnimationFrame(animateSculpture);
        if (!isVisible) return;

        mousePos.x += (mousePos.targetX - mousePos.x) * 0.05;
        mousePos.y += (mousePos.targetY - mousePos.y) * 0.05;

        sculpture.rotation.y += 0.004;
        sculpture.rotation.x = 0.2 + mousePos.y * 0.3;
        sculpture.rotation.z = mousePos.x * 0.2;

        prism.rotation.y -= 0.008;
        prism.rotation.x += 0.005;

        goldRing.rotation.z += 0.006;

        renderer.render(scene, camera);
      };
      animateSculpture();

      // Responsive Resize
      window.addEventListener('resize', () => {
        if (!sculptureFrame) return;
        const newW = sculptureFrame.clientWidth;
        const newH = sculptureFrame.clientHeight;
        camera.aspect = newW / newH;
        camera.updateProjectionMatrix();
        renderer.setSize(newW, newH);
      }, { passive: true });

    } catch (err) {
      console.warn('Signature 3D sculpture init skipped:', err);
    }
  }

  // --------------------------------------------------------------------------
  // 4. ARCHITECTURAL STICKY NAVBAR SCROLL BEHAVIOR
  // --------------------------------------------------------------------------
  const navbar = document.getElementById('main-nav');
  const handleScrollNavbar = () => {
    if (!navbar) return;
    if (window.scrollY > 25) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScrollNavbar, { passive: true });
  handleScrollNavbar();

  // --------------------------------------------------------------------------
  // 5. ACTIVE NAVIGATION LINK DETECTION (IntersectionObserver)
  // --------------------------------------------------------------------------
  const trackedSections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.nav-item-link');

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          desktopNavLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    });

    trackedSections.forEach(sec => navObserver.observe(sec));
  }

  // --------------------------------------------------------------------------
  // 6. ACCESSIBLE MOBILE NAVIGATION DRAWER
  // --------------------------------------------------------------------------
  const toggleBtn = document.getElementById('mobile-toggle-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (toggleBtn && mobileDrawer) {
    const toggleMenu = () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', !isExpanded);
      toggleBtn.classList.toggle('active');
      mobileDrawer.classList.toggle('open');
      mobileDrawer.setAttribute('aria-hidden', isExpanded ? 'true' : 'false');
    };

    toggleBtn.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (mobileDrawer.classList.contains('open')) {
          toggleMenu();
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (mobileDrawer.classList.contains('open') &&
          !mobileDrawer.contains(e.target) &&
          !toggleBtn.contains(e.target)) {
        toggleMenu();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 7. DIRECT AUTHENTIC MAILTO DISPATCH (ZERO FAKE BANNERS)
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name')?.value.trim() || '';
      const email = document.getElementById('contact-email')?.value.trim() || '';
      const subject = document.getElementById('contact-subject')?.value.trim() || 'Portfolio Inquiry';
      const message = document.getElementById('contact-message')?.value.trim() || '';

      if (!name || !email || !message) {
        alert('Please fill out all fields before sending.');
        return;
      }

      const recipient = 'chaudharysarthak1179@gmail.com';
      const encodedSubject = encodeURIComponent(`[Portfolio] ${subject} - from ${name}`);
      const encodedBody = encodeURIComponent(
        `Hello Sarthak,\n\n${message}\n\n---\nSender Details:\nName: ${name}\nEmail: ${email}`
      );

      // Launches default client mail application with authentic transmission
      window.location.href = `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;
    });
  }
});
