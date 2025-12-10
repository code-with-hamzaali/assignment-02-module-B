let a = 5;


let exp1 = ((4 + 5) && "abc" || false + "test") * (a-- || --a) || (false && (++a + 1)) * "end";
console.log("exp1 =", exp1);

// 4 + 5 = 9
// 9 && "abc"  "abc"   
// false + "test" → "falsetest"  
// "abc" || "falsetest" → "abc"  
// (a--) → returns 5 
// 5 || --a → 5   
// "abc" * 5 → NaN   
// (false && (...)) → false
// false * "end" → 0

// Final: NaN || 0 → 0   




let exp2 = 10 * ("foo" && 5 + (++a) || "bar") && (false + "test") || 0 && true;
console.log("exp2 =", exp2);

// "foo" && ... → check second
// ++a → 5 → now a = 5
// 5 + 5 = 10

// 10 || "bar" → 10

// 10 * 10 = 100

// false + "test" = "falsetest"   // string

// 100 && "falsetest" → "falsetest"

// "falsetest" || 0 → "falsetest" final answer



let exp3 = 3 + (a-- || "start") * 4 && (--a + "value") * (1 + 2) + "result";
console.log("exp3 =", exp3);

// a-- = 5 (a becomes 4)
// 5 || "start" → 5

// 5 * 4 = 20

// Left: 3 + 20 = 23

// 23 && (...)

// --a → 3 (a becomes 3)
// 3 + "value" = "3value"

// (1 + 2) = 3

// "3value" * 3 = NaN

// NaN + "result" = "NaNresult"

// 23 && "NaNresult" = "NaNresult" final answer


let exp4 = "hello" * (++a + true) || (2 + 3 * "abc") * (0 + 1) + "xyz" && 0;
console.log("exp4 =", exp4);

// ++a → 4

// 4 + true = 5
// "hello" * 5 = NaN

// OR goes to next part

// 3 * "abc" = NaN
// 2 + NaN = NaN

// NaN * 1 = NaN
// NaN + "xyz" = "NaNxyz"

// "NaNxyz" && 0 → 0 final answer

let exp5 = (true || (0 + 1) * "test" && 4) || (false && 3 + "value") * a-- + 2;
console.log("exp5 =", exp5);

// true || ... → true (short-circuit)

// Final: true


let exp6 = ++a + "abc" && (4 * 2) + 3 || (0 + 1) && (3 * "hello") || a--;
console.log("exp6 =", exp6);

// ++a → 5
// 5 + "abc" = "5abc" (truthy)

// → Go to && part:
// 4 * 2 = 8
// 8 + 3 = 11

// So left = 11

// 11 || next → 11 (truthy) final answer


let exp7 = ("foo" + 5) * (++a + true) || 2 * 3 + (true + 2) || "result";
console.log("exp7 =", exp7);

// "foo5" * ...

// ++a → 6
// 6 + true = 7

// "foo5" * 7 = NaN

// OR part:
// 2 * 3 = 6
// true + 2 = 3

// 6 + 3 = 9

// 9 || "result" → 9 final answer
 

let exp8 = (0 + 1) && (true + 0) || (false + "test") * 4 && 3 + 2 || "value";
console.log("exp8 =", exp8);

// 0+1 = 1 (truthy)
// true + 0 = 1

// 1 && 1 = 1

// 1 || ... → 1 (short-circuit) final answer


let exp9 = 3 * "abc" + (true + 1) || (++a + "test") && (3 + "result") || null;
console.log("exp9 =", exp9);

// 3*"abc" = NaN
// true+1 = 2

// NaN + 2 = NaN

// NaN || (...) → go next

// ++a → 7
// 7 + "test" = "7test"

// "7test" && (3 + "result") → "3result"

// "3result" || null → "3result" final answer


let exp10 = (++a + false) && "start" || 0 + 1 && "value" || 5 * "end" && a++;
console.log("exp10 =", exp10);

// ++a → 8
// 8 + false = 8

// 8 && "start" = "start"

// "start" || ... → "start" final answer


let exp11 = (false && "hello") + (a++ || 3 + "test") * 4 || 5 * "abc" && 0;
console.log("exp11 =", exp11);

// false && "hello" = false

// a++ → returns 8 (a becomes 9)
// 8 || (3 + "test") → 8

// 8 * 4 = 32

// false + 32 → "false32"

// "false32" || (anything) → "false32" final answer


let exp12 = "hello" * (true + 0) + 2 || (false + 1) * 3 && "result" || 4 + "test";
console.log("exp12 =", exp12);

// true + 0 = 1
// "hello" * 1 = NaN

// NaN + 2 = NaN

// NaN || next part

// false + 1 = 1
// 1 * 3 = 3

// 3 && "result" = "result"
 
// "result" || (anything) = "result" final answer


let exp13 = 5 * (a++ || false) + 2 && (false + "test") || 3 * "end" && 4;
console.log("exp13 =", exp13);

// a++ → returns 9 (a becomes 10)
// 9 || false = 9

// 5 * 9 = 45

// 45 + 2 = 47

