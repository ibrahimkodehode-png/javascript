/******************************************************************************
OPPGAVE 1
Din første oppgave er å koble denne JavaScript-filen til index.html-filen
ved å bruke en av metodene vi viste i første forelesning.

<-- Finn index.html-filen i filutforskeren og koble den til denne filen,
javascript.js
******************************************************************************/

// Løs denne oppgaven i index.html
// Eksempel på hvordan du kobler filen i index.html:
// <script src="javascript.js"></script>

/******************************************************************************
OPPGAVE 2
Lag noen variabler med følgende datatyper:
- String
- Number
- Boolean
- Array
******************************************************************************/

const textString = "Hei, jeg er en String!";
console.log(textString);

const numberExample = 34;
console.log(numberExample);

const booleanExample = true;
console.log(booleanExample);

const booleanExample2 = false;
console.log(booleanExample2);

const arrayExample = [1, 2, 3, 4, 5];
console.log(arrayExample);

/******************************************************************************
OPPGAVE 3
Prøv ut noen av operatorene vi så på:
- Matematiske operatorer: +, -, /, *
- Forkortede operatorer: ++, --, +=, -=
******************************************************************************/

let x = 10;
let y = 5;

console.log("x + y =", x + y); // 15
console.log("x - y =", x - y); // 5
console.log("x * y =", x * y); // 50
console.log("x / y =", x / y); // 2
console.log("x % y =", x % y); // 0

x += 6; // x = x + 6
console.log("x etter += 6:", x); // 16

x -= 2; // x = x - 2
console.log("x etter -= 2:", x); // 14

y++; // y = y + 1
console.log("y etter ++:", y); // 6

y--; // y = y - 1
console.log("y etter --:", y); // 5

/******************************************************************************
OPPGAVE 4
Lag en IF/ELSE-betingelse som sjekker:
1. At userName ikke er tom.
2. At userAge er 18 eller eldre.
3. At userIsBlocked er false.
******************************************************************************/

let userName = "Ibrahim";
let userAge = 34;
let userIsLoggedIn = false;
let userIsBlocked = false;
let goToPage = "Login";

if (userName !== "" && userAge >= 18 && userIsBlocked === false) {
  userIsLoggedIn = true;
  goToPage = "/home";
  console.log("Velkommen " + userName + "! Du er logget inn.");
} else {
  console.log(
    "Feil: Du må oppgi et gyldig brukernavn, være 18 år eller eldre, og ikke være blokkert."
  );
  userIsLoggedIn = false;
  goToPage = "Login";
}

console.log("goToPage =", goToPage);

/******************************************************************************
OPPGAVE 5
Lag en variabel kalt userTitle og sett innholdet til å være:
- "Mr." hvis userMale er true
- "Mrs." hvis userMale er false
******************************************************************************/

const userMale = true; // Endre til false for å teste
const userTitle = userMale ? "Mr." : "Mrs.";
console.log("userTitle =", userTitle);
