console.log("Hello ");


// const myNumber = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// const result = myNumber.filter((num) => num > 4);

// console.log(result);


//  code change but result same jana

// const myNumber = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// const result = myNumber.filter((num) => {
//     return num > 4
// });

// console.log(result);

//  code change but result same jana

// const myNumber = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// const finalresult = [];

// myNumber.forEach( (num) => {
//     if(num > 4){
//      finalresult.push(num)

//     }
// });
// console.log(finalresult);

// ;;;;;;;

const book = [
    { title: "Book One", genre: "Fiction", publish: 1999, editor: 2004 },
    { title: "Book Two", genre: "Non-Fiction", publish: 1989, editor: 2009},
    { title: "Book Three", genre: "Fiction", publish: 1955, editor: 2012 },
];

const result = book.filter( (bk) => bk.genre === "Fiction");

console.log(result);