// 47 && (false + "test")
// false + "test" = "falsetest"

// → 47 && "falsetest" = "falsetest"

// "falsetest" || ... → "falsetest" final answer


let exp14 = (false + "abc") * 2 || (--a + 1) * "start" + 3 && 4 || "end";
console.log("exp14 =", exp14);

// false + "abc" = "falseabc"
// "falseabc" * 2 = NaN

// Go to OR

// --a → 9 (a becomes 9)
// 9 + 1 = 10
// 10 * "start" = NaN

// NaN + 3 = NaN

// NaN && 4 = NaN

// Now:
// NaN || "end" → "end" final answer


let exp15 = (0 + "foo") * 3 + (true && "result") || "start" + (++a + 1) * 4;
console.log("exp15 =", exp15);

// 0 + "foo" = "0foo"
// "0foo" * 3 = NaN

// true && "result" → "result"

// NaN + "result" → "NaNresult"

// "NaNresult" || next → "NaNresult" final answer


let exp16 = 2 * "end" || (false && true) || "start" + (--a + 2) * 5 && null;
console.log("exp16 =", exp16);

// 2 * "end" = NaN → falsy

// false && true → false → falsy

// --a → 8 (a becomes 8)
// 8 + 2 = 10
// 10 * 5 = 50

// "start" + 50 → "start50"

// "start50" && null → null

// So final: null final answer

let exp17 = 3 + 2 * ("test" + a--) && (false + 3) * 5 || 0 + "value" && 4;
console.log("exp17 =", exp17);

// "test" + a-- → "test8" (a becomes 7)

// 2 * "test8" = NaN
// 3 + NaN = NaN

// NaN && (...) → NaN

// OR:

// false + 3 = 3
// 3 * 5 = 15

// NaN && 15 → NaN

// Next OR:

// 0 + "value" = "0value"

// "0value" && 4 = 4

// Final: 4


let exp18 = "start" && (false || 2 * "end") || (++a + 1) * 3 + "result" && 0;
console.log("exp18 =", exp18);

// "start" is truthy → evaluate second part

// 2 * "end" = NaN

// false || NaN = NaN

// "start" && NaN = NaN

// Now OR:

// ++a → 8 (a becomes 8)
// 8 + 1 = 9
// 9 * 3 = 27
// 27 + "result" = "27result"

// "27result" && 0 = 0 


let exp19 = ((5 + 1) && "foo") || (++a + 2) * (false + 3) + "test" && 7;
console.log("exp19 =", exp19);

// 5 + 1 = 6
// 6 && "foo" → "foo"

// "foo" || (...) = "foo" answer


let exp20 = 2 * 3 + "hello" && (false + ++a) * "result" || "end" + 5 || 0;
console.log("exp20 =", exp20);

// 2 * 3 = 6
// 6 + "hello" = "6hello" (truthy)

// false + ++a:
// ++a → 9 (a becomes 9)
// false + 9 = 9

// 9 * "result" = NaN

// "6hello" && NaN = NaN

// OR:

// "end" + 5 = "end5"

// "end5" || 0 = "end5" final answer

let exp21 = 5 * (true + ++a) && ("test" + false) || 7 * (true + 2) + "value";
console.log("exp21 =", exp21);

// ++a → 10 (a = 10)
// true + 10 = 11
// 5 * 11 = 55 (truthy)

// 55 && ("test" + false)
// "test" + false = "testfalse"

// "testfalse" || ... = "testfalse" final answer

let exp22 ="foo" + 4 && (++a + 1) * "start" || 5 + 6 * (false + true) && "test";
console.log("exp22 =", exp22);

// "foo" + 4 = "foo4" (truthy)

// ++a → 11 (a = 11)
// 11 + 1 = 12
// 12 * "start" = NaN

// "foo4" && NaN = NaN

// Next:

// false + true = 1
// 6 * 1 = 6
// 5 + 6 = 11

// 11 && "test" → "test" final answer


let exp23 = (false && 2) || (a++ + 1) * "end" && "start" || 4 * 5 && "result";
console.log("exp23 =", exp23);

// false && 2 = false

// a++ → returns 11 (a becomes 12)
// 11 + 1 = 12
// 12 * "end" = NaN

// NaN && "start" = NaN

// Next:

// 4 * 5 = 20 
// 20 && "result" = "result" final answer


let exp24 = 3 + 2 * "test" || (false + a--) * "hello" && "world" + 1 || 2;
console.log("exp24 =", exp24);

// 2 * "test" = NaN
// 3 + NaN = NaN → falsy

// false + a--:
// a-- returns 12 (a becomes 11)
// false + 12 = 12

// 12 * "hello" = NaN
// NaN && ("world" + 1) = NaN

// Last:
// 2  final answer 

let exp25 = (3 + 4) * (false || a--) && 5 || "start" + 1 + "test" && 0;
console.log("exp25 =", exp25);

// 3 + 4 = 7

// false || a-- → a-- returns 11 (a becomes 10)
// → 11

// 7 * 11 = 77
// 77 && 5 = 5

// 5 || ... = 5 final answer


