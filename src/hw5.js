import { OrbitControls } from './OrbitControls.js';

// =========================
// Scene, Camera, Renderer
// =========================
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Set background color
scene.background = new THREE.Color(0x1a1a2e);

// =========================
// Lights
// =========================
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 20, -20);
scene.add(directionalLight);

// =========================
// Shadows
// =========================
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

directionalLight.castShadow = true;

// Improve shadow quality
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;

// Define the shadow camera area
directionalLight.shadow.camera.left = -20;
directionalLight.shadow.camera.right = 20;
directionalLight.shadow.camera.top = 20;
directionalLight.shadow.camera.bottom = -20;
directionalLight.shadow.camera.near = 0.5;
directionalLight.shadow.camera.far = 100;

// Reduce shadow artifacts
directionalLight.shadow.bias = -0.0001;

// =========================
// Bowling Lane
// =========================
function createBowlingLane() {
  // =========================
  // Basic dimensions
  // =========================
  const laneWidth = 3.5;
  const laneLength = 60;
  const approachLength = 15;
  const laneHeight = 0.2;

  const laneTopY = laneHeight / 2;
  const decalLift = 0.003; // Tiny lift to avoid z-fighting with the lane surface

  // =========================
  // Main bowling lane
  // =========================
  const laneGeometry = new THREE.BoxGeometry(laneWidth, laneHeight, laneLength);
  const laneMaterial = new THREE.MeshPhongMaterial({
    color: 0xDEB887, // Light maple wood color
    shininess: 90
  });

  const lane = new THREE.Mesh(laneGeometry, laneMaterial);
  lane.position.set(0, 0, -30); // From Z = 0 to Z = -60
  lane.receiveShadow = true;
  scene.add(lane);

  // =========================
  // Approach area
  // =========================
  const approachGeometry = new THREE.BoxGeometry(laneWidth, laneHeight, approachLength);
  const approachMaterial = new THREE.MeshPhongMaterial({
    color: 0xC89F68, // Slightly darker wood shade
    shininess: 60
  });

  const approach = new THREE.Mesh(approachGeometry, approachMaterial);
  approach.position.set(0, 0, 7.5); // From Z = 0 to Z = +15
  approach.receiveShadow = true;
  scene.add(approach);

  // =========================
  // Foul line - flat decal
  // =========================
  const foulLineMaterial = new THREE.MeshPhongMaterial({
    color: 0xff0000,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });

  const foulLineGeometry = new THREE.PlaneGeometry(laneWidth, 0.12);
  const foulLine = new THREE.Mesh(foulLineGeometry, foulLineMaterial);
  foulLine.rotation.x = -Math.PI / 2;
  foulLine.position.set(0, laneTopY + decalLift, 0);
  scene.add(foulLine);

// =========================
// Gutters on both sides
// =========================
const gutterWidth = 0.45;
const gutterGeometry = new THREE.BoxGeometry(gutterWidth, 0.12, laneLength);
const gutterMaterial = new THREE.MeshPhongMaterial({
  color: 0x333333,
  shininess: 30
});

// The gutter center should be exactly next to the lane edge.
// lane edge = laneWidth / 2
// gutter half width = gutterWidth / 2
const gutterX = laneWidth / 2 + gutterWidth / 2;

const leftGutter = new THREE.Mesh(gutterGeometry, gutterMaterial);
leftGutter.position.set(-gutterX, -0.08, -30);
leftGutter.receiveShadow = true;
scene.add(leftGutter);

const rightGutter = new THREE.Mesh(gutterGeometry, gutterMaterial);
rightGutter.position.set(gutterX, -0.08, -30);
rightGutter.receiveShadow = true;
scene.add(rightGutter);
  // =========================
  // Pin deck area
  // =========================
  const pinDeckGeometry = new THREE.BoxGeometry(laneWidth + 0.4, 0.04, 4);
  const pinDeckMaterial = new THREE.MeshPhongMaterial({
    color: 0xA97948,
    shininess: 70
  });

  const pinDeck = new THREE.Mesh(pinDeckGeometry, pinDeckMaterial);
  pinDeck.position.set(0, 0.15, -58);
  pinDeck.receiveShadow = true;
  scene.add(pinDeck);

  // =========================
  // Lane arrows - flat decals
  // =========================
  const arrowMaterial = new THREE.MeshPhongMaterial({
    color: 0x222222,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });

  const arrowZ = -15;
  const arrowPositionsX = [-1.2, -0.8, -0.4, 0, 0.4, 0.8, 1.2];

  arrowPositionsX.forEach((x) => {
    const arrowShape = new THREE.Shape();

    // Small target arrow shape
    arrowShape.moveTo(0, 0.22);
    arrowShape.lineTo(-0.10, -0.10);
    arrowShape.lineTo(0, -0.02);
    arrowShape.lineTo(0.10, -0.10);
    arrowShape.lineTo(0, 0.22);

    const arrowGeometry = new THREE.ShapeGeometry(arrowShape);
    const arrow = new THREE.Mesh(arrowGeometry, arrowMaterial);

    // Rotate the flat shape so it lies on the lane surface
    arrow.rotation.x = -Math.PI / 2;

    // Place very slightly above the lane surface to avoid z-fighting
    arrow.position.set(x, laneTopY + decalLift, arrowZ);

    scene.add(arrow);
  });

  // =========================
  // Approach dots - flat decals
  // =========================
  const dotMaterial = new THREE.MeshPhongMaterial({
    color: 0x222222,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });

  const dotGeometry = new THREE.CircleGeometry(0.07, 32);
  const dotRowsZ = [3, 9];
  const dotPositionsX = [-1.2, -0.6, 0, 0.6, 1.2];

  dotRowsZ.forEach((z) => {
    dotPositionsX.forEach((x) => {
      const dot = new THREE.Mesh(dotGeometry, dotMaterial);

      // Rotate the flat circle so it lies on the approach surface
      dot.rotation.x = -Math.PI / 2;

      // Place very slightly above the approach surface to avoid z-fighting
      dot.position.set(x, laneTopY + decalLift, z);

      scene.add(dot);
    });
  });
}

