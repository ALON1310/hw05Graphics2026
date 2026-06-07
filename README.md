# Computer Graphics - Exercise 5 - WebGL Bowling Alley

## Overview

This project implements a static 3D bowling alley scene using WebGL and Three.js.

The scene includes a detailed bowling lane, approach area, foul line, lane arrows, approach dots, side gutters, pin deck area, ten bowling pins, a static bowling ball with three finger holes, lighting, shadows, orbit camera controls, and a basic UI framework.

This exercise focuses on the static infrastructure only. Physics, ball rolling, pin collisions, aiming, power meter, and scoring are not implemented in this exercise and are planned for HW06.

## Getting Started

1. Clone this repository to your local machine.

2. Make sure Node.js is installed.

3. Install the project dependencies:

```bash
npm install
```

4. Start the local web server:

```bash
node index.js
```

5. Open your browser and go to:

```text
http://localhost:8000
```

## Group Members

* Alon Bar Shimon

## Controls

* `O` - Toggle orbit camera controls

## Implemented Features

### Bowling Lane and Markings

* Light maple-colored bowling lane
* Slightly different-colored approach area
* Red foul line
* Lane arrows
* Approach dots
* Gutters on both sides of the lane
* Distinct pin deck area behind the pins

### Bowling Pins

* Ten bowling pins in standard triangular formation
* Correct 1-2-3-4 pin arrangement
* White pin body
* Red stripe around the neck area
* Rounded body and rounded top
* Proper spacing between pins

### Bowling Ball

* Static glossy bowling ball
* Three visible finger holes
* Positioned on the approach area
* Proper size relative to the lane and pins

### Camera and Lighting

* Perspective camera
* OrbitControls camera support
* Toggleable orbit controls using the `O` key
* Ambient and directional lighting
* Shadows enabled

### UI Framework

* Scorecard placeholder with 10 frames
* Controls display
* Basic styled HTML UI elements

## Known Issues / Limitations

* The bowling ball is static and does not roll.
* The pins are static and do not react to collisions.
* There is no scoring system yet.
* There is no aiming or power meter yet.
* Physics and gameplay mechanics are planned for HW06.

## External Assets

No external 3D assets were used.

All visual objects were created using Three.js geometries, materials, lights, and HTML/CSS UI elements.

## Complete Instructions

All detailed instructions, requirements, and specifications can be found in:

```text
bowling_exercise_instructions.html
```

## Technical Details

* Run the server with:

```bash
node index.js
```

* Access the project at:

```text
http://localhost:8000
```
