const SYSEX_HEADER = [0xf0, 0x42, 0x30, 0x00, 0x01, 0x34];
const SYSEX_END = 0xf7;
const FUNCTION_PARAMETER_CHANGE = 0x41;

const AMP_MODELS = [
  { id: 0x00, key: "deluxe_cl_vibrato", label: "Deluxe CL Vibrato" },
  { id: 0x01, key: "deluxe_cl_normal", label: "Deluxe CL Normal" },
  { id: 0x02, key: "tweed_4x10_bright", label: "Tweed 4x10 Bright" },
  { id: 0x03, key: "tweed_4x10_normal", label: "Tweed 4x10 Normal" },
  { id: 0x04, key: "boutique_cl", label: "Boutique CL" },
  { id: 0x05, key: "boutique_od", label: "Boutique OD" },
  { id: 0x06, key: "vox_ac30", label: "VOX AC30" },
  { id: 0x07, key: "vox_ac30tb", label: "VOX AC30TB" },
  { id: 0x08, key: "brit_1959_treble", label: "Brit 1959 Treble" },
  { id: 0x09, key: "brit_1959_normal", label: "Brit 1959 Normal" },
  { id: 0x0a, key: "brit_800", label: "Brit 800" },
  { id: 0x0b, key: "brit_vm", label: "Brit VM" },
  { id: 0x0c, key: "sl_od", label: "SL-OD" },
  { id: 0x0d, key: "double_rec", label: "Double Rec" },
  { id: 0x0e, key: "cali_elation", label: "Cali Elation" },
  { id: 0x0f, key: "erupt_iii_ch2", label: "Erupt III Ch2" },
  { id: 0x10, key: "erupt_iii_ch3", label: "Erupt III Ch3" },
  { id: 0x11, key: "boutique_metal", label: "Boutique Metal" },
  { id: 0x12, key: "brit_or_mkii", label: "Brit OR MKII" },
  { id: 0x13, key: "original_cl", label: "Original CL" }
];