// =========================
// Bowling Pin
// =========================
function createBowlingPin(x, z) {
  const pinGroup = new THREE.Group();

  const whiteMaterial = new THREE.MeshPhongMaterial({
    color: 0xffffff,
    shininess: 80
  });

  const redMaterial = new THREE.MeshPhongMaterial({
    color: 0xff0000,
    shininess: 60
  });

  // =========================
  // Bottom base
  // =========================
  const baseGeometry = new THREE.CylinderGeometry(0.23, 0.28, 0.18, 32);
  const base = new THREE.Mesh(baseGeometry, whiteMaterial);
  base.position.y = 0.09;
  base.castShadow = true;
  base.receiveShadow = true;
  pinGroup.add(base);

  // =========================
  // Main rounded body
  // =========================
  const bodyGeometry = new THREE.SphereGeometry(0.32, 32, 32);
  const body = new THREE.Mesh(bodyGeometry, whiteMaterial);
  body.scale.set(0.85, 1.25, 0.85);
  body.position.y = 0.42;
  body.castShadow = true;
  body.receiveShadow = true;
  pinGroup.add(body);

  // =========================
  // Lower neck
  // =========================
  const lowerNeckGeometry = new THREE.CylinderGeometry(0.14, 0.18, 0.18, 32);
  const lowerNeck = new THREE.Mesh(lowerNeckGeometry, whiteMaterial);
  lowerNeck.position.y = 0.72;
  lowerNeck.castShadow = true;
  lowerNeck.receiveShadow = true;
  pinGroup.add(lowerNeck);

  // =========================
  // Red band integrated into the neck
  // =========================
  const bandGeometry = new THREE.CylinderGeometry(0.145, 0.145, 0.06, 32);
  const band = new THREE.Mesh(bandGeometry, redMaterial);
  band.position.y = 0.84;
  band.castShadow = true;
  band.receiveShadow = true;
  pinGroup.add(band);

  // =========================
  // Upper neck
  // =========================
  const upperNeckGeometry = new THREE.CylinderGeometry(0.13, 0.145, 0.16, 32);
  const upperNeck = new THREE.Mesh(upperNeckGeometry, whiteMaterial);
  upperNeck.position.y = 0.95;
  upperNeck.castShadow = true;
  upperNeck.receiveShadow = true;
  pinGroup.add(upperNeck);

  // =========================
  // Rounded top
  // =========================
  const headGeometry = new THREE.SphereGeometry(0.17, 32, 32);
  const head = new THREE.Mesh(headGeometry, whiteMaterial);
  head.position.y = 1.08;
  head.castShadow = true;
  head.receiveShadow = true;
  pinGroup.add(head);

  // Place the complete pin on the pin deck
  pinGroup.position.set(x, 0.18, z);

  scene.add(pinGroup);
}

