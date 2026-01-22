# VoxPiControl 🎸🍓

**VoxPiControl** is a headless MIDI server and web-based control interface for
VOX modeling guitar amplifiers (Valvetronix X series) powered by a Raspberry Pi.

The Raspberry Pi acts as a **USB–MIDI host and control brain**, while the user
controls the amplifier through a **web interface** from any device
(PC, mobile, tablet) on the same network — without requiring WebMIDI
on the client side.

---

## ✨ Project Goals

- Control VOX modeling amplifiers **over the network**
- Clean separation of **hardware (MIDI)** and **UI (web)**
- Operate **without proprietary software** (Tone Room)
- Be **extensible** (presets, automation, MIDI learn…)

---

## 🧱 Architecture

[ Web Client (Chrome / Mobile / Tablet) ]
|
HTTP / WebSocket
|
[ Raspberry Pi — VoxPiControl Server ]
|
ALSA MIDI / SysEx
|
[ VOX Valvetronix Amp ]

---

## 🖥️ Supported Hardware

- Raspberry Pi 4 / 5 (recommended)
- Raspberry Pi 3 (limited performance, still usable)
- VOX Valvetronix **X series** (VT20X, VT40X, VT100X)
- USB cable (amp → Raspberry Pi)

---

## 🧠 Core Concepts

### Raspberry Pi = “MIDI Brain”
- the only device directly connected to the amplifier
- maintains the **authoritative amp state**
- handles SysEx communication
- exposes a network API

### Web Client = “Remote Control”
- no direct MIDI access
- UI + network communication only
- works in any modern browser

---

## 🔌 Features – MVP (Minimum Viable Product)

### 🎛️ Amplifier Control
- change amp model
- gain / volume
- EQ (bass / mid / treble)
- enable / disable effects
- basic effect parameters

### 📦 Presets
- load presets from the amplifier
- save current state into a preset slot
- “dirty state” indicator (unsaved changes)

### 🔄 State & Synchronization
- server maintains current amp state
- multiple clients see the same state
- changes from one client propagate to all others

### 🌐 Web API
- REST API for control
- WebSocket for realtime updates

---

## 🚀 Extended Features (Roadmap)

### 🗂️ Preset Management
- export presets to JSON / SysEx dump
- import presets
- local preset library stored on Raspberry Pi

### 🎚️ Realtime Control
- smooth knob control (rate-limited)
- state snapshots
- undo / redo (software-level)

### 🧩 Automation
- preset switching via HTTP / MIDI / GPIO
- time-based scene changes

### 🎛️ MIDI Learn
- external MIDI controller mapping
- CC → amplifier parameter mapping

---

## 🔐 Security

- local network operation (LAN)
- optional HTTP Basic Authentication
- no cloud dependency

---

## 🧰 Technology Stack

### Backend (Raspberry Pi)
- Node.js 20.19.2
- Express
- WebSocket (`ws`)
- ALSA MIDI
- SysEx (VOX vendor-specific)

### Frontend
- HTML / CSS / JS (or React / Vite)
- WebSocket client
- responsive, mobile-friendly UI

---

## 🛠️ Raspberry Pi Setup (Node.js)

### 1) Dependencies
- Node.js `v20.19.2`
- npm (bundled with Node)
- build tools for native MIDI addon: `build-essential`, `python3`, `make`, `g++`
- ALSA headers: `libasound2-dev`

### 2) Install system packages
```bash
sudo apt update
sudo apt install -y git curl build-essential python3 make g++ libasound2-dev
```

### 3) Verify Node.js
```bash
node -v
# expected: v20.19.2
```

### 4) Clone repository
```bash
git clone https://github.com/TomKalina/VoxPiControl.git
cd VoxPiControl/backend
```

### 5) Install dependencies and run
```bash
npm install
npm run start
```

### 5.0) Open the UI
- `http://<raspberry-pi-ip>:3000/`
- SysEx Debug accepts hex bytes separated by spaces, commas, or newlines.

### 5.1) Select MIDI port (optional)
```bash
export MIDI_PORT_NAME=VOX
# export USE_MOCK_MIDI=true
```

### 6) Run as a service (systemd)
```bash
sudo tee /etc/systemd/system/voxpicontrol.service > /dev/null <<'EOF'
[Unit]
Description=VoxPiControl Backend
After=network-online.target

[Service]
Type=simple
User=vox
WorkingDirectory=/home/vox/VoxPiControl/backend
Environment=NODE_ENV=production
Environment=MIDI_PORT_NAME=VOX
ExecStart=/usr/bin/env node /home/vox/VoxPiControl/backend/src/index.js
Restart=on-failure
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF

sudo systemctl daemon-reload
sudo systemctl enable voxpicontrol
sudo systemctl start voxpicontrol
sudo systemctl status voxpicontrol
```

---

## 📡 API Specification (Condensed)

### REST

**Health**
`GET /api/health`
```json
{ "ok": true, "deviceConnected": true }
```

**State**
`GET /api/state`
```json
{ "amp": {}, "effects": {}, "program": {} }
```

**Set parameter**
`POST /api/param`
```json
{ "param": "amp.gain", "value": 0.65 }
```

**Load preset**
`POST /api/program/load`
```json
{ "id": 12 }
```

**Send SysEx**
`POST /api/sysex`
```json
{ "message": [240, 0, 1, 116, 3, 0, 247] }
```

### WebSocket Events

**Server → Client**
- `state:update`
- `device:connected`
- `device:disconnected`

**Client → Server**
- `param:set`
- `program:load`
- `state:refresh`

### 🧪 Testing
- simulated MIDI device (mock)
- logging of all SysEx messages
- debug endpoint for raw SysEx sending

### 📦 Deployment
- systemd service
- automatic start on boot
- restart on failure

### 📖 Documentation
- `docs/setup.md` – Raspberry Pi installation
- `docs/protocol.md` – VOX SysEx protocol mapping
- `docs/api.md` – API reference
- `docs/dev.md` – developer notes

---

## 🎸 Project Philosophy

The amp should sound great.
Control should be simple.
Hardware should be dumb.
Software should be smart.

---

## 📌 Project Status
- Status: concept / early development
- License: MIT
- Author: (your name here 😉)

---

## ✅ Next Steps
- refine the project name (more open-source friendly)
- write a `docs/protocol.md` skeleton
- start the server MVP (Node.js)
