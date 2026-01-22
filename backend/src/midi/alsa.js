import { EventEmitter } from "node:events";
import midi from "midi";

const { Input, Output } = midi;

const findPortIndex = (device, portName) => {
  const count = device.getPortCount();
  if (!portName) {
    return count > 0 ? 0 : -1;
  }

  for (let i = 0; i < count; i += 1) {
    const name = device.getPortName(i);
    if (name.includes(portName)) {
      return i;
    }
  }

  return -1;
};

class AlsaMidiDevice extends EventEmitter {
  constructor({ portName } = {}) {
    super();
    this.input = new Input();
    this.output = new Output();
    this.connected = false;
    this.portName = portName;
    this.openPorts();
  }

  openPorts() {
    const inputIndex = findPortIndex(this.input, this.portName);
    const outputIndex = findPortIndex(this.output, this.portName);

    if (inputIndex < 0 || outputIndex < 0) {
      throw new Error(
        "No MIDI ports found. Set MIDI_PORT_NAME or connect the amp."
      );
    }

    this.input.ignoreTypes(false, false, false);
    this.input.openPort(inputIndex);
    this.output.openPort(outputIndex);

    this.input.on("message", (_delta, message) => {
      if (Array.isArray(message) && message[0] === 0xf0) {
        this.emit("sysex:received", message);
      }
    });

    this.connected = true;
    this.emit("device:connected", {
      input: this.input.getPortName(inputIndex),
      output: this.output.getPortName(outputIndex)
    });
  }

  isConnected() {
    return this.connected;
  }

  disconnect() {
    if (!this.connected) {
      return;
    }

    this.input.closePort();
    this.output.closePort();
    this.connected = false;
    this.emit("device:disconnected");
  }

  sendSysEx(message) {
    if (!Array.isArray(message)) {
      throw new Error("SysEx message must be an array of bytes");
    }
    this.output.sendMessage(message);
    this.emit("sysex:sent", message);
  }
}

export { AlsaMidiDevice };
