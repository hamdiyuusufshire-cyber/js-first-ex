// 1. Original function returning a Promise
function fetchData() {
  return new Promise((resolve, reject) => {
    const success = true;

    setTimeout(() => {
      if (success) {
        resolve("Data successfully fetched after 2 seconds!");
      } else {
        reject("An error occurred while fetching data.");
      }
    }, 2000);
  });
}

async function getData() {
  try {
   
    const message = await fetchData();
    console.log("Success:", message);
  } catch (error) {
    
    console.error("Error:", error);
  }
}
getData();