//your JS code here. If required.
const outputDiv = document.getElementById("output");

// Step 1: initial promise resolving with the array after 3 seconds
function manipulateData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([1, 2, 3, 4]);
    }, 3000);
  });
}

manipulateData()
  .then((arr) => {
    // Step 2: filter out odd numbers
    const evens = arr.filter((num) => num % 2 === 0);

    // After 1 second, display the even numbers
    return new Promise((resolve) => {
      setTimeout(() => {
        outputDiv.textContent = evens.join(","); // "2,4"
        resolve(evens);
      }, 1000);
    });
  })
  .then((evens) => {
    // Step 3: multiply even numbers by 2
    const doubled = evens.map((num) => num * 2);

    // After an additional 2 seconds, update the output
    return new Promise((resolve) => {
      setTimeout(() => {
        outputDiv.textContent = doubled.join(","); // "4,8"
        resolve(doubled);
      }, 2000);
    });
  });