const PEDAL1_TYPES = [
  {
    id: 0,
    key: "comp",
    label: "COMP",
    params: {
      sens: { subId: 0x00, min: 0, max: 100, normalized: true },
      level: { subId: 0x01, min: 0, max: 100, normalized: true },
      attack: { subId: 0x02, min: 0, max: 100, normalized: true },
      voice: { subId: 0x03, min: 0, max: 2, normalized: false }
    }
  },
  {
    id: 1,
    key: "chorus",
    label: "CHORUS",
    params: {
      speed: { subId: 0x00, min: 64, max: 2710, normalized: true },
      depth: { subId: 0x01, min: 0, max: 100, normalized: true },
      manual: { subId: 0x02, min: 0, max: 100, normalized: true },
      mix: { subId: 0x03, min: 0, max: 100, normalized: true },
      lowCut: { subId: 0x04, min: 0, max: 1, normalized: false, type: "boolean" },
      highCut: { subId: 0x05, min: 0, max: 1, normalized: false, type: "boolean" }
    }
  },
  {
    id: 2,
    key: "overdrive_tube",
    label: "OVERDRIVE: TUBE OD",
    params: {
      drive: { subId: 0x00, min: 0, max: 100, normalized: true },
      tone: { subId: 0x01, min: 0, max: 100, normalized: true },
      level: { subId: 0x02, min: 0, max: 100, normalized: true },
      treble: { subId: 0x03, min: 0, max: 100, normalized: true },
      middle: { subId: 0x04, min: 0, max: 100, normalized: true },
      bass: { subId: 0x05, min: 0, max: 100, normalized: true }
    }
  },
  {
    id: 3,
    key: "overdrive_gold",
    label: "OVERDRIVE: GOLD DRIVE",
    params: {
      drive: { subId: 0x00, min: 0, max: 100, normalized: true },
      tone: { subId: 0x01, min: 0, max: 100, normalized: true },
      level: { subId: 0x02, min: 0, max: 100, normalized: true },
      treble: { subId: 0x03, min: 0, max: 100, normalized: true },
      middle: { subId: 0x04, min: 0, max: 100, normalized: true },
      bass: { subId: 0x05, min: 0, max: 100, normalized: true }
    }
  },
  {
    id: 4,
    key: "overdrive_treble",
    label: "OVERDRIVE: TREBLE BOOST",
    params: {
      drive: { subId: 0x00, min: 0, max: 100, normalized: true },
      tone: { subId: 0x01, min: 0, max: 100, normalized: true },
      level: { subId: 0x02, min: 0, max: 100, normalized: true },
      treble: { subId: 0x03, min: 0, max: 100, normalized: true },
      middle: { subId: 0x04, min: 0, max: 100, normalized: true },
      bass: { subId: 0x05, min: 0, max: 100, normalized: true }
    }
  },
  {
    id: 5,
    key: "overdrive_rc_turbo",
    label: "OVERDRIVE: RC TURBO",
    params: {
      drive: { subId: 0x00, min: 0, max: 100, normalized: true },
      tone: { subId: 0x01, min: 0, max: 100, normalized: true },
      level: { subId: 0x02, min: 0, max: 100, normalized: true },
      treble: { subId: 0x03, min: 0, max: 100, normalized: true },
      middle: { subId: 0x04, min: 0, max: 100, normalized: true },
      bass: { subId: 0x05, min: 0, max: 100, normalized: true }
    }
  },
  {
    id: 6,
    key: "distortion_orange",
    label: "DISTORTION: ORANGE DIST",
    params: {
      drive: { subId: 0x00, min: 0, max: 100, normalized: true },
      tone: { subId: 0x01, min: 0, max: 100, normalized: true },
      level: { subId: 0x02, min: 0, max: 100, normalized: true },
      treble: { subId: 0x03, min: 0, max: 100, normalized: true },
      middle: { subId: 0x04, min: 0, max: 100, normalized: true },
      bass: { subId: 0x05, min: 0, max: 100, normalized: true }
    }
  },
  {
    id: 7,
    key: "distortion_fat",
    label: "DISTORTION: FAT DIST",
    params: {
      drive: { subId: 0x00, min: 0, max: 100, normalized: true },
      tone: { subId: 0x01, min: 0, max: 100, normalized: true },
      level: { subId: 0x02, min: 0, max: 100, normalized: true },
      treble: { subId: 0x03, min: 0, max: 100, normalized: true },
      middle: { subId: 0x04, min: 0, max: 100, normalized: true },
      bass: { subId: 0x05, min: 0, max: 100, normalized: true }
    }
  },
  {
    id: 8,
    key: "distortion_brit",
    label: "DISTORTION: BRIT LEAD",
    params: {
      drive: { subId: 0x00, min: 0, max: 100, normalized: true },
      tone: { subId: 0x01, min: 0, max: 100, normalized: true },
      level: { subId: 0x02, min: 0, max: 100, normalized: true },
      treble: { subId: 0x03, min: 0, max: 100, normalized: true },
      middle: { subId: 0x04, min: 0, max: 100, normalized: true },
      bass: { subId: 0x05, min: 0, max: 100, normalized: true }
    }
  },
  {
    id: 9,
    key: "distortion_fuzz",
    label: "DISTORTION: FUZZ",
    params: {
      drive: { subId: 0x00, min: 0, max: 100, normalized: true },
      tone: { subId: 0x01, min: 0, max: 100, normalized: true },
      level: { subId: 0x02, min: 0, max: 100, normalized: true },
      treble: { subId: 0x03, min: 0, max: 100, normalized: true },
      middle: { subId: 0x04, min: 0, max: 100, normalized: true },
      bass: { subId: 0x05, min: 0, max: 100, normalized: true }
    }
  }
];

