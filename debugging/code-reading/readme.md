# Code reading

## Question 1

Take a look at the following code:

```
1    let x = 1;
2    function f1()
3    {
4        let x = 2;
5        console.log(x);
6    }
7    f1();
8    console.log(x);
```

Explain why line 5 and line 8 output different numbers.
Line 1 declares a global variable `x` with the value 1. Line 4 declares a separate local variable `x` with the value 2 inside the function `f1()`. Because of `let`, this local `x` exists only inside `f1()` and is a different variable from the global one.
When `f1()` is called on line 7, line 5 prints 2, because inside the function the name `x` refers to the local variable. The global `x` is not changed. On line 8, the code is outside the function, so `x` refers to the global variable, which is still 1.

## Question 2

Take a look at the following code:

```js
let x = 10;

function f1() {
  console.log(x);
  let y = 20;
}

console.log(f1());
console.log(y);
```

What will be the output of this code. Explain your answer in 50 words or less.
f1() prints the global x, which is 10. It has no return statement, so console.log(f1()) prints undefined. The last line, console.log(y), throws a ReferenceError, because y is declared with let inside f1() and doesn't exist outside it or it is not define globally.
## Question 3

Take a look at the following code:

```js
const x = 9;

function f1(val) {
  val = val + 1;
  return val;
}

f1(x);
console.log(x);

const y = { x: 9 };

function f2(val) {
  val.x = val.x + 1;
  return val;
}

f2(y);
console.log(y);
```

What will be the output of this code. Explain your answer in 50 words or less.
x is a primitive, so f1 receives a copy. Changing val doesn't affect x, which stays 9. y is an object, so f2 receives a reference to the same object. Changing val.x modifies y itself, so y becomes { x: 10 }.