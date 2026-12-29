/* eslint-disable react/no-unknown-property */
import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  RapierRigidBody
} from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import * as THREE from 'three';

export interface LanyardProps {
  position?: [number, number, number];
  gravity?: [number, number, number];
  fov?: number;
  transparent?: boolean;
  frontImage?: string;
  className?: string;
}

// 4-piece geometric monogram for DanialGobel logo
function drawDGLogo(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  color: string = '#FFFFFF'
) {
  ctx.save();
  ctx.translate(cx, cy);
  // Elegant modern italic shear (-14 deg) exactly matching the DanialGobel brandmark
  ctx.transform(1, 0, -0.25, 1, 0, 0);

  const half = size / 2;
  const gap = size * 0.09;
  const r = size * 0.44;
  const blkW = (size - gap) / 2;
  const blkH = (size - gap) / 2;

  ctx.fillStyle = color;

  // Top-Left block: rounded on top-left
  ctx.beginPath();
  ctx.roundRect(-half, -half, blkW, blkH, [r, 0, 0, 0]);
  ctx.fill();

  // Top-Right block: rounded on top-right and bottom-right (curved 'D' shape)
  ctx.beginPath();
  ctx.roundRect(gap / 2, -half, blkW, blkH, [0, r, r, 0]);
  ctx.fill();

  // Bottom-Left block: rounded on top-left and bottom-left
  ctx.beginPath();
  ctx.roundRect(-half, gap / 2, blkW, blkH, [r, 0, 0, r]);
  ctx.fill();

  // Bottom-Right block: rounded on bottom-right
  ctx.beginPath();
  ctx.roundRect(gap / 2, gap / 2, blkW, blkH, [0, 0, r, 0]);
  ctx.fill();

  ctx.restore();
}

// Woven black ribbon strap texture with DanialGobel branding
function createStrapCanvas(): HTMLCanvasElement {
  const W = 1024;
  const H = 128;
  const cvs = document.createElement('canvas');
  cvs.width = W;
  cvs.height = H;
  const ctx = cvs.getContext('2d');
  if (ctx) {
    // Deep matte black fabric base
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, W, H);

    // Subtle fabric woven texture lines
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    for (let x = 0; x < W; x += 4) {
      ctx.fillRect(x, 0, 2, H);
    }

    // Draw repeating DanialGobel emblem and text
    const unitWidth = 512;
    for (let u = 0; u < 2; u++) {
      const offsetX = u * unitWidth;
      // Monogram logo with authentic slant
      drawDGLogo(ctx, offsetX + 75, 64, 60, '#FFFFFF');

      // Bold Typography with clean tracking
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 52px system-ui, -apple-system, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText('DanialGobel', offsetX + 140, 64);
    }
  }
  return cvs;
}

