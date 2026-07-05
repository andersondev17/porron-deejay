import { useEffect, useRef } from "react";
import * as THREE from "three";

interface Vinyl3DProps {
  isPlaying: boolean;
  pitch: number; // Pitch value from -8 to 8
  onDragStart?: () => void;
  onDragEnd?: () => void;
  onRotationChange?: (deltaAngle: number) => void;
}

export default function Vinyl3D({ isPlaying, pitch, onDragStart, onDragEnd, onRotationChange }: Vinyl3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const vinylRef = useRef<THREE.Group | null>(null);
  const isDraggingRef = useRef(false);
  const previousAngleRef = useRef(0);
  const angularVelocityRef = useRef(0);
  const lastTimeRef = useRef(0);
  const rotationAngleRef = useRef(0);
  const lastScratchTimeRef = useRef(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 450;

    // Create Scene
    const scene = new THREE.Scene();
    scene.background = null; // Transparent background to blend perfectly

    // Create Camera (cinematic view looking slightly from top at an angle)
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    // Positioned to look exactly at the center (0, 0, 0) for perfect 2D centering
    camera.position.set(0, 6.0, 7.2);
    camera.lookAt(0, 0, 0);

    // Dynamic FOV scaling helper to ensure no horizontal clipping
    const updateCameraFOV = () => {
      const w = container.clientWidth;
      const h = container.clientHeight || 450;
      const aspect = w / h;
      if (aspect < 1) {
        camera.fov = 40 / aspect; // Increase vertical FOV proportionally in portrait orientation
      } else {
        camera.fov = 40;
      }
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    };
    updateCameraFOV();

    // Create WebGL Renderer
    // Reduce quality on mobile/low-end devices: skip MSAA and cap pixel ratio lower,
    // since this scene has no shadow-casting meshes and no aggressive geometry aliasing.
    const isLowEndDevice = window.innerWidth < 768 || navigator.hardwareConcurrency <= 4;
    const renderer = new THREE.WebGLRenderer({
      antialias: !isLowEndDevice,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isLowEndDevice ? 1.5 : 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    // Main studio light creating realistic vinyl luster highlights
    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.8);
    dirLight1.position.set(2, 6, 4);
    scene.add(dirLight1);

    // Back rim light
    const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight2.position.set(-2, 4, -4);
    scene.add(dirLight2);

    // Neon green ambient underglow mimicking club lights
    const greenLight = new THREE.PointLight(0x22c55e, 2.5, 15);
    greenLight.position.set(0, -0.5, 2);
    scene.add(greenLight);

    // Glowing cyan/blue side accent
    const cyanLight = new THREE.PointLight(0x06b6d4, 1.5, 10);
    cyanLight.position.set(-3, 1, 1);
    scene.add(cyanLight);

    // Create Vinyl Record Mesh Group
    const vinylGroup = new THREE.Group();
    // Centered at 0, 0, 0 to allow overlays to match its spindle position
    vinylGroup.position.set(0, 0, 0);
    scene.add(vinylGroup);
    vinylRef.current = vinylGroup;

    // Create a beautiful high-resolution procedural vinyl texture (grooves + shiny metallic reflections + sticker)
    const textureCanvas = document.createElement("canvas");
    textureCanvas.width = 1024;
    textureCanvas.height = 1024;
    const ctx = textureCanvas.getContext("2d");
    
    if (ctx) {
      // 1. Vinyl Body base (Very dark, semi-metallic obsidian grey)
      ctx.fillStyle = "#09090b";
      ctx.fillRect(0, 0, 1024, 1024);

      // Draw concentric grooves to look like a real vinyl LP
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 1;
      for (let r = 240; r < 500; r += 2) {
        if (r % 50 === 0) {
          ctx.strokeStyle = "rgba(0, 0, 0, 0.85)";
          ctx.lineWidth = 4; // Track separators
        } else if (r % 12 === 0) {
          ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
          ctx.lineWidth = 1.5;
        } else {
          ctx.strokeStyle = "rgba(255, 255, 255, 0.025)";
          ctx.lineWidth = 0.8;
        }
        ctx.beginPath();
        ctx.arc(512, 512, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw reflective anisotropic shine vectors (resembles light reflecting on vinyl grooves)
      const grad = ctx.createRadialGradient(512, 512, 50, 512, 512, 510);
      grad.addColorStop(0, "rgba(22, 22, 26, 0)");
      grad.addColorStop(0.3, "rgba(255, 255, 255, 0.01)");
      grad.addColorStop(0.7, "rgba(255, 255, 255, 0.02)");
      grad.addColorStop(0.9, "rgba(0, 0, 0, 0.35)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0.95)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(512, 512, 510, 0, Math.PI * 2);
      ctx.fill();

      // Shiny vinyl anisotropic lighting wedges (simulating the classic vinyl cone reflections)
      ctx.fillStyle = "rgba(255, 255, 255, 0.015)";
      for (let i = 0; i < 4; i++) {
        const startAngle = (i * Math.PI / 2) - 0.2;
        const endAngle = (i * Math.PI / 2) + 0.2;
        ctx.beginPath();
        ctx.moveTo(512, 512);
        ctx.arc(512, 512, 510, startAngle, endAngle);
        ctx.closePath();
        ctx.fill();
      }

      // 2. Center Label Sticker (Stunning green/black crossover club branding)
      ctx.beginPath();
      ctx.arc(512, 512, 220, 0, Math.PI * 2);
      ctx.fillStyle = "#000000"; // Black matte label core
      ctx.fill();
      ctx.strokeStyle = "#22c55e"; // Glowing green outer ring
      ctx.lineWidth = 12;
      ctx.stroke();

      // Inner neon green accent band
      ctx.beginPath();
      ctx.arc(512, 512, 170, 0, Math.PI * 2);
      ctx.fillStyle = "#16a34a";
      ctx.fill();

      // Brand labels
      ctx.fillStyle = "#ffffff";
      ctx.font = "black 900 42px 'Inter', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("DJ PORRON", 512, 430);

      ctx.fillStyle = "#022c22";
      ctx.font = "bold 24px 'JetBrains Mono', monospace";
      ctx.fillText("ALEJANDRO LÓPEZ", 512, 475);

      ctx.fillStyle = "#ffffff";
      ctx.font = "black 900 32px 'Inter', sans-serif";
      ctx.fillText("CROSSOVER", 512, 520);

      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.font = "bold 16px 'JetBrains Mono', monospace";
      ctx.fillText("LIVE MIX SET • LP", 512, 560);

      // Center cutout spindle hole
      ctx.beginPath();
      ctx.arc(512, 512, 35, 0, Math.PI * 2);
      ctx.fillStyle = "#1c1917";
      ctx.fill();
    }

    const vinylTexture = new THREE.CanvasTexture(textureCanvas);
    vinylTexture.generateMipmaps = true;
    vinylTexture.minFilter = THREE.LinearMipmapLinearFilter;

    // Giant Vinyl Disc Geometry (resembles the huge wheel from the flywheel repository)
    // Scale it up significantly (radius 2.9 so it fits perfectly on all viewports without cropping)
    const vinylGeo = new THREE.CylinderGeometry(2.9, 2.9, 0.08, 128);

    // Top face receives procedural texture, side/bottom is dark rubber matte
    const vinylTopMat = new THREE.MeshStandardMaterial({
      map: vinylTexture,
      roughness: 0.15,
      metalness: 0.85,
    });
    const vinylSideMat = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      roughness: 0.85,
      metalness: 0.1,
    });

    const materials = [vinylSideMat, vinylTopMat, vinylSideMat];
    const vinylMesh = new THREE.Mesh(vinylGeo, materials);
    vinylMesh.rotation.x = 0; // Flat rotation
    vinylGroup.add(vinylMesh);

    // Add a glowing central spindle pin (cylinder)
    const pinGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.5, 32);
    const pinMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      roughness: 0.1,
      metalness: 0.9,
    });
    const spindlePin = new THREE.Mesh(pinGeo, pinMat);
    spindlePin.position.y = 0.2;
    vinylGroup.add(spindlePin);

    // Vibrant red neon edge marker to visually show spinning clearly
    const markerGeo = new THREE.BoxGeometry(0.24, 0.01, 0.6);
    const markerMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
    const edgeMarker = new THREE.Mesh(markerGeo, markerMat);
    edgeMarker.position.set(0, 0.045, 2.4);
    vinylGroup.add(edgeMarker);

    // Raycasting for Flywheel scratching & drag interactions
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1.0); // Interaction plane at vinyl height

    const getAngleFromEvent = (clientX: number, clientY: number): number | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersectionPoint = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(plane, intersectionPoint)) {
        return Math.atan2(intersectionPoint.z, intersectionPoint.x);
      }
      return null;
    };

    const handlePointerDown = (clientX: number, clientY: number) => {
      const angle = getAngleFromEvent(clientX, clientY);
      if (angle !== null) {
        isDraggingRef.current = true;
        previousAngleRef.current = angle;
        angularVelocityRef.current = 0;
        if (onDragStart) onDragStart();
      }
    };

    const handlePointerMove = (clientX: number, clientY: number) => {
      if (!isDraggingRef.current || !vinylGroup) return;

      const angle = getAngleFromEvent(clientX, clientY);
      if (angle !== null) {
        let deltaAngle = angle - previousAngleRef.current;

        // Wrap around boundary detection
        if (deltaAngle > Math.PI) deltaAngle -= Math.PI * 2;
        if (deltaAngle < -Math.PI) deltaAngle += Math.PI * 2;

        rotationAngleRef.current += deltaAngle;
        vinylGroup.rotation.y = rotationAngleRef.current;

        if (deltaAngle !== 0 && onRotationChange) {
          onRotationChange(deltaAngle);
        }

        const now = performance.now();
        const deltaMs = now - lastTimeRef.current;

        angularVelocityRef.current = deltaAngle / (deltaMs / 1000 || 1);
        previousAngleRef.current = angle;
      }
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
      if (onDragEnd) onDragEnd();
    };

    // Event hooks
    const onMouseDown = (e: MouseEvent) => handlePointerDown(e.clientX, e.clientY);
    const onMouseMove = (e: MouseEvent) => handlePointerMove(e.clientX, e.clientY);
    const onMouseUp = () => handlePointerUp();

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchEnd = () => handlePointerUp();

    renderer.domElement.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    renderer.domElement.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);

    // Dynamic rendering & flywheel physical inertia simulation loop
    let animationFrameId: number;

    const animate = (time: number) => {
      animationFrameId = requestAnimationFrame(animate);

      const deltaSeconds = (time - lastTimeRef.current) / 1000 || 0.016;
      lastTimeRef.current = time;

      const pitchMultiplier = 1 + pitch * 0.06;
      const baseSpeed = 2.4 * pitchMultiplier; // Cinematic rotational speed

      if (isDraggingRef.current) {
        // Under drag friction
        angularVelocityRef.current *= 0.88;
      } else {
        if (isPlaying) {
          // Accelerate back to spin speed
          const motorPower = 5.0;
          angularVelocityRef.current += (baseSpeed - angularVelocityRef.current) * motorPower * deltaSeconds;
        } else {
          // Slide slowly to a stop (Flywheel style high mass inertia)
          const flywheelInertia = 0.8;
          angularVelocityRef.current += (0 - angularVelocityRef.current) * flywheelInertia * deltaSeconds;
        }

        rotationAngleRef.current += angularVelocityRef.current * deltaSeconds;
        if (vinylGroup) {
          vinylGroup.rotation.y = rotationAngleRef.current;
        }
      }

      renderer.render(scene, camera);
    };

    lastTimeRef.current = performance.now();
    animationFrameId = requestAnimationFrame(animate);

    const handleResize = () => {
      updateCameraFOV();
      const w = container.clientWidth;
      const h = container.clientHeight || 450;
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);

      renderer.domElement.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);

      renderer.domElement.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      // Cleanup WebGL buffers
      vinylGeo.dispose();
      vinylTopMat.dispose();
      vinylSideMat.dispose();
      pinGeo.dispose();
      pinMat.dispose();
      markerGeo.dispose();
      markerMat.dispose();
      vinylTexture.dispose();
      renderer.dispose();
    };
  }, [isPlaying, pitch, onDragStart, onDragEnd, onRotationChange]);

  return (
    <div className="relative w-full h-full overflow-hidden flex items-center justify-center group">
      {/* 3D WebGL Canvas */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
    </div>
  );
}
