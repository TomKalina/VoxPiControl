const statusIndicator = document.getElementById("statusIndicator");
const statusText = document.getElementById("statusText");
const dirtyIndicator = document.getElementById("dirtyIndicator");
const logArea = document.getElementById("logArea");

const modelSelect = document.getElementById("modelSelect");
const gainSlider = document.getElementById("gainSlider");
const volumeSlider = document.getElementById("volumeSlider");
const bassSlider = document.getElementById("bassSlider");
const midSlider = document.getElementById("midSlider");
const trebleSlider = document.getElementById("trebleSlider");

const gainValue = document.getElementById("gainValue");
const volumeValue = document.getElementById("volumeValue");
const bassValue = document.getElementById("bassValue");
const midValue = document.getElementById("midValue");
const trebleValue = document.getElementById("trebleValue");

const programIdInput = document.getElementById("programIdInput");
const programLoadBtn = document.getElementById("programLoadBtn");
const effectBlockButtons = Array.from(document.querySelectorAll("[data-effect-block]"));
const effectTypeSelects = Array.from(document.querySelectorAll("[data-effect-type]"));

const sysexInput = document.getElementById("sysexInput");
const sysexSendBtn = document.getElementById("sysexSendBtn");
const sysexStatus = document.getElementById("sysexStatus");

const addLog = (message, type = "info") => {
  const entry = document.createElement("div");
  entry.className = `log-entry log-${type}`;
  entry.textContent = message;
  logArea.appendChild(entry);
  logArea.scrollTop = logArea.scrollHeight;

  if (logArea.children.length > 200) {
    logArea.removeChild(logArea.firstElementChild);
  }
};

const setConnectionStatus = (connected, text) => {
  statusIndicator.classList.remove("connected", "error");
  if (connected) {
    statusIndicator.classList.add("connected");
    statusText.textContent = text || "Connected";
  } else {
    statusIndicator.classList.add("error");
    statusText.textContent = text || "Disconnected";
  }
};

const updateDirtyState = (dirty) => {
  if (dirty) {
    dirtyIndicator.classList.add("visible");
  } else {
    dirtyIndicator.classList.remove("visible");
  }
};

const setSysexStatus = (state, text) => {
  sysexStatus.classList.remove("success", "error", "sending");
  if (state) {
    sysexStatus.classList.add(state);
  }
  sysexStatus.textContent = text;
};

const parseSysexInput = (input) => {
  const trimmed = input.trim();
  if (!trimmed) {
    throw new Error("SysEx input is empty");
  }

  const tokens = trimmed.split(/[\s,]+/).filter(Boolean);
  const bytes = tokens.map((token) => {
    const normalized = token.toLowerCase().startsWith("0x") ? token.slice(2) : token;
    const value = Number.parseInt(normalized, 16);
    if (Number.isNaN(value)) {
      throw new Error(`Invalid byte: ${token}`);
    }
    if (value < 0 || value > 255) {
      throw new Error(`Byte out of range: ${token}`);
    }
    return value;
  });

  return bytes;
};

const updateSlider = (slider, label, value, max) => {
  slider.value = Math.round(value * max).toString();
  label.textContent = max === 100 ? `${slider.value}%` : slider.value;
};

const formatSelectValue = (value) => {
  if (value === undefined || value === null) {
    return "";
  }
  const numericValue = typeof value === "number" ? value : Number.parseInt(value, 10);
  if (!Number.isNaN(numericValue)) {
    return numericValue.toString().padStart(2, "0");
  }
  return value.toString();
};

const updateState = (state) => {
  if (!state) {
    return;
  }

  if (state.amp?.model !== undefined && state.amp?.model !== null) {
    const modelValue = formatSelectValue(state.amp.model);
    if (modelValue) {
      modelSelect.value = modelValue;
    }
  }

  if (typeof state.amp?.gain === "number") {
    updateSlider(gainSlider, gainValue, state.amp.gain, 100);
  }

  if (typeof state.amp?.volume === "number") {
    updateSlider(volumeSlider, volumeValue, state.amp.volume, 100);
  }

  if (typeof state.amp?.eq?.bass === "number") {
    updateSlider(bassSlider, bassValue, state.amp.eq.bass, 10);
  }

  if (typeof state.amp?.eq?.mid === "number") {
    updateSlider(midSlider, midValue, state.amp.eq.mid, 10);
  }

  if (typeof state.amp?.eq?.treble === "number") {
    updateSlider(trebleSlider, trebleValue, state.amp.eq.treble, 10);
  }

  updateDirtyState(Boolean(state.program?.dirty));

  effectBlockButtons.forEach((button) => {
    const block = button.dataset.effectBlock;
    const enabled = Boolean(state.effects?.[block]?.enabled);
    button.classList.toggle("active", enabled);
  });

  effectTypeSelects.forEach((select) => {
    const block = select.dataset.effectType;
    const typeValue = state.effects?.[block]?.type;
    const normalized = formatSelectValue(typeValue);
    if (normalized) {
      select.value = normalized;
    }
  });
};

