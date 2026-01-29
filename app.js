//Q1
let nicname,age;
nicname = "はーちゃん";
age = 30;
console.log("私のニックネームは、" + nicname + "です。年齢は" + age + "です。");

//Q2
let languages = ["JavaScript","PHP","Ruby","Python","Go"];
console.log(`私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`);

//Q3
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(user.age);

//Q4
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];
console.log (playerList[1].favorites[1]);

//Q5
let ageAverage = (playerList[0].age + playerList[1].age + playerList[2].age) / 3
console.log(ageAverage);

//Q6
function sayHello (){
  console.log ("Hello");
}
sayHello();
let sayWorld = function() {
  console.log ("World");
}
sayWorld();

//Q7
user.birthday = "2000-09-27";
user.sayHello = sayHello();

//Q8
let calc = {};

calc.add = function(x, y) {
  console.log(x + y);
}
calc.add(3,4);

calc.subtract = function (x,y) {
  console.log(x-y);
}
calc.subtract(15,5);

calc.multiply = function(x,y) {
  console.log(x * y);
}
calc.multiply(7,7);

calc.divide = function(x,y) {
  console.log(x / y);
}
calc.divide(30,6);

//Q9
function remainder (x,y) {
  return x % y;
}
const result = remainder(5,3);
console.log("5を3で割った余りは" + result + "です。");

//Q10
/* x は関数 foo のブロック内で宣言されたローカル変数であり、スコープが関数内部に限定されている。
そのため、関数外から x を参照しようとしても参照できない。 */
