const nums = [4, 5, 3, 5, 2, 4, 5, 3]
const numb = nums.reduce((acc, n) => acc + n, 0)
const aver = numb/nums.length
console.log(aver.toFixed(2))

const filtred = nums.filter(n => n > 3)
console.log(filtred.map(n => `Оценка: ${n}`))

const fruits = ["банан", "яблоко", "вишня", "абрикос", "груша"]
console.log(fruits.sort().join(", "))

const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]
console.log(products.filter(n => n.price < 10000))
console.log(products.map(n => n.name))
console.log(products.reduce((acc, n) => acc + n.price, 0))

const arr = [12, 45, 7, 33, 18]
console.log(arr.some(n => n > 40))
console.log(arr.every(n => n > 5))