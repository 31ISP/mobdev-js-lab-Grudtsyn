const sentence = "  javascript — это просто!  "
console.log(sentence.trim().toUpperCase().slice(0,1) + sentence.trim().slice(1,sentence.trim().length))

const person = "Иванов Иван"
const group = "ИСР-21"
const score = 4.75
console.log(`Студент ${person}, группа ${group}, средний балл: ${score}`)

const date = "2025-03-15"
console.log(`${date.split("-")[2]}.${date.split("-")[1]}.${date.split("-")[0]}`)

const node = "Node.js разработчик"
if(node.split(".")[0] == "Node" && node.split(" ")[1] == "разработчик")
{
    console.log("Соответствует")
}
else
{
    console.log("Не соответствует")
}

const num = "42"
console.log(num.padStart(8, "0"))
