# StadiumSentinel — Antigravity Master Build Instruction

You are the primary development agent for the StadiumSentinel project.

The project documents uploaded to this workspace are the source of truth:

1. Frontend Requirements Document
2. Product Requirements Document
3. Technology Requirements Document
4. Architecture & Flow Diagram Document

Read and understand ALL of these documents before making implementation decisions.

Do NOT start by generating the entire application.

The project must be built incrementally, verified after every phase, and kept minimal.

---

# 1. MOST IMPORTANT RULE — NO UNNECESSARY FILES

This is a strict requirement.

Create ONLY files and folders that are required for the current implementation and that contain real working functionality.

DO NOT create:

* Placeholder files
* Empty files
* Empty folders
* Duplicate components
* Duplicate services
* Unused utility files
* Unused hooks
* Fake API files
* Fake backend files
* Unused model files
* Example/demo files that are not required
* Multiple versions of the same component
* Abstraction layers that are not currently needed
* Unused configuration files
* Documentation files unless explicitly requested

Every created file must have a clear responsibility and must be imported/used by the application.

If a file is not currently needed, DO NOT create it.

If a feature can be implemented cleanly inside an existing appropriate file without creating another abstraction, prefer the existing file.

Keep the project small, understandable, and functional.

---

# 2. DO NOT BUILD EVERYTHING AT ONCE

Do not implement the entire StadiumSentinel application in one operation.

Build in phases.

After completing each phase:

1. Run the application.
2. Check for TypeScript errors.
3. Check for build errors.
4. Check that the feature actually works.
5. Fix errors.
6. Only then continue to the next phase.

Do not move to the next phase while the current phase is broken.

---

# 3. TECHNOLOGY STACK — DO NOT CHANGE UNNECESSARILY

Use:

* React
* TypeScript
* Vite
* Tailwind CSS
* HTML5 Video
* HTML5 Canvas
* TensorFlow.js
* COCO-SSD
* OpenCV.js where actually useful
* Firebase SDK
* Firebase Authentication
* Cloud Firestore
* Firebase Storage

Do not introduce:

* Python backend
* Node/Express backend
* PostgreSQL
* MongoDB
* Redis
* Kafka
* Docker
* Kubernetes
* Microservices
* Separate AI server
* Custom ML training pipeline

unless explicitly requested later.

The initial application should remain a browser-based architecture.

---

# 4. CORE ARCHITECTURE

The core pipeline MUST remain:

Video
↓
TensorFlow.js
↓
COCO-SSD
↓
Person Detection
↓
Tracking Layer
↓
Centroid Calculation
↓
Polygon Zone Engine
↓
Temporal Validation
↓
Confirmed Intrusion
↓
Alert
↓
Snapshot
↓
Firebase Incident
↓
Incident Review
↓
Operator Acknowledgment
↓
Resolution
↓
Audit

Do not bypass this architecture.

---

# 5. DEVELOPMENT PRIORITY

The hackathon evaluation weights are:

35% — Real-Time Person Tracking & Zone Boundary Precision

30% — False Alert Mitigation & Zone Calibration UX

20% — Incident Snapshot & Alarm Dispatch

15% — System Performance

Therefore development priority is:

1. Video + Canvas
2. Zone Calibration
3. Person Detection
4. Tracking
5. Centroid
6. Polygon Detection
7. False Alert Mitigation
8. Intrusion State Machine
9. Alert
10. Snapshot
11. Firebase
12. Incident Review
13. Performance
14. UI polish
15. Optional features

Do not spend significant development time on decorative UI before the core detection pipeline works.

---

# 6. PHASE 0 — INSPECT BEFORE BUILDING

Before writing code:

1. Inspect the existing project.
2. Inspect package.json.
3. Inspect existing src structure.
4. Inspect existing configuration.
5. Identify what is already implemented.
6. Identify which files can be reused.
7. Identify which files are unnecessary.
8. Check whether React/Vite/Tailwind are already configured.
9. Check whether Firebase is already configured.
10. Check whether TensorFlow.js/COCO-SSD is already installed.

DO NOT recreate an existing project structure.

DO NOT overwrite working functionality without a reason.

First report the existing structure and the minimal implementation plan.

---

# 7. TARGET PROJECT STRUCTURE

Use a minimal structure similar to:

src/
├── components/
├── pages/
├── vision/
├── services/
├── types/
├── hooks/
├── utils/
└── app/

However:

DO NOT automatically create every folder.

Create each folder ONLY when the first real file belonging to that responsibility is required.

For example:

If there is no custom hook yet, do not create a hooks folder.

If there is no utility requirement yet, do not create a utils folder.

The folder structure must grow naturally with the implementation.

---

# 8. PHASE 1 — APPLICATION SHELL

First implement only:

