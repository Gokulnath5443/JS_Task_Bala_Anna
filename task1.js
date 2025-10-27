
// <<<<<<<<<<<<<<<<<<<<<<  push task  >>>>>>>>>>>>>>>>>>>>>>>>>

// 🧩 Question 1
// Task:
// Empty array create panni, user name 3 per push() use panni add pannunga.
// Finally array print pannunga.
// ans:

// let arr=[];
// arr.push("gokul","nath","gopi")
// console.log(arr)

// 🧩 Question 2
// Task:
// numbers = [10, 20, 30]
// Array la push() use panni next 2 numbers add pannunga (40, 50).
// Add pannathu kooda total array print pannunga.
// ans:

// let numbers=[10,20,30];
// numbers.push(60,70)
// console.log(numbers)

// 🧩 Question 3
// Task:
// students = ["Ravi", "Meena"]
// push() method use panni "Suresh" and "Divya" add pannunga.
// After that, array length print pannunga.
// ans:

// let students=["ravi","meena"]
// students.push("suresh","divya")
// console.log(students.length)

// 🧩 Question 4
// Task:
// Empty array marks create pannunga.
// Then user inputs (5 subject marks) simulate panni each mark ha push() use panni add pannunga.
// Finally total marks sum and array print pannunga.
// ans:

// let mark=[]

// let mark1=20
// let mark2=30
// let mark3=40
// let mark4=20
// let mark5=20

// mark.push(mark1)
// mark.push(mark2)
// mark.push(mark3)
// mark.push(mark4)
// mark.push(mark5)

// let totalmark=0;

// for (let i=0;i<mark.length;i++
// ){
//     totalmark+=mark[i]
// }

// console.log(mark);
// console.log(totalmark)


// Problem 1: Merge two arrays using push

// let a=[1,2,3,4,5]
// let b=[6,7,8,9,10]
// a.push(...b)
// console.log(a)


// Problem 4: Push even numbers to new array?

// let eve=[]
// let num=[1,2,3,4,5,6,7,8,9,10]
// for(let i=0;i<num.length;i++)
// if(num[i]%2==0){
//    eve.push(num[i])
// }
// console.log(eve)


// let fruit=["apple"]
// fruit.push("banana","orange","grapes")
// veg= fruit.indexOf("banana")
// console.log(fruit)
// console.log(`banana index position is ${veg}`)



// <<<<<<<<<<<<<<<<<<<<<<<< pop  task >>>>>>>>>>>>>>>>>>
// 1.pop() method use பண்ணி last element remove பண்ணி, remove ஆன element-ஐ console-ல print பண்ணுங்க.
// ans:

// let fruit=["apple","banana","orange","grapes"]
// rmfruit=fruit.pop()
// console.log(`remved fruit: ${rmfruit}`)
// console.log(`remaining fruit: ${fruit}`)

// 2.pop() method use பண்ணி 3 times call பண்ணி, final array print பண்ணுங்க.
// ans:

// let num=[1,2,3,4,5]
// num.pop()
// (num.pop()
// num.pop()
// console.log(num)


// 💡 Question 3:
// ஒரு array students = ["Arun", "Bala", "Chitra", "Divya"]
// pop() method use பண்ணி last student name remove பண்ணி "Divya left the class" என்று message print பண்ணுங்க.
// ans:

// let students = ["Arun", "Bala", "Chitra", "Divya"]
// left=students.pop()
// console.log(`${left} is left`)


//4.ஒரு while loop use பண்ணி array empty ஆகும் வரை pop() method use பண்ணி ஒவ்வொரு element-ஐ print பண்ணுங்க.
// ans:

// let arr=[1,2,3,4,5]
// let a = arr.length
// for(let i=0;i < a;i++){
//     left=arr.pop()
//     console.log(`removed : ${left}`)

// }

// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< shift task >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// 1.shift() method use பண்ணி first element remove பண்ணி, remove ஆன fruit name-ஐ print பண்ணுங்க.
// ans:

