//Building a recursive function to reverse a String
function reverseString(str) {
//Base case : If the string is empty or having one character return it.
    if(str.length <= 1) {      
          return str;
        }
//Recursive case : Return the last character of the string and concatenate it with the reverse of the rest of the string.
    return str[str.length - 1] + reverseString(str.slice(0, -1));

    //str[str.length - 1]
//This gets the last character of the string.
//str.slice(0, -1)
//This gets the string except the last character.
//reverseString(str.slice(0, -1))
//This calls the same function again, but with the shortened string.
//This process continues until the base case is reached, at which point the characters are concatenated in reverse order as the recursive calls return.


}
console.log(reverseString("Desktop")); // Output: potkseD
console.log(reverseString("LaunchCode")); // Output: edoCnuaL
console.log(reverseString("Hello, World!")); // Output: !dlroW ,olleH

//Additional test cases
//Testing with empty string and single character string
console.log(reverseString(" ")); // Output: 
//Testing with a string that has special characters and numbers
console.log(reverseString("14/10/89")); // Output: 98/01/41
