///1
const user = {
    name: 'Sofiia',
    age: 17,
    hobby: 'paiting',
    premium: true,

}

user.mood = 'happy'
user.hobby = 'skydiving'
user.premium = false
for (const key of Object.keys(user)) {
  console.log(`${key}: ${user[key]}`)
}

///2
const laptop = {
  brand: "Apple",
  model: "MacBook Air",
  year: 2024,
  screenSize: 13.6,
  isAvailable: true,
  processor: "M3",
  colors: ["Space Gray", "Silver", "Midnight"]
};

function countProps(obj) {
    return Object.keys(obj).length
}
console.log(countProps(laptop));

///3
const efficiency = {
    Alex: 3,
    Rob: 5,
    Maria: 10,
    Sean: 4,
    John: 7,
}


function findBestEmployee(employees) {
    let max = 0
    let bestEmployee
    for (const [name, value] of Object.entries(employees)) {
        if (value > max) {
            max=value
            bestEmployee = name
        }
    }
    return bestEmployee
}

console.log(findBestEmployee(efficiency));

///4
const salary = {
    Alex: 1000,
    Rob: 1300,
    Maria: 2000,
    Sean: 1200,
    John: 1700,
}

function countTotalSalary(employees) {
    let total = 0
    for (const value of Object.values(employees)) {
        total+=value
    }
    return total
}

console.log(countTotalSalary(salary));

///5
const movies = [
  { title: "Інтерстеллар", genre: "Sci-Fi", rating: 8.7, year: 2014 },
  { title: "Початок", genre: "Action", rating: 8.8, year: 2010 },
  { title: "Дюна", genre: "Adventure", rating: 8.0, year: 2021 },
  { title: "Паразити", genre: "Thriller", rating: 8.5, year: 2019 }
];

function getAllPropValues(arr, prop) {
    let search = []
    for (const item of arr) {
        search.push(item[prop])
    }
    return search
}

console.log(getAllPropValues(movies, 'title'));

///6
const products = [
    { name: "apple", price: 30, quantity: 12 },
    { name: "kiwi", price: 50, quantity: 8 },
    { name: "mango", price: 40, quantity: 7 },
    { name: "banana", price: 20, quantity: 2 },
];

function calculateTotalPrice(allProdcuts, productName) {
    let total = 0
        for (const item of allProdcuts) {
            if (item.name === productName) {
                total = item.price * item.quantity
            }
    }
     return total
}

console.log(calculateTotalPrice(products, 'apple'));
