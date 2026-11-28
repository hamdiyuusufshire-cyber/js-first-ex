const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const combined = [...arr1, ...arr2];

console.log(combined); 


function multiply(...numbers) {
  return numbers.reduce((product, num) => product * num, 1);
}

console.log(multiply(2, 3, 4)); 
console.log(multiply(5, 10));   
console.log(multiply());        