let exp26 ="hello" && 3 * 2 + (a++ + 1) || (false + true) * "result" + "end";
console.log("exp26 =", exp26);


// "hello" truthy → evaluate right of &&

// 3 * 2 = 6

// a++ returns 10 (a becomes 11)
// 10 + 1 = 11

// 6 + 11 = 17 (truthy)

// So: "hello" && 17 = 17

// 17 || ... = 17 final answer

let exp27 = 3 * "test" + (true + 2) && (false || "value") || "start" + a++;
console.log("exp27 =", exp27);

// 3 * "test" = NaN
// true + 2 = 3

// NaN + 3 = NaN
// NaN && ... = NaN

// Next:

// false || "value" = "value"
// NaN || "value" = "value" 


let exp28 = (false + 1) * "hello" || 3 + (a-- && 5) * "result" || "world";
console.log("exp28 =", exp28);

// false + 1 = 1
// 1 * "hello" = NaN → falsy

// a-- returns 11 (a becomes 10)
// 11 && 5 = 5

// 5 * "result" = NaN
// 3 + NaN = NaN

// NaN || "world" = "world" final answer 

let exp29 = "start" + 2 * (true || 1) && (false || "value") * 5 + "result";
console.log("exp29 =", exp29);

// true || 1 = true
// 2 * true = 2

// "start" + 2 = "start2" (truthy)

// Now right side:
// false || "value" = "value"
// "value" * 5 = NaN

// NaN + "result" = "NaNresult"

// Final:
// "start2" && "NaNresult" = "NaNresult"

let exp30 = (true + 3) * "test" || 1 * 5 && (false + "value") + "end" || a--;
console.log("exp30 =", exp30);

// true + 3 = 4
// 4 * "test" = NaN → falsy

// 1 * 5 = 5

// false + "value" = "falsevalue"

// "falsevalue" + "end" = "falsevalueend"

// 5 && "falsevalueend" = "falsevalueend"

// "falsevalueend" || ... = "falsevalueend"


let exp31 = 3 + "end" || 2 * "test" && (++a + true) || "start" + 1;
console.log("exp31 =", exp31);

// 3 + "end" = "3end"   // truthy

let exp32 = (0 + 3) * (true + false) || 5 * "hello" + 2 && (false + "test");
console.log("exp32 =", exp32);

// 0 + 3 = 3
// true + false = 1
// 3 * 1 = 3  // truthy


let exp33 = 2 + 3 && ("end" + a++) || (false + "test") * 4 && 5;
console.log("exp33 =", exp33);

// 2 + 3 = 5 // truthy

// "end" + a++ = "end10"
// a becomes 11 afterwards

let exp34 = "hello" + 4 * (false + a--) || 3 && "start" + 1 || (true + "test");
console.log("exp34 =", exp34);

// false + a-- = false + 11 = 11
// a becomes 10

// 4 * 11 = 44
// "hello" + 44 = "hello44"  // truthy


let exp35 = "start" && (a-- || "test") * 4 + 5 && (false + "end") || 2;
console.log("exp35 =", exp35);

// a-- returns 10 (truthy)
// a becomes 9

// a-- || "test" = 10
// 10 * 4 = 40
// 40 + 5 = 45 (truthy)

// 45 && ("falseend")



let exp36 = 1 + "value" && (++a + 2) || (3 + "result") * true && 4;
console.log("exp36 =", exp36)

// 1 + "value" = "1value" (truthy)

// ++a → 10 (a was 9)
// 10 + 2 = 12 (truthy)




let exp37 = "hello" && 2 + "test" || (++a + 3) && (true + "value") + 1;
console.log("exp37 =", exp37);


// "hello" truthy → evaluate right:

// 2 + "test" = "2test" (truthy)




let exp38 = 5 * (a-- || "test") && 6 * "result" || 2 + "end";
console.log("exp38 =", exp38);

// a-- returns 10 (truthy)
// a becomes 9

// 5 * 10 = 50 (truthy)

// 6 * "result" = NaN (falsy)



let exp39 = "start" && (false + 1) * 2 || 3 + 4 * "hello" + 5 && 0;
console.log("exp39 =", exp39);

// "start" truthy → right side:

// false + 1 = 1
// 1 * 2 = 2 (truthy)


let exp40 = (false || "test") * 5 || 6 + (a-- && "result") * 4;
console.log("exp40 ", exp40);

// false || "test" = "test"
// "test" * 5 = NaN (falsy)

// Next part:

// a-- returns 9 (truthy)
// a becomes 8

// 9 && "result" = "result"

// "result" * 4 = NaN

// 6 + NaN = NaN




let exp41 = "start" && (3 + 2) * "test" + 5 || 4 * (false + 1) && "hello";
console.log("exp41 =", exp41);




let exp42 =  1 + 2 * "end" || (false + 3) && "result" * 4 + a--;
console.log("exp42 =", exp42);


let exp43 = (false && a--) || 4 * (3 + 2) && "start" + 5;
console.log("exp43 =", exp43);

let exp44 = 3 + 2 * (true + 5) && "value" + 1 || (++a + 2) + "test";
console.log("exp44 =", exp44);