// Generate front (photo + profile) and back (logo + barcode) card textures
function createCardCanvases(img: HTMLImageElement | null): {
  frontCanvas: HTMLCanvasElement;
  backCanvas: HTMLCanvasElement;
} {
  const W = 1024;
  const H = 1400;

  // 1. FRONT CARD CANVAS
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = W;
  frontCanvas.height = H;
  const fCtx = frontCanvas.getContext('2d');
  if (fCtx) {
    fCtx.save();

    // Light neutral card base
    fCtx.fillStyle = '#FFFFFF';
    fCtx.beginPath();
    fCtx.roundRect(0, 0, W, H, 54);
    fCtx.fill();

    fCtx.save();
    fCtx.beginPath();
    fCtx.roundRect(0, 0, W, H, 54);
    fCtx.clip();

    // Upper Section: Profile Photo Container
    const photoY = 0;
    const photoH = 860;

    fCtx.fillStyle = '#F7F3EB';
    fCtx.fillRect(0, photoY, W, photoH);

    if (img && img.naturalWidth > 0) {
      const scale = Math.max(W / img.naturalWidth, photoH / img.naturalHeight);
      const sw = img.naturalWidth * scale;
      const sh = img.naturalHeight * scale;
      const sx = (W - sw) / 2;
      const sy = (photoY + photoH - sh) / 2 + 25;
      fCtx.drawImage(img, sx, sy, sw, sh);
    }

    // Top punch hole cutout at center: [x: 512, y: 80, radius: 26]
    fCtx.fillStyle = '#141414';
    fCtx.beginPath();
    fCtx.arc(512, 80, 26, 0, Math.PI * 2);
    fCtx.fill();
    fCtx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    fCtx.lineWidth = 4;
    fCtx.stroke();

    // Lower Section: Clean White Plate
    const plateY = 860;
    fCtx.fillStyle = '#FFFFFF';
    fCtx.fillRect(0, plateY, W, H - plateY);

    fCtx.strokeStyle = '#141414';
    fCtx.lineWidth = 6;
    fCtx.beginPath();
    fCtx.moveTo(0, plateY);
    fCtx.lineTo(W, plateY);
    fCtx.stroke();

    // Name (Bold Modern Sans-Serif)
    fCtx.fillStyle = '#141414';
    fCtx.font = 'bold 70px system-ui, -apple-system, sans-serif';
    fCtx.textAlign = 'left';
    fCtx.textBaseline = 'alphabetic';
    fCtx.fillText('Danial Habib', 80, plateY + 105);
    fCtx.fillText('Abdillah', 80, plateY + 185);

    // Right badge: "UAD 2026"
    fCtx.fillStyle = '#FFD646';
    fCtx.beginPath();
    fCtx.roundRect(W - 270, plateY + 95, 190, 58, 12);
    fCtx.fill();
    fCtx.strokeStyle = '#141414';
    fCtx.lineWidth = 4;
    fCtx.stroke();
    fCtx.fillStyle = '#141414';
    fCtx.font = 'bold 30px monospace';
    fCtx.textAlign = 'center';
    fCtx.fillText('UAD 2026', W - 175, plateY + 135);

    // Specialization Label
    fCtx.fillStyle = '#454545';
    fCtx.font = '700 22px system-ui, -apple-system, sans-serif';
    fCtx.textAlign = 'left';
    fCtx.fillText('FOCUS & ROLES', 80, plateY + 255);

    // Roles (3 Lines)
    fCtx.fillStyle = '#141414';
    fCtx.font = '600 30px system-ui, -apple-system, sans-serif';
    fCtx.fillText('Informatics Student', 80, plateY + 305);
    fCtx.fillText('Digital Creator', 80, plateY + 350);
    fCtx.fillText('CapCut Video Specialist', 80, plateY + 395);

    // Crisp outer border
    fCtx.strokeStyle = '#141414';
    fCtx.lineWidth = 10;
    fCtx.beginPath();
    fCtx.roundRect(5, 5, W - 10, H - 10, 52);
    fCtx.stroke();

    fCtx.restore();
    fCtx.restore();
  }

  // 2. BACK CARD CANVAS: LOGO DANIALGOBEL + BARCODE
  const backCanvas = document.createElement('canvas');
  backCanvas.width = W;
  backCanvas.height = H;
  const bCtx = backCanvas.getContext('2d');
  if (bCtx) {
    bCtx.save();

    // Soft cream card background
    bCtx.fillStyle = '#F7F3EB';
    bCtx.beginPath();
    bCtx.roundRect(0, 0, W, H, 54);
    bCtx.fill();

    bCtx.save();
    bCtx.beginPath();
    bCtx.roundRect(0, 0, W, H, 54);
    bCtx.clip();

    // Punch hole cutout at top center: [x: 512, y: 80, radius: 26]
    bCtx.fillStyle = '#141414';
    bCtx.beginPath();
    bCtx.arc(512, 80, 26, 0, Math.PI * 2);
    bCtx.fill();
    bCtx.strokeStyle = '#FFFFFF';
    bCtx.lineWidth = 4;
    bCtx.stroke();

    // Top Header Label
    bCtx.fillStyle = '#454545';
    bCtx.font = 'bold 24px monospace';
    bCtx.textAlign = 'center';
    bCtx.letterSpacing = '4px';
    bCtx.fillText('INFORMATICS STUDENT PASS', W / 2, 210);

    // Large DanialGobel Monogram Logo
    const logoCenterY = 470;
    const logoSize = 230;
    drawDGLogo(bCtx, W / 2, logoCenterY, logoSize, '#141414');

    // Big Bold "DanialGobel"
    bCtx.fillStyle = '#141414';
    bCtx.font = 'bold 72px system-ui, -apple-system, sans-serif';
    bCtx.textAlign = 'center';
    bCtx.fillText('DanialGobel', W / 2, logoCenterY + 195);

    // Tagline & Institution
    bCtx.fillStyle = '#454545';
    bCtx.font = '600 26px system-ui, -apple-system, sans-serif';
    bCtx.fillText('INFORMATICS STUDENT · DIGITAL CREATOR', W / 2, logoCenterY + 250);
    bCtx.fillText('UNIVERSITAS AHMAD DAHLAN (UAD)', W / 2, logoCenterY + 290);

    // Divider Line
    bCtx.strokeStyle = '#141414';
    bCtx.lineWidth = 4;
    bCtx.beginPath();
    bCtx.moveTo(120, logoCenterY + 345);
    bCtx.lineTo(W - 120, logoCenterY + 345);
    bCtx.stroke();

    // Barcode Identitas
    const barY = logoCenterY + 380;
    const barH = 115;
    const barStart = 130;
    const barTotalW = W - 260;
    bCtx.fillStyle = '#141414';
    for (let i = 0; i < 54; i++) {
      const barW = (i % 5 === 0 || i % 7 === 0) ? 9 : (i % 2 === 0 ? 3 : 5);
      const curX = barStart + (i / 54) * barTotalW;
      bCtx.fillRect(curX, barY, barW, barH);
    }

    // Barcode ID text below
    bCtx.fillStyle = '#141414';
    bCtx.font = 'bold 30px monospace';
    bCtx.textAlign = 'center';
    bCtx.fillText('* DANIAL HABIB ABDILLAH *', W / 2, barY + barH + 50);

    // Crisp outer border
    bCtx.strokeStyle = '#141414';
    bCtx.lineWidth = 10;
    bCtx.beginPath();
    bCtx.roundRect(5, 5, W - 10, H - 10, 52);
    bCtx.stroke();

    bCtx.restore();
    bCtx.restore();
  }

  return { frontCanvas, backCanvas };
}

