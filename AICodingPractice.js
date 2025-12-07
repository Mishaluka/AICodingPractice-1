// create an array of the strings and add 10 employee names to it.
const employees = [
  "John Smith",
  "Jane Doe",
  "Mike Johnson",
  "Sarah Williams",
  "Emily Brown",
  "Sophia Davis",
  "David Miller",
  "Olivia Wilson",
  "Michael Moore",
  "William Taylor",
];

//print to the console the first and last employee names.
console.log("First employee:", employees[0]);
console.log("Last employee:", employees[employees.length - 1]);

// print all employee names to the console.
for (let i = 0; i < employees.length; i++) {
  console.log(employees[i]);
}
console.log("-----------------------------------------");
// display all the elemnts of the array in reverse order.
for (let i = employees.length - 1; i >= 0; i--) {
  console.log(employees[i]);
}

console.log("-----------------------------------------");

let numbers = [100, 200, 300, 400, 5, 4, 6, 7, 8, 9, 10];

// write a program that can display maximum and minimum number from the given array. Do not use any build-in sort of functions.
let max = numbers[0];
let min = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > max) {
    max = numbers[i];
  }

  if (numbers[i] < min) {
    min = numbers[i];
  }
}

console.log("Maximum number:", max);
console.log("Minimum number:", min);

console.log("-----------------------------------------");

// wwrite a program that can sort the giving numbers array in ascending order. Do not use any build-in sort of functions.

for (let i = 0; i < numbers.length - 1; i++) {
  for (let j = 0; j < numbers.length - 1 - i; j++) {
    if (numbers[j] > numbers[j + 1]) {
      let temp = numbers[j];
      numbers[j] = numbers[j + 1];
      numbers[j + 1] = temp;
    }
  }
}

console.log("Sorted numbers:", numbers);

console.log("-----------------------------------------");

let nums = [1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5];

// write a program that can remove duplicates from the given array.
let uniqueNums = [];

for (let i = 0; i < nums.length; i++) {
  let isDuplicate = false;

  for (let j = 0; j < uniqueNums.length; j++) {
    if (nums[i] === uniqueNums[j]) {
      isDuplicate = true;
      break;
    }
  }

  if (!isDuplicate) {
    uniqueNums.push(nums[i]);
  }
}

console.log("Unique numbers:", uniqueNums);
