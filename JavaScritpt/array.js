function findEvenNumbers(arr) {
    const evenNumbers = [];

    for (let i = 0; i < arr.length; i++) {
        // if (numbers[i] % 2 !== 0) oddNumbers
        if (arr[i] % 2 === 0) {
            evenNumbers.push(arr[i]);
        }
    }

    return evenNumbers;
}

function countOddNumbers(numbers) {

    let count = 0;

    for (let i = 0; i < numbers.length; i++) {

        if (numbers[i] % 2 !== 0) {
            count++;
        }

    }

    return count;
}

function firstNumber(numbers) {
    return numbers[0];
}

function lastNumber(numbers) {
    const totalLength = numbers.length;
    return numbers[totalLength -1];
}

function countNumbers(numbers) {
    for (let i =0; i <= countNumbers.length; i++) {
        return numbers.length;
    }
}

function sumNumbers(numbers) {
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    return sum;
}

console.log(sumNumbers([2,4,6]));

function findMax(numbers) {
    let max = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
    }
    return max;
}

function findMin(numbers) {
    let min = numbers[0];
    
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] < min) {
            min = numbers[i];
        }
    }

    return min;
}

function hasUser(users, user) {
    return users.includes(user);
}

function greet(name){
    return `Hello, ${name}!`;
}

function sun(a, b){
    return a * b;
}

function getUserInfo(user) {
    return user.name;
}

const user = {
    id: 1,
    name: "Livia",
    email: "livia@email.com",
    address: {
        city: "Rio de Janeiro",
        country: "Brazil"
    }
};

function getUserCity(user) {
    return user.address.city;
}

const users = [
    { name: "John", age: 30 },
    { name: "Livia", age: 39 },
    { name: "Alice", age: 2 }
];

function getUserAge(users, name) {
    for (let i = 0; i < users.length; i++) {
        if (users[i].name === name) {
            return users[i].age;
        }
    }
    return null;
}

console.log(findEvenNumbers([1,2,3,4,5,6]));
console.log(firstNumber([5,8,12]));
console.log(lastNumber([10, 20, 30]));
console.log(countNumbers([10,20,30]));

console.log(findMax([2,4,6]));
console.log(findMin([5,2,10,8]));
console.log(hasUser(["John", "Mary", "Livia", "Alice"], "Livia"));
console.log(greet("Livia"));
console.log(sun(10, 20));
console.log(getUserInfo({ name: "Livia", age: 39, country: "Brazil" }));
console.log(getUserCity({ name: "Livia", age: 39, country: "Brazil", address: { city: "Rio de Janeiro", country: "Brazil" } }));
console.log(users.find(user => user.name === "Livia"));
console.log(getUserAge([{ name: "John", age: 30 }, { name: "Livia", age: 39 }, { name: "Alice", age: 2 }], "Livia"));