const PEDAL2_TYPES = [
  {
    id: 0,
    key: "flanger",
    label: "FLANGER",
    params: {
      speed: { subId: 0x00, min: 64, max: 1388, normalized: true },
      depth: { subId: 0x01, min: 0, max: 100, normalized: true },
      manual: { subId: 0x02, min: 0, max: 100, normalized: true },
      lowCut: { subId: 0x03, min: 0, max: 1, normalized: false, type: "boolean" },
      highCut: { subId: 0x04, min: 0, max: 1, normalized: false, type: "boolean" },
      resonance: { subId: 0x05, min: 0, max: 100, normalized: true }
    }
  },
  {
    id: 1,
    key: "phaser_black",
    label: "PHASER: BLACK",
    params: {
      speed: { subId: 0x00, min: 64, max: 2710, normalized: true },
      resonance: { subId: 0x01, min: 0, max: 100, normalized: true },
      manual: { subId: 0x02, min: 0, max: 100, normalized: true },
      depth: { subId: 0x03, min: 0, max: 100, normalized: true }
    }
  },
  {
    id: 2,
    key: "phaser_orange1",
    label: "PHASER: ORANGE 1",
    params: {
      speed: { subId: 0x00, min: 64, max: 2710, normalized: true },
      resonance: { subId: 0x01, min: 0, max: 100, normalized: true },
      manual: { subId: 0x02, min: 0, max: 100, normalized: true },
      depth: { subId: 0x03, min: 0, max: 100, normalized: true }
    }
  },
  {
    id: 3,
    key: "phaser_orange2",
    label: "PHASER: ORANGE 2",
    params: {
      speed: { subId: 0x00, min: 64, max: 2710, normalized: true },
      resonance: { subId: 0x01, min: 0, max: 100, normalized: true },
      manual: { subId: 0x02, min: 0, max: 100, normalized: true },
      depth: { subId: 0x03, min: 0, max: 100, normalized: true }
    }
  },
  {
    id: 4,
    key: "tremolo",
    label: "TREMOLO",
    params: {
      speed: { subId: 0x00, min: 672, max: 2710, normalized: true },
      depth: { subId: 0x01, min: 0, max: 100, normalized: true },
      duty: { subId: 0x02, min: 0, max: 100, normalized: true },
      shape: { subId: 0x03, min: 0, max: 100, normalized: true },
      level: { subId: 0x04, min: 0, max: 100, normalized: true }
    }
  },
  {
    id: 5,
    key: "delay_tape",
    label: "DELAY: TAPE ECHO",
    params: {
      time: { subId: 0x00, min: 0x1e, max: 0x4b0, normalized: true },
      level: { subId: 0x01, min: 0, max: 100, normalized: true },
      feedback: { subId: 0x02, min: 0, max: 100, normalized: true },
      tone: { subId: 0x03, min: 0, max: 100, normalized: true },
      modSpeed: { subId: 0x04, min: 0, max: 100, normalized: true },
      modDepth: { subId: 0x05, min: 0, max: 100, normalized: true }
    }
  },
  {
    id: 6,
    key: "delay_analog",
    label: "DELAY: ANALOG DELAY",
    params: {
      time: { subId: 0x00, min: 0x1e, max: 0x4b0, normalized: true },
      level: { subId: 0x01, min: 0, max: 100, normalized: true },
      feedback: { subId: 0x02, min: 0, max: 100, normalized: true },
      tone: { subId: 0x03, min: 0, max: 100, normalized: true },
      modSpeed: { subId: 0x04, min: 0, max: 100, normalized: true },
      modDepth: { subId: 0x05, min: 0, max: 100, normalized: true }
    }
  }
];

const REVERB_TYPES = [
  { id: 0, key: "room", label: "ROOM" },
  { id: 1, key: "spring", label: "SPRING" },
  { id: 2, key: "hall", label: "HALL" },
  { id: 3, key: "plate", label: "PLATE" }
];

const REVERB_PARAMS = {
  mix: { subId: 0x00, min: 0, max: 100, normalized: true },
  time: { subId: 0x01, min: 0, max: 100, normalized: true },
  preDelay: { subId: 0x02, min: 0, max: 0x46, normalized: true },
  lowDamp: { subId: 0x03, min: 0, max: 100, normalized: true },
  highDamp: { subId: 0x04, min: 0, max: 100, normalized: true }
};

const AMP_MODEL_BY_KEY = new Map(AMP_MODELS.map((model) => [model.key, model.id]));

const BASE_PARAM_DEFS = new Map([
  ["effects.noiseReduction", { paramId: 0x01, subId: 0x00, type: "range", min: 0, max: 100, normalized: true }],
  ["effects.pedal1.enabled", { paramId: 0x02, subId: 0x01, type: "boolean" }],
  ["effects.pedal2.enabled", { paramId: 0x02, subId: 0x02, type: "boolean" }],
  ["effects.reverb.enabled", { paramId: 0x02, subId: 0x04, type: "boolean" }],
  ["amp.model", { paramId: 0x03, subId: 0x00, type: "enum", map: AMP_MODEL_BY_KEY, min: 0, max: 0x13 }],
  ["effects.pedal1.type", { paramId: 0x03, subId: 0x01, type: "enum", min: 0, max: 9 }],
  ["effects.pedal2.type", { paramId: 0x03, subId: 0x02, type: "enum", min: 0, max: 6 }],
  ["effects.reverb.type", { paramId: 0x03, subId: 0x04, type: "enum", min: 0, max: 3 }],
  ["amp.gain", { paramId: 0x04, subId: 0x00, type: "range", min: 0, max: 100, normalized: true }],
  ["amp.eq.treble", { paramId: 0x04, subId: 0x01, type: "range", min: 0, max: 100, normalized: true }],
  ["amp.eq.mid", { paramId: 0x04, subId: 0x02, type: "range", min: 0, max: 100, normalized: true }],
  ["amp.eq.bass", { paramId: 0x04, subId: 0x03, type: "range", min: 0, max: 100, normalized: true }],
  ["amp.volume", { paramId: 0x04, subId: 0x04, type: "range", min: 0, max: 100, normalized: true }],
  ["amp.presence", { paramId: 0x04, subId: 0x05, type: "range", min: 0, max: 100, normalized: true }],
  ["amp.resonance", { paramId: 0x04, subId: 0x06, type: "range", min: 0, max: 100, normalized: true }],
  ["amp.brightCap", { paramId: 0x04, subId: 0x07, type: "boolean" }],
  ["amp.lowCut", { paramId: 0x04, subId: 0x08, type: "boolean" }],
  ["amp.midBoost", { paramId: 0x04, subId: 0x09, type: "boolean" }],
  ["amp.biasShift", { paramId: 0x04, subId: 0x0a, type: "range", min: 0, max: 2, normalized: false }],
  ["amp.classMode", { paramId: 0x04, subId: 0x0b, type: "range", min: 0, max: 1, normalized: false }]
]);