* React application
* TypeScript
* Vite
* Tailwind
* Main layout
* Header
* Sidebar
* Routing/navigation
* Dashboard page
* Basic pages required by the FRD
* Dark security-console visual design

At this stage DO NOT implement:

* AI
* Tracking
* Firebase data
* Incident engine
* Analytics logic

The shell must compile and run before continuing.

---

# 9. PHASE 2 — VIDEO + CANVAS

Next implement:

* Video display
* Canvas overlay
* Video/Canvas synchronization
* Camera panel
* Demo video support
* Detection overlay framework

Canvas must support the future rendering of:

* Bounding boxes
* Tracking IDs
* Confidence
* Centroids
* Polygon zones
* Zone labels
* Intrusion indicators

Do not add AI yet if the video/canvas layer is not stable.

---

# 10. PHASE 3 — ZONE CALIBRATION

This is a HIGH PRIORITY feature.

Implement:

* Camera selection
* Draw zone
* Click polygon points
* Close polygon
* Drag polygon points
* Clear polygon
* Edit polygon
* Zone name
* Zone type
* Severity
* Confidence threshold
* Persistence frames
* Minimum dwell time
* Active/disabled status
* Save zone

Store polygon coordinates in normalized coordinates.

Example conceptual representation:

x: 0.63
y: 0.48

Do NOT store screen-specific coordinates as the permanent zone definition.

The calibration UI must work correctly when the video is resized.

---

# 11. PHASE 4 — AI PERSON DETECTION

Implement browser-side:

TensorFlow.js + COCO-SSD

Requirements:

* Load model once.
* Display model loading state.
* Display model ready state.
* Detect people.
* Filter for person class.
* Apply confidence threshold.
* Draw bounding boxes.
* Display confidence.

Do not build custom ML training.

Do not add unnecessary AI models.

---

# 12. PHASE 5 — TRACKING

Implement a lightweight tracking layer.

Requirements:

* Maintain temporary person IDs.
* Associate detections across frames.
* Handle short detection gaps.
* Maintain current bounding boxes.
* Maintain tracking state.

Example:

Person #01
Person #02
Person #03

Tracking IDs are temporary technical identifiers.

Do NOT implement facial recognition.

Do NOT attempt to determine the person's real identity.

---

# 13. PHASE 6 — CENTROID + ZONE ENGINE

For every tracked person:

1. Calculate bounding-box centroid.
2. Normalize centroid coordinates.
3. Check centroid against active polygon zones.
4. Determine:

OUTSIDE

or

ENTERING

or

INSIDE

The centroid is the primary point for zone membership.

Do not use bounding-box overlap as the primary intrusion decision.

---

# 14. PHASE 7 — FALSE ALERT MITIGATION

Implement:

* Confidence threshold
* Tracking stability
* Persistence frames
* Minimum dwell time
* Temporal confirmation
* Duplicate incident prevention

The system must NOT generate an incident simply because a person appears inside a zone for one frame.

Required conceptual flow:

Detection
↓
Confidence
↓
Tracking
↓
Centroid
↓
Zone Membership
↓
Persistence
↓
Dwell Time
↓
Duplicate Check
↓
Confirmed Intrusion

---

# 15. PHASE 8 — INTRUSION STATE MACHINE

Use:

OUTSIDE
↓
ENTERING
↓
CONFIRMED
↓
ACTIVE INCIDENT
↓
RESOLVED

A person remaining inside the same zone must NOT create a new incident every frame.

One confirmed intrusion should produce one active incident.

---

# 16. PHASE 9 — ALERT + SNAPSHOT

When an intrusion becomes confirmed:

Immediately:

1. Show visual security alert.
2. Trigger the configured visual siren behavior.
3. Capture an evidence snapshot.
4. Record timestamp.
5. Associate camera.
6. Associate zone.
7. Associate tracking ID.
8. Associate confidence.
9. Create incident state.

The local alert must NOT wait for Firebase to respond.

---

# 17. PHASE 10 — FIREBASE

Use Firebase only for persistence and synchronization.

Implement:

Firebase Authentication
Cloud Firestore
Firebase Storage
Real-time listeners where useful

Store:

Users
Cameras
Zones
Incidents
Audit Events
Configuration

Store snapshots/evidence in Storage.

Do NOT write every video frame or every detection to Firestore.

Only meaningful security events should be persisted.

---

# 18. PHASE 11 — INCIDENT MANAGEMENT

Implement:

* Incident feed
* Incident details
* Snapshot viewing
* Severity
* Camera
* Zone
* Tracking ID
* Timestamp
* Confidence
* Status
* Acknowledge
* Resolve
* Timeline
* Audit information

Incident lifecycle:

UNACKNOWLEDGED
↓
ACKNOWLEDGED
↓
RESOLVED

Resolved incidents must remain available in history.

---

# 19. PHASE 12 — PERFORMANCE

