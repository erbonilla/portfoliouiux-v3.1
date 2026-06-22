import * as THREE from "three";

const lerp = (start: number, end: number, progress: number) => start + (end - start) * progress;

export function createExpertiseCylinderScene(host: HTMLElement) {
  const isMobile = host.clientWidth < 768;
  const scene = new THREE.Scene();
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.2 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  host.appendChild(renderer.domElement);

  const camera = new THREE.PerspectiveCamera(isMobile ? 34 : 28, 1, 0.1, 80);
  camera.position.set(isMobile ? -5.2 : -7.5, isMobile ? 6.4 : 7.2, isMobile ? 10.5 : 9.5);

  scene.add(new THREE.AmbientLight("#2a0500", 0.18));

  const key = new THREE.SpotLight("#ff3b12", 38, 24, Math.PI * 0.28, 0.75, 1.4);
  key.position.set(-5, 8, 5);
  scene.add(key, key.target);

  const hot = new THREE.PointLight("#fff2c7", 85, 5.5, 2);
  hot.position.set(1.2, 2.1, 1.6);
  scene.add(hot);

  const rim = new THREE.PointLight("#ff1600", 18, 18, 2);
  rim.position.set(7, 4, -6);
  scene.add(rim);

  const field = new THREE.Group();
  field.rotation.set(-0.18, 0, -0.12);
  field.position.set(1.8, -1.3, 0.6);
  scene.add(field);

  const cols = isMobile ? 18 : 26;
  const rows = isMobile ? 14 : 18;
  const spacing = 0.82;
  const geometry = new THREE.CylinderGeometry(0.36, 0.36, 1, 64, 1, false);
  const material = new THREE.MeshPhysicalMaterial({
    color: "#ff2a08",
    roughness: 0.22,
    metalness: 0.38,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    emissive: "#260300",
    emissiveIntensity: 0.08,
  });
  const mesh = new THREE.InstancedMesh(geometry, material, cols * rows);
  const matrix = new THREE.Matrix4();
  const color = new THREE.Color();

  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const index = y * cols + x;
      const height =
        index % 5 < 2 ? 0.16 + ((index * 13) % 18) / 100 : 0.8 + ((index * 29) % 260) / 100;
      matrix.compose(
        new THREE.Vector3((x - cols / 2) * spacing, -height / 2, (y - rows / 2) * spacing),
        new THREE.Quaternion(),
        new THREE.Vector3(1, height, 1),
      );
      mesh.setMatrixAt(index, matrix);
      color.setHSL(
        0.015 + ((index * 7) % 20) / 1000,
        0.86 + ((index * 11) % 14) / 100,
        0.34 + ((index * 17) % 18) / 100,
      );
      mesh.setColorAt(index, color);
    }
  }

  field.add(mesh);

  const render = () => {
    renderer.render(scene, camera);
  };

  const resize = () => {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();

  return {
    setProgress(progress: number) {
      const p = THREE.MathUtils.clamp(progress, 0, 1);
      field.position.x = lerp(3.2, -3.4, p);
      field.position.z = lerp(1.1, -0.8, p);
      field.rotation.z = lerp(-0.18, 0.08, p);
      field.rotation.x = lerp(-0.2, -0.11, p);
      camera.position.x = lerp(isMobile ? -5.2 : -7.5, isMobile ? -3.8 : -3.5, p);
      camera.position.y = lerp(isMobile ? 6.4 : 7.2, 6.6, p);
      camera.position.z = lerp(isMobile ? 10.5 : 9.5, 8.2, p);
      camera.lookAt(lerp(1.2, -0.8, p), 0.2, -1.3);
      hot.position.x = lerp(-2.5, 3.2, p);
      hot.position.z = lerp(2, -1.5, p);
      render();
    },
    dispose() {
      resizeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