const AMP_PARAM_PATHS = new Map([
  ["0x04:0x00", "amp.gain"],
  ["0x04:0x01", "amp.eq.treble"],
  ["0x04:0x02", "amp.eq.mid"],
  ["0x04:0x03", "amp.eq.bass"],
  ["0x04:0x04", "amp.volume"],
  ["0x04:0x05", "amp.presence"],
  ["0x04:0x06", "amp.resonance"],
  ["0x04:0x07", "amp.brightCap"],
  ["0x04:0x08", "amp.lowCut"],
  ["0x04:0x09", "amp.midBoost"],
  ["0x04:0x0a", "amp.biasShift"],
  ["0x04:0x0b", "amp.classMode"]
]);

const buildParamKey = (paramId, subId) => `0x${paramId.toString(16)}:0x${subId.toString(16)}`;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const normalizeEnumValue = (value, def) => {
  if (typeof value === "number") {
    return clamp(Math.round(value), def.min ?? 0, def.max ?? 0x7f);
  }
  if (typeof value === "string") {
    const numericValue = Number.parseInt(value, 10);
    if (!Number.isNaN(numericValue)) {
      return clamp(numericValue, def.min ?? 0, def.max ?? 0x7f);
    }
    if (def.map && def.map.has(value)) {
      return def.map.get(value);
    }
  }
  return null;
};

const normalizeBooleanValue = (value) => {
  if (typeof value === "boolean") {
    return value ? 1 : 0;
  }
  if (typeof value === "number") {
    return value > 0 ? 1 : 0;
  }
  if (typeof value === "string") {
    if (value.toLowerCase() === "true") {
      return 1;
    }
    if (value.toLowerCase() === "false") {
      return 0;
    }
    const numericValue = Number.parseInt(value, 10);
    if (!Number.isNaN(numericValue)) {
      return numericValue > 0 ? 1 : 0;
    }
  }
  return null;
};

const normalizeRangeValue = (value, def) => {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return null;
  }
  if (def.normalized && value >= 0 && value <= 1) {
    const range = def.max - def.min;
    return clamp(Math.round(def.min + value * range), def.min, def.max);
  }
  return clamp(Math.round(value), def.min, def.max);
};

const normalizeValue = (value, def) => {
  if (def.type === "boolean") {
    return normalizeBooleanValue(value);
  }
  if (def.type === "enum") {
    return normalizeEnumValue(value, def);
  }
  return normalizeRangeValue(value, def);
};

const denormalizeValue = (value, def) => {
  if (def.type === "boolean") {
    return value > 0;
  }
  if (def.type === "enum") {
    return value;
  }
  if (def.normalized) {
    const range = def.max - def.min;
    return range === 0 ? 0 : (value - def.min) / range;
  }
  return value;
};

const resolveTypeId = (typeValue) => {
  if (typeof typeValue === "number") {
    return typeValue;
  }
  const parsed = Number.parseInt(typeValue, 10);
  return Number.isNaN(parsed) ? null : parsed;
};

const getTypeEntry = (typeList, typeId) => typeList.find((entry) => entry.id === typeId) || null;

const resolveEffectParamDefinition = (block, paramName, state) => {
  if (!paramName) {
    return null;
  }
  const blockState = state?.effects?.[block];
  const typeId = resolveTypeId(blockState?.type);
  const typeList = block === "pedal1" ? PEDAL1_TYPES : block === "pedal2" ? PEDAL2_TYPES : REVERB_TYPES;
  if (block === "reverb") {
    const paramDef = REVERB_PARAMS[paramName];
    if (!paramDef) {
      return null;
    }
    return { ...paramDef, paramId: 0x08, type: paramDef.type ?? "range" };
  }
  if (typeId !== null) {
    const entry = getTypeEntry(typeList, typeId);
    if (entry?.params?.[paramName]) {
      const paramDef = entry.params[paramName];
      return { ...paramDef, paramId: block === "pedal1" ? 0x05 : 0x06, type: paramDef.type ?? "range" };
    }
  }
  for (const entry of typeList) {
    if (entry.params && entry.params[paramName]) {
      const paramDef = entry.params[paramName];
      return { ...paramDef, paramId: block === "pedal1" ? 0x05 : 0x06, type: paramDef.type ?? "range" };
    }
  }
  return null;
};

