import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const MAX_POINTS = 20;
const FRAME_COUNT = 128;
const START_FRAME = 65;

const getImageUrl = (index: number) => {
  const frameId = (index + START_FRAME).toString().padStart(5, '0');
  return `/images/${frameId}.jpg`;
};

const RippleMaterial = ({ images }: { images: HTMLImageElement[] }) => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { size, viewport } = useThree();
  
  // Track mouse points: x, y, age
  const points = useMemo(() => Array.from({ length: MAX_POINTS }, () => new THREE.Vector3(0, 0, 1.0)), []);
  const currentPointIndex = useRef(0);
  const pointerPos = useRef(new THREE.Vector2(0, 0));

  // Initialize canvas and draw first image BEFORE creating CanvasTexture
  const canvasRef = useRef(document.createElement('canvas'));
  
  useMemo(() => {
    if (images.length > 0) {
      canvasRef.current.width = images[0].width;
      canvasRef.current.height = images[0].height;
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.drawImage(images[0], 0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    }
  }, [images]);

  const textureRef = useRef(new THREE.CanvasTexture(canvasRef.current));
  
  useMemo(() => {
    textureRef.current.minFilter = THREE.LinearFilter;
    textureRef.current.magFilter = THREE.LinearFilter;
    textureRef.current.format = THREE.RGBAFormat;
  }, []);

  // Update canvas on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (images.length === 0) return;
      
      const scrollTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = maxScroll > 0 ? scrollTop / maxScroll : 0;
      
      let frameIndex = Math.floor(scrollProgress * (FRAME_COUNT - 1));
      frameIndex = Math.max(0, Math.min(FRAME_COUNT - 1, frameIndex));
      
      const img = images[frameIndex];
      if (img && img.complete && canvasRef.current.width > 0) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvasRef.current.width, canvasRef.current.height);
          textureRef.current.needsUpdate = true;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [images]);

  // Mouse interaction
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = 1.0 - (e.clientY / window.innerHeight);
      
      pointerPos.current.set(x, y);
      
      const idx = currentPointIndex.current;
      points[idx].set(x, y, 0.0); // Reset age to 0
      
      currentPointIndex.current = (idx + 1) % MAX_POINTS;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [points]);

  useFrame((state, delta) => {
    for (let i = 0; i < MAX_POINTS; i++) {
      if (points[i].z < 1.0) {
        points[i].z += delta * 0.5;
      }
    }

    if (materialRef.current) {
      materialRef.current.uniforms.uMousePoints.value = points;
      materialRef.current.uniforms.uResolution.value.set(size.width, size.height);
    }
  });

  const shaderArgs = useMemo(() => ({
    uniforms: {
      uTexture: { value: textureRef.current },
      uMousePoints: { value: points },
      uResolution: { value: new THREE.Vector2(size.width, size.height) }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uTexture;
      uniform vec3 uMousePoints[${MAX_POINTS}];
      uniform vec2 uResolution;
      varying vec2 vUv;

      void main() {
        vec2 uv = vUv;
        float aspect = uResolution.x / uResolution.y;
        
        vec2 distortedUv = uv;
        float totalWave = 0.0;
        
        for(int i = 0; i < ${MAX_POINTS}; i++) {
          vec3 point = uMousePoints[i];
          float age = point.z; 
          if (age > 0.0 && age < 1.0) {
            vec2 pUv = point.xy;
            
            vec2 dir = uv - pUv;
            dir.x *= aspect;
            
            float dist = length(dir);
            float radius = age * 0.5;
            float thickness = 0.05;
            
            float wave = smoothstep(radius - thickness, radius, dist) 
                       - smoothstep(radius, radius + thickness, dist);
            
            wave *= sin((dist - radius) * 60.0);
            wave *= (1.0 - age);
            
            totalWave += wave;
            
            if (dist > 0.0) {
              distortedUv += normalize(uv - pUv) * wave * 0.03;
            }
          }
        }
        
        vec4 color = texture2D(uTexture, distortedUv);
        color.rgb += vec3(totalWave * 0.1);
        
        gl_FragColor = color;
      }
    `
  }), [points, size]);

  return (
    <mesh>
      <planeGeometry args={[viewport.width, viewport.height]} />
      <shaderMaterial 
        ref={materialRef} 
        args={[shaderArgs]} 
        transparent={true}
      />
    </mesh>
  );
};

const FluidBackground: React.FC = () => {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = new Array(FRAME_COUNT);
    
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getImageUrl(i);
      img.onload = () => {
        loadedImages[i] = img;
        loadedCount++;
        // We only require the first image to render the initial frame and get dimensions.
        // But to avoid flickering, wait until at least 50% or all images are loaded.
        if (loadedCount === FRAME_COUNT) {
          setImages([...loadedImages]);
          setLoaded(true);
        }
      };
      // In case some images fail, still try to proceed
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages.filter(Boolean));
          setLoaded(true);
        }
      };
    }
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, background: '#0a0f19' }}>
      {loaded && images.length > 0 ? (
        <Canvas style={{ pointerEvents: 'none' }} camera={{ position: [0, 0, 1] }}>
          <React.Suspense fallback={null}>
            <RippleMaterial images={images} />
          </React.Suspense>
        </Canvas>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#00f0ff', fontFamily: 'Outfit, sans-serif' }}>
          Loading interactive experience...
        </div>
      )}
    </div>
  );
};

export default FluidBackground;
