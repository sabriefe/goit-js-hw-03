'use strict';

function slugify(){
    const array = arguments[0].toLowerCase().split(" ");
    return array.join("-");
}

console.log(slugify("Arrays for begginers"));
console.log(slugify("English for developer"));
console.log(slugify("Ten secrets of JavaScript"));
console.log(slugify("How to become a JUNIOR developer in TWO WEEKS"));
