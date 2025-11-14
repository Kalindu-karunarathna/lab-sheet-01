//Task 01


//create the fruits array and print it on the terminal
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
console.log(fruits); 

//Print the first and last item in the array.
console.log(fruits[0]);
console.log(fruits[fruits.length-1]);

//Add a new fruit at the end of the array.
fruits.push("cherry");

//Remove the second fruit
fruits.splice(1,1);
console.log(fruits);

//Find the length of the array.
console.log(fruits.length);

//print elements using for loop
for(i=0;i<fruits.length;i++){
    console.log(fruits[i]);
}

//print elements using forEach loop
fruits.forEach((fruit) => {
 console.log(fruit);
});



//Task 02


const numbers = [2, 5, 8, 10, 12];

//Use .map() to create a new array that doubles each number.
const doubledNumbers = numbers.map((num)=>num*2);
console.log(doubledNumbers);


//Use .filter() to keep only numbers greater than 6.
const filteredNumbers = numbers.filter(num=>num>6);
console.log(filteredNumbers);

//Use .reduce() to find the sum of all numbers.
const sum = numbers.reduce((total, num) => {
    return total + num;
}, 0);

console.log(sum);


//Check if 8 is in the array (includes() method).
if(numbers.includes(8)){
    console.log("8 is include in the numbers array");
}
else{
    console.log("8 is not include in numbers array");
}


//Find the index of 10.
const index = numbers.indexOf(10);
console.log("index of 10 is "+index);


//Sort the array in ascending order.
const ascendingOrder = numbers.sort((a, b) => a - b);
console.log("ascending order of numbers = "+ascendingOrder);



//Task 03

//Create an object called student
const student = {
 name: "Kavindu",
 age: 21,
 faculty: "Computing",
 subjects: ["Web Development", "Database Systems",
"Programming"]
};


//Print the student’s name and faculty.
console.log("student's name = "+student.name);
console.log("student's faculty = "+student.faculty);


//Add a new property called year with value 2025.
student.year = 2025;


//Change the age to 22.
student.age = 22;


//Print all subjects in a loop.
for(i=0;i<student.subjects.length;i++){
    console.log(student.subjects[i]);
}





//Task 04


const students = [
 {name: "Kavindu", age: 21, faculty: "Computing"},
 {name: "Nimesha", age: 22, faculty: "Engineering"},
 {name: "Dinuka", age: 23, faculty: "Business"}
];


//Print all student names.
for(i=0;i<students.length;i++){
    console.log(students[i].name);
}


//Use .filter() to find students older than 21.
const olderStudents = students.filter(student => student.age > 21);
console.log(olderStudents);


//Use .map() to create an array of all faculty names.
const faculties = students.map(student => student.faculty);
console.log(faculties);





//Task 4.2
const classroom = {
 className: "IT2025",
 teacher: "Mr. Perera",
 students: [
 {name: "Kavindu", age: 21},
 {name: "Nimesha", age: 22},
 {name: "Dinuka", age: 23}
 ]
};


//Print the teacher’s name.
console.log("teacher's name = "+classroom.teacher);


//Add a new student to the array.
classroom.students.push({name:"Kalindu",age:22});
console.log(classroom.students);


//Print all student names in the classroom.
for(i=0;i<classroom.students.length;i++){
    console.log(classroom.students[i].name);
}






//Task 05

const products = [
  {name: "Keyboard", price: 2500, qty: 2},
  {name: "Mouse", price: 1500, qty: 3},
  {name: "Monitor", price: 22000, qty: 1}
];

// Calculate total value
const totalValue = products.reduce((total, product) => {
  return total + product.price * product.qty;
}, 0);

console.log("Total value of all products:", totalValue);