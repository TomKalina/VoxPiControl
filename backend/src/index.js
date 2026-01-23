import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { WebSocketServer } from "ws";
import { AlsaMidiDevice } from "./midi/alsa.js";
import { MockMidiDevice } from "./midi/mock.js";
import { buildParamChangeMessage, parseParamChangeMessage } from "./midi/protocol.js";
import { events, getState, setParam, loadProgram } from "./state.js";

const app = express();
app.use(express.json());

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const frontendPath = path.resolve(currentDir, "../../frontend");
app.use("/", express.static(frontendPath));

const useMock = process.env.USE_MOCK_MIDI === "true";
const midiDevice = useMock
  ? new MockMidiDevice()
  : new AlsaMidiDevice({ portName: process.env.MIDI_PORT_NAME });

console.log(`MIDI mode: ${useMock ? "mock" : "alsa"}`);

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, deviceConnected: midiDevice.isConnected() });
});

app.get("/api/state", (_req, res) => {
  res.json(getState());
});

app.post("/api/param", (req, res) => {
  const { param, value } = req.body || {};
  if (!param) {
    res.status(400).json({ ok: false, error: "param is required" });
    return;
  }

  try {
    const message = buildParamChangeMessage(param, value, getState());
    if (message) {
      midiDevice.sendSysEx(message);
    }
  } catch (error) {
    res.status(400).json({ ok: false, error: error.message });
    return;
  }

  res.json(setParam(param, value));
});

app.post("/api/program/load", (req, res) => {
  const { id } = req.body || {};
  if (id === undefined) {
    res.status(400).json({ ok: false, error: "id is required" });
    return;
  }

  res.json(loadProgram(id));
});

app.post("/api/sysex", (req, res) => {
  const { message } = req.body || {};
  if (!Array.isArray(message)) {
    res.status(400).json({ ok: false, error: "message must be an array" });
    return;
  }

  try {
    midiDevice.sendSysEx(message);
  } catch (error) {
    res.status(400).json({ ok: false, error: error.message });
    return;
  }

  res.json({ ok: true });
});

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

const send = (socket, payload) => {
  if (socket.readyState === 1) {
    socket.send(JSON.stringify(payload));
  }
};

const broadcast = (payload) => {
  wss.clients.forEach((client) => {
    send(client, payload);
  });
};

wss.on("connection", (socket) => {
  send(socket, { type: "state:update", payload: getState() });

  socket.on("message", (data) => {
    let message;
    try {
      message = JSON.parse(data.toString());
    } catch (error) {
      send(socket, { type: "error", payload: "Invalid JSON" });
      return;
    }

    switch (message.type) {
      case "param:set":
        if (!message.payload || !message.payload.param) {
          send(socket, { type: "error", payload: "param is required" });
          return;
        }
        try {
          const messageToSend = buildParamChangeMessage(
            message.payload.param,
            message.payload.value,
            getState()
          );
          if (messageToSend) {
            midiDevice.sendSysEx(messageToSend);
          }
        } catch (error) {
          send(socket, { type: "error", payload: error.message });
          return;
        }
        setParam(message.payload.param, message.payload.value);
        break;
      case "program:load":
        if (!message.payload || message.payload.id === undefined) {
          send(socket, { type: "error", payload: "id is required" });
          return;
        }
        loadProgram(message.payload.id);
        break;
      case "state:refresh":
        send(socket, { type: "state:update", payload: getState() });
        break;
      default:
        send(socket, { type: "error", payload: "Unknown message type" });
    }
  });
});

events.on("state:update", (state) => {
  broadcast({ type: "state:update", payload: state });
});

midiDevice.on("device:connected", () => {
  broadcast({ type: "device:connected" });
});

midiDevice.on("device:disconnected", () => {
  broadcast({ type: "device:disconnected" });
});

midiDevice.on("sysex:received", (message) => {
  const parsed = parseParamChangeMessage(message, getState());
  if (!parsed) {
    return;
  }
  setParam(parsed.param, parsed.value);
});

const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`VoxPiControl backend listening on ${port}`);
});
