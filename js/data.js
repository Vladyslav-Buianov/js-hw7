const arrayNumOne = [1, 2, 3];
arrayNumOne[1] = 10;
const arrayStringOne = ['Pavlo', 'Nikita', 'Sofia'];
arrayStringOne[arrayStringOne.length] = 'Polina';
let sum = 0;
for (const element of arrayNumOne) {
    sum += element;
}
console.log(sum);
const arrayNumTwo = [1, 13, 57, 3, 67];
for (let i = 0; i < arrayNumTwo.length; i+=1) {
    console.log(arrayNumTwo[i]);
}
const arrayStringTwo = ['Vlad', 'Polina', 'Artem', 'Sofia', 'Nikita'];
for (let i = 0; i < arrayStringTwo.length; i+=1) {
    if (arrayStringTwo[i].length >= 5) {
        console.log(arrayStringTwo[i]);
        
    }else{
        continue;
    }
}
const arrayNumThree = [25, 42, 36, 50, 13, 69, 97, 70, 104, 88];
let min = arrayNumThree[0]
for (let i = 0; i < arrayNumThree.length; i += 1){
    if (min < arrayNumThree[i]) {
        min = arrayNumThree[i] 
    }
}
console.log(min)
const arrayNumFour = [2, 7, 24, 39, 11, 56, 18, 73, 81, 10];
for (let i = 0; i < arrayNumFour.length; i+=1) {
    if (arrayNumFour[i] % 2 === 0) {
        console.log(arrayNumFour[i]);
    }else{
        continue;
    }
}
