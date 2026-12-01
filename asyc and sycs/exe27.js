
function fetchData() {
  return new Promise((resolve, reject) => {
    const success = true;

    setTimeout(() => {
      if (success) {
        resolve(" Data successfully fetched!");
      } else {
        reject("Failed to fetch data.");
      }
    }, 2000);
  });
}


fetchData()
  .then((message) => {
    console.log("Success:", message);
  })
  .catch((error) => {
    console.error("failed:", error);
  });