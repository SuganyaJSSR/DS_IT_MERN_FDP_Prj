async function asyncAwaitSample() {
  var promise = new Promise((asyncAwait) => {
    setInterval(() => {
      asyncAwait("Sample");
    }, .01);
  });
  console.log(await promise);
}
asyncAwaitSample();