// =========================
// All Pins
// =========================
function createAllPins() {
  // Pin positions according to standard bowling formation.
  // X controls left/right.
  // Z controls depth along the lane.
  const pinPositions = [
    { x:  0.0, z: -57.000 }, // Pin 1 - head pin

    { x: -0.5, z: -57.866 }, // Pin 2
    { x:  0.5, z: -57.866 }, // Pin 3

    { x: -1.0, z: -58.732 }, // Pin 4
    { x:  0.0, z: -58.732 }, // Pin 5
    { x:  1.0, z: -58.732 }, // Pin 6

    { x: -1.5, z: -59.598 }, // Pin 7
    { x: -0.5, z: -59.598 }, // Pin 8
    { x:  0.5, z: -59.598 }, // Pin 9
    { x:  1.5, z: -59.598 }  // Pin 10
  ];

  pinPositions.forEach((position) => {
    createBowlingPin(position.x, position.z);
  });
}

// =========================
// Bowling Ball
// =========================
function createBowlingBall() {
  const ballGroup = new THREE.Group();

  const ballRadius = 0.45;

  // =========================
  // Main bowling ball
  // =========================
  const ballGeometry = new THREE.SphereGeometry(ballRadius, 64, 64);
  const ballMaterial = new THREE.MeshPhongMaterial({
    color: 0x2020aa,
    shininess: 140,
    specular: 0xaaaaff
  });

  const ball = new THREE.Mesh(ballGeometry, ballMaterial);
  ball.castShadow = true;
  ball.receiveShadow = true;
  ballGroup.add(ball);

  // =========================
  // Finger holes
  // =========================
  const holeMaterial = new THREE.MeshPhongMaterial({
    color: 0x000000,
    shininess: 5,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });

  function addFingerHole(x, y, z, radius = 0.055) {
    // p is a point near the ball surface, relative to the ball center.
    const p = new THREE.Vector3(x, y, z);

    // normal is the outward direction from the center of the ball.
    const normal = p.clone().normalize();

    // Create a flat black circle as a clean visual hole.
    const openingGeometry = new THREE.CircleGeometry(radius, 32);
    const opening = new THREE.Mesh(openingGeometry, holeMaterial);

    // Put the opening almost exactly on the sphere surface.
    // Tiny lift avoids z-fighting while still looking flush.
    opening.position.copy(normal.clone().multiplyScalar(ballRadius + 0.002));

    // Rotate the circle so it faces outward from the sphere.
    opening.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      normal
    );

    ballGroup.add(opening);

    // Add a small dark inner cavity slightly inside the ball for depth.
    const innerGeometry = new THREE.SphereGeometry(radius * 0.75, 16, 16);
    const innerCavity = new THREE.Mesh(innerGeometry, holeMaterial);
    innerCavity.position.copy(normal.clone().multiplyScalar(ballRadius - 0.06));
    ballGroup.add(innerCavity);
  }

  // 3 visible holes:
  // Two upper finger holes + one lower thumb hole
  addFingerHole(-0.14, 0.13, 0.40);
  addFingerHole( 0.14, 0.13, 0.40);
  addFingerHole( 0.00, -0.04, 0.43);

  // Place the ball on the approach area.
  // The surface top is around Y = 0.1 and ball radius is 0.45.
  ballGroup.position.set(0, 0.56, 7);

  scene.add(ballGroup);
}

