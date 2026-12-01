
function fetchJsonFromFile(filePath = "./data.json", delayMs = 2000) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch(filePath)
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Failed to fetch JSON from ${filePath} (${response.status})`);
          }
          
          return response.json();
        })
        .then((data) => resolve(data))
        .catch((error) => reject(error));
    }, delayMs);
  });
}

console.log("its beginning JSON...");

fetchJsonFromFile("./data.json", 2000)
  .then((jsObject) => {
    console.log("JavaScript Object-ga laga helay data.json:", jsObject);
    console.log("Title:", jsObject.title);
  })
  .catch((error) => {
    console.error("Error:", error);
  });


console.log("Finished fetching waiting for data.json...");