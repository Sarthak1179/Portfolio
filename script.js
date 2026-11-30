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

  // --------------------------------------------------------------------------
  // 8. OPEN SOURCE CONTRIBUTIONS: POPUP ARCHIVE (10 TASKS) & TASK DETAIL VIEW
  // --------------------------------------------------------------------------
  const OSS_TASK_META = {
    task_1: {
      category: 'prompts',
      shortLesson: 'Lesson 04',
      shortStatus: 'Fork Branch',
      summary: 'Deterministic prompt template renderer enforcing strict variable schemas, instruction/data delimiter boundaries, and literal curly-brace preservation.'
    },
    task_2: {
      category: 'agents',
      shortLesson: 'Lesson 17',
      shortStatus: 'PR Ready',
      summary: 'Defensive agent tool dispatcher enforcing an explicit allowlist, strict JSON numeric typing, structured error envelopes, and pipeline failure halting.'
    },
    task_3: {
      category: 'prompts',
      shortLesson: 'Lesson 16',
      shortStatus: 'Fork Branch',
      summary: 'Transparency governance evaluator cross-checking a rule engine against an independent boolean oracle to classify Open Source vs. Open Weights LLMs.'
    },
    task_4: {
      category: 'state',
      shortLesson: 'Lesson 06',
      shortStatus: 'PR Ready',
      summary: 'Five-stage text generation pipeline recording step-by-step state snapshots and formally verifying four invariants linking state to final output.'
    },
    task_5: {
      category: 'agents',
      shortLesson: 'Lesson 17',
      shortStatus: 'Fork Branch',
      summary: 'Protocol-decoupled tool dispatcher placing external backends behind a callable interface with swappable local/faulty adapters and documented mock boundaries.'
    },
    task_6: {
      category: 'retrieval',
      shortLesson: 'Lesson 20',
      shortStatus: 'Fork Branch',
      summary: 'Source-attributed lexical retrieval fixture proving 100% behavioral parity between a monolithic baseline and a refactored scorer-composed architecture.'
    },
    task_7: {
      category: 'state',
      shortLesson: 'Lesson 07',
      shortStatus: 'Fork Branch',
      summary: 'Client-side streaming chat-view state machine guaranteeing stable message identity, partial-text preservation on drop, and terminal chunk rejection.'
    },
    task_8: {
      category: 'retrieval',
      shortLesson: 'Lesson 08',
      shortStatus: 'Fork Branch',
      summary: 'Deterministic ranked search engine with insertion-order-invariant tie-breaking, minimum-score filtering, diagnostic validation, and sequential error recovery.'
    },
    task_9: {
      category: 'prompts',
      shortLesson: 'Lesson 21',
      shortStatus: 'Fork Branch',
      summary: 'Resource-gated LLM admission selector evaluating RAM and context budgets with diagnostic deficit codes and a 3-host trade-off experiment.'
    },
    task_10: {
      category: 'state',
      shortLesson: 'Lesson 12',
      shortStatus: 'Fork Branch',
      summary: 'Encapsulated AI UX chat-view state machine paired with three executable engineering assessment checks for prediction, root-cause diagnosis, and boundary policy.'
    }
  };

  // Verified technical details for all 10 tasks (sourced directly from repo files)
  const OSS_TASK_DETAILS = {
    task_1: {
      taskNumber: 'TASK 01',
      labId: 'R40-T021',
      lesson: 'Lesson 04 — Prompt Engineering Fundamentals',
      status: 'Fork-Branch Contribution',
      title: 'Prompt Template Escaping & Safe Variable Rendering',
      problem: 'Naive Python string interpolation (str.format()) crashes or triggers unintended formatting when dynamic user data contains curly braces (such as math set notation {x | x > 0} or {student_id}), risks recursive placeholder expansion, and fails to catch missing or unknown keys before prompts reach an LLM.',
      objective: 'Build a deterministic, dependency-free prompt template renderer that validates declared input schemas, separates system directives from user context via explicit delimiters, and preserves literal curly braces in user inputs.',
      implementation: 'validate_variables() enforces exact key equality against DECLARED_VARIABLES ({"name", "topic"}), rejecting missing or unknown keys with ValueError and non-string values with TypeError. render_prompt() constructs DEFAULT_TEMPLATE with ### INSTRUCTION and ### CONTEXT (USER DATA) sections and runs a single-pass re.sub(r"\\{([a-zA-Z0-9_]+)\\}", replacer, template) substitution so user-supplied braces are never re-parsed.',
      technologies: ['Python 3.9+', 'argparse', 'json', 're', 'unittest', 'subprocess CLI testing'],
      concepts: [
        'validate_variables() — strict schema key parity & type verification',
        'render_prompt() — single-pass regex placeholder substitution',
        'Instruction/data delimiter separation (### INSTRUCTION vs. ### CONTEXT (USER DATA))',
        'Non-recursive expansion invariant (value "{topic}" is not re-expanded to topic value)'
      ],
      contribution: 'Authored the applied lab README, 137-line standard-library implementation, 14 unit and CLI subprocess tests, verification report (work/R40-T021/results.md), and lesson README extension on branch student/e26b07f0584/R40-T021.',
      files: [
        '04-prompt-engineering-fundamentals/applied-labs/r40-t021/example.py (137 lines)',
        '04-prompt-engineering-fundamentals/applied-labs/r40-t021/test_example.py (14 tests)',
        '04-prompt-engineering-fundamentals/applied-labs/r40-t021/README.md',
        '04-prompt-engineering-fundamentals/README.md (+27 lines)'
      ],
      challenges: 'Challenge: Preserving literal curly braces and placeholder-like strings inside user values without breaking standard placeholders. Solution: Replaced two-pass/format interpolation with single-pass regex token lookup, and documented explicitly that syntactic escaping alone does not prevent semantic prompt injection.',
      branch: 'student/e26b07f0584/R40-T021',
      commit: '6f65798',
      repoUrl: 'https://github.com/Sarthak1179/generative-ai-for-beginners/tree/student/e26b07f0584/R40-T021',
      baseRepoUrl: 'https://github.com/S-AI-Projects/generative-ai-for-beginners'
    },
    task_2: {
      taskNumber: 'TASK 02',
      labId: 'R40-T022',
      lesson: 'Lesson 17 — AI Agents',
      status: 'Fork Branch • PR Ready',
      title: 'Typed Tool Dispatch & Boundary Validation',
      problem: 'Probabilistic LLM tool calls can request unauthorized tools outside the agent runtime allowlist, emit malformed argument types (Python bool subclassing int, stringified numbers like "2", or non-finite floats NaN/Inf), or keep executing downstream tools after an upstream call fails.',
      objective: 'Implement a defensive local tool-dispatch contract fixture with an explicit allowlist, strict JSON numeric validation, uniform error envelopes, and immediate pipeline halting on failure.',
      implementation: 'ToolDispatcher validates tool names against TOOL_REGISTRY (add and multiply), checks parameter presence and strict numeric finiteness via validate_numeric_argument(), wraps failures in DispatchError / UnknownToolError / ValidationError JSON envelopes, and halts sequential execution in dispatch_pipeline() so aborted calls never invoke subsequent tools.',
      technologies: ['Python 3.9+', 'argparse', 'json', 'math', 'unittest', 'GitHub PR workflow'],
      concepts: [
        'ToolDispatcher & TOOL_REGISTRY — explicit allowlist enforcement',
        'validate_numeric_argument() — strict int/float check excluding bool, str, NaN, and Inf',
        'DispatchError.to_envelope() — uniform machine-readable success/error JSON schema',
        'dispatch_pipeline() — fail-fast execution halting & failure isolation'
      ],
      contribution: 'Implemented the 486-line dispatcher, 29 automated unit and CLI tests, automated check runner (run_checks.py), Lesson 17 README extension, and PR checklist artifact (work/R40-T022/pull_request.md) targeting S-AI-Projects.',
      files: [
        '17-ai-agents/applied-labs/r40-t022/example.py (486 lines)',
        '17-ai-agents/applied-labs/r40-t022/test_example.py (29 tests)',
        'work/R40-T022/run_checks.py & work/R40-T022/results.md',
        'work/R40-T022/pull_request.md (5 commits on branch)'
      ],
      challenges: 'Challenge: In Python, isinstance(True, int) evaluates to True, which silently coerces JSON booleans into numeric 1/0. Solution: Explicitly rejected isinstance(value, bool), strings, and math.isnan/math.isinf before numeric dispatch.',
      branch: 'student/e26b07f0584/R40-T022',
      commit: '3d6be19',
      repoUrl: 'https://github.com/Sarthak1179/generative-ai-for-beginners/tree/student/e26b07f0584/R40-T022',
      baseRepoUrl: 'https://github.com/S-AI-Projects/generative-ai-for-beginners'
    },
    task_3: {
      taskNumber: 'TASK 03',
      labId: 'R40-T023',
      lesson: 'Lesson 16 — Open Source Models',
      status: 'Fork-Branch Contribution',
      title: 'Open Source Model Classification & Dual-Approach Comparison',
      problem: 'Distinguishing traditional OSI-aligned open-source LLMs (such as AllenAI OLMo) from open-weights models that withhold training datasets or metrics (such as Llama 2 or Mistral) and unverified candidates requires consistent governance rules without silent logic drift.',
      objective: 'Model Lesson 16 openness criteria as a deterministic decision framework and cross-check two independent evaluation implementations against a canonical decision table.',
      implementation: 'Evaluates six disclosure flags (REQUIRED_CRITERIA_KEYS) through Approach 1 (evaluate_model_direct, emitting rich criteria breakdowns and lesson-grounded rationales) and Approach 2 (evaluate_model_independent, a minimal boolean baseline oracle). check_decision_table() enforces parity across both approaches and supports --tamper-test to raise DecisionMismatchError on mutated expectations.',
      technologies: ['Python 3.9+', 'enum', 'copy', 'argparse', 'json', 'unittest'],
      concepts: [
        'evaluate_model_direct() vs. evaluate_model_independent() — dual-oracle cross-checking',
        'Decision Enum (OPEN_SOURCE, OPEN_WEIGHTS, UNDETERMINED, PROPRIETARY)',
        'check_decision_table() — rationale keyword validation & tamper detection',
        'Boundary classification between full OSI openness and open-weights releases'
      ],
      contribution: 'Designed the dual-approach classification engine (455 lines), 3 canonical scenarios (Normal, Boundary, Missing Info), 23 unit tests, check runner, and Lesson 16 README documentation.',
      files: [
        '16-open-source-models/applied-labs/r40-t023/example.py (455 lines)',
        '16-open-source-models/applied-labs/r40-t023/test_example.py (23 tests)',
        'work/R40-T023/run_checks.py & work/R40-T023/results.md',
        '16-open-source-models/README.md (+76 lines)'
      ],
      challenges: 'Challenge: Preventing silent rule divergence between classification logic and educational rationale text. Solution: Paired a verbose rule engine with an independent boolean oracle and automated keyword/tamper checks in check_decision_table().',
      branch: 'student/e26b07f0584/R40-T023',
      commit: 'a3a8658',
      repoUrl: 'https://github.com/Sarthak1179/generative-ai-for-beginners/tree/student/e26b07f0584/R40-T023',
      baseRepoUrl: 'https://github.com/S-AI-Projects/generative-ai-for-beginners'
    },
    task_4: {
      taskNumber: 'TASK 04',
      labId: 'R40-T024',
      lesson: 'Lesson 06 — Building Text Generation Applications',
      status: 'Fork Branch • PR Ready',
      title: 'Text Generation Pipeline State Tracing & Invariant Verification',
      problem: 'Multi-step LLM text generation workflows fail silently when reasoning models receive unsupported sampling controls (temperature), token budgets overflow during secondary context chaining, or excluded allergens leak across pipeline stages.',
      objective: 'Trace immutable intermediate state after every discrete pipeline step and verify formal mathematical invariants linking intermediate states to the final output.',
      implementation: 'run_text_generation_pipeline() executes a 5-stage state machine (STEP_1_VALIDATION_AND_CONFIG through STEP_5_FINAL_ASSEMBLY), recording IntermediateState snapshots into state_trace. verify_all_invariants() checks Token Conservation (step sum == total <= budget), Allergen Exclusion, Context Chaining Lineage (shopping list disjoint from pantry), and Terminal State Monotonicity (halting Step 1 skips Steps 2–5 with 0 tokens).',
      technologies: ['Python 3.9+', 'enum', 'datetime', 'copy', 'json', 'unittest'],
      concepts: [
        'IntermediateState & PipelineOutput — step-by-step execution trace modeling',
        'Reasoning (gpt-5-mini) vs. Sampling (Llama-3.3-70B-Instruct) parameter governance',
        'verify_token_conservation_invariant() & token headroom saturation (MIN_CHAINING_HEADROOM)',
        'verify_allergen_exclusion_invariant(), chaining lineage & terminal monotonicity'
      ],
      contribution: 'Authored the 1,072-line state-tracing pipeline and invariant suite, 28 passing unit tests, automated check runner, Lesson 06 README integration, and PR checklist in work/R40-T024/pull_request.md.',
      files: [
        '06-text-generation-apps/applied-labs/r40-t024/example.py (1,072 lines)',
        '06-text-generation-apps/applied-labs/r40-t024/test_example.py (28 tests)',
        'work/R40-T024/run_checks.py & work/R40-T024/results.md',
        'work/R40-T024/pull_request.md (5 commits on branch)'
      ],
      challenges: 'Challenge: Handling tight token quotas at temperature=1.0 without exceeding max_output_tokens during multi-step chaining. Solution: Checked remaining token headroom against MIN_CHAINING_HEADROOM (60 tokens) before Step 4, transitioning cleanly to BOUNDARY_SATURATED while preserving all 4 invariants.',
      branch: 'student/e26b07f0584/R40-T024',
      commit: 'aa9e8df',
      repoUrl: 'https://github.com/Sarthak1179/generative-ai-for-beginners/tree/student/e26b07f0584/R40-T024',
      baseRepoUrl: 'https://github.com/S-AI-Projects/generative-ai-for-beginners'
    },
    task_5: {
      taskNumber: 'TASK 05',
      labId: 'R40-T025',
      lesson: 'Lesson 17 — AI Agents',
      status: 'Fork-Branch Contribution',
      title: 'Typed Tool Dispatch with Offline Service Adapter & Gap Catalog',
      problem: 'Coupling agent tool dispatchers directly to remote services causes test flakiness and credential overhead, while undocumented local mocks obscure which real distributed-system behaviors remain unverified.',
      objective: 'Decouple typed tool dispatch behind a callable service interface with a deterministic offline adapter and explicitly catalog real-service behaviors that the offline mock does not establish.',
      implementation: 'Defines ArithmeticServiceProtocol (typing.Protocol) and ServiceBackend (ABC), injected into TypedToolDispatcher. Provides DeterministicOfflineAdapter (with call_history tracing), DeliberateWrongResultAdapter, and FaultyServiceAdapter, alongside REAL_SERVICE_GAPS documenting 8 unestablished production categories inspectable via --show-service-gaps.',
      technologies: ['Python 3.9+', 'abc.ABC', 'typing.Protocol', 'math', 'argparse', 'unittest'],
      concepts: [
        'Dependency Inversion via ArithmeticServiceProtocol & ServiceBackend ABC',
        'Swappable Adapter Pattern (Offline, DeliberateWrong, FaultyService)',
        'REAL_SERVICE_GAPS — 8-category mock boundary catalog (latency, faults, auth, rate limits, etc.)',
        'Strict numeric boundary validation & fail-fast pipeline halting'
      ],
      contribution: 'Implemented the 730-line protocol-decoupled dispatcher and adapter suite, 31 passing unit and adapter tests, architecture diagram in README, and automated verification suite.',
      files: [
        '17-ai-agents/applied-labs/r40-t025/example.py (730 lines)',
        '17-ai-agents/applied-labs/r40-t025/test_example.py (31 tests)',
        '17-ai-agents/applied-labs/r40-t025/README.md (268 lines)',
        'work/R40-T025/run_checks.py & work/R40-T025/results.md'
      ],
      challenges: 'Challenge: Testing both dispatcher failure isolation and wrong-result detection without network flakiness. Solution: Built swappable test adapters (FaultyServiceAdapter and DeliberateWrongResultAdapter) behind ServiceBackend and documented all 8 unestablished network/cloud behaviors explicitly.',
      branch: 'student/e26b07f0584/R40-T025',
      commit: 'ef891b1',
      repoUrl: 'https://github.com/Sarthak1179/generative-ai-for-beginners/tree/student/e26b07f0584/R40-T025',
      baseRepoUrl: 'https://github.com/S-AI-Projects/generative-ai-for-beginners'
    },
    task_6: {
      taskNumber: 'TASK 06',
      labId: 'R40-T026',
      lesson: 'Lesson 20 — Building with Mistral Models',
      status: 'Fork-Branch Contribution',
      title: 'Lexical Retriever with Source Attribution & Equivalence Refactoring',
      problem: 'Basic RAG chunk injection lacks document provenance IDs, deterministic tie-breaking, zero-overlap filtering (allowing unrelated queries to inject noise), and clean modularity between scoring and retrieval.',
      objective: 'Implement a correct monolithic lexical retriever baseline, extract scoring into a named responsibility, preserve the identical contract, and prove before/after behavioral equivalence across fixture queries.',
      implementation: 'Implements BaselineLexicalRetriever, extracts tokenization and set-intersection scoring into WordSetOverlapScorer composed into RefactoredLexicalRetriever, adds format_prompt_citations() ([Source A]), enforces (-score, doc_id) tie-breaking, and proves 100% parity across 10 queries via prove_before_after_equivalence() (raising EquivalenceMismatchError on divergence).',
      technologies: ['Python 3.9+', 'dataclasses', 're', 'enum', 'json', 'unittest'],
      concepts: [
        'WordSetOverlapScorer extraction & composition into RefactoredLexicalRetriever',
        'prove_before_after_equivalence() — automated behavioral parity proof across 10 queries',
        'Deterministic tie-breaking (-score, doc_id) & empty result cutoff ("ocean" -> [])',
        'format_prompt_citations() — source-attributed RAG prompt formatting'
      ],
      contribution: 'Created the 590-line baseline/refactored retriever pair, equivalence prover, 30 passing tests, check runner, and Lesson 20 README extension clearly scoping the lab as a lexical test double.',
      files: [
        '20-mistral/applied-labs/r40-t026/example.py (590 lines)',
        '20-mistral/applied-labs/r40-t026/test_example.py (30 tests)',
        '20-mistral/applied-labs/r40-t026/README.md (227 lines)',
        'work/R40-T026/run_checks.py & 20-mistral/README.md (+104 lines)'
      ],
      challenges: 'Challenge: Refactoring inline tokenization and overlap scoring out of BaselineLexicalRetriever without altering ranking ties or empty-query behavior. Solution: Pre-tokenized documents in RefactoredLexicalRetriever using WordSetOverlapScorer and proved identical ranked outputs across 10 canonical/edge queries.',
      branch: 'student/e26b07f0584/R40-T026',
      commit: '0b46883',
      repoUrl: 'https://github.com/Sarthak1179/generative-ai-for-beginners/tree/student/e26b07f0584/R40-T026',
      baseRepoUrl: 'https://github.com/S-AI-Projects/generative-ai-for-beginners'
    },
    task_7: {
      taskNumber: 'TASK 07',
      labId: 'R40-T027',
      lesson: 'Lesson 07 — Building Chat Applications',
      status: 'Fork-Branch Contribution',
      title: 'Chat-View State Lifecycle & Streaming Recovery',
      problem: 'Streaming LLM chat clients must avoid unstable message IDs during incremental rendering, prevent silent erasure of partial tokens when streams fail mid-response, and block late packets from mutating finalized transcripts.',
      objective: 'Model the client-side chat-view response lifecycle as a deterministic finite state machine enforcing identity stability, error-recovery preservation, and terminal state immutability.',
      implementation: 'ChatViewStateManager manages ChatResponseView across ResponseState (PENDING -> STREAMING -> COMPLETE | ERROR) with an immutable message_id ("msg-resp-001"), sequential chunk appending, error recovery via fail_response() preserving received text plus [ERROR: <reason>], full transition history logging, and ChunkRejectedError on post-terminal arrivals.',
      technologies: ['Python 3.9+', 'dataclasses', 'enum', 'argparse', 'json', 'unittest'],
      concepts: [
        'ResponseState finite state machine (PENDING, STREAMING, COMPLETE, ERROR)',
        'ChatViewStateManager.fail_response() — partial text preservation with inline error marker',
        'ChunkRejectedError & IllegalStateTransitionError — terminal state sealing',
        'Stable message_id & transition audit history tracking'
      ],
      contribution: 'Built the 570-line state machine and CLI scenario runner, 30 passing tests, Lesson 07 README extension, and verification report.',
      files: [
        '07-building-chat-applications/applied-labs/r40-t027/example.py (570 lines)',
        '07-building-chat-applications/applied-labs/r40-t027/test_example.py (30 tests)',
        '07-building-chat-applications/applied-labs/r40-t027/README.md (245 lines)',
        'work/R40-T027/run_checks.py & 07-building-chat-applications/README.md (+82 lines)'
      ],
      challenges: 'Challenge: Formatting in-place error markers cleanly without double-spacing or losing partial chunks when a stream drops mid-sentence. Solution: Preserved response.content verbatim and conditionally inserted a separator before [ERROR: <reason>] only when the buffer lacked trailing whitespace.',
      branch: 'student/e26b07f0584/R40-T027',
      commit: '1865853',
      repoUrl: 'https://github.com/Sarthak1179/generative-ai-for-beginners/tree/student/e26b07f0584/R40-T027',
      baseRepoUrl: 'https://github.com/S-AI-Projects/generative-ai-for-beginners'
    },
    task_8: {
      taskNumber: 'TASK 08',
      labId: 'R40-T028',
      lesson: 'Lesson 08 — Building Search Applications',
      status: 'Fork-Branch Contribution',
      title: 'Ranked Search with Stable Ties, Validation & Failure Recovery',
      problem: 'Search pipelines can emit non-deterministic tie orderings when corpus insertion order varies, include irrelevant zero-score documents, or suffer state corruption after invalid queries or malformed corpus payloads.',
      objective: 'Implement a ranked search engine with source provenance, insertion-order-invariant tie-breaking, minimum-score filtering, structured error diagnostics, and clean recovery on subsequent valid inputs.',
      implementation: 'RankedSearchEngine validates corpus entries (MissingDataError, CorpusValidationError), queries (InvalidQueryError carrying reason and suggested_recovery), and thresholds (InvalidThresholdError), filters candidates below min_score (0.1), sorts deterministically by (-score, doc_id), and demonstrates intact state in run_recovery_scenario().',
      technologies: ['Python 3.9+', 'dataclasses', 're', 'argparse', 'json', 'unittest'],
      concepts: [
        'RankedSearchEngine — token-overlap scoring with (-score, doc_id) tie-breaking',
        'Insertion-order invariance verified on inverted corpus order [doc-02, doc-01, doc-03]',
        'Diagnostic exception taxonomy (InvalidQueryError with reason & suggested_recovery)',
        'Sequential failure-to-recovery verification preserving engine state'
      ],
      contribution: 'Engineered the 732-line search engine and diagnostic exception hierarchy, 39 passing unit tests, 4 canonical scenario runners, and Lesson 08 documentation.',
      files: [
        '08-building-search-applications/applied-labs/r40-t028/example.py (732 lines)',
        '08-building-search-applications/applied-labs/r40-t028/test_example.py (39 tests)',
        '08-building-search-applications/applied-labs/r40-t028/README.md (339 lines)',
        'work/R40-T028/run_checks.py & 08-building-search-applications/README.md (+83 lines)'
      ],
      challenges: 'Challenge: Guaranteeing identical ranked order regardless of document indexing order while recovering cleanly after malformed input. Solution: Applied deterministic tuple sorting (-score, doc_id), rejected invalid queries before index iteration, and verified state integrity across sequential failure/recovery runs.',
      branch: 'student/e26b07f0584/R40-T028',
      commit: 'a9f7da2',
      repoUrl: 'https://github.com/Sarthak1179/generative-ai-for-beginners/tree/student/e26b07f0584/R40-T028',
      baseRepoUrl: 'https://github.com/S-AI-Projects/generative-ai-for-beginners'
    },
    task_9: {
      taskNumber: 'TASK 09',
      labId: 'R40-T029',
      lesson: 'Lesson 21 — Building With Meta Family Models',
      status: 'Fork-Branch Contribution',
      title: 'Model-Manifest Selection & Resource Constraint Evaluation',
      problem: 'Selecting open-weights models across edge, cloud, and workstation hosts requires satisfying both host RAM ceilings and workload context-window requirements while explaining why ineligible candidates were filtered out.',
      objective: 'Build a deterministic manifest-selection engine with structured exclusion diagnostics and run a controlled evaluation experiment comparing three host configurations without claiming real-world hardware throughput.',
      implementation: 'ManifestSelector evaluates ModelManifestEntry records against ResourceBudget (min_ram_gb <= budget_ram_gb and max_context_tokens >= requested_context_tokens), emitting ExclusionReasonCode (RAM_EXCEEDS_BUDGET, INSUFFICIENT_CONTEXT, DUAL_RESOURCE_DEFICIT) and slack/headroom metrics. run_evaluation_experiment() compares Edge (6 GB/1024), Cloud (8 GB/4096), and Workstation (16 GB/1024) profiles.',
      technologies: ['Python 3.9+', 'dataclasses', 'enum', 'time.perf_counter_ns', 'json', 'unittest'],
      concepts: [
        'ManifestSelector & ResourceBudget — dual-constraint admission satisfaction',
        'ExclusionReasonCode — numeric RAM deficit & context shortfall diagnostics',
        '3-configuration trade-off experiment (admission rate, RAM slack, context headroom, bottleneck)',
        'Boundary equality & step-off testing (4.0 GB admitted vs. 3.9 GB excluded)'
      ],
      contribution: 'Created the 887-line selector and evaluation experiment, 27 passing unit tests, detailed trade-off analysis, Lesson 21 README extension, and synthetic-fixture scope disclosures.',
      files: [
        '21-meta/applied-labs/r40-t029/example.py (887 lines)',
        '21-meta/applied-labs/r40-t029/test_example.py (27 tests)',
        '21-meta/applied-labs/r40-t029/README.md (353 lines)',
        'work/R40-T029/run_checks.py & 21-meta/README.md (+92 lines)'
      ],
      challenges: 'Challenge: Distinguishing single-constraint bottlenecks from simultaneous RAM and context deficits across diverse host tiers. Solution: Classified exclusions explicitly into RAM_EXCEEDS_BUDGET, INSUFFICIENT_CONTEXT, and DUAL_RESOURCE_DEFICIT, surfacing exact numeric slack/headroom per candidate.',
      branch: 'student/e26b07f0584/R40-T029',
      commit: 'bb08d58',
      repoUrl: 'https://github.com/Sarthak1179/generative-ai-for-beginners/tree/student/e26b07f0584/R40-T029',
      baseRepoUrl: 'https://github.com/S-AI-Projects/generative-ai-for-beginners'
    },
    task_10: {
      taskNumber: 'TASK 10',
      labId: 'R40-T030',
      lesson: 'Lesson 12 — Designing UX for AI Applications',
      status: 'Fork-Branch Contribution',
      title: 'AI UX Chat-View State Lifecycle & Scenario Assessment',
      problem: 'Designing reliable AI chat UX requires both strict client state encapsulation and verifiable architectural judgment regarding mid-stream failures, late-packet root causes, and boundary policies.',
      objective: 'Implement an encapsulated chat-view state manager with immutable state snapshots alongside three executable applied questions validating output prediction, failure diagnosis, and boundary policy selection.',
      implementation: 'ChatViewStateManager encapsulates state behind read-only properties and immutable ChatViewMessage snapshots (get_snapshot()), enforcing MessageState transitions and fail-fast ChunkRejectedError / InvalidStateTransitionError. Embeds AppliedQuestion objects verified by verify_question_1() (predict stream drop), verify_question_2() (diagnose late chunk), and verify_question_3() (explicit rejection vs. silent discard).',
      technologies: ['Python 3.9+', 'dataclasses', 'enum', 'argparse', 'json', 'unittest'],
      concepts: [
        'Encapsulated ChatViewStateManager with immutable ChatViewMessage snapshots',
        'Fail-fast boundary policy (POLICY_EXPLICIT_REJECTION vs. silent discard)',
        'Executable engineering assessment (predict_an_output, diagnose_a_failure, choose_boundary_policy)',
        'Canonical decision table & tamper verification (--tamper)'
      ],
      contribution: 'Authored the 834-line encapsulated state machine and assessment framework, 41 passing unit tests (the largest test suite across all 10 tasks), CLI question runner, and Lesson 12 README integration.',
      files: [
        '12-designing-ux-for-ai-applications/applied-labs/r40-t030/example.py (834 lines)',
        '12-designing-ux-for-ai-applications/applied-labs/r40-t030/test_example.py (41 tests)',
        '12-designing-ux-for-ai-applications/applied-labs/r40-t030/README.md (334 lines)',
        'work/R40-T030/run_checks.py & 12-designing-ux-for-ai-applications/README.md (+89 lines)'
      ],
      challenges: 'Challenge: Preventing external callers from mutating internal buffer state while making assessment scenarios independently executable via CLI. Solution: Encapsulated internal attributes with read-only @property accessors, returned frozen-like ChatViewMessage snapshots, and wired --question 1/2/3 and --questions CLI verifiers.',
      branch: 'student/e26b07f0584/R40-T030',
      commit: '9a2aec3',
      repoUrl: 'https://github.com/Sarthak1179/generative-ai-for-beginners/tree/student/e26b07f0584/R40-T030',
      baseRepoUrl: 'https://github.com/S-AI-Projects/generative-ai-for-beginners'
    }
  };

  const ossOpenTasksBtn = document.getElementById('oss-open-tasks-btn');
  const ossModalBackdrop = document.getElementById('oss-task-modal');
  const ossModalDialog = ossModalBackdrop ? ossModalBackdrop.querySelector('.oss-modal-dialog') : null;
  const ossModalBadges = document.getElementById('oss-modal-badges');
  const ossModalTitle = document.getElementById('oss-modal-title');
  const ossModalBody = document.getElementById('oss-modal-body');
  const ossModalRepoLink = document.getElementById('oss-modal-repo-link');
  const ossModalRepoLinkLabel = ossModalRepoLink ? ossModalRepoLink.querySelector('span') : null;
  const ossModalBackBtn = document.getElementById('oss-modal-back-btn');
  const ossModalBackBottom = document.getElementById('oss-modal-back-bottom');
  const ossModalCloseTop = document.getElementById('oss-modal-close-top');
  const ossModalCloseBottom = document.getElementById('oss-modal-close-bottom');

  let activeFilter = 'all';
  let overviewScrollTop = 0;

  const escapeHtml = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const renderOverviewList = () => {
    if (!ossModalBadges || !ossModalTitle || !ossModalBody || !ossModalRepoLink) return;

    if (ossModalBackBtn) ossModalBackBtn.hidden = true;
    if (ossModalBackBottom) ossModalBackBottom.hidden = true;

    ossModalBadges.innerHTML = `
      <span class="oss-task-num">10 LABS</span>
      <span class="oss-lab-id">R40-T021 &ndash; R40-T030</span>
      <span class="oss-scope-pill oss-pill-pr">292 Unit Tests</span>
    `;
    ossModalTitle.textContent = 'Open Source Applied Labs (Tasks 1–10)';
    ossModalRepoLink.href = 'https://github.com/Sarthak1179/generative-ai-for-beginners';
    if (ossModalRepoLinkLabel) ossModalRepoLinkLabel.textContent = 'View Fork on GitHub';

    const taskEntries = Object.entries(OSS_TASK_DETAILS);
    const cardsHtml = taskEntries.map(([taskId, task]) => {
      const meta = OSS_TASK_META[taskId] || {};
      const isPrReady = meta.shortStatus === 'PR Ready';
      const hiddenClass = (activeFilter === 'all' || meta.category === activeFilter) ? '' : ' is-hidden';
      return `
        <article class="oss-task-card${hiddenClass}" data-category="${escapeHtml(meta.category || '')}" data-task-id="${escapeHtml(taskId)}">
          <div class="oss-card-header">
            <div class="oss-badge-group">
              <span class="oss-task-num">${escapeHtml(task.taskNumber)}</span>
              <span class="oss-lab-id">${escapeHtml(task.labId)}</span>
              <span class="oss-lesson-tag">${escapeHtml(meta.shortLesson || '')}</span>
            </div>
            <span class="oss-scope-pill${isPrReady ? ' oss-pill-pr' : ''}">${escapeHtml(meta.shortStatus || task.status)}</span>
          </div>
          <h4 class="oss-task-title">${escapeHtml(task.title)}</h4>
          <p class="oss-task-desc">${escapeHtml(meta.summary || '')}</p>
          <div class="oss-card-tech">
            ${task.technologies.slice(0, 4).map(t => `<span class="case-pill">${escapeHtml(t)}</span>`).join('')}
          </div>
          <div class="oss-card-actions">
            <button type="button" class="btn-task-details" data-task-id="${escapeHtml(taskId)}">
              <span>VIEW DETAILS</span>
              <span class="oss-btn-arrow" aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </article>
      `;
    }).join('');

    const visibleCount = taskEntries.filter(([taskId]) => {
      const meta = OSS_TASK_META[taskId] || {};
      return activeFilter === 'all' || meta.category === activeFilter;
    }).length;

    ossModalBody.innerHTML = `
      <div class="oss-controls-row">
        <div class="oss-filter-bar" role="group" aria-label="Filter tasks by engineering area">
          <button type="button" class="oss-filter-btn${activeFilter === 'all' ? ' active' : ''}" data-filter="all" aria-pressed="${activeFilter === 'all'}">All Labs (10)</button>
          <button type="button" class="oss-filter-btn${activeFilter === 'agents' ? ' active' : ''}" data-filter="agents" aria-pressed="${activeFilter === 'agents'}">Agents &amp; Tooling (2)</button>
          <button type="button" class="oss-filter-btn${activeFilter === 'state' ? ' active' : ''}" data-filter="state" aria-pressed="${activeFilter === 'state'}">State &amp; AI UX (3)</button>
          <button type="button" class="oss-filter-btn${activeFilter === 'retrieval' ? ' active' : ''}" data-filter="retrieval" aria-pressed="${activeFilter === 'retrieval'}">RAG &amp; Search (2)</button>
          <button type="button" class="oss-filter-btn${activeFilter === 'prompts' ? ' active' : ''}" data-filter="prompts" aria-pressed="${activeFilter === 'prompts'}">Prompts &amp; Governance (3)</button>
        </div>
        <span class="oss-filter-count" id="oss-modal-visible-count">Showing ${visibleCount} of 10 tasks</span>
      </div>
      <div class="oss-tasks-grid" id="oss-modal-tasks-grid">
        ${cardsHtml}
      </div>
    `;

    const modalFilterBtns = ossModalBody.querySelectorAll('.oss-filter-btn');
    const modalCards = ossModalBody.querySelectorAll('.oss-task-card');
    const modalCountEl = document.getElementById('oss-modal-visible-count');

    modalFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-filter') || 'all';
        modalFilterBtns.forEach(b => {
          const isSelected = b === btn;
          b.classList.toggle('active', isSelected);
          b.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        });
        let visible = 0;
        modalCards.forEach(card => {
          const match = activeFilter === 'all' || card.getAttribute('data-category') === activeFilter;
          card.classList.toggle('is-hidden', !match);
          if (match) visible += 1;
        });
        if (modalCountEl) {
          modalCountEl.textContent = `Showing ${visible} of 10 tasks`;
        }
      });
    });

    ossModalBody.querySelectorAll('.btn-task-details').forEach(btn => {
      btn.addEventListener('click', () => {
        const taskId = btn.getAttribute('data-task-id');
        if (taskId) {
          overviewScrollTop = ossModalBody.scrollTop;
          renderSingleTaskView(taskId);
        }
      });
    });

    ossModalBody.scrollTop = overviewScrollTop;
  };

  const renderSingleTaskView = (taskId) => {
    const task = OSS_TASK_DETAILS[taskId];
    if (!task || !ossModalBadges || !ossModalTitle || !ossModalBody || !ossModalRepoLink) return;

    if (ossModalBackBtn) ossModalBackBtn.hidden = false;
    if (ossModalBackBottom) ossModalBackBottom.hidden = false;

    ossModalBadges.innerHTML = `
      <span class="oss-task-num">${escapeHtml(task.taskNumber)}</span>
      <span class="oss-lab-id">${escapeHtml(task.labId)}</span>
      <span class="oss-lesson-tag">${escapeHtml(task.lesson)}</span>
      <span class="oss-scope-pill oss-pill-pr">${escapeHtml(task.status)}</span>
    `;
    ossModalTitle.textContent = task.title;
    ossModalRepoLink.href = task.repoUrl;
    if (ossModalRepoLinkLabel) ossModalRepoLinkLabel.textContent = 'View Branch on GitHub';

    ossModalBody.innerHTML = `
      <div class="oss-modal-grid-2">
        <section class="oss-modal-section">
          <h4 class="oss-modal-section-title">01 / Problem Statement</h4>
          <p class="oss-modal-text">${escapeHtml(task.problem)}</p>
        </section>
        <section class="oss-modal-section">
          <h4 class="oss-modal-section-title">02 / Objective</h4>
          <p class="oss-modal-text">${escapeHtml(task.objective)}</p>
        </section>
      </div>

      <section class="oss-modal-section">
        <h4 class="oss-modal-section-title">03 / Detailed Implementation</h4>
        <p class="oss-modal-text">${escapeHtml(task.implementation)}</p>
      </section>

      <section class="oss-modal-section oss-modal-section-accent">
        <h4 class="oss-modal-section-title">04 / My Actual Contribution</h4>
        <p class="oss-modal-text">${escapeHtml(task.contribution)}</p>
      </section>

      <div class="oss-modal-grid-2">
        <section class="oss-modal-section">
          <h4 class="oss-modal-section-title">05 / Important Functions &amp; Concepts</h4>
          <ul class="oss-modal-list">
            ${task.concepts.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </section>
        <section class="oss-modal-section">
          <h4 class="oss-modal-section-title">06 / Relevant Source Files</h4>
          <ul class="oss-modal-list">
            ${task.files.map(file => `<li><code>${escapeHtml(file)}</code></li>`).join('')}
          </ul>
        </section>
      </div>

      <section class="oss-modal-section">
        <h4 class="oss-modal-section-title">07 / Challenges &amp; Solutions (Verified from Code &amp; Docs)</h4>
        <p class="oss-modal-text">${escapeHtml(task.challenges)}</p>
      </section>

      <div class="oss-modal-grid-2">
        <section class="oss-modal-section">
          <h4 class="oss-modal-section-title">08 / Technologies &amp; Languages Used</h4>
          <div class="oss-modal-pills">
            ${task.technologies.map(tech => `<span class="case-pill">${escapeHtml(tech)}</span>`).join('')}
          </div>
        </section>
        <section class="oss-modal-section">
          <h4 class="oss-modal-section-title">09 / Verified Git &amp; Repository Evidence</h4>
          <div class="oss-modal-repo-meta">
            <span><strong>Branch:</strong> <code>${escapeHtml(task.branch)}</code> (Commit <code>${escapeHtml(task.commit)}</code>)</span>
            <span><strong>Personal Fork Branch:</strong> <a href="${escapeHtml(task.repoUrl)}" target="_blank" rel="noopener noreferrer" class="oss-modal-inline-link">${escapeHtml(task.repoUrl)}</a></span>
            <span><strong>Target PR Base:</strong> <a href="${escapeHtml(task.baseRepoUrl)}" target="_blank" rel="noopener noreferrer" class="oss-modal-inline-link">${escapeHtml(task.baseRepoUrl)}</a></span>
          </div>
        </section>
      </div>
    `;

    ossModalBody.scrollTop = 0;
    if (ossModalBackBtn) ossModalBackBtn.focus();
  };

  const openArchiveModal = () => {
    if (!ossModalBackdrop || !ossModalDialog) return;

    overviewScrollTop = 0;
    activeFilter = 'all';
    renderOverviewList();

    ossModalBackdrop.hidden = false;
    ossModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    requestAnimationFrame(() => {
      ossModalBackdrop.classList.add('is-open');
      ossModalDialog.focus();
    });
  };

  const closeArchiveModal = () => {
    if (!ossModalBackdrop || ossModalBackdrop.hidden) return;

    ossModalBackdrop.classList.remove('is-open');
    ossModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    const finishClose = () => {
      if (!ossModalBackdrop.classList.contains('is-open')) {
        ossModalBackdrop.hidden = true;
        if (ossOpenTasksBtn && typeof ossOpenTasksBtn.focus === 'function') {
          ossOpenTasksBtn.focus();
        }
      }
    };

    if (prefersReducedMotion) {
      finishClose();
    } else {
      window.setTimeout(finishClose, 220);
    }
  };

  if (ossOpenTasksBtn && ossModalBackdrop) {
    ossOpenTasksBtn.addEventListener('click', openArchiveModal);

    if (ossModalBackBtn) {
      ossModalBackBtn.addEventListener('click', renderOverviewList);
    }
    if (ossModalBackBottom) {
      ossModalBackBottom.addEventListener('click', renderOverviewList);
    }
    if (ossModalCloseTop) {
      ossModalCloseTop.addEventListener('click', closeArchiveModal);
    }
    if (ossModalCloseBottom) {
      ossModalCloseBottom.addEventListener('click', closeArchiveModal);
    }

    ossModalBackdrop.addEventListener('click', (e) => {
      if (e.target === ossModalBackdrop) {
        closeArchiveModal();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (ossModalBackdrop.hidden) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeArchiveModal();
        return;
      }

      if (e.key === 'Tab' && ossModalDialog) {
        const focusable = ossModalDialog.querySelectorAll(
          'button:not([disabled]):not([hidden]), a[href]:not([hidden]), [tabindex]:not([tabindex="-1"])'
        );
        const visibleFocusable = Array.from(focusable).filter(el => el.offsetParent !== null);
        if (visibleFocusable.length === 0) return;
        const firstEl = visibleFocusable[0];
        const lastEl = visibleFocusable[visibleFocusable.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    });
  }

  // --------------------------------------------------------------------------
  // 9. CERTIFICATES: EMBEDDED PDF VIEWER MODAL
  // --------------------------------------------------------------------------
  const openCertModalBtn = document.getElementById('open-cert-modal-btn');
  const certModalBackdrop = document.getElementById('cert-pdf-modal');
  const certModalDialog = certModalBackdrop ? certModalBackdrop.querySelector('.oss-modal-dialog') : null;
  const certPdfFrame = document.getElementById('cert-pdf-frame');
  const certModalCloseTop = document.getElementById('cert-modal-close-top');
  const certModalCloseBottom = document.getElementById('cert-modal-close-bottom');

  const openCertModal = () => {
    if (!certModalBackdrop || !certModalDialog) return;

    const pdfSrc = openCertModalBtn?.getAttribute('data-pdf-src') || 'hactober_certiicate.pdf';
    if (certPdfFrame) {
      certPdfFrame.setAttribute('src', `${pdfSrc}#view=FitH`);
    }

    certModalBackdrop.hidden = false;
    certModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    requestAnimationFrame(() => {
      certModalBackdrop.classList.add('is-open');
      certModalDialog.focus();
    });
  };

  const closeCertModal = () => {
    if (!certModalBackdrop || certModalBackdrop.hidden) return;

    certModalBackdrop.classList.remove('is-open');
    certModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    const finishCertClose = () => {
      if (!certModalBackdrop.classList.contains('is-open')) {
        certModalBackdrop.hidden = true;
        if (certPdfFrame) {
          certPdfFrame.setAttribute('src', 'about:blank');
        }
        if (openCertModalBtn && typeof openCertModalBtn.focus === 'function') {
          openCertModalBtn.focus();
        }
      }
    };

    if (prefersReducedMotion) {
      finishCertClose();
    } else {
      window.setTimeout(finishCertClose, 220);
    }
  };

  if (openCertModalBtn && certModalBackdrop) {
    openCertModalBtn.addEventListener('click', openCertModal);

    if (certModalCloseTop) {
      certModalCloseTop.addEventListener('click', closeCertModal);
    }
    if (certModalCloseBottom) {
      certModalCloseBottom.addEventListener('click', closeCertModal);
    }

    certModalBackdrop.addEventListener('click', (e) => {
      if (e.target === certModalBackdrop) {
        closeCertModal();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (certModalBackdrop.hidden) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeCertModal();
        return;
      }

      if (e.key === 'Tab' && certModalDialog) {
        const focusable = certModalDialog.querySelectorAll(
          'button:not([disabled]):not([hidden]), a[href]:not([hidden]), iframe, [tabindex]:not([tabindex="-1"])'
        );
        const visibleFocusable = Array.from(focusable).filter(el => el.offsetParent !== null);
        if (visibleFocusable.length === 0) return;
        const firstEl = visibleFocusable[0];
        const lastEl = visibleFocusable[visibleFocusable.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    });
  }
});
