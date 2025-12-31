var promise = new Promise((resolve, reject) => {
  var success = true;
  var year = 10;
  if (success && year === 10) {
    resolve("LIC was Beneficial");
  } else {
    reject("LIC was not Beneficial");
  }
});
promise
  .then((res) => {
    console.log(res);
  })
  .catch((rejResponse) => {
    console.log(rejResponse);
  });
