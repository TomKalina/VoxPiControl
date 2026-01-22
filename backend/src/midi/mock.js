import { EventEmitter } from "node:events";

class MockMidiDevice extends EventEmitter {
  constructor() {
    super();
    this.connected = true;
  }

  isConnected() {
    return this.connected;
  }

  connect() {
    if (!this.connected) {
      this.connected = true;
      this.emit("device:connected");
    }
  }

  disconnect() {
    if (this.connected) {
      this.connected = false;
      this.emit("device:disconnected");
    }
  }

  sendSysEx(message) {
    this.emit("sysex:sent", message);
  }
}

export { MockMidiDevice };