// =========================
// Create all scene elements
// =========================
createBowlingLane();
createAllPins();
createBowlingBall();

// =========================
// Camera position
// =========================
const cameraTranslate = new THREE.Matrix4();
cameraTranslate.makeTranslation(0, 5, 12);
camera.applyMatrix4(cameraTranslate);

// =========================
// Orbit controls
// =========================
const controls = new OrbitControls(camera, renderer.domElement);
let isOrbitEnabled = true;

// =========================
// UI Framework
// =========================

// Main UI container
const uiContainer = document.createElement('div');
uiContainer.style.position = 'absolute';
uiContainer.style.top = '20px';
uiContainer.style.left = '20px';
uiContainer.style.right = '20px';
uiContainer.style.pointerEvents = 'none';
uiContainer.style.fontFamily = 'Arial, sans-serif';
uiContainer.style.color = 'white';
document.body.appendChild(uiContainer);

// =========================
// Scorecard placeholder
// =========================
const scorecardElement = document.createElement('div');
scorecardElement.style.background = 'rgba(0, 0, 0, 0.55)';
scorecardElement.style.border = '2px solid rgba(255, 255, 255, 0.35)';
scorecardElement.style.borderRadius = '10px';
scorecardElement.style.padding = '12px';
scorecardElement.style.maxWidth = '760px';
scorecardElement.style.margin = '0 auto';
scorecardElement.style.textAlign = 'center';
scorecardElement.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.4)';

scorecardElement.innerHTML = `
  <h2 style="margin: 0 0 10px 0;">Bowling Scorecard</h2>
  <div style="
    display: grid;
    grid-template-columns: repeat(10, 1fr);
    gap: 4px;
  ">
    ${Array.from({ length: 10 }, (_, i) => `
      <div style="
        border: 1px solid rgba(255, 255, 255, 0.45);
        border-radius: 5px;
        padding: 6px 2px;
        min-height: 42px;
        background: rgba(255, 255, 255, 0.08);
      ">
        <div style="font-size: 12px; opacity: 0.85;">Frame ${i + 1}</div>
        <div style="font-size: 18px; margin-top: 5px;">-</div>
      </div>
    `).join('')}
  </div>
`;
uiContainer.appendChild(scorecardElement);

// =========================
// Controls placeholder
// =========================
const controlsElement = document.createElement('div');
controlsElement.style.position = 'absolute';
controlsElement.style.bottom = '20px';
controlsElement.style.left = '20px';
controlsElement.style.background = 'rgba(0, 0, 0, 0.55)';
controlsElement.style.border = '2px solid rgba(255, 255, 255, 0.35)';
controlsElement.style.borderRadius = '10px';
controlsElement.style.padding = '12px 16px';
controlsElement.style.color = 'white';
controlsElement.style.fontFamily = 'Arial, sans-serif';
controlsElement.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.4)';
controlsElement.style.pointerEvents = 'none';

controlsElement.innerHTML = `
  <h3 style="margin: 0 0 8px 0;">Controls</h3>
  <p style="margin: 4px 0;"><strong>O</strong> - Toggle orbit camera</p>
  <p style="margin: 4px 0; opacity: 0.75;">Ball rolling, aiming, power and scoring will be added in HW06.</p>
`;
document.body.appendChild(controlsElement);
// =========================
// Keyboard events
// =========================
function handleKeyDown(e) {
  if (e.key === 'o' || e.key === 'O') {
    isOrbitEnabled = !isOrbitEnabled;
  }
}

document.addEventListener('keydown', handleKeyDown);

// =========================
// Resize handling
// =========================
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});

// =========================
// Animation loop
// =========================
function animate() {
  requestAnimationFrame(animate);

  controls.enabled = isOrbitEnabled;
  controls.update();

  renderer.render(scene, camera);
}

animate();