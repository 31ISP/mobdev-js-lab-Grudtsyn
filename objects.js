const book =
[
    { title: "Мастер и Маргарита", author:"Булгаков М.А.", year: 1967, pages: 480, available: true}
]
function info(a)
{
    console.log(`"${a[0].title}", ${a[0].author}, ${a[0].year} г., ${a[0].pages} стр.`)
}
info(book)

const {title: t, author: a, rating = 0} = book[0]
console.log(t, a, rating)

const students = [
  { name: "Анна", grade: 4.8, passed: true },
  { name: "Борис", grade: 2.9, passed: false },
  { name: "Вера", grade: 3.5, passed: true },
  { name: "Григорий", grade: 4.1, passed: true },
  { name: "Дарья", grade: 2.5, passed: false },
]
console.log(students.filter(n => n.passed == true).map(n => `${n.name}`))
console.log(students.find(n => n.grade > 4.5))
console.log((students.reduce((acc, n) => n.grade + acc, 0)/students.length).toFixed(2))

const u1 = { name: "Иван", age: 20, city: "Казань" }
const u2 = { name: "Иван Петров", email: "ivan@mail.ru", city: "Москва" }
function mergeUsers(user1, user2)
{
    const finalu ={...user1, ...user2}
    console.log(finalu)
}
mergeUsers(u1, u2)

function countByField(arr, field) {
    const counts = { true: 0, false: 0 };
    for (let i = 0; i < arr.length; i++) {
        if (arr[i][field]) {
            counts.true++;
        } else {
            counts.false++;
        }
    }
    console.log(counts);
}
countByField(students, 'passed')