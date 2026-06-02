function logEvent(eventName, payload = {}) {
  const event = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...payload
  };
  console.log(JSON.stringify(event));
}

module.exports = {
  logEvent
};
