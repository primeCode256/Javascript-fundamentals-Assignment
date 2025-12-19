// Challenge 3: Even or Odd Checker

let evenNumberCount = 0;
let oddNumberCount = 0;

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(`${i} is even`);
    evenNumberCount++;
  } else {
    console.log(`${i} is odd`);
    oddNumberCount++;
  }
}

console.log("\nSummary:");
console.log(`Even numbers: ${evenNumberCount}`);
console.log(`Odd numbers: ${oddNumberCount}`);
