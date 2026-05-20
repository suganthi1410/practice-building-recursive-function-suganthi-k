//Building a recersive function to reverse a string
function reverseString(str) {
    //Base case : if the string is empty or having one character return it.
    if(str.length <= 1) {      
          return str;
        }
    //Recursive case : return the last character of the string and concatenate it with the reverse of the rest of the string.
    return str[str.length - 1] + reverseString(str.slice(0, -1));
//str[str.length - 1]
//This gets the last character of the string.
//str.slice(0, -1)
//This gets the string except the last character.
//reverseString(str.slice(0, -1))
//This calls the same function again, but with the shortened string.


}
console.log(reverseString("LaunchCode")); // Output: edoCnuaL
console.log(reverseString("Hello, World!")); // Output: !dlroW ,olleH
console.log(reverseString(" ")); // Output: 
console.log(reverseString("s")); // Output: s
console.log(reverseString("123")); // Output: 321