// let fruit=["apple","banana","orange","grapes"]
// remove=fruit.shift()
// console.log(remove)

// 2.shift() method 2 times call பண்ணி, final array print பண்ணுங்க.
// ans:

// let num=[1,2,3,4,5]
// num.shift()
// num.shift()
// console.log(num)

// 3.ஒரு array இருக்கு ஒவ்வொரு முறை shift() method use பண்ணி task remove பண்ணி
// "<task> completed" என்று print பண்ணுங்க.
// ans:

// let exam=["test1","test2","test3"]
// let original=exam.length
// for(let i=0;i<original;i++){
//     remove=exam.shift()
//     console.log(`${remove} is completed`)
// }
        

// <<<<<<<<<<<<<<<<<<<<<<<<<< unshift task >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// 1.unshift() method use பண்ணி "apple"-ஐ array-யின் தொடக்கத்தில் add பண்ணுங்க.
// ans:

// let num=[1,2,3,4,5,6]
// num.unshift(1)
// console.log(num)

// 2.unshift() மற்றும் shift() method இரண்டையும் சேர்த்து use பண்ணி,
// முதல் நிறம் remove பண்ணி, புதிய நிறம் "red"-ஐ தொடக்கத்தில் சேர்க்கவும்.
// ans:

// let color=["black","red"]
// color.shift()
// color.unshift("green")
// console.log(color)

// 3.ஒரு array இருக்கு unshift() method use பண்ணி "Task1" மற்றும் "Task2"-ஐ தொடக்கத்தில் சேர்க்கவும்,
// பின்னர் full queue print பண்ணுங்க.
// ans:

// let exam=["test3","test4"]
// exam.unshift("test1","test2")
// console.log(exam)

// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< splice() task >>>>>>>>>>>>>>>>>>>>>>>>>>>

// 1.splice() method use பண்ணி "banana" மற்றும் "orange" elements remove பண்ணுங்க.
// ans:

// let fruit=["apple","banana","orange","grapse"]
//  fruit.splice(1,2)
//  console.log(fruit)

// 2.splice() method use பண்ணி "blue"க்கு முன்னாடி "green" சேர்க்கவும்.
// ans:

// let color=["red","blue","yellow"]
// color.splice(1,0,"green")
// console.log(color)

// 3.splice() method use பண்ணி 3rd element (30) ஐ "100"ஆ replace பண்ணுங்க.
// ans:

// let mark=[10,20,30,40,50]
//  mark.splice(2,1,100)
//  console.log(mark)

// 4.splice() method use பண்ணி index 3-இலிருந்து எல்லா elements remove பண்ணுங்க.
// ans:

// let alphabets=["a","b","c","d","e","f","g"]
// alphabets.splice(3)
// console.log(alphabets)

// <<<<<<<<<<<<<<<<<<<<<<<<<<< slice() task >>>>>>>>>>>>>>>>>>>>>>>>

// 1.slice() method use பண்ணி "banana" மற்றும் "orange" மட்டும் எடுத்துக் கொண்டு புதிய array print பண்ணுங்க.
// ans:

// let fruit=["apple","banana","orange","grapes","pineapple"]
// console.log(fruit.slice(1,3))


// 2.slice() method use பண்ணி index 2 முதல் last வரை copy பண்ணி print பண்ணுங்க.
// ans:

// let num=[1,2,3,4,5,6,7,8,9,9,9,9]
// console.log(num.slice(2,num.length))

// 3.slice() method use பண்ணி முழு array-ஐ copy பண்ணி புதிய variable-ல store பண்ணுங்க,
// பின்னர் புதிய array print பண்ணுங்க.
// ans:

// let num=[1,2,3,4,5,6,7,8,9,9,9,9]
// console.log(num.slice(0,num.length))

// 4.slice() method use பண்ணி ["C", "D", "E"] மட்டும் எடுத்துக் கொள்ளும் program எழுதுங்க.
// ans:

// let character=["a","b","c","d","e","f"]
// console.log(character.slice(2,5))

