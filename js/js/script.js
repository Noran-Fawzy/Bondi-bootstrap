// 1- document.write("Hello, World!"); -> write in web page
// 2- document.querySelector("h1").style.color = "red"; -> change color of h1
// 3- document.querySelector("h1").style.backgroundColor = "blue"; -> change background color of h1
// 4- document.querySelector("h1").style.fontSize = "50px";
// 5- window.alert("Hello, World!"); -> alert message رسالة ف الصفحة من فوق
// 6- document ->  web page
// 7- console.log("Hello, World!"); -> print in console
// 8- console.error("Error message"); // print error in console
// 9- console.warn("Warning message"); // print warning in console
// 10- console.info("Info message"); // print info in console
// 11- console.table([{name: "John", age: 30}, {name: "Jane", age: 25}]); // print table in console
// 12- console.log("Hello, World!", "color: red; font-size: 20px;"); // print with style in console
// 13- console.log("Hello %cJS World!", "color: red; font-size: 20px;"); // print with style in console
// 14- API -> Application Programming Interface
// 15- ES6 -> ECMAScript 6, a version of JavaScript
//          print(f"Hello {my_name}"); // print in console
//          console.log("Hello" + my_name); // print in console using template literals
// 16- Data types in JavaScript:
//     - String: "    "
//       console.log("NouR");
//     - Number: 42, 10.55
//       console.log(42);
//     - Boolean: true or false
//       console.log(true);
//     - Object: {name: "value", age: value}
//       console.log({name: "John", age: 30});
//     - Array: [1, 2, 3, 4, 5]
//       console.log([1, 2, 3, 4, 5]);
//     - Null: null
//       console.log(null);
//     - Undefined: undefined
//       console.log(undefined);
//     - BigInt: 123456789012345678901234567890123456
//       console.log(123456789012345678901234567890123456n);
// 17- Variables in JavaScript:
//     - var: function-scoped or globally-scoped (redeclared and hoisted)
//       var myVar = "Hello"; -> Declared with var
//       console.log(myVar);
//     - let: block-scoped (no redeclaring, not hoisted)
//       let myLet = "Hello";
//     - const: block-scoped, cannot be reassigned (redeclaration not allowed, not hoisted)
//       const myConst = "Hello";
// 18- hello.innerHTML = "Hello, World!"; // change inner HTML of an element
// 19- Identifiers in JavaScript:
//     - Must start with a letter, underscore (_), or dollar sign ($)
//     - Can contain letters, digits, underscores, and dollar signs
//     - Cannot be a reserved keyword (e.g., var, let, const, function, if, else, etc.)
//     - Case-sensitive (e.g., myVar and myvar are different)
// 20- Arthematic operators in JavaScript:
//     - Addition: +
//       console.log(5 + 3); // 8
//     - Subtraction: -
//       console.log(5 - 3); // 2
//       console.log(5 - nour); // NaN (Not a Number)
//     - Multiplication: *
//       console.log(5 * 3); // 15
//     - Division: /
//       console.log(5 / 3); // 1.6666666666666667
//     - Modulus: %  (Remainder)
//       console.log(5 % 3);  // 1
//       console.log(10 % 2); // 0
//     - Exponentiation: ** (Power)
//       console.log(5 ** 3); // 125
//     - Increment: ++
//       let x = 5;
//       x++; // x is now 6
//     - Decrement: --
//       let y = 5;
//       y--; // y is now 4
//      - Unary Negation: - (negates a number) (returns a number with the opposite sign)
//       console.log(-5); // -5
//     - Unary Plus: +
//       console.log(+5); // 5
// 21- Type Coercion in JavaScript:
//     - Implicit Coercion: JavaScript automatically converts types when needed
//       console.log("5" + 3); // "53" (string concatenation)
//       console.log("5" - 3); // 2 (string to number conversion
//       console.log("5" * 3); // 15 (string to number conversion)
//       console.log("5" / 3); // 1.6666666666666667 (string to number conversion)
//       console.log("5" == 5); // true (string to number conversion for
//       console.log("5" === 5); // false (strict equality, no type conversion)
//     - Explicit Coercion: Using functions to convert types
//       console.log(Number("5")); // 5 (string to number conversion)
//       console.log(String(5)); // "5" (number to string conversion)
//       console.log(Boolean(0)); // false (0 is falsy)
//       console.log(Boolean("Hello")); // true (non-empty string is truthy)
//       console.log(Boolean(null)); // false (null is falsy)
//       console.log(Boolean(undefined)); // false (undefined is falsy)
//       console.log(Boolean([])); // true (empty array is truthy)
//       console.log(Boolean({})); // true (empty object is truthy)
//       console.log(Boolean(NaN)); // false (NaN is falsy)
//       console.log(Boolean("")); // false (empty string is falsy)
//       console.log(Boolean(1)); // true (1 is truthy)
//       console.log(Boolean(0)); // false (0 is falsy)
//       console.log(Boolean(-1)); // true (-1 is truthy)
//       console.log(Boolean(5)); // true (5 is truthy)
// 22-  Assignment Operators in JavaScript:
//     - Assignment: =
//       let x = 5; // Assigns 5 to x
//     - Addition Assignment: +=
//       let y = 10;
//       y += 5; // y is now 15 (y = y + 5)
//     - Subtraction Assignment: -=
//       let z = 20;
//       z -= 5; // z is now 15 (z = z - 5)
//     - Multiplication Assignment: *=
//       let a = 3;
//       a *= 2; // a is now 6 (a = a * 2)
//     - Division Assignment: /=
//       let b = 10;
//       b /= 2; // b is now 5 (b = b / 2)
//     - Modulus Assignment: %=
//       let c = 10;
//       c %= 3; // c is now 1 (c = c % 3)
//     - Exponentiation Assignment: **=
//       let d = 2;
//       d **= 3; // d is now 8 (d = d **)
// 23- Number in JavaScript:
//     - Number: Represents numeric values
//       let num = 42; // Integer
//       let floatNum = 3.14; // Floating-point number
//       console.log(num); // 42
//       console.log(floatNum); // 3.14
//     - BigInt: Represents large integers
//       let bigIntNum = 123456789012345678901234567890123456n; // BigInt
//       console.log(bigIntNum); // 123456789012345678901234567890123456n
//     - NaN: Represents "Not a Number"
//       let notANumber = NaN; // Not a Number
//       console.log(notANumber); // NaN
//     -console.log(1_000_000); // 1000000 (underscore for readability)
//     -console.log(1e6); // 1000000 (scientific notation)
// 24- Number Methods in JavaScript:
//       - toString(): Converts a number to a string
//         let num = 42;
//         console.log(num.toString()); // "42"
//       - toFixed(): Formats a number with a fixed number of decimal places
//         let floatNum = 3.14159;
//         console.log(floatNum.toFixed(2)); // "3.14"
//       - parseInt(): Converts a string to an integer
//         console.log(parseInt("42")); // 42
//         console.log(parseInt("3.14")); // 3 (stops at the
//         console.log(parseInt("abc")); // NaN (not a number)
//       - parseFloat(): Converts a string to a floating-point number
//         console.log(parseFloat("3.14")); // 3.14
//         console.log(parseFloat("42")); // 42
//         console.log(parseFloat("abc")); // NaN (not a number)
//       - isNaN(): Checks if a value is NaN
//         console.log(isNaN(NaN)); // true
//         console.log(isNaN(42)); // false
//         console.log(isNaN("Hello")); // true (not a number)
//       - isInteger(): Checks if a value is an integer
//         console.log(Number.isInteger(42)); // true
//         console.log(Number.isInteger(3.14)); // false
// 25- Math object in JavaScript:
//     - Math.PI: Represents the value of π (pi)
//       console.log(Math.PI); // 3.141592653589793
//     - Math.abs(): Returns the absolute value of a number
//       console.log(Math.abs(-5)); // 5
//     - Math.ceil(): Rounds a number up to the nearest integer
//       console.log(Math.ceil(3.14)); // 4
//     - Math.floor(): Rounds a number down to the nearest integer
//       console.log(Math.floor(3.14)); // 3
//     - Math.round(): Rounds a number to the nearest integer
//       console.log(Math.round(3.14)); // 3
//     - Math.max(): Returns the largest of zero or more numbers
//       console.log(Math.max(1, 2, 3)); // 3
//     - Math.min(): Returns the smallest of zero or more numbers
//       console.log(Math.min(1, 2, 3)); // 1
//     - Math.random(): Returns a random number between 0 (inclusive) and 1 (exclusive)
//       console.log(Math.random()); // e.g., 0.123456789
//     - Math.pow(): Raises a number to the power of another number
//       console.log(Math.pow(2, 3)); // 8 (2 raised to)
//       console.log(Math.pow(5, 2)); // 25 (5 squared)
//     - Math.sqrt(): Returns the square root of a number
//       console.log(Math.sqrt(16)); // 4 (square root of 16)
//       console.log(Math.sqrt(25)); // 5 (square root of 25)
//      - Math.random(): Returns a random number between 0 (inclusive) and 1 (exclusive)
//       console.log(Math.random()); // e.g., 0.123456789
//     - Math.trunc(): Returns the integer part of a number (removes decimal part)
//       console.log(Math.trunc(3.14)); // 3 (cuts off decimal part)
//       console.log(Math.trunc(-3.14)); // -3 (truncates towards zero)
// 26- String Method in JavaScript:
//     - length: Returns the length of a string
//       let str = "Hello, World!";
//       console.log(str.length); // 13
//     - toUpperCase(): Converts a string to uppercase
//       console.log("hello".toUpperCase()); // "HELLO"
//     - toLowerCase(): Converts a string to lowercase
//       console.log("HELLO".toLowerCase()); // "hello"
//     - charAt(): Returns the character at a specified index
//       console.log("Hello".charAt(0)); // "H"
//     - substring(): Returns a substring between two specified indices
//       console.log("Hello, World!".substring(0, 5)); // "Hello
//     - substr(): Returns a substring starting at a specified index and extending for a specified number of characters
//       console.log("Hello, World!".substr(0, 5)); // "Hello"
//     - slice(): Returns a portion of a string between two specified indices
//       console.log("Hello, World!".slice(0, 5)); // "Hello
//     - split(): Splits a string into an array of substrings based on a specified delimiter
//       console.log("Hello, World!".split(", ")); // ["Hello", "World!"]
//     - trim(): Removes whitespace from both ends of a string
//       console.log("   Hello, World!   ".trim()); // "Hello, World!"
//     - indexOf(): Returns the index of the first occurrence of a specified substring
//       console.log("Hello, World!".indexOf("World")); // 7
//     - lastIndexOf(): Returns the index of the last occurrence of a specified substring
//       console.log("Hello, World! Hello!".lastIndexOf("Hello")); //13
//     - repeat(): Returns a new string with a specified number of repetitions
//       console.log("Hello".repeat(3)); // "HelloHelloHello"
// 27- Comparison Operators in JavaScript:
//     - Equal: == (checks for value equality, type coercion allowed)
//       console.log(5 == "5"); // true (type coercion)
//     - Strict Equal: === (checks for value and type equality, no coercion)
//       console.log(5 === "5"); // false (different types)
//     - Not Equal: != (checks for value inequality, type coercion allowed)
//       console.log(5 != "5"); // false (type coercion)
//     - Strict Not Equal: !== (checks for value and type inequality, no coercion)
//       console.log(5 !== "5"); // true (different types)
//     - Greater Than: >
//       console.log(5 > 3); // true
//     - Less Than: <
//       console.log(5 < 3); // false
//     - Greater Than or Equal: >=
//       console.log(5 >= 5); // true
//     - Less Than or Equal: <=
//       console.log(5 <= 3); // false
// 28- Logical Operators in JavaScript:
//     - Logical AND: && (returns true if both operands are true)
//       console.log(true && true); // true
//       console.log(true && false); // false
//       console.log(false && false); // false
//     - Logical OR: || (returns true if at least one operand is true)
//       console.log(true || false); // true
//       console.log(false || false); // false
//     - Logical NOT: ! (negates the truthiness of an operand)
//       console.log(!true); // false
//       console.log(!false); // true
// 29- Conditions in JavaScript:
//     1- if statement: Executes a block of code if a condition is true
//if (true) {
//   console.log("This is true");}
//     2- if-else statement: Executes one block of code if a condition is true, and another block if it is false
//if (false) {
//    console.log("This is true");}
//else {
//console.log("This is false");}
//     3- else if statement: Allows multiple conditions to be checked in sequence
//if (false) {
//  console.log("This is true");}
//else if (true) {
//  console.log("This is also true");}
//else {
//  console.log("This is false");}
//     4- Nested if statement: An if statement inside another if statement
//if (true) {
//    console.log("Outer if is true");
//    if (false) {
//        console.log("Inner if is false");
//    } else {
//        console.log("Inner if is true");
//    }
//} else {
//    console.log("Outer if is false");}
//      5- Conditional Ternary Operator: A shorthand way to write an if-else statement
//let condition = true;
//let result = condition ? "Condition is true" : "Condition is false";
//console.log(result); // "Condition is true"
//      6- Switch statement: A control structure that allows multiple cases to be checked
//let day = 3;
//switch (day) {
//    case 1:
//        console.log("Monday");
//        break;
//    case 2:
//        console.log("Tuesday");
//        break;
//    case 3:
//        console.log("Wednesday");
//        break;
//    case 4:
//        console.log("Thursday");
//        break;
//    case 5:
//        console.log("Friday");
//        break;
//    case 6:
//        console.log("Saturday");
//        break;
//    case 7:
//        console.log("Sunday");
//        break;
//    default:
//        console.log("Invalid day");}
// 30- Arrays in JavaScript:
//     - An array is a collection of elements, which can be of any data type
//       let myArray = [1, 2, 3, "Hello", true];
//     - Accessing elements: Use the index (0-based) to access elements
//       console.log(myArray[0]); // 1
//       console.log(myArray[3]); // "Hello"
//     - Modifying elements: You can change the value of an element at a specific index
// 31- Using Length With Array:
//    بواحد   index  ال بيسبق length ال
// 32- Add And Remove From Array:
//     Add at first -> unshift
//     Add at end -> push
//     Remove at first -> shift
//     Remove at end -> pop
// 33- Searching Array:
//    indexof(  )
// 34- Sorting Array:
//     Sort -> ترتيب
//     reverse-> ترتيب بالاخر
// 35- Loops:
//    1- For:
//    for(let i = 0; i < 10; i++){
//console.log(i);
//}
//    2- Nested loop
//    3- While-loop:
//   while(index < 10){
//   console.log(index);  طول ما الشرط صح بيحصل تنفيذ للكود ولو في خطأ بيحصل بريك واللوب تقف
//}    
//   4-Do while-loop:  الشرط اتحقق او متحققش بتنفذ اول شرط عندي في اللوب
//  
//
//
//
//
//
//
//
//
//
//
//
//
//












;