const resolveParamDefinition = (paramPath, state) => {
  const baseDef = BASE_PARAM_DEFS.get(paramPath);
  if (baseDef) {
    return baseDef;
  }
  const match = paramPath.match(/^effects\.(pedal1|pedal2|reverb)\.params\.(.+)$/);
  if (match) {
    const [, block, paramName] = match;
    return resolveEffectParamDefinition(block, paramName, state);
  }
  return null;
};

const resolveParamPath = (paramId, subId, state) => {
  if (paramId === 0x01 && subId === 0x00) {
    return "effects.noiseReduction";
  }
  if (paramId === 0x02) {
    if (subId === 0x01) return "effects.pedal1.enabled";
    if (subId === 0x02) return "effects.pedal2.enabled";
    if (subId === 0x04) return "effects.reverb.enabled";
  }
  if (paramId === 0x03) {
    if (subId === 0x00) return "amp.model";
    if (subId === 0x01) return "effects.pedal1.type";
    if (subId === 0x02) return "effects.pedal2.type";
    if (subId === 0x04) return "effects.reverb.type";
  }
  if (paramId === 0x04) {
    return AMP_PARAM_PATHS.get(buildParamKey(paramId, subId)) || null;
  }
  if (paramId === 0x05 || paramId === 0x06 || paramId === 0x08) {
    const block = paramId === 0x05 ? "pedal1" : paramId === 0x06 ? "pedal2" : "reverb";
    if (block === "reverb") {
      const paramName = Object.entries(REVERB_PARAMS).find(([, def]) => def.subId === subId)?.[0];
      return paramName ? `effects.${block}.params.${paramName}` : null;
    }
    const typeId = resolveTypeId(state?.effects?.[block]?.type);
    const typeList = block === "pedal1" ? PEDAL1_TYPES : PEDAL2_TYPES;
    const entry = typeId !== null ? getTypeEntry(typeList, typeId) : null;
    const params = entry?.params || {};
    const paramName = Object.entries(params).find(([, def]) => def.subId === subId)?.[0];
    if (paramName) {
      return `effects.${block}.params.${paramName}`;
    }
  }
  return null;
};

const isVoxSysEx = (message) => {
  if (!Array.isArray(message) || message.length < 9) {
    return false;
  }
  for (let i = 0; i < SYSEX_HEADER.length; i += 1) {
    if (message[i] !== SYSEX_HEADER[i]) {
      return false;
    }
  }
  return message[message.length - 1] === SYSEX_END;
};

const buildParamChangeMessage = (paramPath, value, state) => {
  const def = resolveParamDefinition(paramPath, state);
  if (!def) {
    return null;
  }
  const normalized = normalizeValue(value, def);
  if (normalized === null || normalized === undefined) {
    throw new Error(`Invalid value for ${paramPath}`);
  }
  const clamped = clamp(normalized, 0, 0x3fff);
  const lsb = clamped & 0x7f;
  const msb = (clamped >> 7) & 0x7f;
  return [...SYSEX_HEADER, FUNCTION_PARAMETER_CHANGE, def.paramId, def.subId, lsb, msb, SYSEX_END];
};

const parseParamChangeMessage = (message, state) => {
  if (!isVoxSysEx(message) || message[SYSEX_HEADER.length] !== FUNCTION_PARAMETER_CHANGE) {
    return null;
  }
  const paramId = message[SYSEX_HEADER.length + 1];
  const subId = message[SYSEX_HEADER.length + 2];
  const lsb = message[SYSEX_HEADER.length + 3];
  const msb = message[SYSEX_HEADER.length + 4];
  if ([paramId, subId, lsb, msb].some((value) => typeof value !== "number")) {
    return null;
  }
  const rawValue = (msb << 7) + lsb;
  const paramPath = resolveParamPath(paramId, subId, state);
  if (!paramPath) {
    return null;
  }
  const def = resolveParamDefinition(paramPath, state);
  if (!def) {
    return null;
  }
  const value = denormalizeValue(rawValue, def);
  return { param: paramPath, value };
};

export { buildParamChangeMessage, parseParamChangeMessage };