const postJson = async (path, payload) => {
  const response = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.error || `Request failed: ${response.status}`);
  }

  return response.json();
};

const bindSlider = (slider, label, paramPath, max) => {
  const updateLabel = () => {
    label.textContent = max === 100 ? `${slider.value}%` : slider.value;
  };

  slider.addEventListener("input", updateLabel);
  slider.addEventListener("change", async () => {
    updateLabel();
    const value = Number(slider.value) / max;
    try {
      await postJson("/api/param", { param: paramPath, value });
    } catch (error) {
      addLog(error.message, "error");
    }
  });

  updateLabel();
};

const connectWebSocket = () => {
  const protocol = window.location.protocol === "https:" ? "wss" : "ws";
  const socket = new WebSocket(`${protocol}://${window.location.host}`);

  socket.onopen = () => {
    setConnectionStatus(true, "Connected");
    addLog("WebSocket connected", "success");
  };

  socket.onmessage = (event) => {
    let message;
    try {
      message = JSON.parse(event.data);
    } catch (error) {
      addLog("Invalid WebSocket payload", "error");
      return;
    }

    if (message.type === "state:update") {
      updateState(message.payload);
      return;
    }

    if (message.type === "device:connected") {
      addLog("MIDI device connected", "success");
      setConnectionStatus(true, "Device connected");
      return;
    }

    if (message.type === "device:disconnected") {
      addLog("MIDI device disconnected", "error");
      setConnectionStatus(false, "Device disconnected");
      return;
    }

    if (message.type === "error") {
      addLog(message.payload || "WebSocket error", "error");
    }
  };

  socket.onclose = () => {
    setConnectionStatus(false, "Disconnected");
    addLog("WebSocket disconnected", "error");
    setTimeout(connectWebSocket, 2000);
  };

  socket.onerror = () => {
    setConnectionStatus(false, "Error");
  };
};

const init = async () => {
  bindSlider(gainSlider, gainValue, "amp.gain", 100);
  bindSlider(volumeSlider, volumeValue, "amp.volume", 100);
  bindSlider(bassSlider, bassValue, "amp.eq.bass", 10);
  bindSlider(midSlider, midValue, "amp.eq.mid", 10);
  bindSlider(trebleSlider, trebleValue, "amp.eq.treble", 10);

  modelSelect.addEventListener("change", async () => {
    if (!modelSelect.value) {
      return;
    }
    const modelValue = Number.parseInt(modelSelect.value, 10);
    if (Number.isNaN(modelValue)) {
      return;
    }
    try {
      await postJson("/api/param", { param: "amp.model", value: modelValue });
    } catch (error) {
      addLog(error.message, "error");
    }
  });

  effectBlockButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const block = button.dataset.effectBlock;
      const enabled = !button.classList.contains("active");
      try {
        await postJson("/api/param", { param: `effects.${block}.enabled`, value: enabled });
      } catch (error) {
        addLog(error.message, "error");
      }
    });
  });

  effectTypeSelects.forEach((select) => {
    select.addEventListener("change", async () => {
      if (!select.value) {
        return;
      }
      const block = select.dataset.effectType;
      const typeValue = Number.parseInt(select.value, 10);
      if (Number.isNaN(typeValue)) {
        return;
      }
      try {
        await postJson("/api/param", { param: `effects.${block}.type`, value: typeValue });
      } catch (error) {
        addLog(error.message, "error");
      }
    });
  });

  programLoadBtn.addEventListener("click", async () => {
    const id = Number.parseInt(programIdInput.value, 10);
    if (Number.isNaN(id)) {
      addLog("Program ID must be a number", "error");
      return;
    }

    try {
      await postJson("/api/program/load", { id });
      addLog(`Program ${id} loaded`, "success");
    } catch (error) {
      addLog(error.message, "error");
    }
  });

  sysexSendBtn.addEventListener("click", async () => {
    let message;
    try {
      message = parseSysexInput(sysexInput.value);
    } catch (error) {
      setSysexStatus("error", error.message);
      addLog(error.message, "error");
      return;
    }

    setSysexStatus("sending", "Sending...");
    try {
      await postJson("/api/sysex", { message });
      setSysexStatus("success", "Sent");
      addLog(`SysEx sent (${message.length} bytes)`, "success");
    } catch (error) {
      setSysexStatus("error", error.message);
      addLog(error.message, "error");
    }
  });

  try {
    const response = await fetch("/api/health");
    if (response.ok) {
      const health = await response.json();
      setConnectionStatus(Boolean(health.deviceConnected), health.deviceConnected ? "Device connected" : "Device disconnected");
    }
  } catch (error) {
    addLog("Health check failed", "error");
  }

  try {
    const response = await fetch("/api/state");
    if (response.ok) {
      const state = await response.json();
      updateState(state);
    }
  } catch (error) {
    addLog("State fetch failed", "error");
  }

  connectWebSocket();
};

init();