// Global texture cache to avoid regenerating canvases on remount
export interface LanyardTextures {
  front: THREE.CanvasTexture;
  back: THREE.CanvasTexture;
  strap: THREE.CanvasTexture;
}

let prewarmedTextures: LanyardTextures | null = null;
let assetLoadPromise: Promise<LanyardTextures> | null = null;

export function preloadLanyardAssets(src: string = '/images/profile.webp'): Promise<LanyardTextures> {
  if (typeof window === 'undefined') return Promise.resolve(null as any);
  if (prewarmedTextures) return Promise.resolve(prewarmedTextures);
  if (assetLoadPromise) return assetLoadPromise;

  assetLoadPromise = new Promise((resolve) => {
    // 1. Create strap texture
    const strapCvs = createStrapCanvas();
    const strapTex = new THREE.CanvasTexture(strapCvs);
    strapTex.wrapS = THREE.RepeatWrapping;
    strapTex.wrapT = THREE.RepeatWrapping;
    strapTex.repeat.set(4, 1);
    strapTex.colorSpace = THREE.SRGBColorSpace;
    strapTex.minFilter = THREE.LinearFilter;
    strapTex.generateMipmaps = false;

    // 2. Load profile image and create card textures
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const { frontCanvas, backCanvas } = createCardCanvases(img);
      const frontTex = new THREE.CanvasTexture(frontCanvas);
      frontTex.flipY = true;
      frontTex.colorSpace = THREE.SRGBColorSpace;
      frontTex.minFilter = THREE.LinearFilter;
      frontTex.generateMipmaps = false;

      const backTex = new THREE.CanvasTexture(backCanvas);
      backTex.flipY = true;
      backTex.colorSpace = THREE.SRGBColorSpace;
      backTex.minFilter = THREE.LinearFilter;
      backTex.generateMipmaps = false;

      prewarmedTextures = { front: frontTex, back: backTex, strap: strapTex };
      resolve(prewarmedTextures);
    };
    img.onerror = () => {
      const { frontCanvas, backCanvas } = createCardCanvases(null);
      const frontTex = new THREE.CanvasTexture(frontCanvas);
      const backTex = new THREE.CanvasTexture(backCanvas);
      prewarmedTextures = { front: frontTex, back: backTex, strap: strapTex };
      resolve(prewarmedTextures);
    };
    img.src = src;
  });

  return assetLoadPromise;
}

