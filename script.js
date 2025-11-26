function showTab(tabId) {
    // Скрыть все вкладки
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.style.display = 'none';
    });

    // Убрать активный класс у всех кнопок
    const buttons = document.querySelectorAll('.tab-buttons button');
    buttons.forEach(button => {
        button.classList.remove('active');
    });

    // Показать выбранную вкладку
    document.getElementById(tabId).style.display = 'block';
    // Сделать кнопку активной
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
}

// Задание 1: Проверка существования треугольника
function checkTriangle() {
    const x = parseFloat(document.form1.x.value);
    const y = parseFloat(document.form1.y.value);
    const z = parseFloat(document.form1.z.value);
    let result = "";

    // Проверка на корректный ввод
    if (isNaN(x) || isNaN(y) || isNaN(z) || x <= 0 || y <= 0 || z <= 0) {
        result = "❌ Ошибка: введите положительные числа для всех сторон!";
    } else {
        // Проверка условия существования треугольника
        if (x + y > z && x + z > y && y + z > x) {
            result = `✅ Треугольник со сторонами ${x}, ${y}, ${z} существует!`;
        } else {
            result = `❌ Треугольник со сторонами ${x}, ${y}, ${z} НЕ существует!`;
        }
    }

    document.form1.result.value = result;
}

function resetForm1() {
    document.form1.x.value = "";
    document.form1.y.value = "";
    document.form1.z.value = "";
    document.form1.result.value = "";
}

// Задание 2: Проверка чисел-близнецов
function isPrime(num) {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    
    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
}

function checkTwinPrimes() {
    const num1 = parseInt(document.form2.num1.value);
    const num2 = parseInt(document.form2.num2.value);
    let result = "";

    // Проверка на корректный ввод
    if (isNaN(num1) || isNaN(num2) || num1 <= 0 || num2 <= 0) {
        result = "❌ Ошибка: введите натуральные числа!";
    } else {
        const isNum1Prime = isPrime(num1);
        const isNum2Prime = isPrime(num2);
        const difference = Math.abs(num1 - num2);

        if (isNum1Prime && isNum2Prime && difference === 2) {
            result = `✅ Числа ${num1} и ${num2} являются простыми близнецами!`;
        } else {
            result = `❌ Числа ${num1} и ${num2} НЕ являются простыми близнецами!`;
            
            // Дополнительная информация
            const reasons = [];
            if (!isNum1Prime) reasons.push(`${num1} не простое`);
            if (!isNum2Prime) reasons.push(`${num2} не простое`);
            if (difference !== 2) reasons.push("разница не равна 2");
            
            if (reasons.length > 0) {
                result += ` (${reasons.join(", ")})`;
            }
        }
    }

    document.form2.result.value = result;
}

function resetForm2() {
    document.form2.num1.value = "";
    document.form2.num2.value = "";
    document.form2.result.value = "";
}

// Инициализация страницы с показом первой вкладки
window.onload = function() {
    showTab('task1');
    
    // Добавляем обработчики Enter для форм
    document.form1.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkTriangle();
        }
    });
    
    document.form2.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkTwinPrimes();
        }
    });
};