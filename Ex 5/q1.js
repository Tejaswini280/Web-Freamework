// q1_basic_event.js
const EventEmitter = require("events");
const emitter = new EventEmitter();

// Register listener
emitter.on("greet", () => {
  console.log("Hello, welcome to Node.js Events!");
});

// Emit the event
emitter.emit("greet");
