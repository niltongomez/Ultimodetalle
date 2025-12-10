/* Mariposas 3D usando threejs-toys */
import { butterfliesBackground } from 'https://unpkg.com/threejs-toys@0.0.8/build/threejs-toys.module.cdn.min.js'

// Función para inicializar las mariposas 3D
export function initButterflies3D() {
  const container = document.getElementById('butterflies-3d-app');
  if (!container) return;
  
  // Mostrar el contenedor
  container.style.display = 'block';
  
  // Ajustar rendimiento según el dispositivo
  const isMobile = window.innerWidth <= 768;
  const gpuSize = isMobile ? 8 : 14; // Menos mariposas para no saturar

  const butterflies3D = butterfliesBackground({
    el: container,
    eventsEl: container, // Solo eventos en su propio contenedor
    gpgpuSize: gpuSize,
    background: 0x0a0a0a, // Color oscuro para combinar con el fondo original
    material: 'phong',
    lights: [
      { type: 'ambient', params: [0xffffff, 0.4] },
      { type: 'directional', params: [0xffb6c1, 1], props: { position: [10, 5, 5] } }
    ],
    materialParams: { transparent: true, alphaTest: 0.5 },
    texture: 'https://assets.codepen.io/33787/butterflies.png',
    textureCount: 4,
    wingsScale: [1.5, 1.5, 1.5], // Más pequeñas para no estorbar
    wingsWidthSegments: 12,
    wingsHeightSegments: 12,
    wingsSpeed: 0.6,
    wingsDisplacementScale: 1,
    noiseCoordScale: 0.008,
    noiseTimeCoef: 0.0003,
    noiseIntensity: 0.002,
    attractionRadius1: 80,
    attractionRadius2: 120,
    maxVelocity: 0.08
  });
  
  return butterflies3D;
}
