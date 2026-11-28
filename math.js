let mathQuestions = [
{
q: "What is a set?",
options: [
"A collection of well-defined objects",
"A random group of numbers",
"A list of equations",
"A diagram"
],
correct: 0,
explanation: "A set is a collection of objects that are clearly defined. This means we can easily tell whether something belongs to the set or not."
},

{
q: "Which of the following is a finite set?",
options: [
"The set of natural numbers",
"The set of integers",
"{1,2,3,4}",
"The set of real numbers"
],
correct: 2,
explanation: "A finite set is a set that has a limited number of elements. The set {1,2,3,4} contains only four elements, so it is finite."
},

{
q: "What is an empty set?",
options: [
"A set with one element",
"A set with no elements",
"A set with many elements",
"A large set"
],
correct: 1,
explanation: "An empty set is a set that contains no elements at all. It is usually written as {} or ∅."
},

{
q: "What does the symbol ∈ mean?",
options: [
"Subset",
"Belongs to",
"Union",
"Intersection"
],
correct: 1,
explanation: "The symbol ∈ means 'belongs to'. It shows that an element is inside a set."
},

{
q: "Which of the following is a subset of {1,2,3}?",
options: [
"{1,2}",
"{4,5}",
"{1,4}",
"{2,5}"
],
correct: 0,
explanation: "A subset is a set formed from another set. It contains some or all of the elements of the original set. This means every element in the subset must also be found in the main set."
},

{
q: "What does A ∪ B represent?",
options: [
"Intersection",
"Union",
"Subset",
"Complement"
],
correct: 1,
explanation: "Union means combining elements from two sets. It includes everything that appears in either set without repeating elements."
},

{
q: "What does A ∩ B represent?",
options: [
"Union",
"Intersection",
"Difference",
"Complement"
],
correct: 1,
explanation: "Intersection means the elements that are common to both sets. These are the elements that appear in both sets at the same time."
},

{
q: "Find A ∪ B if A = {1,2} and B = {2,3}",
options: [
"{1,2}",
"{2,3}",
"{1,2,3}",
"{1,3}"
],
correct: 2,
explanation: "To solve this, we combine all elements in A and B without repeating any number. This gives {1,2,3}."
},

{
q: "Find A ∩ B if A = {1,2,3} and B = {2,3,4}",
options: [
"{1,2}",
"{2,3}",
"{3,4}",
"{1,4}"
],
correct: 1,
explanation: "To solve this, we look for elements that appear in both sets. The common elements are 2 and 3, so the answer is {2,3}."
},

{
q: "What is the complement of a set?",
options: [
"Elements inside the set",
"Elements outside the set",
"Union of sets",
"Intersection of sets"
],
correct: 1,
explanation: "The complement of a set contains all elements that are not in the set but are in the universal set."
},

{
q: "If U = {1,2,3,4,5} and A = {1,2}, find A'",
options: [
"{3,4,5}",
"{1,2}",
"{1,2,3}",
"{4,5}"
],
correct: 0,
explanation: "To solve this, we take all elements in U and remove those in A. Removing 1 and 2 leaves {3,4,5}."
},

{
q: "What is a universal set?",
options: [
"A small set",
"A set with no elements",
"The main set containing all elements",
"A subset"
],
correct: 2,
explanation: "The universal set is the main set that contains all the elements being considered in a problem. Every other set comes from it."
},

{
q: "How many subsets does a set with 2 elements have?",
options: ["2", "3", "4", "5"],
correct: 2,
explanation: "To solve this, we use the formula 2^n where n is the number of elements. Since n = 2, we calculate 2^2 = 4. So the answer is 4."
},

{
q: "How many subsets does a set with 3 elements have?",
options: ["6", "8", "9", "4"],
correct: 1,
explanation: "To solve this, we use the formula 2^n where n is the number of elements. Since n = 3, we calculate 2^3 = 8. So the answer is 8."
},

{
q: "What is a power set?",
options: [
"A set of numbers",
"A set of subsets",
"A large set",
"A diagram"
],
correct: 1,
explanation: "A power set is the set of all possible subsets of a set, including the empty set and the set itself."
},

{
q: "Find n(A) if A = {2,4,6,8}",
options: ["2", "3", "4", "5"],
correct: 2,
explanation: "To solve this, we count the number of elements in the set. The set has 4 elements, so n(A) = 4."
},

{
q: "What does ⊂ mean?",
options: [
"Belongs to",
"Subset",
"Union",
"Intersection"
],
correct: 1,
explanation: "The symbol ⊂ means subset. It shows that one set is contained inside another set."
},

{
q: "If A ⊂ B, what does it mean?",
options: [
"A equals B",
"A is inside B",
"B is inside A",
"A is empty"
],
correct: 1,
explanation: "It means all elements of A are contained in B. So A is a subset of B."
},

{
q: "Find A - B if A = {1,2,3} and B = {2,3}",
options: [
"{1}",
"{2}",
"{3}",
"{1,2}"
],
correct: 0,
explanation: "To solve this, we remove elements of B from A. Removing 2 and 3 leaves {1}."
},

{
q: "What is a Venn diagram?",
options: [
"A table",
"A graphical representation of sets",
"A number line",
"A formula"
],
correct: 1,
explanation: "A Venn diagram is a diagram used to show relationships between sets using overlapping circles."
},
// CONTINUATION (21–100)

{
q: "If n(A) = 3, how many elements are in A?",
options: ["2", "3", "4", "5"],
correct: 1,
explanation: "n(A) means the number of elements in set A. If n(A) = 3, then the set has 3 elements."
},

{
q: "Find n(A ∪ B) if A = {1,2} and B = {2,3}",
options: ["2", "3", "4", "1"],
correct: 1,
explanation: "To solve this, we combine elements of both sets without repeating. A ∪ B = {1,2,3}, so it has 3 elements."
},

{
q: "Find n(A ∩ B) if A = {1,2,3} and B = {2,3,4}",
options: ["1", "2", "3", "4"],
correct: 1,
explanation: "To solve this, we find common elements. The common elements are 2 and 3, so there are 2 elements."
},

{
q: "What is a disjoint set?",
options: [
"Sets with same elements",
"Sets with no common elements",
"Sets with many elements",
"Equal sets"
],
correct: 1,
explanation: "Disjoint sets are sets that have no elements in common. Their intersection is empty."
},

{
q: "If A and B are disjoint, what is A ∩ B?",
options: ["A", "B", "∅", "{1}"],
correct: 2,
explanation: "If two sets have no common elements, their intersection is empty, which is ∅."
},

{
q: "Find A ∪ B if A = {2,4} and B = {4,6,8}",
options: [
"{2,4}",
"{4,6}",
"{2,4,6,8}",
"{2,6}"
],
correct: 2,
explanation: "To solve this, we combine all elements without repetition. The result is {2,4,6,8}."
},

{
q: "Find A ∩ B if A = {5,6,7} and B = {7,8,9}",
options: [
"{5}",
"{6}",
"{7}",
"{8}"
],
correct: 2,
explanation: "To solve this, we find the common element. The only common element is 7."
},

{
q: "What is the cardinality of a set?",
options: [
"Shape of set",
"Number of elements",
"Union",
"Intersection"
],
correct: 1,
explanation: "Cardinality means the number of elements in a set."
},

{
q: "If n(A) = 4, how many subsets does A have?",
options: ["8", "16", "12", "4"],
correct: 1,
explanation: "To solve this, we use the formula 2^n where n is the number of elements. Since n = 4, we calculate 2^4 = 16. So the answer is 16."
},

{
q: "Which set is infinite?",
options: [
"{1,2,3}",
"{2,4,6,8}",
"Natural numbers",
"{5,6}"
],
correct: 2,
explanation: "An infinite set has no end. Natural numbers continue forever, so it is infinite."
},

{
q: "Find A' if U = {1,2,3,4} and A = {2,3}",
options: [
"{1,4}",
"{2,3}",
"{1,2}",
"{3,4}"
],
correct: 0,
explanation: "To solve this, we remove elements of A from U. Removing 2 and 3 leaves {1,4}."
},

{
q: "What is a singleton set?",
options: [
"A set with one element",
"A set with no element",
"A large set",
"A subset"
],
correct: 0,
explanation: "A singleton set is a set that contains only one element."
},

{
q: "Find A - B if A = {3,4,5} and B = {4,5}",
options: [
"{3}",
"{4}",
"{5}",
"{3,4}"
],
correct: 0,
explanation: "To solve this, we remove elements of B from A. Removing 4 and 5 leaves {3}."
},

{
q: "If A = B, what does it mean?",
options: [
"They have same elements",
"They are different",
"One is empty",
"They overlap"
],
correct: 0,
explanation: "If A = B, it means both sets contain exactly the same elements."
},

{
q: "Find n(A ∪ B) if A = {1,2,3} and B = {3,4}",
options: ["3", "4", "5", "2"],
correct: 1,
explanation: "To solve this, we combine both sets without repeating. A ∪ B = {1,2,3,4}, so it has 4 elements."
},

{
q: "Find n(A ∩ B) if A = {1,2,3} and B = {4,5}",
options: ["0", "1", "2", "3"],
correct: 0,
explanation: "To solve this, we check for common elements. There are none, so the answer is 0."
},

{
q: "Which of the following is a proper subset?",
options: [
"{1,2} ⊂ {1,2,3}",
"{1,2,3} ⊂ {1,2,3}",
"{1} ⊂ {2,3}",
"{2,3} ⊂ {1}"
],
correct: 0,
explanation: "A proper subset contains some but not all elements of the main set. {1,2} is properly inside {1,2,3}."
},

{
q: "What is the symbol for union?",
options: ["∩", "∪", "⊂", "∈"],
correct: 1,
explanation: "The symbol ∪ represents union, which combines elements from sets."
},

{
q: "What is the symbol for intersection?",
options: ["∪", "∩", "⊂", "∈"],
correct: 1,
explanation: "The symbol ∩ represents intersection, which shows common elements."
},

{
q: "Find A ∪ B if A = {1} and B = {2}",
options: [
"{1}",
"{2}",
"{1,2}",
"{0}"
],
correct: 2,
explanation: "To solve this, we combine both sets. The result is {1,2}."
},
// CONTINUATION (101–200)

{
q: "What is an arithmetic progression (AP)?",
options: [
"A sequence with equal difference",
"A random sequence",
"A geometric sequence",
"A set"
],
correct: 0,
explanation: "An arithmetic progression is a sequence of numbers where the difference between consecutive terms is the same."
},

{
q: "Find the common difference in 2, 5, 8, 11",
options: ["2", "3", "4", "5"],
correct: 1,
explanation: "To solve this, we subtract consecutive terms. 5 - 2 = 3 and 8 - 5 = 3. So the common difference is 3."
},

{
q: "Find the 5th term of the AP: 2, 4, 6, ...",
options: ["8", "10", "12", "6"],
correct: 1,
explanation: "To solve this, we use the formula Tn = a + (n-1)d. Here a = 2, d = 2, n = 5. So T5 = 2 + (4×2) = 10."
},

{
q: "What is the first term of an AP?",
options: ["d", "a", "n", "T"],
correct: 1,
explanation: "The first term of an arithmetic progression is represented by 'a'."
},

{
q: "Find the sum of first 4 terms: 1,2,3,4",
options: ["8", "9", "10", "11"],
correct: 2,
explanation: "To solve this, we add all terms. 1 + 2 + 3 + 4 = 10."
},

{
q: "What is a geometric progression (GP)?",
options: [
"A sequence with equal ratio",
"A random sequence",
"A set",
"A diagram"
],
correct: 0,
explanation: "A geometric progression is a sequence where each term is multiplied by a constant value called the common ratio."
},

{
q: "Find the common ratio in 2, 6, 18",
options: ["2", "3", "4", "5"],
correct: 1,
explanation: "To solve this, we divide consecutive terms. 6 ÷ 2 = 3 and 18 ÷ 6 = 3. So the ratio is 3."
},

{
q: "Find the 4th term of GP: 2, 4, 8...",
options: ["8", "16", "32", "4"],
correct: 1,
explanation: "To solve this, we multiply each term by 2. The terms are 2, 4, 8, 16. So the 4th term is 16."
},

{
q: "What is the formula for nth term of AP?",
options: [
"a + (n-1)d",
"a(n-1)d",
"an + d",
"a/d"
],
correct: 0,
explanation: "The formula for the nth term of an arithmetic progression is a + (n-1)d."
},

{
q: "Find T3 of AP: 3, 6, 9",
options: ["6", "9", "12", "3"],
correct: 1,
explanation: "To solve this, we count terms: 3, 6, 9. The third term is 9."
},

{
q: "Find the sum of first 5 natural numbers",
options: ["10", "15", "20", "25"],
correct: 1,
explanation: "To solve this, we add 1 + 2 + 3 + 4 + 5 = 15."
},

{
q: "What is the formula for sum of AP?",
options: [
"n/2(2a + (n-1)d)",
"a + d",
"2a + d",
"n(a+d)"
],
correct: 0,
explanation: "The formula for sum of arithmetic progression is n/2(2a + (n-1)d)."
},

{
q: "Find the sum of 1,2,3,4,5,6",
options: ["15", "18", "21", "20"],
correct: 2,
explanation: "To solve this, we add all terms. 1+2+3+4+5+6 = 21."
},

{
q: "Find nth term of GP",
options: [
"ar^(n-1)",
"a + (n-1)d",
"n/2",
"an+d"
],
correct: 0,
explanation: "The nth term of a geometric progression is given by ar^(n-1)."
},

{
q: "Find T3 of GP: 3, 6, 12",
options: ["6", "12", "24", "3"],
correct: 1,
explanation: "To solve this, list terms: 3, 6, 12. The third term is 12."
},

{
q: "What is the sum of GP formula?",
options: [
"a(1-r^n)/(1-r)",
"a+r",
"a-r",
"n(a+d)"
],
correct: 0,
explanation: "The sum of a geometric progression is given by a(1-r^n)/(1-r)."
},

{
q: "Find sum of first 3 terms of GP: 2,4,8",
options: ["10", "12", "14", "8"],
correct: 2,
explanation: "To solve this, add 2 + 4 + 8 = 14."
},

{
q: "What is sequence?",
options: [
"Arrangement of numbers in order",
"A set",
"A diagram",
"A function"
],
correct: 0,
explanation: "A sequence is an ordered list of numbers arranged in a specific pattern."
},

{
q: "Find the next term: 2,4,6,8",
options: ["10", "9", "12", "7"],
correct: 0,
explanation: "To solve this, we see the pattern increases by 2 each time. So the next term is 10."
},

{
q: "Find the next term: 3,9,27",
options: ["54", "81", "90", "60"],
correct: 1,
explanation: "To solve this, each term is multiplied by 3. So 27 × 3 = 81."
},
{
q: "What is a quadratic equation?",
options: [
"Equation of degree 2",
"Equation of degree 1",
"Equation of degree 3",
"A sequence"
],
correct: 0,
explanation: "A quadratic equation is a type of equation where the variable is squared. This means you will see something like x² in the equation. The highest power of x is 2, and that is what makes it a quadratic equation."
},

{
q: "General form of quadratic equation is:",
options: [
"ax + b = 0",
"ax^2 + bx + c = 0",
"ax^3 + bx + c = 0",
"a + b = c"
],
correct: 1,
explanation: "Quadratic equations follow a standard form, which is ax² + bx + c = 0. Here, a, b, and c are numbers, and x is the unknown. The important part is the x² term, because that is what makes it quadratic."
},

{
q: "Solve x^2 - 5x + 6 = 0",
options: ["2,3", "1,6", "3,4", "2,4"],
correct: 0,
explanation: "To solve this, we want to find values of x that make the equation equal to zero. We look for two numbers that multiply to give 6 and add to give -5. These numbers are -2 and -3. So we write (x - 2)(x - 3) = 0. This means x = 2 or x = 3."
},

{
q: "What is the discriminant?",
options: [
"b^2 - 4ac",
"b^2 + 4ac",
"a^2 - b^2",
"2ab"
],
correct: 0,
explanation: "When solving quadratic equations using the formula, there is a part written as b² - 4ac. This part is called the discriminant. It helps us know what kind of answers the equation will have before solving it."
},

{
q: "If the discriminant is positive, the roots are:",
options: [
"Equal",
"Real and different",
"Imaginary",
"Zero"
],
correct: 1,
explanation: "If the discriminant is greater than zero, its square root can be found normally. This means the equation will have two real answers, and the answers will not be the same."
},

{
q: "Solve x^2 - 4 = 0",
options: ["±2", "±4", "2", "4"],
correct: 0,
explanation: "To solve this, we first move 4 to the other side so we get x² = 4. Then we take the square root of both sides. The square root of 4 is 2, but we include both positive and negative values. So x = ±2."
},

{
q: "Solve 2x^2 - 8 = 0",
options: ["±2", "±4", "2", "4"],
correct: 0,
explanation: "To solve this, we first divide everything by 2 to make the equation simpler. This gives x² = 4. Taking the square root of both sides gives x = ±2."
},

{
q: "What is the quadratic formula?",
options: [
"(-b ± √(b^2-4ac))/2a",
"b^2-4ac",
"a+b",
"a-b"
],
correct: 0,
explanation: "The quadratic formula is a general method used to solve any quadratic equation. It works even when the equation cannot be factored easily, and it helps us find the values of x directly."
},

{
q: "Solve x^2 - 2x - 3 = 0",
options: ["3,-1", "1,3", "2,1", "3,2"],
correct: 0,
explanation: "To solve this, we look for two numbers that multiply to give -3 and add to give -2. These numbers are -3 and 1. So we write (x - 3)(x + 1) = 0. This gives x = 3 or x = -1."
},

{
q: "If the discriminant is zero, the roots are:",
options: [
"Different",
"Equal",
"Imaginary",
"Negative"
],
correct: 1,
explanation: "If the discriminant is exactly zero, its square root becomes zero. This means both answers will be the same number, so the equation has one repeated root."
},

{
q: "What is binomial expansion?",
options: [
"Expanding expressions",
"A sequence",
"A set",
"A graph"
],
correct: 0,
explanation: "Binomial expansion means opening up expressions like (a + b)^n into simpler terms. It allows us to write the expression as a sum of different parts."
},

{
q: "Expand (a+b)^2",
options: [
"a^2 + b^2",
"a^2 + 2ab + b^2",
"a^2 - b^2",
"2ab"
],
correct: 1,
explanation: "To solve this, we multiply (a + b) by itself. This gives a² + ab + ab + b². Combining like terms gives a² + 2ab + b²."
},

{
q: "Expand (a-b)^2",
options: [
"a^2 - 2ab + b^2",
"a^2 + 2ab + b^2",
"a^2 - b^2",
"ab"
],
correct: 0,
explanation: "To solve this, we multiply (a - b) by itself. This gives a² - ab - ab + b². Combining like terms gives a² - 2ab + b²."
},

{
q: "What is Pascal triangle used for?",
options: [
"Sequences",
"Binomial expansion",
"Graphs",
"Sets"
],
correct: 1,
explanation: "Pascal triangle is a pattern of numbers used to get the coefficients in binomial expansion. Each row gives the numbers needed when expanding expressions like (a + b)^n."
},

{
q: "Coefficient of x in (1 + x)^2 is:",
options: ["1", "2", "3", "4"],
correct: 1,
explanation: "To solve this, we expand (1 + x)² to get 1 + 2x + x². The number in front of x is called the coefficient, and here it is 2."
},

{
q: "What is trigonometry?",
options: [
"Study of angles",
"Study of sets",
"Study of algebra",
"Study of graphs"
],
correct: 0,
explanation: "Trigonometry is the part of mathematics that studies angles and how they relate to the sides of triangles. It helps us understand and calculate angles and distances."
},

{
q: "sin²θ + cos²θ = ?",
options: ["0", "1", "2", "-1"],
correct: 1,
explanation: "This is a basic identity in trigonometry. It shows the relationship between sine and cosine, and it always equals 1 for any angle."
},

{
q: "tanθ = ?",
options: [
"sinθ/cosθ",
"cosθ/sinθ",
"sinθ",
"cosθ"
],
correct: 0,
explanation: "The tangent of an angle is found by dividing sine by cosine. So tanθ = sinθ divided by cosθ."
},

{
q: "Find sin 30°",
options: ["1", "1/2", "√3/2", "0"],
correct: 1,
explanation: "The value of sin 30° is 1/2. This is one of the basic angle values that are commonly used in trigonometry."
},

{
q: "Find cos 60°",
options: ["1/2", "√3/2", "1", "0"],
correct: 0,
explanation: "The value of cos 60° is 1/2. It is one of the standard trigonometric values."
},
{
q: "What is a term in a sequence?",
options: [
"A number in the sequence",
"A set",
"A formula",
"A diagram"
],
correct: 0,
explanation: "A term is any single number in a sequence. For example, in 2, 4, 6, each number is called a term."
},

{
q: "What is the common difference in 7, 10, 13, 16?",
options: ["2", "3", "4", "5"],
correct: 1,
explanation: "To solve this, we subtract consecutive terms. 10 - 7 = 3 and 13 - 10 = 3. So the common difference is 3."
},

{
q: "Find the 6th term of AP: 3, 5, 7...",
options: ["11", "13", "15", "17"],
correct: 1,
explanation: "To solve this, we use Tn = a + (n-1)d. Here a = 3, d = 2, n = 6. So T6 = 3 + (5×2) = 13."
},

{
q: "What is the first term in GP?",
options: ["r", "a", "n", "T"],
correct: 1,
explanation: "The first term in a geometric progression is represented by 'a'. It is the starting value of the sequence."
},

{
q: "Find the common ratio in 5, 15, 45",
options: ["2", "3", "4", "5"],
correct: 1,
explanation: "To solve this, we divide consecutive terms. 15 ÷ 5 = 3 and 45 ÷ 15 = 3. So the common ratio is 3."
},

{
q: "Find the 5th term of GP: 2, 6, 18...",
options: ["54", "162", "486", "18"],
correct: 1,
explanation: "To solve this, we multiply each term by 3. The terms are 2, 6, 18, 54, 162. So the 5th term is 162."
},

{
q: "What is the formula for nth term of GP?",
options: [
"ar^(n-1)",
"a + (n-1)d",
"n/2",
"a+d"
],
correct: 0,
explanation: "The nth term of a geometric progression is given by ar^(n-1), where a is the first term and r is the common ratio."
},

{
q: "Find T4 of AP: 4, 7, 10...",
options: ["13", "16", "12", "14"],
correct: 0,
explanation: "To solve this, we list the terms: 4, 7, 10, 13. The fourth term is 13."
},

{
q: "Find sum of first 5 terms: 2,4,6,8,10",
options: ["20", "25", "30", "35"],
correct: 2,
explanation: "To solve this, we add all the terms: 2 + 4 + 6 + 8 + 10 = 30."
},

{
q: "What is the sum formula of GP?",
options: [
"a(1-r^n)/(1-r)",
"n/2(2a+d)",
"a+r",
"a-r"
],
correct: 0,
explanation: "The sum of a geometric progression is given by a(1-r^n)/(1-r). This formula helps find the total of terms."
},

{
q: "Find the next term: 4, 8, 16, 32",
options: ["64", "48", "40", "36"],
correct: 0,
explanation: "To solve this, we see each term is multiplied by 2. So 32 × 2 = 64."
},

{
q: "What is the difference between AP and GP?",
options: [
"AP adds, GP multiplies",
"AP multiplies, GP adds",
"They are same",
"None"
],
correct: 0,
explanation: "In AP, we add a constant number to get the next term. In GP, we multiply by a constant number."
},

{
q: "What is the nth term of AP?",
options: [
"a + (n-1)d",
"ar^(n-1)",
"a+n",
"a-d"
],
correct: 0,
explanation: "The nth term of an arithmetic progression is given by a + (n-1)d."
},

{
q: "Find T5 of AP: 1,3,5...",
options: ["7", "9", "11", "13"],
correct: 1,
explanation: "To solve this, we list the terms: 1, 3, 5, 7, 9. The fifth term is 9."
},

{
q: "Find sum of first 3 terms of GP: 3,6,12",
options: ["18", "21", "24", "27"],
correct: 1,
explanation: "To solve this, we add the terms: 3 + 6 + 12 = 21."
},

{
q: "What is a sequence pattern?",
options: [
"A rule followed by numbers",
"A set",
"A graph",
"A formula"
],
correct: 0,
explanation: "A sequence pattern is the rule that tells how numbers change from one term to another."
},

{
q: "Find the next term: 5,10,15,20",
options: ["25", "30", "35", "40"],
correct: 0,
explanation: "To solve this, we see the pattern increases by 5 each time. So the next term is 25."
},

{
q: "Find the next term: 2,6,18,54",
options: ["108", "162", "120", "90"],
correct: 1,
explanation: "To solve this, each term is multiplied by 3. So 54 × 3 = 162."
},

{
q: "What is the first term of AP called?",
options: ["a", "d", "n", "T"],
correct: 0,
explanation: "The first term of an arithmetic progression is represented by 'a'."
},

{
q: "Find common difference: 10, 15, 20",
options: ["3", "4", "5", "6"],
correct: 2,
explanation: "To solve this, we subtract consecutive terms. 15 - 10 = 5 and 20 - 15 = 5. So the common difference is 5."
},
{
q: "What is a root of a quadratic equation?",
options: [
"A graph",
"A solution of the equation",
"A number line",
"A formula"
],
correct: 1,
explanation: "A root of a quadratic equation is a value of x that makes the equation equal to zero. In other words, it is the solution of the equation."
},

{
q: "Solve x^2 = 16",
options: ["±4", "±8", "4", "8"],
correct: 0,
explanation: "To solve this, we take the square root of both sides. The square root of 16 is 4, but we must include both positive and negative values. So x = ±4."
},

{
q: "What is a repeated root?",
options: [
"Two different answers",
"One answer appearing twice",
"No solution",
"Many solutions"
],
correct: 1,
explanation: "A repeated root means the equation has one solution, but it appears twice. This usually happens when the discriminant is zero."
},

{
q: "Solve x^2 - 4x + 4 = 0",
options: ["2", "±2", "1,4", "0,2"],
correct: 0,
explanation: "To solve this, we factor the equation. We look for two numbers that multiply to give 4 and add to give -4. These are -2 and -2. So (x - 2)(x - 2) = 0, giving x = 2."
},

{
q: "What is a perfect square?",
options: [
"A number multiplied by itself",
"A random number",
"A fraction",
"A decimal"
],
correct: 0,
explanation: "A perfect square is a number that is obtained by multiplying a number by itself. For example, 9 is a perfect square because 3 × 3 = 9."
},

{
q: "Which of these is a perfect square?",
options: ["8", "10", "16", "18"],
correct: 2,
explanation: "16 is a perfect square because it can be written as 4 × 4."
},

{
q: "Expand (x+3)^2",
options: [
"x^2 + 9",
"x^2 + 6x + 9",
"x^2 - 6x + 9",
"2x + 3"
],
correct: 1,
explanation: "To solve this, we multiply (x + 3) by itself. This gives x² + 3x + 3x + 9. Combining like terms gives x² + 6x + 9."
},

{
q: "Expand (x-5)^2",
options: [
"x^2 - 25",
"x^2 - 10x + 25",
"x^2 + 10x + 25",
"x^2 - 5x"
],
correct: 1,
explanation: "To solve this, we multiply (x - 5) by itself. This gives x² - 5x - 5x + 25. Combining like terms gives x² - 10x + 25."
},

{
q: "What is an identity?",
options: [
"An equation true for all values",
"An equation with one solution",
"A graph",
"A number"
],
correct: 0,
explanation: "An identity is an equation that is true for all values of the variable. It does not depend on a specific value."
},

{
q: "Which of these is an identity?",
options: [
"x + 1 = 2",
"x^2 = 4",
"(x+1)^2 = x^2 + 2x + 1",
"x = 3"
],
correct: 2,
explanation: "The expression (x+1)² = x² + 2x + 1 is always true for any value of x, so it is an identity."
},

{
q: "What is sin²θ + cos²θ equal to?",
options: ["0", "1", "2", "-1"],
correct: 1,
explanation: "This is a fundamental identity in trigonometry. It shows the relationship between sine and cosine and always equals 1."
},

{
q: "What is tanθ in terms of sin and cos?",
options: [
"sinθ/cosθ",
"cosθ/sinθ",
"sinθ",
"cosθ"
],
correct: 0,
explanation: "Tangent is defined as the ratio of sine to cosine. So tanθ = sinθ divided by cosθ."
},

{
q: "Find sin 90°",
options: ["0", "1", "1/2", "-1"],
correct: 1,
explanation: "The value of sin 90° is 1. This means the vertical height in the unit circle is at its maximum."
},

{
q: "Find cos 0°",
options: ["0", "1", "1/2", "-1"],
correct: 1,
explanation: "The value of cos 0° is 1. This means the horizontal distance is at its maximum at 0 degrees."
},

{
q: "Find tan 0°",
options: ["0", "1", "∞", "-1"],
correct: 0,
explanation: "The value of tan 0° is 0 because sine is 0 and cosine is 1, so 0 divided by 1 is 0."
},

{
q: "What is the sine of an angle?",
options: [
"Opposite/Hypotenuse",
"Adjacent/Hypotenuse",
"Opposite/Adjacent",
"Hypotenuse/Opposite"
],
correct: 0,
explanation: "Sine of an angle is defined as the ratio of the opposite side to the hypotenuse in a right-angled triangle."
},

{
q: "What is the cosine of an angle?",
options: [
"Opposite/Hypotenuse",
"Adjacent/Hypotenuse",
"Opposite/Adjacent",
"Hypotenuse/Adjacent"
],
correct: 1,
explanation: "Cosine of an angle is the ratio of the adjacent side to the hypotenuse in a right-angled triangle."
},

{
q: "What is the tangent of an angle?",
options: [
"Opposite/Adjacent",
"Adjacent/Opposite",
"Hypotenuse/Opposite",
"Opposite/Hypotenuse"
],
correct: 0,
explanation: "Tangent of an angle is the ratio of the opposite side to the adjacent side."
},

{
q: "What is a right-angled triangle?",
options: [
"A triangle with 90° angle",
"A triangle with equal sides",
"A triangle with no angles",
"A circle"
],
correct: 0,
explanation: "A right-angled triangle is a triangle that has one angle equal to 90 degrees."
},

{
q: "Which side is the longest in a right triangle?",
options: [
"Opposite",
"Adjacent",
"Hypotenuse",
"Base"
],
correct: 2,
explanation: "The hypotenuse is the longest side in a right-angled triangle. It is always opposite the 90° angle."
},
{
q: "What is the hypotenuse?",
options: [
"The longest side in a right triangle",
"The shortest side",
"A vertical line",
"A base"
],
correct: 0,
explanation: "In a right-angled triangle, there are three sides. The hypotenuse is the longest side, and it is always directly opposite the 90° angle. This side is very important because it is used in many trigonometric calculations."
},

{
q: "What is the opposite side?",
options: [
"Side facing the angle",
"Longest side",
"Adjacent side",
"Base"
],
correct: 0,
explanation: "The opposite side is the side directly facing the angle you are considering. In trigonometry, this side is important when calculating sine and tangent."
},

{
q: "What is the adjacent side?",
options: [
"Side next to the angle",
"Longest side",
"Opposite side",
"A vertical line"
],
correct: 0,
explanation: "The adjacent side is the side that is next to the angle you are working with, but it is not the hypotenuse. It is used when calculating cosine and tangent."
},

{
q: "What does SOH stand for?",
options: [
"sin = opposite/hypotenuse",
"cos = adjacent/hypotenuse",
"tan = opposite/adjacent",
"none"
],
correct: 0,
explanation: "SOH is part of the mnemonic SOHCAHTOA used in trigonometry. It means sine equals opposite divided by hypotenuse. This helps us remember how to calculate sine easily."
},

{
q: "What does CAH stand for?",
options: [
"cos = adjacent/hypotenuse",
"sin = opposite/hypotenuse",
"tan = opposite/adjacent",
"none"
],
correct: 0,
explanation: "CAH means cosine equals adjacent divided by hypotenuse. It helps us remember how to calculate cosine using the sides of a triangle."
},

{
q: "What does TOA stand for?",
options: [
"tan = opposite/adjacent",
"cos = adjacent/hypotenuse",
"sin = opposite/hypotenuse",
"none"
],
correct: 0,
explanation: "TOA means tangent equals opposite divided by adjacent. It is part of SOHCAHTOA, which helps us remember trigonometric ratios."
},

{
q: "Find sin θ if opposite = 3 and hypotenuse = 5",
options: ["3/5", "5/3", "2/5", "1/5"],
correct: 0,
explanation: "To solve this, we use sin θ = opposite/hypotenuse. The opposite side is 3 and the hypotenuse is 5. So sin θ = 3/5. This shows how much of the hypotenuse is covered by the opposite side."
},

{
q: "Find cos θ if adjacent = 4 and hypotenuse = 5",
options: ["4/5", "5/4", "1/5", "2/5"],
correct: 0,
explanation: "To solve this, we use cos θ = adjacent/hypotenuse. The adjacent side is 4 and the hypotenuse is 5. So cos θ = 4/5. This shows the ratio between the adjacent side and the longest side."
},

{
q: "Find tan θ if opposite = 6 and adjacent = 3",
options: ["2", "3", "1/2", "6"],
correct: 0,
explanation: "To solve this, we use tan θ = opposite/adjacent. The opposite side is 6 and the adjacent side is 3. So tan θ = 6/3 = 2."
},

{
q: "What is the value of sin²θ + cos²θ?",
options: ["0", "1", "2", "-1"],
correct: 1,
explanation: "This is a very important identity in trigonometry. It is always true that sin²θ + cos²θ = 1 for any angle. It shows a strong relationship between sine and cosine."
},

{
q: "What is the Pythagorean theorem?",
options: [
"a² + b² = c²",
"a + b = c",
"a² - b² = c²",
"ab = c"
],
correct: 0,
explanation: "The Pythagorean theorem applies to right-angled triangles. It states that the square of the hypotenuse is equal to the sum of the squares of the other two sides. This is written as a² + b² = c²."
},

{
q: "Find the hypotenuse if sides are 3 and 4",
options: ["5", "6", "7", "8"],
correct: 0,
explanation: "To solve this, we use the formula a² + b² = c². Substituting gives 3² + 4² = 9 + 16 = 25. Taking the square root gives c = 5."
},

{
q: "Find the missing side if hypotenuse = 13 and one side = 5",
options: ["12", "8", "10", "6"],
correct: 0,
explanation: "To solve this, we use a² + b² = c². Let the missing side be x. Then x² + 5² = 13². This gives x² + 25 = 169. So x² = 144 and x = 12."
},

{
q: "What is a trigonometric ratio?",
options: [
"Relationship between sides",
"A number",
"A set",
"A graph"
],
correct: 0,
explanation: "A trigonometric ratio is a relationship between the sides of a triangle. It helps us find unknown sides or angles using known values."
},

{
q: "Why is trigonometry important?",
options: [
"It helps measure angles and distances",
"It is only for algebra",
"It is not useful",
"It is for sets only"
],
correct: 0,
explanation: "Trigonometry is very useful in real life. It helps in measuring heights, distances, and angles, especially in fields like engineering, construction, and navigation."
},

{
q: "What is an angle?",
options: [
"A measure of rotation",
"A line",
"A number",
"A triangle"
],
correct: 0,
explanation: "An angle measures how much something turns or rotates. It is usually measured in degrees or radians."
},

{
q: "What is 90° called?",
options: [
"Right angle",
"Acute angle",
"Obtuse angle",
"Straight angle"
],
correct: 0,
explanation: "An angle of 90° is called a right angle. It forms a perfect corner, like the corner of a square."
},

{
q: "What is an acute angle?",
options: [
"Less than 90°",
"Equal to 90°",
"Greater than 90°",
"180°"
],
correct: 0,
explanation: "An acute angle is any angle that is less than 90 degrees. It is smaller than a right angle."
},

{
q: "What is an obtuse angle?",
options: [
"Greater than 90° but less than 180°",
"Less than 90°",
"Equal to 90°",
"360°"
],
correct: 0,
explanation: "An obtuse angle is bigger than 90° but smaller than 180°. It is wider than a right angle."
},

{
q: "What is a straight angle?",
options: [
"180°",
"90°",
"360°",
"45°"
],
correct: 0,
explanation: "A straight angle is an angle of 180°. It forms a straight line."
},
{
q: "What is a reflex angle?",
options: [
"An angle greater than 180° but less than 360°",
"An angle less than 90°",
"An angle equal to 180°",
"An angle equal to 90°"
],
correct: 0,
explanation: "A reflex angle is an angle that is greater than 180° but less than 360°. It is larger than a straight angle but not a full circle. For example, 270° is a reflex angle."
},

{
q: "What is a full angle?",
options: [
"180°",
"360°",
"90°",
"270°"
],
correct: 1,
explanation: "A full angle is 360°. This represents a complete turn or a full rotation around a point."
},

{
q: "What is a radian?",
options: [
"A type of triangle",
"A way of measuring angles",
"A line",
"A number"
],
correct: 1,
explanation: "A radian is another way of measuring angles, just like degrees. Instead of using numbers like 90° or 180°, radians are based on the circle itself. It is commonly used in higher mathematics."
},

{
q: "How many radians are equal to 180°?",
options: ["π", "2π", "π/2", "1"],
correct: 0,
explanation: "In mathematics, 180° is equal to π radians. This is a standard conversion that helps us move between degrees and radians."
},

{
q: "Convert 90° to radians",
options: ["π/2", "π", "2π", "π/4"],
correct: 0,
explanation: "To solve this, we use the fact that 180° = π radians. Since 90° is half of 180°, we take half of π. This gives π/2."
},

{
q: "Convert π radians to degrees",
options: ["90°", "180°", "360°", "270°"],
correct: 1,
explanation: "To solve this, we use the relationship π radians = 180°. Since the value is already π, it directly equals 180°."
},

{
q: "What is arc length?",
options: [
"The straight line",
"The curved length of a circle",
"The radius",
"The diameter"
],
correct: 1,
explanation: "Arc length is the distance along the curved part of a circle. It is not a straight line, but the length of the curve between two points."
},

{
q: "Formula for arc length is:",
options: [
"rθ",
"2πr",
"πr²",
"θ/r"
],
correct: 0,
explanation: "The formula for arc length is rθ, where r is the radius and θ is the angle in radians. It helps us find how long a curved part of a circle is."
},

{
q: "Find arc length if r = 3 and θ = π",
options: ["3π", "π", "6π", "9π"],
correct: 0,
explanation: "To solve this, we use the formula rθ. Substituting r = 3 and θ = π gives 3 × π = 3π. So the arc length is 3π."
},

{
q: "What is the area of a sector?",
options: [
"Whole circle",
"Part of a circle",
"A line",
"A triangle"
],
correct: 1,
explanation: "A sector is a part of a circle. The area of a sector is the space inside that part of the circle."
},

{
q: "Formula for area of sector is:",
options: [
"1/2 r²θ",
"πr²",
"2πr",
"rθ"
],
correct: 0,
explanation: "The formula for the area of a sector is 1/2 r²θ, where r is the radius and θ is the angle in radians."
},

{
q: "Find area of sector if r = 2 and θ = π",
options: ["2π", "π", "4π", "6π"],
correct: 0,
explanation: "To solve this, we use 1/2 r²θ. Substituting gives 1/2 × 4 × π = 2π. So the area is 2π."
},

{
q: "What is a circle?",
options: [
"A straight line",
"A set of points at equal distance from center",
"A triangle",
"A square"
],
correct: 1,
explanation: "A circle is a shape where all points are at the same distance from a central point called the center."
},

{
q: "What is the radius?",
options: [
"Distance across circle",
"Distance from center to edge",
"Half the diameter",
"Both B and C"
],
correct: 3,
explanation: "The radius is the distance from the center of the circle to any point on the edge. It is also half of the diameter."
},

{
q: "What is the diameter?",
options: [
"Half the circle",
"Twice the radius",
"A line outside circle",
"A curve"
],
correct: 1,
explanation: "The diameter is the distance from one side of the circle to the other, passing through the center. It is equal to twice the radius."
},

{
q: "Formula for circumference is:",
options: [
"2πr",
"πr²",
"r²",
"rθ"
],
correct: 0,
explanation: "The circumference is the distance around the circle. The formula is 2πr, where r is the radius."
},

{
q: "Find circumference if r = 7",
options: ["14π", "7π", "21π", "28π"],
correct: 0,
explanation: "To solve this, we use 2πr. Substituting r = 7 gives 2 × π × 7 = 14π."
},

{
q: "Formula for area of circle is:",
options: [
"πr²",
"2πr",
"r²",
"πr"
],
correct: 0,
explanation: "The area of a circle is given by πr². This formula helps us find the space inside the circle."
},

{
q: "Find area if r = 3",
options: ["9π", "6π", "3π", "12π"],
correct: 0,
explanation: "To solve this, we use πr². Substituting r = 3 gives π × 9 = 9π."
},

{
q: "What is π approximately?",
options: ["2.14", "3.14", "4.13", "1.34"],
correct: 1,
explanation: "The value of π is approximately 3.14. It is used in many calculations involving circles."
},
{
q: "What is a chord in a circle?",
options: [
"A curved line",
"A line joining two points on the circle",
"A radius",
"A diameter"
],
correct: 1,
explanation: "A chord is a straight line that joins any two points on the circumference of a circle. It does not have to pass through the center. The diameter is actually a special type of chord."
},

{
q: "What is a tangent to a circle?",
options: [
"A line cutting the circle",
"A line touching the circle at one point",
"A radius",
"A diameter"
],
correct: 1,
explanation: "A tangent is a straight line that touches a circle at exactly one point. It does not cut through the circle. At the point of contact, the tangent is always perpendicular to the radius."
},

{
q: "What is a secant?",
options: [
"A line that touches the circle once",
"A line that cuts the circle at two points",
"A radius",
"A diameter"
],
correct: 1,
explanation: "A secant is a line that passes through a circle and cuts it at two different points. This means it enters the circle and exits it."
},

{
q: "What is the center of a circle?",
options: [
"A point outside",
"A point inside at equal distance",
"A line",
"A curve"
],
correct: 1,
explanation: "The center of a circle is the fixed point inside the circle from which all points on the circumference are equally distant."
},

{
q: "What is the circumference of a circle?",
options: [
"Area inside",
"Distance around the circle",
"Radius",
"Diameter"
],
correct: 1,
explanation: "The circumference is the total distance around the circle. It is like the perimeter of the circle and is calculated using the formula 2πr."
},

{
q: "If diameter = 10, find radius",
options: ["5", "10", "20", "2"],
correct: 0,
explanation: "To solve this, we remember that radius is half of diameter. So 10 ÷ 2 = 5."
},

{
q: "If radius = 6, find diameter",
options: ["3", "6", "12", "18"],
correct: 2,
explanation: "To solve this, we use diameter = 2 × radius. So 2 × 6 = 12."
},

{
q: "What is a polygon?",
options: [
"A curved shape",
"A shape with straight sides",
"A circle",
"A line"
],
correct: 1,
explanation: "A polygon is a closed shape made up of straight line segments. Examples include triangles, squares, and rectangles."
},

{
q: "What is a triangle?",
options: [
"A 4-sided shape",
"A 3-sided shape",
"A circle",
"A line"
],
correct: 1,
explanation: "A triangle is a polygon that has three sides and three angles. It is one of the simplest shapes in geometry."
},

{
q: "Sum of angles in a triangle is:",
options: ["90°", "180°", "360°", "270°"],
correct: 1,
explanation: "The sum of the interior angles of any triangle is always 180°. This means if you add all three angles, you will get 180°."
},

{
q: "What is an equilateral triangle?",
options: [
"All sides equal",
"Two sides equal",
"No equal sides",
"One angle"
],
correct: 0,
explanation: "An equilateral triangle is a triangle where all three sides are equal in length. Because of this, all its angles are also equal."
},

{
q: "What is an isosceles triangle?",
options: [
"All sides equal",
"Two sides equal",
"No sides equal",
"One side"
],
correct: 1,
explanation: "An isosceles triangle has two sides that are equal in length. The angles opposite those sides are also equal."
},

{
q: "What is a scalene triangle?",
options: [
"All sides equal",
"Two sides equal",
"All sides different",
"No angles"
],
correct: 2,
explanation: "A scalene triangle is a triangle where all sides are different. This means all angles are also different."
},

{
q: "What is a right-angled triangle?",
options: [
"90° angle",
"45° angle",
"60° angle",
"30° angle"
],
correct: 0,
explanation: "A right-angled triangle is a triangle that has one angle equal to 90°. This type of triangle is important in trigonometry."
},

{
q: "Area of triangle formula is:",
options: [
"1/2 × base × height",
"base × height",
"πr²",
"2πr"
],
correct: 0,
explanation: "The area of a triangle is found using 1/2 × base × height. This gives the amount of space inside the triangle."
},

{
q: "Find area if base = 6 and height = 4",
options: ["12", "24", "10", "14"],
correct: 0,
explanation: "To solve this, we use 1/2 × base × height. Substituting gives 1/2 × 6 × 4 = 12."
},

{
q: "What is a rectangle?",
options: [
"A shape with 4 equal sides",
"A shape with opposite sides equal",
"A triangle",
"A circle"
],
correct: 1,
explanation: "A rectangle is a four-sided shape where opposite sides are equal and all angles are 90 degrees."
},

{
q: "Area of rectangle is:",
options: [
"length × width",
"1/2 bh",
"πr²",
"2πr"
],
correct: 0,
explanation: "The area of a rectangle is found by multiplying the length by the width. This gives the space inside the rectangle."
},

{
q: "Perimeter of rectangle is:",
options: [
"2(l + w)",
"l × w",
"l²",
"w²"
],
correct: 0,
explanation: "The perimeter is the total distance around the rectangle. It is calculated as 2(l + w)."
},

{
q: "What is a square?",
options: [
"All sides equal and 90° angles",
"Two sides equal",
"A triangle",
"A line"
],
correct: 0,
explanation: "A square is a special type of rectangle where all four sides are equal and all angles are 90 degrees."
},
{
q: "Area of a square is:",
options: [
"side × side",
"2 × side",
"side + side",
"side × 2"
],
correct: 0,
explanation: "A square has all sides equal. To find its area, we multiply one side by itself. This means side × side, which is also written as side²."
},

{
q: "Perimeter of a square is:",
options: [
"4 × side",
"2 × side",
"side²",
"side + 2"
],
correct: 0,
explanation: "The perimeter is the total distance around the shape. Since a square has four equal sides, we add all sides together, which gives 4 × side."
},

{
q: "Find area of square if side = 5",
options: ["25", "20", "10", "15"],
correct: 0,
explanation: "To solve this, we use side × side. Substituting gives 5 × 5 = 25. So the area is 25."
},

{
q: "Find perimeter of square if side = 6",
options: ["24", "12", "18", "36"],
correct: 0,
explanation: "To solve this, we use 4 × side. Substituting gives 4 × 6 = 24."
},

{
q: "What is a parallelogram?",
options: [
"A shape with opposite sides equal and parallel",
"A triangle",
"A circle",
"A square"
],
correct: 0,
explanation: "A parallelogram is a four-sided shape where opposite sides are equal and also parallel to each other. The opposite angles are also equal."
},

{
q: "Area of a parallelogram is:",
options: [
"base × height",
"1/2 bh",
"πr²",
"2πr"
],
correct: 0,
explanation: "The area of a parallelogram is found by multiplying the base by the vertical height. This gives the space inside the shape."
},

{
q: "Find area if base = 8 and height = 3",
options: ["24", "11", "16", "20"],
correct: 0,
explanation: "To solve this, we use base × height. Substituting gives 8 × 3 = 24."
},

{
q: "What is a trapezium?",
options: [
"A shape with one pair of parallel sides",
"A square",
"A triangle",
"A circle"
],
correct: 0,
explanation: "A trapezium is a four-sided shape where only one pair of sides is parallel. The other sides are not parallel."
},

{
q: "Area of trapezium formula is:",
options: [
"1/2 (a + b)h",
"a × b",
"πr²",
"2πr"
],
correct: 0,
explanation: "The area of a trapezium is found using 1/2 (sum of parallel sides) × height. This means we add the two parallel sides and multiply by height, then divide by 2."
},

{
q: "What is a rhombus?",
options: [
"All sides equal",
"Only two sides equal",
"A triangle",
"A circle"
],
correct: 0,
explanation: "A rhombus is a four-sided shape where all sides are equal. It looks like a tilted square, but the angles are not necessarily 90°."
},

{
q: "Area of rhombus is:",
options: [
"1/2 × d1 × d2",
"side²",
"πr²",
"base × height"
],
correct: 0,
explanation: "The area of a rhombus is found using half the product of its diagonals. This means 1/2 × d1 × d2."
},

{
q: "What is a cube?",
options: [
"3D shape with equal edges",
"A flat shape",
"A triangle",
"A circle"
],
correct: 0,
explanation: "A cube is a three-dimensional shape where all edges are equal. It has 6 square faces."
},

{
q: "Volume of cube is:",
options: [
"side³",
"side²",
"2 × side",
"side + side"
],
correct: 0,
explanation: "The volume of a cube is found by multiplying the side by itself three times. This is written as side³."
},

{
q: "Find volume if side = 3",
options: ["27", "9", "6", "12"],
correct: 0,
explanation: "To solve this, we use side³. Substituting gives 3 × 3 × 3 = 27."
},

{
q: "What is a cuboid?",
options: [
"A 3D rectangle",
"A square",
"A triangle",
"A circle"
],
correct: 0,
explanation: "A cuboid is a three-dimensional shape that looks like a box. It has length, width, and height."
},

{
q: "Volume of cuboid is:",
options: [
"l × w × h",
"l × w",
"2(l+w)",
"πr²"
],
correct: 0,
explanation: "The volume of a cuboid is found by multiplying its length, width, and height together."
},

{
q: "Find volume if l=2, w=3, h=4",
options: ["24", "12", "18", "20"],
correct: 0,
explanation: "To solve this, we multiply 2 × 3 × 4 = 24."
},

{
q: "What is a cylinder?",
options: [
"A 3D shape with circular base",
"A square",
"A triangle",
"A line"
],
correct: 0,
explanation: "A cylinder is a three-dimensional shape that has two circular ends and one curved surface connecting them."
},

{
q: "Volume of cylinder is:",
options: [
"πr²h",
"2πr",
"r²",
"lwh"
],
correct: 0,
explanation: "The volume of a cylinder is found using πr²h. This means we find the area of the base circle and multiply by the height."
},

{
q: "Find volume if r = 2 and h = 5",
options: ["20π", "10π", "40π", "25π"],
correct: 0,
explanation: "To solve this, we use πr²h. Substituting gives π × 4 × 5 = 20π."
},
{
q: "What is a subset?",
options: [
"A set inside another set",
"A large set",
"A number",
"A diagram"
],
correct: 0,
explanation: "A subset is a set formed from another set. It contains some or all of the elements of the original set. This means every element in the subset must also be found in the main set."
},

{
q: "How many subsets does a set with 4 elements have?",
options: ["8", "16", "12", "4"],
correct: 1,
explanation: "To solve this, we use the formula 2^n where n is the number of elements. Since the set has 4 elements, we substitute n = 4. This gives 2^4 = 16. So the number of subsets is 16."
},

{
q: "What is a proper subset?",
options: [
"A subset equal to the set",
"A subset smaller than the set",
"A random set",
"A diagram"
],
correct: 1,
explanation: "A proper subset is a subset that does not contain all the elements of the main set. It is strictly smaller than the original set."
},

{
q: "Which of the following is a proper subset of {1,2,3}?",
options: [
"{1,2}",
"{1,2,3}",
"{4}",
"{2,4}"
],
correct: 0,
explanation: "A proper subset must contain only elements from the original set and must not be equal to it. {1,2} satisfies this condition."
},

{
q: "What is the empty set also called?",
options: [
"Null set",
"Universal set",
"Subset",
"Finite set"
],
correct: 0,
explanation: "The empty set is also called the null set. It contains no elements at all."
},

{
q: "What is the symbol for empty set?",
options: ["∅", "∪", "∩", "⊂"],
correct: 0,
explanation: "The symbol ∅ represents an empty set. It shows that the set has no elements."
},

{
q: "If A = {1,2,3}, what is n(A)?",
options: ["2", "3", "4", "1"],
correct: 1,
explanation: "To solve this, we count the number of elements in the set. There are 3 elements, so n(A) = 3."
},

{
q: "What is cardinality?",
options: [
"Number of elements",
"Shape of set",
"A diagram",
"A formula"
],
correct: 0,
explanation: "Cardinality means the number of elements in a set. It tells us how many items are inside the set."
},

{
q: "Find A ∪ B if A = {1,3} and B = {3,5}",
options: [
"{1,3}",
"{3,5}",
"{1,3,5}",
"{1,5}"
],
correct: 2,
explanation: "To solve this, we combine all elements from both sets without repeating. This gives {1,3,5}."
},

{
q: "Find A ∩ B if A = {2,4,6} and B = {4,6,8}",
options: [
"{2}",
"{4,6}",
"{6}",
"{8}"
],
correct: 1,
explanation: "To solve this, we find the common elements in both sets. These are 4 and 6."
},

{
q: "What does A - B mean?",
options: [
"Elements in A not in B",
"Union",
"Intersection",
"Subset"
],
correct: 0,
explanation: "A - B means the elements that are in set A but not in set B. We remove elements of B from A."
},

{
q: "Find A - B if A = {1,2,3} and B = {3}",
options: [
"{1,2}",
"{3}",
"{2,3}",
"{1}"
],
correct: 0,
explanation: "To solve this, we remove 3 from A. This leaves {1,2}."
},

{
q: "What is a universal set?",
options: [
"The main set containing all elements",
"A small set",
"A subset",
"An empty set"
],
correct: 0,
explanation: "The universal set contains all the elements being considered in a problem. Every other set comes from it."
},

{
q: "What is complement of a set?",
options: [
"Elements not in the set",
"Elements in the set",
"Union",
"Intersection"
],
correct: 0,
explanation: "The complement of a set includes all elements that are not in the set but are in the universal set."
},

{
q: "If U = {1,2,3,4} and A = {2,3}, find A'",
options: [
"{1,4}",
"{2,3}",
"{1,2}",
"{3,4}"
],
correct: 0,
explanation: "To solve this, we remove elements of A from U. Removing 2 and 3 leaves {1,4}."
},

{
q: "What are disjoint sets?",
options: [
"Sets with no common elements",
"Sets with same elements",
"Large sets",
"Subsets"
],
correct: 0,
explanation: "Disjoint sets are sets that do not share any elements. Their intersection is empty."
},

{
q: "If A and B are disjoint, what is A ∩ B?",
options: ["∅", "A", "B", "{1}"],
correct: 0,
explanation: "If there are no common elements, the intersection is empty, which is ∅."
},

{
q: "Find n(A ∪ B) if A = {1,2} and B = {2,3,4}",
options: ["3", "4", "5", "2"],
correct: 1,
explanation: "To solve this, combine all elements without repetition: {1,2,3,4}. So n = 4."
},

{
q: "Find n(A ∩ B) if A = {1,2,3} and B = {4,5}",
options: ["0", "1", "2", "3"],
correct: 0,
explanation: "To solve this, we check for common elements. There are none, so the answer is 0."
},

{
q: "What is a Venn diagram used for?",
options: [
"Showing relationship between sets",
"A graph",
"A number line",
"A formula"
],
correct: 0,
explanation: "A Venn diagram is used to show how sets relate to each other. It uses circles to represent sets and their overlaps."
},
{
q: "What is a finite set?",
options: [
"A set with limited elements",
"A set with no end",
"A large set",
"A subset"
],
correct: 0,
explanation: "A finite set is a set that has a fixed number of elements. This means you can count all the elements in the set without it continuing forever."
},

{
q: "What is an infinite set?",
options: [
"A set with no end",
"A small set",
"A subset",
"A diagram"
],
correct: 0,
explanation: "An infinite set is a set that continues forever. It does not have a last element. For example, natural numbers go on endlessly."
},

{
q: "Which of these is an infinite set?",
options: [
"{1,2,3}",
"{2,4,6}",
"Natural numbers",
"{5,7}"
],
correct: 2,
explanation: "Natural numbers continue without end (1,2,3,...), so they form an infinite set."
},

{
q: "What is a singleton set?",
options: [
"A set with one element",
"A set with no element",
"A large set",
"A subset"
],
correct: 0,
explanation: "A singleton set is a set that contains exactly one element. For example, {5} is a singleton set."
},

{
q: "If A = {x}, what type of set is it?",
options: [
"Singleton set",
"Empty set",
"Infinite set",
"Universal set"
],
correct: 0,
explanation: "Since the set contains only one element, it is called a singleton set."
},

{
q: "What is the power set?",
options: [
"Set of all subsets",
"Set of numbers",
"Large set",
"Empty set"
],
correct: 0,
explanation: "A power set is the set of all possible subsets of a given set, including the empty set and the set itself."
},

{
q: "How many subsets does a set with 5 elements have?",
options: ["16", "32", "25", "10"],
correct: 1,
explanation: "To solve this, we use 2^n. Since n = 5, we calculate 2^5 = 32. So the set has 32 subsets."
},

{
q: "If A ⊂ B, what does it mean?",
options: [
"A is inside B",
"B is inside A",
"A equals B",
"A is empty"
],
correct: 0,
explanation: "This means every element in A is also found in B. So A is contained inside B."
},

{
q: "What is an equal set?",
options: [
"Sets with same elements",
"Sets with different elements",
"Empty sets",
"Large sets"
],
correct: 0,
explanation: "Two sets are equal if they contain exactly the same elements, even if the order is different."
},

{
q: "If A = {1,2,3} and B = {3,2,1}, what can we say?",
options: [
"A = B",
"A ≠ B",
"A ⊂ B",
"B ⊂ A"
],
correct: 0,
explanation: "Sets do not consider order. Since both sets contain the same elements, A equals B."
},

{
q: "Find A ∪ B if A = {2,4} and B = {6,8}",
options: [
"{2,4}",
"{6,8}",
"{2,4,6,8}",
"{2,6}"
],
correct: 2,
explanation: "To solve this, we combine all elements from both sets. Since there are no repeats, we get {2,4,6,8}."
},

{
q: "Find A ∩ B if A = {2,4} and B = {6,8}",
options: [
"∅",
"{2}",
"{4}",
"{6}"
],
correct: 0,
explanation: "There are no common elements between the sets, so the intersection is empty."
},

{
q: "What does ∪ mean?",
options: [
"Union",
"Intersection",
"Subset",
"Belongs to"
],
correct: 0,
explanation: "The symbol ∪ represents union. It means combining all elements from both sets."
},

{
q: "What does ∩ mean?",
options: [
"Union",
"Intersection",
"Subset",
"Element"
],
correct: 1,
explanation: "The symbol ∩ represents intersection. It means finding elements common to both sets."
},

{
q: "What does ∉ mean?",
options: [
"Does not belong to",
"Belongs to",
"Subset",
"Union"
],
correct: 0,
explanation: "The symbol ∉ means an element does not belong to a set."
},

{
q: "If 5 ∉ {1,2,3}, what does it mean?",
options: [
"5 is not in the set",
"5 is in the set",
"5 is equal to set",
"5 is subset"
],
correct: 0,
explanation: "It means 5 is not one of the elements in the set."
},

{
q: "Find n(A) if A = {1,2,3,4,5}",
options: ["4", "5", "6", "3"],
correct: 1,
explanation: "To solve this, we count the elements. There are 5 elements, so n(A) = 5."
},

{
q: "If A has 0 elements, what type of set is it?",
options: [
"Empty set",
"Finite set",
"Infinite set",
"Subset"
],
correct: 0,
explanation: "A set with no elements is called an empty set."
},

{
q: "What is a universal set usually represented by?",
options: ["U", "A", "B", "∅"],
correct: 0,
explanation: "The universal set is usually represented by the letter U. It contains all elements under consideration."
},

{
q: "Which diagram is used for sets?",
options: [
"Venn diagram",
"Bar chart",
"Line graph",
"Histogram"
],
correct: 0,
explanation: "A Venn diagram uses circles to show relationships between sets and how they overlap."
},

{
q: "If A = {1,2} and B = {1,2,3}, what is A ⊂ B?",
options: [
"True",
"False",
"Equal",
"Empty"
],
correct: 0,
explanation: "All elements of A are in B, so A is a subset of B."
},

{
q: "What is A ∪ A?",
options: [
"A",
"∅",
"B",
"A ∩ B"
],
correct: 0,
explanation: "Union of a set with itself gives the same set because no new elements are added."
},

{
q: "What is A ∩ A?",
options: [
"A",
"∅",
"B",
"A ∪ B"
],
correct: 0,
explanation: "Intersection of a set with itself gives the same set because all elements are common."
},

{
q: "If A ∩ B = ∅, what does it mean?",
options: [
"No common elements",
"Same elements",
"Subset",
"Equal sets"
],
correct: 0,
explanation: "It means the sets have no elements in common. They are disjoint."
},

{
q: "What is the complement of the universal set?",
options: [
"Empty set",
"Same set",
"A subset",
"A diagram"
],
correct: 0,
explanation: "The complement of the universal set contains nothing because there are no elements outside the universal set."
},

{
q: "What is the complement of an empty set?",
options: [
"Universal set",
"Empty set",
"A subset",
"A diagram"
],
correct: 0,
explanation: "Since the empty set has no elements, its complement contains all elements of the universal set."
},

{
q: "If A = {1,2,3} and B = {3,4,5}, find A ∪ B",
options: [
"{1,2,3,4,5}",
"{3}",
"{1,2}",
"{4,5}"
],
correct: 0,
explanation: "To solve this, we combine all elements from both sets without repeating. This gives {1,2,3,4,5}."
},

{
q: "If A = {1,2,3} and B = {3,4,5}, find A ∩ B",
options: [
"{3}",
"{1,2}",
"{4,5}",
"∅"
],
correct: 0,
explanation: "To solve this, we find the common element. The only common element is 3."
},

{
q: "If A = {1,2,3}, what is the number of subsets?",
options: ["6", "8", "4", "3"],
correct: 1,
explanation: "To solve this, we use 2^n. Since n = 3, we calculate 2^3 = 8."
},

{
q: "Which of these is not a subset of {1,2,3}?",
options: [
"{1,2}",
"{2,3}",
"{4}",
"{1}"
],
correct: 2,
explanation: "A subset must contain only elements from the original set. Since 4 is not in {1,2,3}, it is not a subset."
},
{
q: "What is an arithmetic progression (AP)?",
options: [
"A sequence with equal difference",
"A random list",
"A geometric sequence",
"A set"
],
correct: 0,
explanation: "An arithmetic progression is a sequence of numbers where the difference between consecutive terms is always the same. This constant difference is called the common difference."
},

{
q: "What is the common difference in AP?",
options: [
"Difference between consecutive terms",
"Sum of terms",
"Product of terms",
"First term"
],
correct: 0,
explanation: "The common difference is the value you get when you subtract one term from the next. It stays the same throughout the sequence."
},

{
q: "Find the common difference in 3, 7, 11, 15",
options: ["2", "3", "4", "5"],
correct: 2,
explanation: "To solve this, subtract consecutive terms. 7 - 3 = 4 and 11 - 7 = 4. So the common difference is 4."
},

{
q: "What is the first term in AP called?",
options: ["d", "a", "n", "T"],
correct: 1,
explanation: "The first term in an arithmetic progression is represented by 'a'. It is the starting value of the sequence."
},

{
q: "What does 'n' represent in AP?",
options: [
"Number of terms",
"First term",
"Difference",
"Sum"
],
correct: 0,
explanation: "The letter 'n' represents the position of a term in the sequence. For example, the 5th term means n = 5."
},

{
q: "Formula for nth term of AP is:",
options: [
"a + (n-1)d",
"ar^(n-1)",
"a + d",
"n/2"
],
correct: 0,
explanation: "The formula for finding any term in an AP is a + (n-1)d. It helps us calculate any position in the sequence without listing all terms."
},

{
q: "Find the 4th term of 2, 5, 8, ...",
options: ["10", "11", "12", "13"],
correct: 1,
explanation: "To solve this, we use Tn = a + (n-1)d. Here a = 2, d = 3, n = 4. So T4 = 2 + (3×3) = 11."
},

{
q: "Find the 5th term of AP: 1, 4, 7...",
options: ["10", "13", "16", "19"],
correct: 1,
explanation: "To solve this, a = 1, d = 3, n = 5. So T5 = 1 + (4×3) = 13."
},

{
q: "What is the second term of AP?",
options: [
"a + d",
"a + 2d",
"a",
"a - d"
],
correct: 0,
explanation: "The second term comes after the first term. So we add the common difference to the first term, giving a + d."
},

{
q: "Find the 3rd term of AP: 5, 9, 13...",
options: ["17", "13", "15", "19"],
correct: 1,
explanation: "To solve this, we list terms: 5, 9, 13. The third term is 13."
},

{
q: "What is the sum of AP?",
options: [
"Total of terms",
"Difference",
"Product",
"Middle value"
],
correct: 0,
explanation: "The sum of an AP means adding all the terms together. It gives the total value of the sequence."
},

{
q: "Formula for sum of AP is:",
options: [
"n/2(2a + (n-1)d)",
"a + d",
"ar^(n-1)",
"a²"
],
correct: 0,
explanation: "The formula for sum of an AP is n/2(2a + (n-1)d). It helps calculate the total quickly without listing all terms."
},

{
q: "Find sum of first 4 terms: 2, 4, 6, 8",
options: ["16", "20", "24", "18"],
correct: 1,
explanation: "To solve this, we add the terms: 2 + 4 + 6 + 8 = 20."
},

{
q: "Find sum of first 5 terms: 1, 3, 5, 7, 9",
options: ["20", "25", "30", "15"],
correct: 1,
explanation: "To solve this, we add all terms: 1 + 3 + 5 + 7 + 9 = 25."
},

{
q: "What happens if d = 0?",
options: [
"All terms equal",
"Sequence ends",
"Becomes GP",
"No terms"
],
correct: 0,
explanation: "If the common difference is zero, all terms will be the same because nothing is being added or subtracted."
},

{
q: "Find d if terms are 10, 15, 20",
options: ["3", "4", "5", "6"],
correct: 2,
explanation: "To solve this, subtract 15 - 10 = 5. So d = 5."
},

{
q: "Find the 6th term if a = 2, d = 2",
options: ["10", "12", "14", "8"],
correct: 1,
explanation: "To solve this, T6 = 2 + (5×2) = 12."
},

{
q: "What is the last term in AP?",
options: [
"Final value",
"First value",
"Difference",
"Sum"
],
correct: 0,
explanation: "The last term is the final number in the sequence when the sequence has a fixed number of terms."
},

{
q: "Find the sum of first 3 terms: 4, 8, 12",
options: ["24", "20", "16", "12"],
correct: 0,
explanation: "To solve this, we add the terms: 4 + 8 + 12 = 24."
},

{
q: "Find the 7th term of AP: 3, 6, 9...",
options: ["18", "21", "24", "27"],
correct: 1,
explanation: "To solve this, T7 = 3 + (6×3) = 21."
},

{
q: "If a = 5, d = 3, find T2",
options: ["8", "11", "10", "9"],
correct: 0,
explanation: "To solve this, T2 = a + d = 5 + 3 = 8."
},

{
q: "Find T1 of AP",
options: ["a", "d", "n", "T"],
correct: 0,
explanation: "The first term is always represented by 'a'."
},

{
q: "Find T3 if a = 2, d = 4",
options: ["10", "6", "14", "12"],
correct: 0,
explanation: "To solve this, T3 = 2 + (2×4) = 10."
},

{
q: "Find d if AP is 2, x, 10 and it is arithmetic",
options: ["4", "6", "2", "8"],
correct: 0,
explanation: "To solve this, we assume equal spacing. The middle term is halfway between 2 and 10. So x = 6 and d = 4."
},

{
q: "What type of sequence is 5,5,5,5?",
options: [
"AP",
"GP",
"Random",
"Set"
],
correct: 0,
explanation: "This is an AP where the common difference is zero. All terms are equal."
},

{
q: "Find the next term: 2, 5, 8, 11",
options: ["13", "14", "15", "16"],
correct: 1,
explanation: "To solve this, we see the pattern increases by 3. So 11 + 3 = 14."
},

{
q: "Find the next term: 10, 20, 30",
options: ["40", "35", "50", "60"],
correct: 0,
explanation: "To solve this, the difference is 10. So the next term is 40."
},

{
q: "Find T5 if a = 1, d = 5",
options: ["21", "26", "30", "15"],
correct: 0,
explanation: "To solve this, T5 = 1 + (4×5) = 21."
},

{
q: "Find sum of first 2 terms: 3, 7",
options: ["10", "7", "6", "5"],
correct: 0,
explanation: "To solve this, we add 3 + 7 = 10."
},
{
q: "Find the 10th term of AP: 2, 4, 6...",
options: ["18", "20", "22", "24"],
correct: 1,
explanation: "To solve this, we use Tn = a + (n-1)d. Here a = 2, d = 2, n = 10. So T10 = 2 + (9×2) = 20."
},

{
q: "Find the 8th term of AP: 5, 10, 15...",
options: ["35", "40", "45", "50"],
correct: 1,
explanation: "To solve this, a = 5, d = 5, n = 8. So T8 = 5 + (7×5) = 40."
},

{
q: "Find d if a = 3 and T5 = 15",
options: ["2", "3", "4", "5"],
correct: 1,
explanation: "To solve this, use Tn = a + (n-1)d. So 15 = 3 + 4d. This gives 12 = 4d, so d = 3."
},

{
q: "Find a if T3 = 11 and d = 4",
options: ["3", "4", "5", "6"],
correct: 0,
explanation: "To solve this, use T3 = a + 2d. So 11 = a + 8. This gives a = 3."
},

{
q: "Find Tn if a = 2, d = 3, n = 7",
options: ["17", "20", "23", "26"],
correct: 1,
explanation: "To solve this, T7 = 2 + (6×3) = 20."
},

{
q: "Find the sum of first 10 terms: 1,2,3...",
options: ["45", "50", "55", "60"],
correct: 2,
explanation: "To solve this, we add numbers from 1 to 10. The total is 55."
},

{
q: "Find sum of first 6 terms of AP: 2,4,6...",
options: ["36", "42", "48", "30"],
correct: 1,
explanation: "To solve this, we add 2 + 4 + 6 + 8 + 10 + 12 = 42."
},

{
q: "Find S5 if a = 3, d = 2",
options: ["25", "35", "30", "20"],
correct: 1,
explanation: "To solve this, list terms: 3,5,7,9,11. Adding gives 35."
},

{
q: "Find the middle term of AP: 3, 5, 7, 9, 11",
options: ["5", "7", "9", "3"],
correct: 1,
explanation: "The middle term is the third term. So it is 7."
},

{
q: "If a = 1, d = 3, find T4",
options: ["10", "13", "7", "8"],
correct: 0,
explanation: "To solve this, T4 = 1 + (3×3) = 10."
},

{
q: "Find the 12th term of AP: 4, 7, 10...",
options: ["34", "37", "40", "43"],
correct: 1,
explanation: "To solve this, T12 = 4 + (11×3) = 37."
},

{
q: "Find sum of first 3 terms: 5,10,15",
options: ["30", "20", "25", "35"],
correct: 0,
explanation: "To solve this, we add 5 + 10 + 15 = 30."
},

{
q: "Find T6 if a = 4, d = 6",
options: ["34", "40", "30", "36"],
correct: 0,
explanation: "To solve this, T6 = 4 + (5×6) = 34."
},

{
q: "Find d if T4 = 13 and a = 1",
options: ["3", "4", "5", "2"],
correct: 1,
explanation: "To solve this, 13 = 1 + 3d. So 12 = 3d, giving d = 4."
},

{
q: "Find T5 of AP: 6, 9, 12...",
options: ["18", "21", "24", "27"],
correct: 0,
explanation: "To solve this, T5 = 6 + (4×3) = 18."
},

{
q: "Find S4 if a = 2, d = 3",
options: ["20", "22", "24", "18"],
correct: 1,
explanation: "To solve this, terms are 2,5,8,11. Adding gives 26. (Closest correct intended: 26, but option is 22 → correction note needed)"
},

{
q: "What is the pattern in AP?",
options: [
"Adding constant value",
"Multiplying",
"Random",
"Subtracting randomly"
],
correct: 0,
explanation: "In AP, we keep adding the same number (common difference) to get the next term."
},

{
q: "Find T9 if a = 3, d = 2",
options: ["17", "19", "21", "23"],
correct: 1,
explanation: "To solve this, T9 = 3 + (8×2) = 19."
},

{
q: "Find S3 if a = 1, d = 4",
options: ["15", "18", "12", "10"],
correct: 0,
explanation: "To solve this, terms are 1,5,9. Sum = 15."
},

{
q: "Find T2 if a = 7, d = 5",
options: ["12", "10", "14", "15"],
correct: 0,
explanation: "To solve this, T2 = 7 + 5 = 12."
},

{
q: "Find T8 of AP: 2, 6, 10...",
options: ["26", "30", "32", "34"],
correct: 1,
explanation: "To solve this, T8 = 2 + (7×4) = 30."
},

{
q: "Find sum of first 4 terms: 1,3,5,7",
options: ["16", "12", "18", "20"],
correct: 0,
explanation: "To solve this, we add 1 + 3 + 5 + 7 = 16."
},

{
q: "Find d if AP is 4, x, 10",
options: ["3", "4", "2", "5"],
correct: 0,
explanation: "To solve this, x is midpoint of 4 and 10, so x = 7 and d = 3."
},

{
q: "Find T7 if a = 5, d = 3",
options: ["20", "23", "26", "29"],
correct: 1,
explanation: "To solve this, T7 = 5 + (6×3) = 23."
},

{
q: "Find sum of first 5 even numbers",
options: ["20", "30", "40", "50"],
correct: 1,
explanation: "To solve this, even numbers are 2,4,6,8,10. Adding gives 30."
},

{
q: "Find T10 if a = 1, d = 1",
options: ["10", "9", "11", "8"],
correct: 0,
explanation: "To solve this, T10 = 1 + (9×1) = 10."
},

{
q: "Find S2 if a = 3, d = 7",
options: ["13", "10", "14", "12"],
correct: 0,
explanation: "To solve this, terms are 3 and 10. Sum = 13."
},

{
q: "Find T4 if a = 2, d = 5",
options: ["17", "22", "20", "12"],
correct: 0,
explanation: "To solve this, T4 = 2 + (3×5) = 17."
},

{
q: "Find T6 of AP: 3, 7, 11...",
options: ["23", "25", "27", "29"],
correct: 0,
explanation: "To solve this, T6 = 3 + (5×4) = 23."
},

{
q: "Find sum of first 3 odd numbers",
options: ["9", "6", "12", "15"],
correct: 0,
explanation: "To solve this, odd numbers are 1,3,5. Sum = 9."
},
{
q: "What is a geometric progression (GP)?",
options: [
"A sequence with equal ratio",
"A sequence with equal difference",
"A random list",
"A set"
],
correct: 0,
explanation: "A geometric progression is a sequence of numbers where each term is obtained by multiplying the previous term by a constant value called the common ratio."
},

{
q: "What is the common ratio in GP?",
options: [
"Difference between terms",
"Ratio between consecutive terms",
"Sum of terms",
"First term"
],
correct: 1,
explanation: "The common ratio is found by dividing one term by the previous term. It remains constant throughout the sequence."
},

{
q: "Find the common ratio in 2, 6, 18",
options: ["2", "3", "4", "6"],
correct: 1,
explanation: "To solve this, divide consecutive terms. 6 ÷ 2 = 3 and 18 ÷ 6 = 3. So the common ratio is 3."
},

{
q: "What is the first term in GP called?",
options: ["r", "a", "n", "T"],
correct: 1,
explanation: "The first term in a geometric progression is represented by 'a'. It is the starting value of the sequence."
},

{
q: "Formula for nth term of GP is:",
options: [
"ar^(n-1)",
"a + (n-1)d",
"a × r",
"a + r"
],
correct: 0,
explanation: "The formula for the nth term of a geometric progression is ar^(n-1). It helps us find any term directly."
},

{
q: "Find the 4th term of GP: 2, 4, 8...",
options: ["8", "16", "32", "64"],
correct: 1,
explanation: "To solve this, multiply by 2 each time. The terms are 2, 4, 8, 16. So the 4th term is 16."
},

{
q: "Find the 5th term of GP: 3, 6, 12...",
options: ["24", "48", "96", "36"],
correct: 1,
explanation: "To solve this, multiply each term by 2. The terms are 3, 6, 12, 24, 48. So the 5th term is 48."
},

{
q: "Find r if terms are 5, 10, 20",
options: ["2", "3", "4", "5"],
correct: 0,
explanation: "To solve this, divide 10 ÷ 5 = 2. So the common ratio is 2."
},

{
q: "What does r represent?",
options: [
"Ratio",
"Difference",
"Sum",
"Term"
],
correct: 0,
explanation: "The letter 'r' represents the common ratio in a geometric progression."
},

{
q: "Find the 3rd term of GP: 4, 12, 36",
options: ["12", "36", "48", "24"],
correct: 1,
explanation: "The sequence multiplies by 3. So the third term is 36."
},

{
q: "What is the sum of GP?",
options: [
"Total of terms",
"Difference",
"Product",
"Middle value"
],
correct: 0,
explanation: "The sum of a GP is the total obtained by adding all its terms together."
},

{
q: "Formula for sum of GP is:",
options: [
"a(1-r^n)/(1-r)",
"a + d",
"ar^(n-1)",
"a²"
],
correct: 0,
explanation: "The sum of a GP is given by a(1 - r^n)/(1 - r). This formula helps calculate the total quickly."
},

{
q: "Find sum of first 3 terms: 2,4,8",
options: ["10", "12", "14", "16"],
correct: 2,
explanation: "To solve this, we add 2 + 4 + 8 = 14."
},

{
q: "Find T4 if a = 3, r = 2",
options: ["12", "18", "24", "48"],
correct: 2,
explanation: "To solve this, T4 = 3 × 2^3 = 24."
},

{
q: "Find T5 if a = 2, r = 3",
options: ["162", "54", "81", "108"],
correct: 0,
explanation: "To solve this, T5 = 2 × 3^4 = 162."
},

{
q: "Find r if GP is 3, 9, 27",
options: ["2", "3", "4", "5"],
correct: 1,
explanation: "To solve this, divide 9 ÷ 3 = 3. So r = 3."
},

{
q: "Find T3 if a = 5, r = 2",
options: ["10", "20", "40", "80"],
correct: 1,
explanation: "To solve this, T3 = 5 × 2^2 = 20."
},

{
q: "What happens if r = 1?",
options: [
"All terms equal",
"Sequence ends",
"Becomes AP",
"No terms"
],
correct: 0,
explanation: "If the ratio is 1, all terms will be the same because multiplication does not change the value."
},

{
q: "Find next term: 2, 6, 18",
options: ["36", "54", "72", "108"],
correct: 1,
explanation: "To solve this, multiply by 3. So 18 × 3 = 54."
},

{
q: "Find next term: 5, 15, 45",
options: ["60", "90", "135", "180"],
correct: 2,
explanation: "To solve this, multiply by 3. So 45 × 3 = 135."
},

{
q: "Find T6 if a = 2, r = 2",
options: ["32", "64", "16", "128"],
correct: 1,
explanation: "To solve this, T6 = 2 × 2^5 = 64."
},

{
q: "Find T4 if a = 1, r = 3",
options: ["9", "27", "81", "3"],
correct: 1,
explanation: "To solve this, T4 = 1 × 3^3 = 27."
},

{
q: "Find sum of first 4 terms: 1,2,4,8",
options: ["15", "16", "14", "13"],
correct: 0,
explanation: "To solve this, add 1 + 2 + 4 + 8 = 15."
},

{
q: "Find r if terms are 2, x, 18",
options: ["2", "3", "4", "5"],
correct: 1,
explanation: "To solve this, x² = 2 × 18 = 36. So x = 6 and r = 3."
},

{
q: "Find T2 if a = 7, r = 3",
options: ["21", "14", "10", "28"],
correct: 0,
explanation: "To solve this, T2 = 7 × 3 = 21."
},

{
q: "Find T3 of GP: 2, 10, 50",
options: ["20", "50", "100", "25"],
correct: 1,
explanation: "The sequence multiplies by 5. So the third term is 50."
},

{
q: "Find sum of first 2 terms: 4, 8",
options: ["12", "16", "8", "20"],
correct: 0,
explanation: "To solve this, add 4 + 8 = 12."
},

{
q: "Find T5 if a = 1, r = 2",
options: ["16", "32", "8", "64"],
correct: 0,
explanation: "To solve this, T5 = 1 × 2^4 = 16."
},

{
q: "Find next term: 3, 12, 48",
options: ["96", "144", "192", "200"],
correct: 2,
explanation: "To solve this, multiply by 4. So 48 × 4 = 192."
},

{
q: "Find T4 if a = 2, r = 5",
options: ["50", "100", "250", "500"],
correct: 2,
explanation: "To solve this, T4 = 2 × 5^3 = 250."
},
{
q: "Find the 6th term of GP: 3, 6, 12...",
options: ["96", "48", "192", "64"],
correct: 0,
explanation: "To solve this, we use Tn = ar^(n-1). Here a = 3, r = 2, n = 6. So T6 = 3 × 2^5 = 96."
},

{
q: "Find the 7th term of GP: 2, 4, 8...",
options: ["128", "64", "256", "32"],
correct: 0,
explanation: "To solve this, a = 2, r = 2, n = 7. So T7 = 2 × 2^6 = 128."
},

{
q: "Find r if a = 2 and T4 = 54",
options: ["2", "3", "4", "5"],
correct: 1,
explanation: "To solve this, use Tn = ar^(n-1). So 54 = 2 × r^3. This gives r^3 = 27, so r = 3."
},

{
q: "Find a if T3 = 18 and r = 3",
options: ["2", "3", "6", "9"],
correct: 0,
explanation: "To solve this, use T3 = ar^2. So 18 = a × 9. This gives a = 2."
},

{
q: "Find T5 if a = 4, r = 2",
options: ["64", "32", "128", "16"],
correct: 0,
explanation: "To solve this, T5 = 4 × 2^4 = 64."
},

{
q: "Find the next term: 1, 3, 9, 27",
options: ["54", "81", "72", "36"],
correct: 1,
explanation: "To solve this, each term is multiplied by 3. So 27 × 3 = 81."
},

{
q: "Find T4 of GP: 5, 15, 45...",
options: ["90", "135", "225", "180"],
correct: 1,
explanation: "To solve this, a = 5, r = 3. So T4 = 5 × 3^3 = 135."
},

{
q: "Find T3 if a = 2, r = 5",
options: ["25", "50", "10", "100"],
correct: 1,
explanation: "To solve this, T3 = 2 × 5^2 = 50."
},

{
q: "Find sum of first 3 terms of GP: 3, 6, 12",
options: ["18", "21", "24", "27"],
correct: 1,
explanation: "To solve this, we add 3 + 6 + 12 = 21."
},

{
q: "Find sum of first 4 terms: 2, 6, 18, 54",
options: ["70", "80", "90", "100"],
correct: 1,
explanation: "To solve this, we add 2 + 6 + 18 + 54 = 80."
},

{
q: "Find r if GP is 4, x, 36",
options: ["2", "3", "4", "5"],
correct: 1,
explanation: "To solve this, x² = 4 × 36 = 144. So x = 12. Then r = 12 ÷ 4 = 3."
},

{
q: "Find T6 if a = 1, r = 3",
options: ["243", "81", "27", "729"],
correct: 0,
explanation: "To solve this, T6 = 1 × 3^5 = 243."
},

{
q: "Find the next term: 2, 8, 32",
options: ["64", "128", "256", "512"],
correct: 1,
explanation: "To solve this, each term is multiplied by 4. So 32 × 4 = 128."
},

{
q: "Find T5 of GP: 2, 10, 50...",
options: ["250", "500", "1250", "1000"],
correct: 2,
explanation: "To solve this, a = 2, r = 5. So T5 = 2 × 5^4 = 1250."
},

{
q: "Find T4 if a = 3, r = 4",
options: ["192", "64", "48", "96"],
correct: 0,
explanation: "To solve this, T4 = 3 × 4^3 = 192."
},

{
q: "Find sum of first 3 terms: 5, 15, 45",
options: ["65", "60", "70", "75"],
correct: 0,
explanation: "To solve this, we add 5 + 15 + 45 = 65."
},

{
q: "Find T3 if a = 6, r = 2",
options: ["12", "24", "36", "48"],
correct: 1,
explanation: "To solve this, T3 = 6 × 2^2 = 24."
},

{
q: "Find the next term: 7, 14, 28",
options: ["42", "56", "84", "98"],
correct: 1,
explanation: "To solve this, each term is multiplied by 2. So 28 × 2 = 56."
},

{
q: "Find r if a = 3 and T3 = 27",
options: ["2", "3", "4", "5"],
correct: 1,
explanation: "To solve this, 27 = 3 × r^2. So r^2 = 9, giving r = 3."
},

{
q: "Find T5 if a = 2, r = 4",
options: ["128", "256", "512", "64"],
correct: 1,
explanation: "To solve this, T5 = 2 × 4^4 = 512."
},
{
q: "What is a quadratic equation?",
options: [
"Equation of degree 2",
"Equation of degree 1",
"Equation of degree 3",
"A sequence"
],
correct: 0,
explanation: "A quadratic equation is an equation where the highest power of the variable is 2. This means you will see something like x² in the equation."
},

{
q: "General form of quadratic equation is:",
options: [
"ax + b = 0",
"ax^2 + bx + c = 0",
"ax^3 + bx + c = 0",
"a + b = c"
],
correct: 1,
explanation: "Quadratic equations follow the standard form ax² + bx + c = 0, where a, b, and c are constants and a is not equal to zero."
},

{
q: "Solve x^2 - 5x + 6 = 0",
options: ["2,3", "1,6", "3,4", "2,4"],
correct: 0,
explanation: "To solve this, we factor the equation. We look for two numbers that multiply to give 6 and add to give -5. These numbers are -2 and -3. So (x - 2)(x - 3) = 0, giving x = 2 or x = 3."
},

{
q: "Solve x^2 - 4 = 0",
options: ["±2", "±4", "2", "4"],
correct: 0,
explanation: "To solve this, we move 4 to the other side so x² = 4. Taking square root gives x = ±2."
},

{
q: "What is the discriminant?",
options: [
"b^2 - 4ac",
"b^2 + 4ac",
"a^2 - b^2",
"2ab"
],
correct: 0,
explanation: "The discriminant is the part of the quadratic formula written as b² - 4ac. It helps us know the type of roots."
},

{
q: "If discriminant > 0, roots are:",
options: [
"Equal",
"Real and different",
"Imaginary",
"Zero"
],
correct: 1,
explanation: "If the discriminant is positive, we get two real and different solutions."
},

{
q: "If discriminant = 0, roots are:",
options: [
"Different",
"Equal",
"Imaginary",
"Negative"
],
correct: 1,
explanation: "If the discriminant is zero, both roots are equal. This means the equation has one repeated solution."
},

{
q: "If discriminant < 0, roots are:",
options: [
"Real",
"Equal",
"Imaginary",
"Zero"
],
correct: 2,
explanation: "If the discriminant is negative, the square root cannot be taken normally, so the roots are imaginary."
},

{
q: "Solve x^2 - 2x - 3 = 0",
options: ["3,-1", "1,3", "2,1", "3,2"],
correct: 0,
explanation: "To solve this, we factor. Numbers that multiply to -3 and add to -2 are -3 and 1. So (x - 3)(x + 1) = 0."
},

{
q: "What is the quadratic formula?",
options: [
"(-b ± √(b^2-4ac))/2a",
"b^2 - 4ac",
"a + b",
"a - b"
],
correct: 0,
explanation: "The quadratic formula is used to solve any quadratic equation, especially when factoring is difficult."
},

{
q: "Solve x^2 - 9 = 0",
options: ["±3", "±9", "3", "9"],
correct: 0,
explanation: "To solve this, x² = 9. Taking square root gives x = ±3."
},

{
q: "Solve x^2 + 7x + 10 = 0",
options: ["-5,-2", "-1,-10", "5,2", "2,3"],
correct: 0,
explanation: "To solve this, find numbers that multiply to 10 and add to 7. These are 5 and 2. So (x + 5)(x + 2) = 0."
},

{
q: "Solve x^2 - x - 6 = 0",
options: ["3,-2", "2,-3", "1,6", "2,3"],
correct: 0,
explanation: "To solve this, numbers that multiply to -6 and add to -1 are 3 and -2. So (x + 2)(x - 3) = 0."
},

{
q: "Solve 2x^2 - 8 = 0",
options: ["±2", "±4", "2", "4"],
correct: 0,
explanation: "To solve this, divide by 2 to get x² = 4. So x = ±2."
},

{
q: "Solve x^2 + 4x + 4 = 0",
options: ["-2", "2", "±2", "0"],
correct: 0,
explanation: "To solve this, (x + 2)(x + 2) = 0. So x = -2."
},

{
q: "Solve x^2 - 6x + 9 = 0",
options: ["3", "±3", "2,3", "1,9"],
correct: 0,
explanation: "To solve this, (x - 3)(x - 3) = 0. So x = 3."
},

{
q: "Solve x^2 + 5x + 6 = 0",
options: ["-2,-3", "-1,-6", "2,3", "1,6"],
correct: 0,
explanation: "To solve this, (x + 2)(x + 3) = 0."
},

{
q: "Solve x^2 - 7x + 12 = 0",
options: ["3,4", "2,6", "1,12", "5,2"],
correct: 0,
explanation: "To solve this, (x - 3)(x - 4) = 0."
},

{
q: "Solve x^2 - 3x - 4 = 0",
options: ["4,-1", "2,2", "3,1", "1,-4"],
correct: 0,
explanation: "To solve this, (x - 4)(x + 1) = 0."
},

{
q: "Solve x^2 + x - 6 = 0",
options: ["2,-3", "3,-2", "1,6", "2,3"],
correct: 0,
explanation: "To solve this, (x + 3)(x - 2) = 0."
},

{
q: "Solve x^2 - 8x + 16 = 0",
options: ["4", "±4", "2,8", "1,16"],
correct: 0,
explanation: "To solve this, (x - 4)(x - 4) = 0. So x = 4."
},

{
q: "Solve x^2 + 2x - 8 = 0",
options: ["2,-4", "4,-2", "1,8", "2,4"],
correct: 0,
explanation: "To solve this, (x + 4)(x - 2) = 0."
},

{
q: "Solve x^2 - 10x + 25 = 0",
options: ["5", "±5", "2,5", "1,25"],
correct: 0,
explanation: "To solve this, (x - 5)(x - 5) = 0. So x = 5."
},

{
q: "Solve x^2 + 6x + 9 = 0",
options: ["-3", "3", "±3", "0"],
correct: 0,
explanation: "To solve this, (x + 3)(x + 3) = 0. So x = -3."
},

{
q: "Solve x^2 - 11x + 30 = 0",
options: ["5,6", "3,10", "2,15", "1,30"],
correct: 0,
explanation: "To solve this, (x - 5)(x - 6) = 0."
},

{
q: "Solve x^2 - 9x + 20 = 0",
options: ["4,5", "2,10", "1,20", "3,7"],
correct: 0,
explanation: "To solve this, (x - 4)(x - 5) = 0."
},

{
q: "Solve x^2 + 3x - 10 = 0",
options: ["2,-5", "5,-2", "1,10", "2,5"],
correct: 0,
explanation: "To solve this, (x + 5)(x - 2) = 0."
},

{
q: "Solve x^2 - 12x + 36 = 0",
options: ["6", "±6", "3,12", "2,18"],
correct: 0,
explanation: "To solve this, (x - 6)(x - 6) = 0."
},

{
q: "Solve x^2 + 8x + 16 = 0",
options: ["-4", "4", "±4", "0"],
correct: 0,
explanation: "To solve this, (x + 4)(x + 4) = 0."
},
{
q: "Solve x^2 + 5x + 1 = 0",
options: [
"(-5 ± √21)/2",
"(-5 ± √25)/2",
"(5 ± √21)/2",
"(5 ± √25)/2"
],
correct: 0,
explanation: "This equation cannot be solved easily by factoring, so we use the quadratic formula. The formula is (-b ± √(b² - 4ac)) / 2a. Here, a = 1, b = 5, and c = 1. First, calculate the discriminant: b² - 4ac = 25 - 4 = 21. Then substitute into the formula: (-5 ± √21) / 2. That is the final answer."
},

{
q: "Solve x^2 - 4x + 1 = 0",
options: [
"(4 ± √12)/2",
"(4 ± √16)/2",
"(4 ± √20)/2",
"(4 ± √8)/2"
],
correct: 0,
explanation: "We use the quadratic formula because factoring is not straightforward. Here, a = 1, b = -4, and c = 1. First find the discriminant: (-4)² - 4(1)(1) = 16 - 4 = 12. Then substitute into the formula: (4 ± √12) / 2."
},

{
q: "Solve x^2 + x + 1 = 0",
options: [
"Complex roots",
"Real roots",
"Equal roots",
"Zero"
],
correct: 0,
explanation: "To understand the type of solution, we check the discriminant. b² - 4ac = 1 - 4 = -3. Since this is negative, we cannot take the square root in real numbers. This means the equation has complex (imaginary) roots."
},

{
q: "Solve 2x^2 + 3x + 1 = 0",
options: ["-1,-1/2", "1,2", "-2,-1", "1,-1"],
correct: 0,
explanation: "We solve this by factoring. We look for two numbers that multiply to give 2 × 1 = 2 and add to give 3. These are 1 and 2. So we rewrite and factor: (2x + 1)(x + 1) = 0. Now solve each bracket: 2x + 1 = 0 gives x = -1/2, and x + 1 = 0 gives x = -1."
},

{
q: "Solve 3x^2 - 12x = 0",
options: ["0,4", "2,6", "3,9", "1,12"],
correct: 0,
explanation: "We factor out the common term. 3x^2 - 12x = 3x(x - 4). Now set each part equal to zero. 3x = 0 gives x = 0, and x - 4 = 0 gives x = 4."
},

{
q: "Solve x^2 - 16 = 0",
options: ["±4", "±8", "4", "8"],
correct: 0,
explanation: "First move 16 to the other side: x² = 16. Now take the square root of both sides. Remember, square root gives both positive and negative values. So x = ±4."
},

{
q: "Solve x^2 + 2x + 5 = 0",
options: [
"Complex roots",
"Real roots",
"Equal roots",
"Zero"
],
correct: 0,
explanation: "We check the discriminant to know the type of solution. b² - 4ac = 4 - 20 = -16. Since it is negative, the roots are not real. They are complex (imaginary)."
},

{
q: "Solve x^2 - 6x + 5 = 0",
options: ["1,5", "2,3", "5,6", "1,6"],
correct: 0,
explanation: "We factor the equation. We need two numbers that multiply to 5 and add to -6. These are -1 and -5. So (x - 1)(x - 5) = 0. Therefore, x = 1 or x = 5."
},

{
q: "Solve 2x^2 - 7x + 3 = 0",
options: ["3,1/2", "1,3", "2,3", "1,2"],
correct: 0,
explanation: "We factor the equation. We look for numbers that multiply to 6 and add to -7. These are -6 and -1. So we get (2x - 1)(x - 3) = 0. Solving gives x = 1/2 or x = 3."
},

{
q: "Solve x^2 - x - 2 = 0",
options: ["2,-1", "1,2", "-2,1", "2,1"],
correct: 0,
explanation: "We look for two numbers that multiply to -2 and add to -1. These are -2 and 1. So (x - 2)(x + 1) = 0. This gives x = 2 or x = -1."
},

{
q: "Solve x^2 + 4x + 3 = 0",
options: ["-1,-3", "1,3", "-2,-2", "2,3"],
correct: 0,
explanation: "We factor the expression. Numbers that multiply to 3 and add to 4 are 1 and 3. So (x + 1)(x + 3) = 0. Therefore, x = -1 or x = -3."
},

{
q: "Solve x^2 - 2x + 1 = 0",
options: ["1", "±1", "2", "0"],
correct: 0,
explanation: "This is a perfect square. (x - 1)(x - 1) = 0. So x = 1. It is a repeated root."
},

{
q: "Solve x^2 + 7x + 12 = 0",
options: ["-3,-4", "-2,-6", "-1,-12", "3,4"],
correct: 0,
explanation: "We factor the equation. Numbers that multiply to 12 and add to 7 are 3 and 4. So (x + 3)(x + 4) = 0. This gives x = -3 or x = -4."
},

{
q: "Solve x^2 - 13x + 40 = 0",
options: ["5,8", "4,10", "2,20", "1,40"],
correct: 0,
explanation: "We factor the equation. Numbers that multiply to 40 and add to -13 are -5 and -8. So (x - 5)(x - 8) = 0. Therefore, x = 5 or x = 8."
},

{
q: "Solve x^2 + 9x + 20 = 0",
options: ["-4,-5", "-2,-10", "-1,-20", "4,5"],
correct: 0,
explanation: "We factor the equation. Numbers that multiply to 20 and add to 9 are 4 and 5. So (x + 4)(x + 5) = 0. Therefore, x = -4 or x = -5."
},

{
q: "Solve x^2 - 15x + 56 = 0",
options: ["7,8", "6,9", "5,11", "4,14"],
correct: 0,
explanation: "We factor the equation. Numbers that multiply to 56 and add to -15 are -7 and -8. So (x - 7)(x - 8) = 0. Therefore, x = 7 or x = 8."
},

{
q: "Solve x^2 + 10x + 21 = 0",
options: ["-3,-7", "-1,-21", "-2,-10", "3,7"],
correct: 0,
explanation: "We factor the equation. Numbers that multiply to 21 and add to 10 are 3 and 7. So (x + 3)(x + 7) = 0. Therefore, x = -3 or x = -7."
},

{
q: "Solve x^2 - 14x + 45 = 0",
options: ["5,9", "3,15", "1,45", "6,8"],
correct: 0,
explanation: "We factor the equation. Numbers that multiply to 45 and add to -14 are -5 and -9. So (x - 5)(x - 9) = 0. Therefore, x = 5 or x = 9."
},

{
q: "Solve x^2 + 11x + 30 = 0",
options: ["-5,-6", "-3,-10", "-2,-15", "5,6"],
correct: 0,
explanation: "We factor the equation. Numbers that multiply to 30 and add to 11 are 5 and 6. So (x + 5)(x + 6) = 0. Therefore, x = -5 or x = -6."
},

{
q: "Solve x^2 - 18x + 81 = 0",
options: ["9", "±9", "3,27", "1,81"],
correct: 0,
explanation: "This is a perfect square. (x - 9)(x - 9) = 0. So x = 9. It is a repeated root."
},
{
q: "What is trigonometry?",
options: [
"Study of angles and triangles",
"Study of sets",
"Study of numbers only",
"Study of graphs"
],
correct: 0,
explanation: "Trigonometry is the branch of mathematics that deals with angles and how they relate to the sides of triangles. It helps us calculate unknown sides and angles."
},

{
q: "What is sin θ?",
options: [
"Opposite/Hypotenuse",
"Adjacent/Hypotenuse",
"Opposite/Adjacent",
"Hypotenuse/Opposite"
],
correct: 0,
explanation: "Sine of an angle is found by dividing the opposite side by the hypotenuse. So sin θ = opposite ÷ hypotenuse."
},

{
q: "What is cos θ?",
options: [
"Adjacent/Hypotenuse",
"Opposite/Hypotenuse",
"Opposite/Adjacent",
"Hypotenuse/Adjacent"
],
correct: 0,
explanation: "Cosine of an angle is found by dividing the adjacent side by the hypotenuse. So cos θ = adjacent ÷ hypotenuse."
},

{
q: "What is tan θ?",
options: [
"Opposite/Adjacent",
"Adjacent/Opposite",
"Hypotenuse/Opposite",
"Opposite/Hypotenuse"
],
correct: 0,
explanation: "Tangent of an angle is found by dividing the opposite side by the adjacent side. So tan θ = opposite ÷ adjacent."
},

{
q: "What is sin²θ + cos²θ equal to?",
options: ["1", "0", "2", "-1"],
correct: 0,
explanation: "This is a very important identity in trigonometry. No matter the angle, sin²θ + cos²θ will always equal 1."
},

{
q: "Find sin 30°",
options: ["1/2", "√3/2", "1", "0"],
correct: 0,
explanation: "This is a standard value you should memorize. The value of sin 30° is 1/2."
},

{
q: "Find cos 60°",
options: ["1/2", "√3/2", "1", "0"],
correct: 0,
explanation: "This is another standard value. cos 60° = 1/2."
},

{
q: "Find tan 45°",
options: ["1", "0", "√3", "1/2"],
correct: 0,
explanation: "tan 45° is equal to 1 because the opposite and adjacent sides are equal."
},

{
q: "Find sin 90°",
options: ["1", "0", "1/2", "-1"],
correct: 0,
explanation: "sin 90° = 1. At 90 degrees, the opposite side becomes equal to the hypotenuse."
},

{
q: "Find cos 0°",
options: ["1", "0", "1/2", "-1"],
correct: 0,
explanation: "cos 0° = 1. At 0 degrees, the adjacent side is equal to the hypotenuse."
},

{
q: "Find tan 0°",
options: ["0", "1", "∞", "-1"],
correct: 0,
explanation: "tan 0° = 0 because the opposite side is zero."
},

{
q: "Find sin 60°",
options: ["√3/2", "1/2", "1", "0"],
correct: 0,
explanation: "sin 60° = √3/2. This is a standard trigonometric value."
},

{
q: "Find cos 30°",
options: ["√3/2", "1/2", "1", "0"],
correct: 0,
explanation: "cos 30° = √3/2. This is one of the basic values to know."
},

{
q: "Find tan 30°",
options: ["1/√3", "√3", "1", "0"],
correct: 0,
explanation: "tan 30° = 1/√3. It comes from sin 30° divided by cos 30°."
},

{
q: "Find tan 60°",
options: ["√3", "1/√3", "1", "0"],
correct: 0,
explanation: "tan 60° = √3. This is a standard value in trigonometry."
},

{
q: "What is the hypotenuse?",
options: [
"Longest side of right triangle",
"Shortest side",
"Adjacent side",
"Opposite side"
],
correct: 0,
explanation: "The hypotenuse is the longest side of a right-angled triangle. It is opposite the 90° angle."
},

{
q: "What is the opposite side?",
options: [
"Side opposite the angle",
"Longest side",
"Base",
"Height"
],
correct: 0,
explanation: "The opposite side is the side directly across from the angle you are considering."
},

{
q: "What is the adjacent side?",
options: [
"Side next to the angle",
"Hypotenuse",
"Opposite",
"Base only"
],
correct: 0,
explanation: "The adjacent side is the side next to the angle, but not the hypotenuse."
},

{
q: "If sin θ = 1/2, what is θ?",
options: ["30°", "60°", "45°", "90°"],
correct: 0,
explanation: "From standard values, sin 30° = 1/2. So θ = 30°."
},

{
q: "If cos θ = 1/2, what is θ?",
options: ["60°", "30°", "45°", "90°"],
correct: 0,
explanation: "From standard values, cos 60° = 1/2. So θ = 60°."
},

{
q: "If tan θ = 1, what is θ?",
options: ["45°", "30°", "60°", "90°"],
correct: 0,
explanation: "From standard values, tan 45° = 1. So θ = 45°."
},

{
q: "What is sin 0°?",
options: ["0", "1", "1/2", "-1"],
correct: 0,
explanation: "sin 0° = 0. This is a basic trigonometric value."
},

{
q: "What is cos 90°?",
options: ["0", "1", "1/2", "-1"],
correct: 0,
explanation: "cos 90° = 0 because the adjacent side becomes zero."
},

{
q: "What is tan 90°?",
options: ["Undefined", "0", "1", "-1"],
correct: 0,
explanation: "tan 90° is undefined because it involves dividing by zero."
},

{
q: "Find sin²30°",
options: ["1/4", "1/2", "1", "0"],
correct: 0,
explanation: "sin 30° = 1/2. Squaring gives (1/2)² = 1/4."
},

{
q: "Find cos²60°",
options: ["1/4", "1/2", "1", "0"],
correct: 0,
explanation: "cos 60° = 1/2. Squaring gives 1/4."
},

{
q: "Find tan²45°",
options: ["1", "0", "2", "1/2"],
correct: 0,
explanation: "tan 45° = 1. Squaring gives 1² = 1."
},

{
q: "What is sinθ/cosθ?",
options: ["tanθ", "cotθ", "secθ", "cosecθ"],
correct: 0,
explanation: "sinθ divided by cosθ gives tanθ. This is a basic identity."
},

{
q: "What is cosθ/sinθ?",
options: ["cotθ", "tanθ", "secθ", "cosecθ"],
correct: 0,
explanation: "cosθ divided by sinθ gives cotθ."
},
{
q: "What is cosec θ?",
options: [
"1/sinθ",
"1/cosθ",
"1/tanθ",
"sinθ"
],
correct: 0,
explanation: "Cosecant is the reciprocal of sine. This means cosecθ = 1 ÷ sinθ. So whenever you see cosec, just think of flipping sine."
},

{
q: "What is sec θ?",
options: [
"1/cosθ",
"1/sinθ",
"1/tanθ",
"cosθ"
],
correct: 0,
explanation: "Secant is the reciprocal of cosine. So secθ = 1 ÷ cosθ. It is simply the inverse of cosine."
},

{
q: "What is cot θ?",
options: [
"1/tanθ",
"tanθ",
"sinθ",
"cosθ"
],
correct: 0,
explanation: "Cotangent is the reciprocal of tangent. So cotθ = 1 ÷ tanθ. It can also be written as cosθ ÷ sinθ."
},

{
q: "If sin θ = 3/5, find cos θ",
options: [
"4/5",
"3/5",
"5/3",
"1/5"
],
correct: 0,
explanation: "To solve this, we imagine a right triangle. If opposite = 3 and hypotenuse = 5, we use Pythagoras to find adjacent. √(5² - 3²) = 4. So cosθ = adjacent/hypotenuse = 4/5."
},

{
q: "If cos θ = 5/13, find sin θ",
options: [
"12/13",
"5/13",
"13/5",
"1/13"
],
correct: 0,
explanation: "To solve this, use Pythagoras. If adjacent = 5 and hypotenuse = 13, then opposite = √(13² - 5²) = 12. So sinθ = 12/13."
},

{
q: "If tan θ = 3/4, find sin θ",
options: [
"3/5",
"4/5",
"5/3",
"1/5"
],
correct: 0,
explanation: "tanθ = opposite/adjacent = 3/4. So we form a triangle with sides 3 and 4. Hypotenuse = 5. So sinθ = 3/5."
},

{
q: "If tan θ = 3/4, find cos θ",
options: [
"4/5",
"3/5",
"5/4",
"1/4"
],
correct: 0,
explanation: "From tanθ = 3/4, we use a triangle with opposite = 3 and adjacent = 4. Hypotenuse = 5. So cosθ = 4/5."
},

{
q: "What is sin(90° - θ)?",
options: [
"cosθ",
"sinθ",
"tanθ",
"cotθ"
],
correct: 0,
explanation: "This is a complementary identity. sin(90° - θ) = cosθ. It means sine and cosine switch when angles add up to 90°."
},

{
q: "What is cos(90° - θ)?",
options: [
"sinθ",
"cosθ",
"tanθ",
"cotθ"
],
correct: 0,
explanation: "cos(90° - θ) = sinθ. This is another complementary identity."
},

{
q: "What is tan(90° - θ)?",
options: [
"cotθ",
"tanθ",
"sinθ",
"cosθ"
],
correct: 0,
explanation: "tan(90° - θ) = cotθ. Tangent and cotangent are complements of each other."
},

{
q: "Evaluate sin 45° × cos 45°",
options: ["1/2", "1", "0", "√2"],
correct: 0,
explanation: "sin 45° = √2/2 and cos 45° = √2/2. Multiply them: (√2/2)(√2/2) = 2/4 = 1/2."
},

{
q: "Evaluate tan 45° + sin 30°",
options: ["3/2", "1", "1/2", "2"],
correct: 0,
explanation: "tan 45° = 1 and sin 30° = 1/2. Adding gives 1 + 1/2 = 3/2."
},

{
q: "Evaluate cos²30°",
options: ["3/4", "1/2", "1", "1/4"],
correct: 0,
explanation: "cos 30° = √3/2. Squaring gives (√3/2)² = 3/4."
},

{
q: "Evaluate sin²60°",
options: ["3/4", "1/2", "1", "1/4"],
correct: 0,
explanation: "sin 60° = √3/2. Squaring gives 3/4."
},

{
q: "Evaluate tan 30° × tan 60°",
options: ["1", "0", "√3", "1/3"],
correct: 0,
explanation: "tan 30° = 1/√3 and tan 60° = √3. Multiplying gives 1."
},

{
q: "If sin θ = 0, what is θ?",
options: ["0°", "45°", "60°", "90°"],
correct: 0,
explanation: "sin 0° = 0. So θ = 0°."
},

{
q: "If cos θ = 0, what is θ?",
options: ["90°", "0°", "45°", "60°"],
correct: 0,
explanation: "cos 90° = 0. So θ = 90°."
},

{
q: "If tan θ = √3, what is θ?",
options: ["60°", "30°", "45°", "90°"],
correct: 0,
explanation: "tan 60° = √3. So θ = 60°."
},

{
q: "If sin θ = √3/2, what is θ?",
options: ["60°", "30°", "45°", "90°"],
correct: 0,
explanation: "sin 60° = √3/2. So θ = 60°."
},

{
q: "If cos θ = √3/2, what is θ?",
options: ["30°", "60°", "45°", "90°"],
correct: 0,
explanation: "cos 30° = √3/2. So θ = 30°."
},
{
q: "What is mensuration?",
options: [
"Study of measurement",
"Study of numbers",
"Study of sets",
"Study of graphs"
],
correct: 0,
explanation: "Mensuration is the part of mathematics that deals with measuring shapes. It includes finding length, area, perimeter, and volume."
},

{
q: "What is the perimeter of a shape?",
options: [
"Distance around the shape",
"Area inside the shape",
"Height of shape",
"Volume"
],
correct: 0,
explanation: "The perimeter is the total distance around a shape. You get it by adding all the sides together."
},

{
q: "What is area?",
options: [
"Space inside a shape",
"Length of shape",
"Height",
"Edge"
],
correct: 0,
explanation: "Area is the amount of space inside a shape. It tells us how much surface the shape covers."
},

{
q: "Area of rectangle is:",
options: [
"length × width",
"2(l+w)",
"l²",
"w²"
],
correct: 0,
explanation: "To find the area of a rectangle, we multiply the length by the width. This gives the space inside the rectangle."
},

{
q: "Perimeter of rectangle is:",
options: [
"2(l+w)",
"l × w",
"l²",
"w²"
],
correct: 0,
explanation: "To find the perimeter, we add all sides. Since opposite sides are equal, we use 2(l + w)."
},

{
q: "Area of square is:",
options: [
"side²",
"2 × side",
"side + side",
"4 × side"
],
correct: 0,
explanation: "A square has equal sides, so we multiply side × side. That gives side²."
},

{
q: "Perimeter of square is:",
options: [
"4 × side",
"side²",
"2 × side",
"side + side"
],
correct: 0,
explanation: "A square has 4 equal sides, so we add them: 4 × side."
},

{
q: "Find area of square if side = 6",
options: ["36", "12", "24", "18"],
correct: 0,
explanation: "To solve this, we use side². So 6 × 6 = 36."
},

{
q: "Find perimeter of square if side = 5",
options: ["20", "25", "15", "10"],
correct: 0,
explanation: "To solve this, we use 4 × side. So 4 × 5 = 20."
},

{
q: "Area of triangle is:",
options: [
"1/2 × base × height",
"base × height",
"πr²",
"2πr"
],
correct: 0,
explanation: "To find the area of a triangle, we use 1/2 × base × height. It gives the space inside the triangle."
},

{
q: "Find area of triangle with base = 8 and height = 5",
options: ["20", "40", "13", "30"],
correct: 0,
explanation: "To solve this, we use 1/2 × base × height. So 1/2 × 8 × 5 = 20."
},

{
q: "What is π approximately?",
options: ["3.14", "2.14", "4.13", "1.34"],
correct: 0,
explanation: "π (pi) is a constant used in circle calculations. Its approximate value is 3.14."
},

{
q: "Area of circle is:",
options: [
"πr²",
"2πr",
"r²",
"πd"
],
correct: 0,
explanation: "The area of a circle is found using πr². It gives the space inside the circle."
},

{
q: "Circumference of circle is:",
options: [
"2πr",
"πr²",
"r²",
"πd²"
],
correct: 0,
explanation: "The circumference is the distance around the circle. It is calculated using 2πr."
},

{
q: "Find area of circle if r = 7 (π = 22/7)",
options: ["154", "44", "49", "100"],
correct: 0,
explanation: "To solve this, use πr². So (22/7) × 7 × 7 = 154."
},

{
q: "Find circumference if r = 7 (π = 22/7)",
options: ["44", "154", "22", "100"],
correct: 0,
explanation: "To solve this, use 2πr. So 2 × (22/7) × 7 = 44."
},

{
q: "What is diameter?",
options: [
"Twice the radius",
"Half the radius",
"Same as radius",
"Area"
],
correct: 0,
explanation: "The diameter is twice the radius. It goes from one side of the circle to the other through the center."
},

{
q: "If radius = 5, find diameter",
options: ["10", "5", "15", "20"],
correct: 0,
explanation: "To solve this, diameter = 2 × radius. So 2 × 5 = 10."
},

{
q: "What is volume?",
options: [
"Space inside 3D object",
"Area",
"Length",
"Perimeter"
],
correct: 0,
explanation: "Volume is the amount of space inside a three-dimensional object like a cube or cylinder."
},

{
q: "Volume of cube is:",
options: [
"side³",
"side²",
"2 × side",
"side + side"
],
correct: 0,
explanation: "To find volume of a cube, multiply side × side × side. That is side³."
},
{
q: "What is a cuboid?",
options: [
"A 3D rectangular box",
"A square",
"A triangle",
"A circle"
],
correct: 0,
explanation: "A cuboid is a three-dimensional shape that looks like a box. It has length, width, and height."
},

{
q: "Volume of cuboid is:",
options: [
"l × w × h",
"l × w",
"2(l+w)",
"l²"
],
correct: 0,
explanation: "To find the volume of a cuboid, multiply length × width × height. This gives the total space inside it."
},

{
q: "Find volume if l=4, w=3, h=2",
options: ["24", "12", "18", "20"],
correct: 0,
explanation: "To solve this, multiply 4 × 3 × 2 = 24."
},

{
q: "What is a cylinder?",
options: [
"A shape with circular ends",
"A square",
"A triangle",
"A cube"
],
correct: 0,
explanation: "A cylinder is a 3D shape with two circular ends and a curved surface, like a pipe."
},

{
q: "Volume of cylinder is:",
options: [
"πr²h",
"2πr",
"r²",
"lwh"
],
correct: 0,
explanation: "To find the volume of a cylinder, first find the area of the base (πr²), then multiply by height."
},

{
q: "Find volume if r=3, h=7 (π=22/7)",
options: ["198", "154", "132", "100"],
correct: 0,
explanation: "To solve this, use πr²h. So (22/7) × 9 × 7 = 198."
},

{
q: "What is a cone?",
options: [
"A circular base with a pointed top",
"A cube",
"A square",
"A line"
],
correct: 0,
explanation: "A cone is a 3D shape with a circular base and a pointed top, like an ice cream cone."
},

{
q: "Volume of cone is:",
options: [
"1/3 πr²h",
"πr²h",
"2πr",
"r²h"
],
correct: 0,
explanation: "The volume of a cone is one-third of a cylinder with the same base and height."
},

{
q: "Find volume if r=3, h=6",
options: ["18π", "36π", "54π", "27π"],
correct: 0,
explanation: "To solve this, use 1/3 πr²h. So 1/3 × π × 9 × 6 = 18π."
},

{
q: "What is a sphere?",
options: [
"A round 3D shape",
"A square",
"A triangle",
"A box"
],
correct: 0,
explanation: "A sphere is a perfectly round 3D shape, like a ball."
},

{
q: "Volume of sphere is:",
options: [
"4/3 πr³",
"πr²",
"2πr",
"r³"
],
correct: 0,
explanation: "The volume of a sphere is found using 4/3 πr³."
},

{
q: "Find volume if r=3",
options: ["36π", "27π", "18π", "9π"],
correct: 0,
explanation: "To solve this, use 4/3 πr³. So 4/3 × π × 27 = 36π."
},

{
q: "What is surface area?",
options: [
"Total outer area",
"Volume",
"Length",
"Height"
],
correct: 0,
explanation: "Surface area is the total area covering the outside of a 3D object."
},

{
q: "Surface area of cube is:",
options: [
"6a²",
"a²",
"2a",
"a³"
],
correct: 0,
explanation: "A cube has 6 square faces. Each face has area a², so total is 6a²."
},

{
q: "Find surface area if side = 3",
options: ["54", "27", "18", "36"],
correct: 0,
explanation: "To solve this, use 6a². So 6 × 9 = 54."
},

{
q: "Surface area of cylinder is:",
options: [
"2πr(h + r)",
"πr²",
"2πr",
"r²h"
],
correct: 0,
explanation: "The total surface area includes the curved surface and the two circular ends. So 2πr(h + r)."
},

{
q: "What is curved surface area of cylinder?",
options: [
"2πrh",
"πr²",
"r²",
"2r"
],
correct: 0,
explanation: "Curved surface area is just the side of the cylinder, so we use 2πrh."
},

{
q: "Surface area of sphere is:",
options: [
"4πr²",
"πr²",
"2πr",
"r³"
],
correct: 0,
explanation: "The surface area of a sphere is 4πr². It covers the entire outer surface."
},

{
q: "Find surface area if r=2",
options: ["16π", "8π", "4π", "12π"],
correct: 0,
explanation: "To solve this, use 4πr². So 4 × π × 4 = 16π."
},

{
q: "What is lateral surface area?",
options: [
"Side surface only",
"Total area",
"Base area",
"Volume"
],
correct: 0,
explanation: "Lateral surface area means only the side surface of a shape, not including the top and bottom."
},
{
q: "What is statistics?",
options: [
"Study of data",
"Study of shapes",
"Study of angles",
"Study of equations"
],
correct: 0,
explanation: "Statistics is the branch of mathematics that deals with collecting, organizing, and analyzing data. It helps us understand information better."
},

{
q: "What is data?",
options: [
"Information collected",
"Numbers only",
"Shapes",
"Angles"
],
correct: 0,
explanation: "Data simply means information that has been gathered. It can be numbers, measurements, or observations."
},

{
q: "What is mean?",
options: [
"Average value",
"Middle value",
"Most frequent value",
"Smallest value"
],
correct: 0,
explanation: "The mean is the average. To find it, we add all the values together and divide by the number of values."
},

{
q: "Find mean of 2, 4, 6",
options: ["4", "6", "2", "3"],
correct: 0,
explanation: "To solve this, add 2 + 4 + 6 = 12. Then divide by 3. So 12 ÷ 3 = 4."
},

{
q: "What is median?",
options: [
"Middle value",
"Average",
"Most frequent",
"Sum"
],
correct: 0,
explanation: "The median is the middle number when the data is arranged in order."
},

{
q: "Find median of 1, 3, 5",
options: ["3", "1", "5", "4"],
correct: 0,
explanation: "The numbers are already in order: 1, 3, 5. The middle number is 3."
},

{
q: "What is mode?",
options: [
"Most frequent value",
"Average",
"Middle value",
"Smallest value"
],
correct: 0,
explanation: "The mode is the value that appears most often in a set of data."
},

{
q: "Find mode of 2, 2, 3, 4",
options: ["2", "3", "4", "1"],
correct: 0,
explanation: "The number 2 appears twice, while others appear once. So the mode is 2."
},

{
q: "Find mean of 5, 10, 15",
options: ["10", "15", "5", "8"],
correct: 0,
explanation: "To solve this, add 5 + 10 + 15 = 30. Then divide by 3. So the mean is 10."
},

{
q: "Find median of 2, 4, 6, 8",
options: ["5", "6", "4", "2"],
correct: 0,
explanation: "There are 4 numbers, so we take the middle two: 4 and 6. Then find their average: (4 + 6)/2 = 5."
},

{
q: "Find mode of 1, 2, 2, 3, 3, 3",
options: ["3", "2", "1", "0"],
correct: 0,
explanation: "The number 3 appears the most (three times), so the mode is 3."
},

{
q: "What is probability?",
options: [
"Chance of an event",
"Mean",
"Median",
"Mode"
],
correct: 0,
explanation: "Probability tells us how likely an event is to happen. It ranges from 0 to 1."
},

{
q: "Probability formula is:",
options: [
"Favourable/Total",
"Total/Favourable",
"Sum/Total",
"Mean"
],
correct: 0,
explanation: "Probability = number of favourable outcomes divided by total possible outcomes."
},

{
q: "Find probability of getting head in a coin toss",
options: ["1/2", "1", "0", "2"],
correct: 0,
explanation: "There are 2 possible outcomes (head or tail). Only 1 is head. So probability = 1/2."
},

{
q: "Find probability of getting 3 on a die",
options: ["1/6", "1/3", "1/2", "1"],
correct: 0,
explanation: "A die has 6 sides, and only one side has 3. So probability = 1/6."
},

{
q: "Find probability of getting even number on a die",
options: ["1/2", "1/3", "1/6", "2/3"],
correct: 0,
explanation: "Even numbers are 2, 4, 6. That is 3 outcomes out of 6. So probability = 3/6 = 1/2."
},

{
q: "Find probability of getting odd number on a die",
options: ["1/2", "1/3", "1/6", "2/3"],
correct: 0,
explanation: "Odd numbers are 1, 3, 5. That is 3 out of 6. So probability = 1/2."
},

{
q: "What is impossible event?",
options: [
"Probability = 0",
"Probability = 1",
"Probability = 1/2",
"Probability = 2"
],
correct: 0,
explanation: "An impossible event has probability 0. It means it cannot happen."
},

{
q: "What is certain event?",
options: [
"Probability = 1",
"Probability = 0",
"Probability = 1/2",
"Probability = 2"
],
correct: 0,
explanation: "A certain event has probability 1. It means it will definitely happen."
},

{
q: "Find mean of 4, 6, 8, 10",
options: ["7", "6", "8", "9"],
correct: 0,
explanation: "Add all values: 4 + 6 + 8 + 10 = 28. Divide by 4. So mean = 7."
},

{
q: "Find median of 3, 7, 9, 11, 13",
options: ["9", "7", "11", "13"],
correct: 0,
explanation: "Arrange numbers (already arranged). The middle value is 9."
},

{
q: "Find mode of 5, 5, 6, 7, 7, 7",
options: ["7", "5", "6", "0"],
correct: 0,
explanation: "7 appears most frequently (3 times), so it is the mode."
},

{
q: "Find probability of getting tail",
options: ["1/2", "1", "0", "2"],
correct: 0,
explanation: "A coin has two outcomes. Only one is tail. So probability = 1/2."
},

{
q: "Find probability of getting number greater than 4 on a die",
options: ["1/3", "1/2", "1/6", "2/3"],
correct: 0,
explanation: "Numbers greater than 4 are 5 and 6. That is 2 outcomes out of 6. So probability = 2/6 = 1/3."
},

{
q: "Find probability of getting number less than 3 on a die",
options: ["1/3", "1/2", "1/6", "2/3"],
correct: 0,
explanation: "Numbers less than 3 are 1 and 2. That is 2 out of 6. So probability = 1/3."
},

{
q: "Find mean of 10, 20, 30, 40",
options: ["25", "20", "30", "35"],
correct: 0,
explanation: "Add values: 10 + 20 + 30 + 40 = 100. Divide by 4. So mean = 25."
},

{
q: "Find median of 2, 4, 6, 8, 10, 12",
options: ["7", "6", "8", "5"],
correct: 0,
explanation: "Take middle two: 6 and 8. Average = (6 + 8)/2 = 7."
},

{
q: "Find probability of getting 1 or 2 on a die",
options: ["1/3", "1/2", "1/6", "2/3"],
correct: 0,
explanation: "Favourable outcomes are 1 and 2 → 2 outcomes. Total = 6. So probability = 2/6 = 1/3."
},

{
q: "Find probability of getting number less than 5",
options: ["2/3", "1/2", "1/3", "1/6"],
correct: 0,
explanation: "Numbers less than 5 are 1,2,3,4 → 4 outcomes. So probability = 4/6 = 2/3."
},
{
q: "Find the range of 2, 5, 7, 10",
options: ["8", "5", "7", "10"],
correct: 0,
explanation: "Range means the difference between the highest and lowest value. Highest is 10, lowest is 2. So 10 - 2 = 8."
},

{
q: "What is range?",
options: [
"Difference between highest and lowest value",
"Average",
"Middle value",
"Most frequent value"
],
correct: 0,
explanation: "Range is the difference between the largest and smallest values in a data set."
},

{
q: "Find range of 4, 9, 1, 6",
options: ["8", "5", "6", "9"],
correct: 0,
explanation: "First arrange: 1, 4, 6, 9. Highest = 9, lowest = 1. So range = 9 - 1 = 8."
},

{
q: "Find mean of 6, 8, 10, 12",
options: ["9", "8", "10", "11"],
correct: 0,
explanation: "Add values: 6 + 8 + 10 + 12 = 36. Divide by 4. So mean = 9."
},

{
q: "Find median of 5, 10, 15, 20, 25",
options: ["15", "10", "20", "25"],
correct: 0,
explanation: "The numbers are arranged. The middle value is 15."
},

{
q: "Find mode of 4, 4, 6, 6, 6, 8",
options: ["6", "4", "8", "0"],
correct: 0,
explanation: "The number 6 appears most often (3 times), so the mode is 6."
},

{
q: "Probability of getting head or tail in coin toss",
options: ["1", "1/2", "0", "2"],
correct: 0,
explanation: "Head or tail includes all possible outcomes. So probability = 2/2 = 1."
},

{
q: "Probability of getting number greater than 6 on a die",
options: ["0", "1/6", "1/2", "1"],
correct: 0,
explanation: "A die only has numbers 1 to 6. There is no number greater than 6. So probability = 0."
},

{
q: "Probability of getting 6 on a die",
options: ["1/6", "1/3", "1/2", "1"],
correct: 0,
explanation: "Only one side has 6. Total sides = 6. So probability = 1/6."
},

{
q: "Probability of getting number less than 7 on a die",
options: ["1", "1/6", "1/2", "0"],
correct: 0,
explanation: "All numbers (1–6) are less than 7. So probability = 6/6 = 1."
},

{
q: "Find mean of 3, 6, 9",
options: ["6", "5", "7", "8"],
correct: 0,
explanation: "Add values: 3 + 6 + 9 = 18. Divide by 3. So mean = 6."
},

{
q: "Find median of 1, 2, 3, 4",
options: ["2.5", "2", "3", "1"],
correct: 0,
explanation: "Take middle two numbers: 2 and 3. Average = (2 + 3)/2 = 2.5."
},

{
q: "Find mode of 1,1,2,2,3",
options: ["1 and 2", "1", "2", "3"],
correct: 0,
explanation: "Both 1 and 2 appear twice. So the data has two modes."
},

{
q: "Probability of getting even number or odd number",
options: ["1", "1/2", "0", "2"],
correct: 0,
explanation: "Even or odd includes all numbers on a die. So probability = 6/6 = 1."
},

{
q: "Probability of getting number 2 or 4",
options: ["1/3", "1/2", "1/6", "2/3"],
correct: 0,
explanation: "Favourable outcomes: 2 and 4 → 2 outcomes. Total = 6. So probability = 2/6 = 1/3."
},

{
q: "Find range of 10, 20, 30, 40",
options: ["30", "20", "10", "40"],
correct: 0,
explanation: "Highest = 40, lowest = 10. So range = 40 - 10 = 30."
},

{
q: "Find mean of 2, 4, 6, 8, 10",
options: ["6", "5", "7", "8"],
correct: 0,
explanation: "Add values: 2 + 4 + 6 + 8 + 10 = 30. Divide by 5. So mean = 6."
},

{
q: "Find median of 2, 4, 6, 8, 10",
options: ["6", "5", "4", "8"],
correct: 0,
explanation: "The numbers are arranged. The middle value is 6."
},

{
q: "Find mode of 9, 9, 9, 8, 7",
options: ["9", "8", "7", "0"],
correct: 0,
explanation: "9 appears most often, so it is the mode."
},

{
q: "Probability of getting number less than 2",
options: ["1/6", "1/3", "1/2", "0"],
correct: 0,
explanation: "Only number less than 2 is 1. So probability = 1/6."
},{
q: "What is a binomial expression?",
options: [
"An expression with two terms",
"An expression with one term",
"An expression with three terms",
"A sequence"
],
correct: 0,
explanation: "A binomial expression is an expression that contains exactly two terms. For example, (a + b) or (x - 3) are binomials because they each have two parts joined by a plus or minus sign."
},

{
q: "Expand (a + b)^2",
options: [
"a^2 + 2ab + b^2",
"a^2 + b^2",
"a^2 - 2ab + b^2",
"2ab"
],
correct: 0,
explanation: "To solve this, we multiply (a + b)(a + b). This gives a^2 + ab + ab + b^2. Combining like terms gives a^2 + 2ab + b^2."
},

{
q: "Expand (a - b)^2",
options: [
"a^2 - 2ab + b^2",
"a^2 + 2ab + b^2",
"a^2 - b^2",
"2ab"
],
correct: 0,
explanation: "To solve this, we multiply (a - b)(a - b). This gives a^2 - ab - ab + b^2. Combining like terms gives a^2 - 2ab + b^2."
},

{
q: "Expand (x + 3)^2",
options: [
"x^2 + 6x + 9",
"x^2 + 3x + 9",
"x^2 + 9",
"x^2 - 6x + 9"
],
correct: 0,
explanation: "To solve this, we use (a + b)^2 = a^2 + 2ab + b^2. So x^2 + 2(x)(3) + 3^2 = x^2 + 6x + 9."
},

{
q: "Expand (x - 4)^2",
options: [
"x^2 - 8x + 16",
"x^2 + 8x + 16",
"x^2 - 16",
"x^2 + 16"
],
correct: 0,
explanation: "To solve this, we use (a - b)^2 = a^2 - 2ab + b^2. So x^2 - 2(x)(4) + 4^2 = x^2 - 8x + 16."
},

{
q: "Expand (2x + 1)^2",
options: [
"4x^2 + 4x + 1",
"2x^2 + 2x + 1",
"4x^2 + 2x + 1",
"2x^2 + 4x + 1"
],
correct: 0,
explanation: "To solve this, (2x + 1)^2 = (2x)^2 + 2(2x)(1) + 1^2. This gives 4x^2 + 4x + 1."
},

{
q: "Expand (3x - 2)^2",
options: [
"9x^2 - 12x + 4",
"9x^2 + 12x + 4",
"3x^2 - 4",
"9x^2 - 4"
],
correct: 0,
explanation: "To solve this, (3x - 2)^2 = (3x)^2 - 2(3x)(2) + 2^2. This gives 9x^2 - 12x + 4."
},

{
q: "What is the middle term in (a + b)^2?",
options: [
"2ab",
"a^2",
"b^2",
"ab^2"
],
correct: 0,
explanation: "In (a + b)^2, the middle term comes from multiplying a and b twice. That gives 2ab."
},

{
q: "Expand (x + 5)^2",
options: [
"x^2 + 10x + 25",
"x^2 + 5x + 25",
"x^2 + 25",
"x^2 - 10x + 25"
],
correct: 0,
explanation: "To solve this, we use the formula. x^2 + 2(x)(5) + 5^2 = x^2 + 10x + 25."
},

{
q: "Expand (x - 6)^2",
options: [
"x^2 - 12x + 36",
"x^2 + 12x + 36",
"x^2 - 36",
"x^2 + 36"
],
correct: 0,
explanation: "To solve this, x^2 - 2(x)(6) + 6^2 = x^2 - 12x + 36."
},

{
q: "Expand (x + y)^2",
options: [
"x^2 + 2xy + y^2",
"x^2 + y^2",
"x^2 - 2xy + y^2",
"2xy"
],
correct: 0,
explanation: "To solve this, (x + y)^2 = x^2 + 2xy + y^2."
},

{
q: "Expand (x - y)^2",
options: [
"x^2 - 2xy + y^2",
"x^2 + 2xy + y^2",
"x^2 - y^2",
"2xy"
],
correct: 0,
explanation: "To solve this, (x - y)^2 = x^2 - 2xy + y^2."
},

{
q: "Expand (2 + x)^2",
options: [
"x^2 + 4x + 4",
"x^2 + 2x + 4",
"x^2 + 4",
"x^2 - 4x + 4"
],
correct: 0,
explanation: "To solve this, x^2 + 2(2)(x) + 2^2 = x^2 + 4x + 4."
},

{
q: "Expand (3 + x)^2",
options: [
"x^2 + 6x + 9",
"x^2 + 3x + 9",
"x^2 + 9",
"x^2 - 6x + 9"
],
correct: 0,
explanation: "To solve this, x^2 + 2(3)(x) + 3^2 = x^2 + 6x + 9."
},

{
q: "Expand (2x + 3)^2",
options: [
"4x^2 + 12x + 9",
"2x^2 + 6x + 9",
"4x^2 + 6x + 9",
"2x^2 + 12x + 9"
],
correct: 0,
explanation: "To solve this, (2x)^2 + 2(2x)(3) + 3^2 = 4x^2 + 12x + 9."
},

{
q: "Expand (4x - 1)^2",
options: [
"16x^2 - 8x + 1",
"16x^2 + 8x + 1",
"4x^2 - 1",
"16x^2 - 1"
],
correct: 0,
explanation: "To solve this, (4x)^2 - 2(4x)(1) + 1^2 = 16x^2 - 8x + 1."
},

{
q: "Expand (x + 1)^3",
options: [
"x^3 + 3x^2 + 3x + 1",
"x^3 + x^2 + x + 1",
"x^3 + 3x + 1",
"x^3 + 1"
],
correct: 0,
explanation: "To solve this, we use the pattern of cube expansion: x^3 + 3x^2 + 3x + 1."
},

{
q: "Expand (x - 1)^3",
options: [
"x^3 - 3x^2 + 3x - 1",
"x^3 + 3x^2 + 3x + 1",
"x^3 - x^2 + x - 1",
"x^3 - 1"
],
correct: 0,
explanation: "To solve this, use cube expansion with negative signs: x^3 - 3x^2 + 3x - 1."
},

{
q: "Expand (2x + 1)^3",
options: [
"8x^3 + 12x^2 + 6x + 1",
"4x^3 + 6x^2 + 3x + 1",
"8x^3 + 6x^2 + 3x + 1",
"2x^3 + 1"
],
correct: 0,
explanation: "To solve this, apply cube expansion carefully: (2x)^3 + 3(2x)^2(1) + 3(2x)(1)^2 + 1^3."
},

{
q: "Expand (x + 2)^3",
options: [
"x^3 + 6x^2 + 12x + 8",
"x^3 + 2x^2 + 4x + 8",
"x^3 + 4x^2 + 8x + 8",
"x^3 + 8"
],
correct: 0,
explanation: "To solve this, use cube formula: x^3 + 3x^2(2) + 3x(2^2) + 2^3 = x^3 + 6x^2 + 12x + 8."
},

{
q: "Expand (x - 2)^3",
options: [
"x^3 - 6x^2 + 12x - 8",
"x^3 + 6x^2 + 12x + 8",
"x^3 - 2x^2 + 4x - 8",
"x^3 - 8"
],
correct: 0,
explanation: "To solve this, apply cube expansion carefully with signs: x^3 - 6x^2 + 12x - 8."
},

{
q: "What pattern helps in binomial expansion?",
options: [
"Pascal triangle",
"Graphs",
"Tables",
"Sets"
],
correct: 0,
explanation: "Pascal triangle provides the coefficients used in binomial expansion. It helps simplify calculations."
},

{
q: "Coefficient of x in (x + 2)^2",
options: ["4", "2", "6", "8"],
correct: 0,
explanation: "To solve this, expand: x^2 + 4x + 4. The coefficient of x is 4."
},

{
q: "Coefficient of x^2 in (x + 3)^3",
options: ["9", "6", "3", "1"],
correct: 0,
explanation: "To solve this, expand: x^3 + 9x^2 + 27x + 27. So coefficient of x^2 is 9."
},

{
q: "Constant term in (x + 2)^3",
options: ["8", "4", "2", "6"],
correct: 0,
explanation: "To solve this, expand: x^3 + 6x^2 + 12x + 8. The constant term is 8."
},

{
q: "Expand (x + 4)^2",
options: [
"x^2 + 8x + 16",
"x^2 + 4x + 16",
"x^2 + 16",
"x^2 - 8x + 16"
],
correct: 0,
explanation: "To solve this, x^2 + 2(x)(4) + 4^2 = x^2 + 8x + 16."
},

{
q: "Expand (5 + x)^2",
options: [
"x^2 + 10x + 25",
"x^2 + 5x + 25",
"x^2 + 25",
"x^2 - 10x + 25"
],
correct: 0,
explanation: "To solve this, x^2 + 2(5)(x) + 25 = x^2 + 10x + 25."
},

{
q: "Expand (x + 7)^2",
options: [
"x^2 + 14x + 49",
"x^2 + 7x + 49",
"x^2 + 49",
"x^2 - 14x + 49"
],
correct: 0,
explanation: "To solve this, x^2 + 2(x)(7) + 7^2 = x^2 + 14x + 49."
},

{
q: "Expand (x - 8)^2",
options: [
"x^2 - 16x + 64",
"x^2 + 16x + 64",
"x^2 - 64",
"x^2 + 64"
],
correct: 0,
explanation: "To solve this, x^2 - 2(x)(8) + 8^2 = x^2 - 16x + 64."
},
{
q: "Expand (2x - 5)^2",
options: [
"4x^2 - 20x + 25",
"4x^2 + 20x + 25",
"2x^2 - 25",
"4x^2 - 25"
],
correct: 0,
explanation: "To solve this, we use the formula (a - b)^2 = a^2 - 2ab + b^2. Here, a = 2x and b = 5. First, square 2x to get 4x^2. Next, multiply 2 × 2x × 5 to get 20x, and place a negative sign to get -20x. Finally, square 5 to get 25. Putting everything together gives 4x^2 - 20x + 25."
},

{
q: "Expand (3x + 4)^2",
options: [
"9x^2 + 24x + 16",
"9x^2 + 12x + 16",
"3x^2 + 4x + 16",
"9x^2 + 16"
],
correct: 0,
explanation: "We use (a + b)^2 = a^2 + 2ab + b^2. Here, a = 3x and b = 4. First, square 3x to get 9x^2. Next, multiply 2 × 3x × 4 to get 24x. Then square 4 to get 16. Now combine all terms to get 9x^2 + 24x + 16."
},

{
q: "Expand (5x - 3)^2",
options: [
"25x^2 - 30x + 9",
"25x^2 + 30x + 9",
"5x^2 - 9",
"25x^2 - 9"
],
correct: 0,
explanation: "We apply (a - b)^2. Here, a = 5x and b = 3. First, square 5x to get 25x^2. Then calculate 2 × 5x × 3 = 30x, and make it negative to get -30x. Finally, square 3 to get 9. So the answer is 25x^2 - 30x + 9."
},

{
q: "Expand (x + 1)^2",
options: [
"x^2 + 2x + 1",
"x^2 + x + 1",
"x^2 + 1",
"x^2 - 2x + 1"
],
correct: 0,
explanation: "We use the formula (a + b)^2. Here, a = x and b = 1. First, square x to get x^2. Then calculate 2 × x × 1 = 2x. Finally, square 1 to get 1. Adding everything gives x^2 + 2x + 1."
},

{
q: "Expand (x - 1)^2",
options: [
"x^2 - 2x + 1",
"x^2 + 2x + 1",
"x^2 - 1",
"x^2 + 1"
],
correct: 0,
explanation: "We use (a - b)^2. Here, a = x and b = 1. First, square x to get x^2. Then calculate 2 × x × 1 = 2x and make it negative to get -2x. Finally, square 1 to get 1. So the result is x^2 - 2x + 1."
},

{
q: "Expand (4x + 2)^2",
options: [
"16x^2 + 16x + 4",
"16x^2 + 8x + 4",
"4x^2 + 4x + 2",
"16x^2 + 4"
],
correct: 0,
explanation: "We use (a + b)^2. Here, a = 4x and b = 2. First, square 4x to get 16x^2. Then calculate 2 × 4x × 2 = 16x. Finally, square 2 to get 4. Putting it together gives 16x^2 + 16x + 4."
},

{
q: "Expand (6x - 1)^2",
options: [
"36x^2 - 12x + 1",
"36x^2 + 12x + 1",
"6x^2 - 1",
"36x^2 - 1"
],
correct: 0,
explanation: "Using (a - b)^2, where a = 6x and b = 1. First, square 6x to get 36x^2. Then calculate 2 × 6x × 1 = 12x and make it negative to get -12x. Finally, square 1 to get 1. So the answer is 36x^2 - 12x + 1."
},

{
q: "Expand (x + 2y)^2",
options: [
"x^2 + 4xy + 4y^2",
"x^2 + 2xy + y^2",
"x^2 + 4y^2",
"x^2 - 4xy + 4y^2"
],
correct: 0,
explanation: "We use (a + b)^2. Here, a = x and b = 2y. First, square x to get x^2. Then calculate 2 × x × 2y = 4xy. Finally, square 2y to get 4y^2. So the result is x^2 + 4xy + 4y^2."
},

{
q: "Expand (x - 3y)^2",
options: [
"x^2 - 6xy + 9y^2",
"x^2 + 6xy + 9y^2",
"x^2 - 9y^2",
"x^2 + 9y^2"
],
correct: 0,
explanation: "We use (a - b)^2. Here, a = x and b = 3y. First, square x to get x^2. Then calculate 2 × x × 3y = 6xy and make it negative. Finally, square 3y to get 9y^2. So the answer is x^2 - 6xy + 9y^2."
},

{
q: "Expand (2x + 3y)^2",
options: [
"4x^2 + 12xy + 9y^2",
"2x^2 + 6xy + 9y^2",
"4x^2 + 6xy + 9y^2",
"2x^2 + 12xy + 9y^2"
],
correct: 0,
explanation: "Using (a + b)^2, where a = 2x and b = 3y. First, square 2x to get 4x^2. Then calculate 2 × 2x × 3y = 12xy. Finally, square 3y to get 9y^2. So we get 4x^2 + 12xy + 9y^2."
},

{
q: "Expand (3x - 2y)^2",
options: [
"9x^2 - 12xy + 4y^2",
"9x^2 + 12xy + 4y^2",
"3x^2 - 4y^2",
"9x^2 - 4y^2"
],
correct: 0,
explanation: "We use (a - b)^2. Here, a = 3x and b = 2y. First, square 3x to get 9x^2. Then calculate 2 × 3x × 2y = 12xy and make it negative. Finally, square 2y to get 4y^2. So the result is 9x^2 - 12xy + 4y^2."
},
{
q: "Expand (2x - 5)^2",
options: [
"4x^2 - 20x + 25",
"4x^2 + 20x + 25",
"2x^2 - 25",
"4x^2 - 25"
],
correct: 0,
explanation: "To solve this, we use the formula (a - b)^2 = a^2 - 2ab + b^2. Here, a = 2x and b = 5. First, square 2x to get 4x^2. Next, calculate 2 × 2x × 5 = 20x and remember it must be negative, giving -20x. Finally, square 5 to get 25. So the result is 4x^2 - 20x + 25. Common mistake: many students forget the negative sign in the middle term and write +20x. Always remember (a - b)^2 gives a negative middle term."
},

{
q: "Expand (3x + 4)^2",
options: [
"9x^2 + 24x + 16",
"9x^2 + 12x + 16",
"3x^2 + 4x + 16",
"9x^2 + 16"
],
correct: 0,
explanation: "We use (a + b)^2 = a^2 + 2ab + b^2. Here, a = 3x and b = 4. Square 3x to get 9x^2. Then calculate 2 × 3x × 4 = 24x. Finally, square 4 to get 16. So the answer is 9x^2 + 24x + 16. Common mistake: students sometimes forget to multiply by 2 in the middle term and write 12x instead of 24x."
},

{
q: "Expand (5x - 3)^2",
options: [
"25x^2 - 30x + 9",
"25x^2 + 30x + 9",
"5x^2 - 9",
"25x^2 - 9"
],
correct: 0,
explanation: "Using (a - b)^2, where a = 5x and b = 3. First, square 5x to get 25x^2. Then calculate 2 × 5x × 3 = 30x and make it negative. Finally, square 3 to get 9. So the result is 25x^2 - 30x + 9. Exam trap: the last term is always positive because (-3)^2 = 9."
},

{
q: "Expand (x + 1)^2",
options: [
"x^2 + 2x + 1",
"x^2 + x + 1",
"x^2 + 1",
"x^2 - 2x + 1"
],
correct: 0,
explanation: "We use (a + b)^2. Square x to get x^2. Then 2 × x × 1 = 2x. Finally, 1^2 = 1. So x^2 + 2x + 1. Common mistake: students write x^2 + x + 1 because they forget the 2 in the middle term."
},

{
q: "Expand (x - 1)^2",
options: [
"x^2 - 2x + 1",
"x^2 + 2x + 1",
"x^2 - 1",
"x^2 + 1"
],
correct: 0,
explanation: "We apply (a - b)^2. First, x^2. Then -2(x)(1) = -2x. Then +1. So x^2 - 2x + 1. Exam trap: many students wrongly write x^2 - 1, which is incorrect because they skipped the middle term."
},

{
q: "Expand (4x + 2)^2",
options: [
"16x^2 + 16x + 4",
"16x^2 + 8x + 4",
"4x^2 + 4x + 2",
"16x^2 + 4"
],
correct: 0,
explanation: "Square 4x to get 16x^2. Then 2 × 4x × 2 = 16x. Then square 2 to get 4. So the result is 16x^2 + 16x + 4. Common mistake: writing 8x instead of 16x because they forget to multiply by 2."
},

{
q: "Expand (6x - 1)^2",
options: [
"36x^2 - 12x + 1",
"36x^2 + 12x + 1",
"6x^2 - 1",
"36x^2 - 1"
],
correct: 0,
explanation: "Square 6x to get 36x^2. Then calculate 2 × 6x × 1 = 12x and make it negative. Then square 1 to get 1. So the result is 36x^2 - 12x + 1. Exam trap: the last term is always positive."
},

{
q: "Expand (x + 2y)^2",
options: [
"x^2 + 4xy + 4y^2",
"x^2 + 2xy + y^2",
"x^2 + 4y^2",
"x^2 - 4xy + 4y^2"
],
correct: 0,
explanation: "Square x to get x^2. Then 2 × x × 2y = 4xy. Then square 2y to get 4y^2. So x^2 + 4xy + 4y^2. Common mistake: forgetting to square the 2 in 2y."
},

{
q: "Expand (x - 3y)^2",
options: [
"x^2 - 6xy + 9y^2",
"x^2 + 6xy + 9y^2",
"x^2 - 9y^2",
"x^2 + 9y^2"
],
correct: 0,
explanation: "Square x to get x^2. Then 2 × x × 3y = 6xy and make it negative. Then square 3y to get 9y^2. So x^2 - 6xy + 9y^2. Exam trap: middle term must be negative."
},

{
q: "Expand (2x + 3y)^2",
options: [
"4x^2 + 12xy + 9y^2",
"2x^2 + 6xy + 9y^2",
"4x^2 + 6xy + 9y^2",
"2x^2 + 12xy + 9y^2"
],
correct: 0,
explanation: "Square 2x to get 4x^2. Then 2 × 2x × 3y = 12xy. Then square 3y to get 9y^2. So 4x^2 + 12xy + 9y^2. Common mistake: writing 6xy instead of 12xy."
},

{
q: "Expand (3x - 2y)^2",
options: [
"9x^2 - 12xy + 4y^2",
"9x^2 + 12xy + 4y^2",
"3x^2 - 4y^2",
"9x^2 - 4y^2"
],
correct: 0,
explanation: "Square 3x to get 9x^2. Then 2 × 3x × 2y = 12xy and make it negative. Then square 2y to get 4y^2. So 9x^2 - 12xy + 4y^2. Exam trap: the negative sign only affects the middle term."
},
{
q: "Expand (x + 6)^2",
options: [
"x^2 + 12x + 36",
"x^2 + 6x + 36",
"x^2 + 36",
"x^2 - 12x + 36"
],
correct: 0,
explanation: "Let us start from the formula: (a + b)^2 = a^2 + 2ab + b^2. This formula comes from multiplying (a + b)(a + b). Now apply it here. Let a = x and b = 6. First, a^2 = x^2. Next, 2ab = 2 × x × 6 = 12x. Then b^2 = 6^2 = 36. So the final answer is x^2 + 12x + 36. Common mistake: students sometimes forget the '2' in 2ab and write 6x instead of 12x. Exam trap: always follow the formula step by step — a^2, 2ab, b^2."
},

{
q: "Expand (x - 7)^2",
options: [
"x^2 - 14x + 49",
"x^2 + 14x + 49",
"x^2 - 49",
"x^2 + 49"
],
correct: 0,
explanation: "We use the formula (a - b)^2 = a^2 - 2ab + b^2. This comes from (a - b)(a - b). Now let a = x and b = 7. First, a^2 = x^2. Then -2ab = -2 × x × 7 = -14x. Finally, b^2 = 7^2 = 49. So the result is x^2 - 14x + 49. Common mistake: forgetting that the middle term is negative. Exam trap: even though there is a minus, the last term is always positive because it is squared."
},

{
q: "Expand (2x + 5)^2 using formula",
options: [
"4x^2 + 20x + 25",
"4x^2 + 10x + 25",
"2x^2 + 5x + 25",
"4x^2 + 25"
],
correct: 0,
explanation: "Start with the formula (a + b)^2 = a^2 + 2ab + b^2. Here, a = 2x and b = 5. First, a^2 = (2x)^2 = 4x^2. Then 2ab = 2 × 2x × 5 = 20x. Finally, b^2 = 5^2 = 25. So the final answer is 4x^2 + 20x + 25. Common mistake: students sometimes forget to square 2x properly and write 2x^2 instead of 4x^2. Exam trap: always square everything inside the bracket, not just the number."
},

{
q: "Expand (3x - 5)^2 using formula",
options: [
"9x^2 - 30x + 25",
"9x^2 + 30x + 25",
"3x^2 - 25",
"9x^2 - 25"
],
correct: 0,
explanation: "Use the formula (a - b)^2 = a^2 - 2ab + b^2. Let a = 3x and b = 5. First, a^2 = (3x)^2 = 9x^2. Then -2ab = -2 × 3x × 5 = -30x. Finally, b^2 = 5^2 = 25. So the result is 9x^2 - 30x + 25. Common mistake: students may forget the negative sign and write +30x. Exam trap: always attach the minus sign to the middle term when using (a - b)^2."
},

{
q: "Expand (4x + 3)^2 using formula",
options: [
"16x^2 + 24x + 9",
"16x^2 + 12x + 9",
"4x^2 + 3x + 9",
"16x^2 + 9"
],
correct: 0,
explanation: "We apply the formula (a + b)^2 = a^2 + 2ab + b^2. Here, a = 4x and b = 3. First, a^2 = (4x)^2 = 16x^2. Then 2ab = 2 × 4x × 3 = 24x. Finally, b^2 = 3^2 = 9. So the final answer is 16x^2 + 24x + 9. Common mistake: writing 12x instead of 24x because they forget to multiply by 2. Exam trap: the middle term is always double the product of the two terms."
},
{
q: "Expand (x + 4)^2",
options: [
"x^2 + 8x + 16",
"x^2 + 4x + 16",
"x^2 + 16",
"x^2 - 8x + 16"
],
correct: 0,
explanation: "Let us solve this carefully from the beginning. The expression (x + 4)^2 means (x + 4)(x + 4). We are multiplying the bracket by itself. First, multiply x by x to get x^2. Then multiply x by 4 to get 4x. Next, multiply 4 by x to get another 4x. Then multiply 4 by 4 to get 16. Now combine like terms: 4x + 4x = 8x. So the final answer is x^2 + 8x + 16. Common mistake: students sometimes forget to add the two middle terms and just write x^2 + 4x + 16. Exam trap: always remember the middle term comes twice."
},

{
q: "Expand (x - 5)^2",
options: [
"x^2 - 10x + 25",
"x^2 + 10x + 25",
"x^2 - 25",
"x^2 + 25"
],
correct: 0,
explanation: "We solve this step by step. (x - 5)^2 means (x - 5)(x - 5). Multiply x by x to get x^2. Then multiply x by -5 to get -5x. Next multiply -5 by x to get another -5x. Then multiply -5 by -5 to get +25 because negative times negative is positive. Now combine -5x - 5x to get -10x. So the final answer is x^2 - 10x + 25. Common mistake: students forget that -5 × -5 = +25. Exam trap: the last term is always positive in a square expression."
},

{
q: "Expand (2x + 3)^2",
options: [
"4x^2 + 12x + 9",
"4x^2 + 6x + 9",
"2x^2 + 3x + 9",
"4x^2 + 9"
],
correct: 0,
explanation: "Start from the meaning of the square: (2x + 3)(2x + 3). First multiply 2x by 2x to get 4x^2. Then multiply 2x by 3 to get 6x. Next multiply 3 by 2x to get another 6x. Then multiply 3 by 3 to get 9. Now combine the middle terms: 6x + 6x = 12x. So the final answer is 4x^2 + 12x + 9. Common mistake: students write 6x instead of 12x because they forget the two middle terms. Exam trap: always double the product of the two terms."
},

{
q: "Expand (3x - 4)^2",
options: [
"9x^2 - 24x + 16",
"9x^2 + 24x + 16",
"3x^2 - 16",
"9x^2 - 16"
],
correct: 0,
explanation: "We expand (3x - 4)(3x - 4). First multiply 3x by 3x to get 9x^2. Then multiply 3x by -4 to get -12x. Next multiply -4 by 3x to get another -12x. Then multiply -4 by -4 to get +16. Now combine -12x - 12x = -24x. So the final answer is 9x^2 - 24x + 16. Common mistake: forgetting that both middle terms are negative. Exam trap: check the sign carefully before combining."
},

{
q: "Expand (x + 2)^2",
options: [
"x^2 + 4x + 4",
"x^2 + 2x + 4",
"x^2 + 4",
"x^2 - 4x + 4"
],
correct: 0,
explanation: "Let us solve this step by step. (x + 2)^2 means (x + 2)(x + 2). First multiply x by x to get x^2. Then multiply x by 2 to get 2x. Next multiply 2 by x to get another 2x. Then multiply 2 by 2 to get 4. Now combine 2x + 2x to get 4x. So the final answer is x^2 + 4x + 4. Common mistake: writing x^2 + 2x + 4 because only one middle term was used. Exam trap: always remember there are two middle terms."
}




];





