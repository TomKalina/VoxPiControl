import { EventEmitter } from "node:events";

const state = {
  amp: {
    model: "clean",
    gain: 0.5,
    volume: 0.5,
    eq: {
      bass: 0.5,
      mid: 0.5,
      treble: 0.5
    }
  },
  effects: {
    noiseReduction: 0.5,
    pedal1: {
      enabled: false,
      type: 0,
      params: {}
    },
    pedal2: {
      enabled: false,
      type: 0,
      params: {}
    },
    reverb: {
      enabled: false,
      type: 0,
      params: {}
    }
  },
  program: {
    id: 0,
    dirty: false
  }
};

const events = new EventEmitter();

const getState = () => state;

const setByPath = (path, value) => {
  const parts = path.split(".");
  let cursor = state;

  for (let i = 0; i < parts.length - 1; i += 1) {
    const key = parts[i];
    if (cursor[key] === undefined || cursor[key] === null) {
      cursor[key] = {};
    }
    cursor = cursor[key];
  }

  cursor[parts[parts.length - 1]] = value;
};

const setParam = (path, value) => {
  setByPath(path, value);
  state.program.dirty = true;
  events.emit("state:update", state);
  return state;
};

const loadProgram = (id) => {
  state.program = { id, dirty: false };
  events.emit("state:update", state);
  return state;
};

const resetDirty = () => {
  state.program.dirty = false;
  events.emit("state:update", state);
  return state;
};

export {
  events,
  getState,
  setParam,
  loadProgram,
  resetDirty
};