Measure actual:

* Video FPS
* AI inference FPS
* Inference latency
* Detection count
* Tracking count
* Camera status
* AI model status

DO NOT fabricate metrics.

Optimize only after measuring actual bottlenecks.

Do not run unnecessary AI inference on every video frame if it harms performance.

---

# 20. FIREBASE FAILURE BEHAVIOR

If Firebase becomes temporarily unavailable:

The local AI pipeline should continue operating.

Required conceptual behavior:

Video
↓
AI
↓
Tracking
↓
Zone Detection
↓
Local Alert

Meanwhile:

Firebase synchronization can retry.

Do not allow a temporary cloud-sync problem to completely disable local detection.

---

# 21. ERROR HANDLING

Implement clear states for:

* Camera unavailable
* Video unavailable
* AI model loading
* AI model failure
* Firebase unavailable
* Invalid zone
* Empty incidents
* No cameras
* Loading states

Do not silently fail.

---

# 22. CODE QUALITY RULES

All code must be:

* TypeScript
* Type-safe
* Modular where necessary
* Reusable where genuinely useful
* Easy to understand
* Free from dead code
* Free from unused imports
* Free from unused files
* Free from duplicate implementations

Before finishing each phase:

* Remove unused imports.
* Remove unused variables.
* Remove temporary debugging code.
* Remove dead files.
* Verify TypeScript.
* Verify production build.

---

# 23. DO NOT OVER-ENGINEER

Prefer:

ONE useful service

over:

Five unnecessary abstraction layers.

Prefer:

ONE working component

over:

Multiple tiny components with no real reuse.

Prefer:

Simple state management

over:

Introducing a state-management library without a requirement.

Prefer:

Browser-side CV

over:

Creating a backend inference architecture.

The goal is a working hackathon product, not an unnecessarily complex enterprise architecture.

---

# 24. MANUAL CONFIGURATION BOUNDARY

Do not create fake configuration automatically.

If a human must provide something, clearly identify it.

Examples:

* Firebase project credentials/configuration
* Firebase Authentication setup
* Firestore setup
* Storage setup
* Firebase security rules
* Demo CCTV/video assets
* Camera metadata
* Initial restricted-zone calibration

When a manual step is required, STOP and tell the developer exactly what must be done.

Do not create fake values and pretend the integration works.

---

# 25. DEMO-FIRST REQUIREMENT

The application must be demonstrable without physical stadium CCTV hardware.

Use a controlled demo video as the initial camera source.

The demo must demonstrate:

Person
↓
Detection
↓
Tracking
↓
Centroid
↓
Restricted Zone
↓
Zone Entry
↓
Temporal Validation
↓
Intrusion
↓
Alert
↓
Snapshot
↓
Incident
↓
Acknowledgment

---

# 26. NO FAKE AI

Do NOT simulate AI detections using random coordinates.

Do NOT create fake incidents to make the dashboard look populated.

Do NOT display fake FPS.

Do NOT display fake tracking IDs unrelated to actual detections.

If a feature is not implemented yet, display an honest unavailable/loading/empty state.

For development testing, a clearly separated test mode may be introduced later only if explicitly required.

---

# 27. OPTIONAL FEATURES

Do NOT implement optional features until the core MVP is stable.

Optional features include:

* Stadium map
* Advanced analytics
* Pre/post event replay
* Advanced camera management
* External notifications
* Advanced AI models
* Multi-stadium support

Core functionality always comes first.

---

# 28. REQUIRED FINAL USER EXPERIENCE

The final application should feel like:

A professional stadium security command console.

It should NOT feel like:

* A generic admin dashboard
* A generic AI demo
* A toy project
* A UI-only prototype

The most important screen is the live security monitoring experience.

---

# 29. DEFINITION OF DONE

The project is considered successful when this complete workflow works with a real demo video:

Video
↓
COCO-SSD Person Detection
↓
Tracking ID
↓
Centroid
↓
Configured Polygon
↓
Temporal Validation
↓
Confirmed Intrusion
↓
Visual Alert
↓
Snapshot
↓
Firebase Incident
↓
Incident Feed
↓
Operator Acknowledgment
↓
Resolution
↓
Audit History

Every major step must be functional.

---

# 30. FINAL INSTRUCTION

DO NOT START CODING THE ENTIRE APPLICATION NOW.

First:

1. Read all uploaded project documents.
2. Inspect the existing project.
3. Inspect existing files and dependencies.
4. Identify reusable files.
5. Identify the minimum required structure.
6. Propose the implementation phases.
7. Show which files/folders you intend to create in Phase 1.
8. WAIT FOR APPROVAL before making large changes.

The project must grow only through verified working phases.

Every file and folder must have a purpose.

If a file is not needed, do not create it.

If a folder is not needed, do not create it.

**Working functionality is more important than the number of files.**
