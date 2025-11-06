// A function that returns a Promise which resolves after a delay
function delay(message, time) {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log(message);
      resolve();
    }, time);
  });
}

// Chain multiple Promises
delay("Message 1 after 1 second", 1000)
  .then(() => delay("Message 2 after 2 seconds", 2000))
  .then(() => delay("Message 3 after 3 seconds", 3000))
  .then(() => console.log("All messages displayed in sequence!"));
