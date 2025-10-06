// q3_multiple_listeners.js
const EventEmitter = require("events");
const emitter = new EventEmitter();

emitter.on("order", () => {
  console.log("Order received");
});

emitter.on("order", () => {
  console.log("Processing order");
});

emitter.emit("order");
