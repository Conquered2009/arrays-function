let grocery = ["Apples", "Bananas", "Eggs", "Milk"];


//First element of an array
console.log(grocery[0])

//Last element of an array
console.log(grocery[grocery.length - 1])

//Array methods()mutatating methods)
grocery.push("Bread", "Eggs");
grocery.pop()
console.log(grocery)




// modifying arrays (mutatator methods)
//push() - adds to the end of an array
let people = ["Daniel", "John", "Jane"];
people.push("Mary", "Paul")
console.log(people); // ["Daniel", "John", "Jane", "Mary", "Paul"]


//pop() - removes from the end of an array
const removedPerson = people.pop();
console.log(people); // ["Daniel", "John", "Jane", "Mary"]
console.log(removedPerson); // "Paul"

// unshift() - adds to the beginning of an array
// shift() - removes from the beginning of an array

let removedpeople = people.shift();
console.log(people); // ["John", "Jane", "Mary"]
console.log(removedpeople); // "Daniel"

//slice() - creates and returns a shallow copy of a portion of an array into a new array object
const numbs = [1, 2, 3, 4, 5, 6, 7, 8,];
//slice(start, end)
const sliceNumbs = numbs.slice(1, 4);
console.log(sliceNumbs); // [2, 3, 4]
console.log(numbs); // [1, 2, 3, 4, 5, 6, 7, 8, ]
// splice () - add/ remove or replace elements
// splice(start, deleteCount)
const splicedNumbs = numbs.splice(0, 3);
console.log(splicedNumbs); // [1, 2, 3]
console.log(numbs); // [4, 5, 6, 7, 8, ]
//sorts() - sorts elements
//sort() - sorts elements
const intergers = [3, 7, 4, 45, 0, 23, 48, 2, 9]
intergers.sort((a, b) => a - b);
console.log(intergers); // []
////reverse() - reverses elements order
const reversedintergers = intergers.reverse();
console.log(reversedintergers); // []
//fill() - fills qwith static value.

// Accessing and iterating methods
// concart() - merge arrays

const webStudents = ["Conquered", "Ifeanyi", "Amadi", "Emma", "Joshua", "Precious"];
const designStudents = ["NK", "Bob", "Joy", "Khloe", "Kunle", "Daniel", "Praise"];
const allStudents = webStudents.concat(designStudents);
console.log(allStudents);
//slice() - creates a shallow copy

//indexO() anf lastIndexOf() - finds element index
//includes() - check for value presence - check wheteher an array contains a specified element, returning true or false
console.log(allStudents.includes("Silas")); //false
console.log(allStudents.includes("Khloe")); // false
console.log(allStudents.includes("Emma")); // true
//find() - returns the value of the first element in the array that satisfies the prvided tesing function.
//find(callback functions)
const found1 = allStudents.find((student) => student.startsWith("K"));
console.log(found1); //Kunle

const found2 = intergers.find((element) => element > 40);
console.log(found2); //48

//forEach() - executes a function for each element and does not return a new array
const numbers = [1, 3, 5, 7, 9];
numbers.forEach((num) => {
    console.log(num * 3)
}
)
//3, 9, 15, 21, 27

//map() - creates a new array with function results
const evenNumbers = [2, 4, 6, 8, 10];
const multipyBy2 = numbers.map((num) => num * 2);
console.log(multipyBy2); // [4, 8, 12, 16, 20]  
console.log(evenNumbers);// [2, 4, 6, 8., 10]
//filter() - creates a new array with elements that pass a test
const filterEvenNumbers = reversedintergers.filter((elem) => elem % 2 === 0);
console.log(filterEvenNumbers); // 

const filterStudents = allStudents.filter((elem) => elem.startsWith("K"));
console.log(filterStudents); // ["Khloe", "Kunle"]

console.log
const longstudentsNames = allStudents.find((student) => student.length > 3);
console.log(longstudentsNames); // "Conquered"

const filterBySearch = allStudents.filter((word) => word.toLocaleLowerCase().includes("am"));
console.log(filterBySearch); // ["Amadi"]



// console.log(grocery)

// grocery.push("Bread")
// console.log(grocery)

// grocery.pop()
// console.log(grocery)