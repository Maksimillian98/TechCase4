const number1 = document.getElementById("number1");
const number2 = document.getElementById("number2");

const plusButton = document.getElementById("add");
const substractButton = document.getElementById("subtract");
const multiplyButton = document.getElementById("multiply");
const divideButton = document.getElementById("divide");

const result = document.getElementById("result");

// Обработчик события для кнопки сложения
plusButton.addEventListener("click", function() {
    const sum = add(number1.value, number2.value);
    if (sum === null) {
        result.textContent = "Оба поля должны быть заполнены и содержать числа!";
    } else {
        result.textContent = `Результат: ${sum}`;
    }
});

// Обработчик события для кнопки вычитания
substractButton.addEventListener("click", function() {
    const difference = substract(number1.value, number2.value);
    if (difference === null) {
        result.textContent = "Оба поля должны быть заполнены и содержать числа!";
    } else {
        result.textContent = `Результат: ${difference}`;
    }
});



// Обработчик события для кнопки умножения
multiplyButton.addEventListener("click", function() {
    const product = multiply(number1.value, number2.value);
    if (product === null) {
        result.textContent = "Оба поля должны быть заполнены и содержать числа!";
    } else {
        result.textContent = `Результат: ${product}`;
    }
});

// Обработчик события для кнопки деления с проверкой на деление на ноль
divideButton.addEventListener("click", function() {
    const quotient = divide(number1.value, number2.value);
    if (quotient === null) {
        result.textContent = "Оба поля должны быть заполнены и содержать числа!";
    } else if (number2.value.trim() === "0") {
        result.textContent = "На ноль делить нельзя!";
    } else {
        result.textContent = `Результат: ${quotient}`;
    }
});








// Функция для проверки, является ли значение недопустимым (не числом или пустой строкой)
function isInvalidValue(value) {
    return isNaN(value) || value.trim() === "";
}

// Функция для сложения двух чисел с проверкой на недопустимые значения
function add(number1, number2) {
    if (isInvalidValue(number1) || isInvalidValue(number2)) {
        return null;
    } else{
      return parseFloat(number1) + parseFloat(number2);
    }
}

// Функция для вычитания двух чисел с проверкой на недопустимые значения
function substract(number1, number2) {
    if (isInvalidValue(number1) || isInvalidValue(number2)) {
        return null;
    } else{
      return parseFloat(number1) - parseFloat(number2);
    }
}

// Функция для умножения двух чисел с проверкой на недопустимые значения
function multiply(number1, number2) {
    if (isInvalidValue(number1) || isInvalidValue(number2)) {
        return null;
    } else{
      return parseFloat(number1) * parseFloat(number2);
    }
}

// Функция для деления двух чисел с проверкой на недопустимые значения
function divide(number1, number2) {
    if (isInvalidValue(number1) || isInvalidValue(number2)) {
        return null;
    } else {
        return parseFloat(number1) / parseFloat(number2);
    };
}