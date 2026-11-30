import * as readline from "readline";
import { add } from "./input";
import { add } from "./add";
import { minus } from "./minus";
import { delenie } from "./delenie";
import { umnozh } from "./umnozh";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let numA = 0;
let numB = 0;

function showMenu(): void {
  console.log(`\n=== МЕНЮ (A = ${numA}, B = ${numB}) ===`);
  console.log("1. Ввести два числа");
  console.log("2. Выполнить сложение");
  console.log("3. Выполнить вычитание");
  console.log("4. Выполнить деление");
  console.log("5. Возвести число в степень");
  console.log("0. Выход");

  rl.question("Выберите пункт: ", (choice) => {
    switch (choice.trim()) {
      case "1":
        rl.question("Первое число: ", (a) => {
          rl.question("Второе число: ", (b) => {
            [numA, numB] = add(a, b);
            showMenu();
          });
        });
        break;
      case "2":
        console.log("Сумма:", add(numA, numB));
        showMenu();
        break;
      case "3":
        console.log("Разность:", subtract(numA, numB));
        showMenu();
        break;
      case "4":
        console.log("Частное:", divide(numA, numB));
        showMenu();
        break;
      case "5":
        console.log("Степень:", power(numA, numB));
        showMenu();
        break;
      case "0":
        rl.close();
        break;
      default:
        console.log("Неверный пункт.");
        showMenu();
    }
  });
}

showMenu();