export const Lanyard: React.FC<LanyardProps> = ({
  position = [0, 0, 11],
  gravity = [0, -28, 0],
  fov = 28,
  transparent = true,
  frontImage = '/images/profile.webp',
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  const [isInView, setIsInView] = useState(true);
  const [textures, setTextures] = useState<LanyardTextures | null>(() => prewarmedTextures);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Pause WebGL/physics loop when scrolled out of viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!textures) {
      preloadLanyardAssets(frontImage).then(texs => {
        setTextures(texs);
      });
    }
  }, [frontImage, textures]);

  return (
    <div ref={containerRef} className={`relative w-full h-full min-h-[360px] flex items-center justify-center select-none ${className}`}>
      <Canvas
        frameloop={isInView ? 'always' : 'demand'}
        style={{ touchAction: 'none' }}
        camera={{ position: isMobile ? [0, 0, 12.5] : position, fov }}
        dpr={[1, isMobile ? 1.25 : 1.5]}
        gl={{
          alpha: transparent,
          antialias: !isMobile,
          powerPreference: 'default',
          stencil: false,
          depth: true
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(new THREE.Color(0x000000), transparent ? 0 : 1);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.1;
        }}
      >
        <ambientLight intensity={1.35} />
        <directionalLight position={[5, 10, 8]} intensity={2.0} />
        <directionalLight position={[-6, -4, 4]} intensity={0.85} color="#E2E8F0" />

        <Suspense fallback={null}>
          {textures && (
            <Physics gravity={gravity} interpolate={false} timeStep={1 / 60} paused={!isInView}>
              <Band isMobile={isMobile} textures={textures} />
            </Physics>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
};

interface BandProps {
  isMobile: boolean;
  textures: LanyardTextures;
}

function Band({ isMobile, textures }: BandProps) {
  const fixed = useRef<RapierRigidBody>(null);
  const j1 = useRef<RapierRigidBody>(null);
  const j2 = useRef<RapierRigidBody>(null);
  const j3 = useRef<RapierRigidBody>(null);
  const card = useRef<RapierRigidBody>(null);

  const vec = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);

  // Tracking for smooth 360-degree rotation when dragging
  const prevPointerX = useRef(0);
  const dragVelocityX = useRef(0);
  const currentAngleY = useRef(0);

  // Segment physics properties (canSleep lets settled bodies idle)
  const segmentProps = useMemo(
    () => ({
      type: 'dynamic' as const,
      canSleep: true,
      colliders: false as const,
      angularDamping: 1.0,
      linearDamping: 1.6
    }),
    []
  );

  // Reduced corner segments keep silhouette smooth while cutting triangle count
  const cardGeometry = useMemo(() => {
    return new RoundedBoxGeometry(2.2, 3.0, 0.04, 4, 0.22);
  }, []);

  // Card materials: standard matte-gloss without costly double-sided clearcoat passes
  const materials = useMemo(() => {
    const edgeMaterial = new THREE.MeshStandardMaterial({
      color: '#0F172A',
      roughness: 0.3,
      metalness: 0.45
    });

    const frontMat = new THREE.MeshStandardMaterial({
      map: textures.front,
      color: '#FFFFFF',
      roughness: 0.25,
      metalness: 0.05
    });

    const backMat = new THREE.MeshStandardMaterial({
      map: textures.back,
      color: '#FFFFFF',
      roughness: 0.25,
      metalness: 0.05
    });

    return [edgeMaterial, edgeMaterial, edgeMaterial, edgeMaterial, frontMat, backMat];
  }, [textures]);

  // Initial curve spline hangs naturally below the fixed anchor so the card never flips upside down
  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(0, 2.1, 0),
          new THREE.Vector3(0, 2.45, 0),
          new THREE.Vector3(0, 2.8, 0),
          new THREE.Vector3(0, 3.15, 0)
        ],
        false,
        'chordal'
      )
  );

  const [dragged, setDragged] = useState<THREE.Vector3 | false>(false);
  const [hovered, setHovered] = useState(false);

  // Rope joints: 3 segments connecting fixed anchor (y=3.15) down to j3
  // Length 0.35 balances the card slightly lower, perfectly centered in the frame!
  useRopeJoint(fixed as any, j1 as any, [[0, 0, 0], [0, 0, 0], 0.35]);
  useRopeJoint(j1 as any, j2 as any, [[0, 0, 0], [0, 0, 0], 0.35]);
  useRopeJoint(j2 as any, j3 as any, [[0, 0, 0], [0, 0, 0], 0.35]);

  // Spherical joint connects j3 to the top clip of the card at [0, 1.5, 0]
  useSphericalJoint(j3 as any, card as any, [
    [0, 0, 0],
    [0, 1.5, 0]
  ]);

  // Cursor feedback
  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => {
        document.body.style.cursor = 'auto';
      };
    }
  }, [hovered, dragged]);

  // On mount: Initial drop spin that gracefully reveals both sides!
  useEffect(() => {
    const timer = setTimeout(() => {
      if (card.current) {
        card.current.wakeUp();
        card.current.setAngvel({ x: 0.05, y: -0.6, z: 0.05 }, true);
      }
    }, 40);
    return () => clearTimeout(timer);
  }, []);

  // Woven Ribbon Strap with "DanialGobel" Monogram Branding
  const lineGeometry = useMemo(() => new MeshLineGeometry(), []);
  const lineMaterial = useMemo(() => {
    const mat = new MeshLineMaterial({
      color: new THREE.Color('#FFFFFF'),
      map: textures.strap,
      useMap: 1,
      repeat: new THREE.Vector2(4, 1),
      resolution: isMobile ? new THREE.Vector2(1000, 2000) : new THREE.Vector2(1600, 1600),
      lineWidth: 0.36
    });
    mat.depthTest = false;
    return mat;
  }, [isMobile, textures]);

  const hasDispatchedRendered = useRef(false);

  useFrame((state, delta) => {
    // 0. Dispatch real rendered event to Preloader
    if (!hasDispatchedRendered.current && card.current) {
      hasDispatchedRendered.current = true;
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('lanyard-3d-rendered'));
      }
    }

    // 1. Mouse / Touch Dragging Raycasting + 360 Rotation during Drag
    if (dragged && card.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      const dist = -state.camera.position.z / dir.z;
      const targetX = state.camera.position.x + dir.x * dist - dragged.x;
      const targetY = state.camera.position.y + dir.y * dist - dragged.y;

      const deltaX = state.pointer.x - prevPointerX.current;
      prevPointerX.current = state.pointer.x;
      dragVelocityX.current = THREE.MathUtils.lerp(dragVelocityX.current, deltaX, 0.4);
      currentAngleY.current += deltaX * 6.0;

      const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), currentAngleY.current);
      card.current.setNextKinematicRotation(q);

      [card, j1, j2, j3, fixed].forEach(ref => ref.current?.wakeUp());
      card.current.setNextKinematicTranslation({
        x: Math.max(-4.5, Math.min(4.5, targetX)),
        y: Math.max(-3.5, Math.min(3.4, targetY)),
        z: 0
      });
    }

    if (fixed.current && j1.current && j2.current && j3.current && card.current) {
      // 2. Velocity clamping for stability
      const linvel = card.current.linvel();
      const speed = Math.hypot(linvel.x, linvel.y, linvel.z);
      if (speed > 16) {
        const factor = 16 / speed;
        card.current.setLinvel({ x: linvel.x * factor, y: linvel.y * factor, z: linvel.z * factor }, true);
      }

      const angvel = card.current.angvel();
      const angSpeed = Math.hypot(angvel.x, angvel.y, angvel.z);
      if (angSpeed > 15) {
        const factor = 15 / angSpeed;
        card.current.setAngvel({ x: angvel.x * factor, y: angvel.y * factor, z: angvel.z * factor }, true);
      }

      // 3. Ribbon Spline Points Update
      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy(j2.current.translation());
      curve.points[2].copy(j1.current.translation());
      curve.points[3].copy(fixed.current.translation());
      lineGeometry.setPoints(curve.getPoints(20));

      // 4. Aerodynamic flat-face stabilization:
      // When the card slows down (angSpeed < 2.5), gently align it to face the closest flat side (Photo or Logo)
      // so it never settles stuck sideways edge-on!
      if (!dragged && angSpeed < 2.5) {
        const q = card.current.rotation();
        const quat = new THREE.Quaternion(q.x, q.y, q.z, q.w);
        const euler = new THREE.Euler().setFromQuaternion(quat, 'YXZ');
        const nearestFace = Math.round(euler.y / Math.PI) * Math.PI;
        const diffY = euler.y - nearestFace;
        const targetTorqueY = -diffY * 1.5;

        card.current.setAngvel(
          {
            x: angvel.x * 0.97,
            y: (angvel.y + targetTorqueY * Math.min(delta, 0.05)) * 0.95,
            z: angvel.z * 0.97
          },
          true
        );
      }
    }
  });

  return (
    <>
      {/* 1. Fixed Top Anchor at top edge of container */}
      <RigidBody ref={fixed} type="fixed" position={[0, 3.15, 0]} />

      {/* Spawn joints below fixed anchor so the card settles upright with a gentle swing */}
      <RigidBody position={[0.08, 2.8, 0]} ref={j1} {...segmentProps}>
        <BallCollider args={[0.07]} />
      </RigidBody>

      <RigidBody position={[0.16, 2.45, 0]} ref={j2} {...segmentProps}>
        <BallCollider args={[0.07]} />
      </RigidBody>

      <RigidBody position={[0.24, 2.1, 0]} ref={j3} {...segmentProps}>
        <BallCollider args={[0.07]} />
      </RigidBody>

      <RigidBody
        position={[0.24, 0.6, 0]}
        ref={card}
        {...segmentProps}
        type={dragged ? 'kinematicPosition' : 'dynamic'}
      >
        <CuboidCollider args={[1.1, 1.5, 0.04]} />

        {/* Card Assembly: 3D Rounded ID Card with Chrome Swivel Clasp */}
        <group
          position={[0, 0, 0]}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          onPointerUp={e => {
            (e.target as any).releasePointerCapture?.(e.pointerId);
            setDragged(false);
            if (card.current) {
              const spinY = dragVelocityX.current * 45;
              card.current.setAngvel(
                {
                  x: (Math.random() - 0.5) * 1.5,
                  y: Math.max(-14, Math.min(14, Math.abs(spinY) > 0.8 ? spinY : (Math.random() > 0.5 ? 4 : -4))),
                  z: (Math.random() - 0.5) * 1.5
                },
                true
              );
            }
          }}
          onPointerDown={e => {
            (e.target as any).setPointerCapture?.(e.pointerId);
            prevPointerX.current = (e as any).pointer?.x || 0;
            dragVelocityX.current = 0;
            if (card.current) {
              const pos = card.current.translation();
              setDragged(new THREE.Vector3().copy(e.point).sub(vec.set(pos.x, pos.y, pos.z)));
              const q = card.current.rotation();
              const quat = new THREE.Quaternion(q.x, q.y, q.z, q.w);
              const euler = new THREE.Euler().setFromQuaternion(quat, 'YXZ');
              currentAngleY.current = euler.y;
            }
          }}
        >
          {/* 3D Rounded ID Card Body with RoundedBoxGeometry */}
          <mesh geometry={cardGeometry} material={materials} />

          {/* Chrome Swivel Lobster Clasp & Ring passing through the Card Punch Hole */}
          <group position={[0, 1.35, 0]}>
            {/* Metallic Ring through Hole */}
            <mesh rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.08, 0.02, 16, 32]} />
              <meshStandardMaterial color="#E2E8F0" metalness={0.96} roughness={0.12} />
            </mesh>

            {/* Swivel Cylinder Joint */}
            <mesh position={[0, 0.12, 0]}>
              <cylinderGeometry args={[0.04, 0.05, 0.10, 16]} />
              <meshStandardMaterial color="#CBD5E1" metalness={0.96} roughness={0.12} />
            </mesh>

            {/* Lobster Clasp Body */}
            <mesh position={[0, 0.22, 0]}>
              <boxGeometry args={[0.10, 0.12, 0.05]} />
              <meshStandardMaterial color="#E2E8F0" metalness={0.96} roughness={0.12} />
            </mesh>

            {/* Folded Black Ribbon Attachment Loop connecting to strap */}
            <mesh position={[0, 0.32, 0]}>
              <boxGeometry args={[0.32, 0.08, 0.05]} />
              <meshStandardMaterial color="#1E293B" metalness={0.3} roughness={0.7} />
            </mesh>
          </group>
        </group>
      </RigidBody>

      {/* Woven Lanyard Ribbon Band with "DanialGobel" Monogram Texture */}
      <mesh>
        <primitive object={lineGeometry} attach="geometry" />
        <primitive object={lineMaterial} attach="material" />
      </mesh>
    </>
  );
}
