function capitalize(input) {
  const firstHalf = input[0].toUpperCase();
  const secondHalf = input.slice(1);
  const res = firstHalf.concat("", secondHalf);
  return res;
}

function reverseString(input) {
  let temp = "";
  for (let i = input.length - 1; i >= 0; i--) {
    temp += input[i];
  }
  return temp;
}

const calculator = {
  add: (a, b) => {
    return a + b;
  },
  subtract: (a, b) => {
    return a - b;
  },
  divide: (a, b) => {
    return a / b;
  },
  multiply: (a, b) => {
    return a * b;
  },
};

function caesarCipher(input, n) {
  let temp = [];
  for (let i = 0; i < input.length; i++) {
    if (input[i].charCodeAt(0) >= 97 && input[i].charCodeAt(0) <= 122) {
      let number = ((input[i].charCodeAt(0) - 97 + n) % 26) + 97;
      temp.push(String.fromCharCode(number > 122 ? number - 26 : number));
    } else if (input[i].charCodeAt(0) >= 65 && input[i].charCodeAt(0) <= 90) {
      let number = ((input[i].charCodeAt(0) - 65 + n) % 26) + 65;
      temp.push(String.fromCharCode(number > 90 ? number - 26 : number));
    } else {
      temp.push(input[i]);
    }
  }
  return temp.join("");
}

function analyzeArray(array) {
  let min = Number.MAX_VALUE;
  let max = -Infinity;
  let length = array.length;
  let average = 0;

  for (let i = 0; i < length; i++) {
    if (min > array[i]) {
      min = array[i];
    }

    if (max < array[i]) {
      max = array[i];
    }

    average += array[i];
  }

  return { average: average / length, min: min, max: max, length: length };
}

module.exports = {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
};
