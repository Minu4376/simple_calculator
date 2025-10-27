
let lbl_result = document.getElementById("lbl_result")
let btn_addition = document.getElementById("btn_addition")
let btn_subtraction = document.getElementById("btn_subtraction")
let btn_multiplication = document.getElementById("btn_multiplication")
let btn_division = document.getElementById("btn_division")
let btn_modulas = document.getElementById("btn_modulas")
let btn_square = document.getElementById("btn_squar")
let btn_cube = document.getElementById("btn_cube")
let btn_num1 = document.getElementById("btn_num1");
let btn_num2 = document.getElementById("btn_num2");


// addition operation
btn_addition.addEventListener('click', () => {
    let num1 = parseFloat(btn_num1.value)
    let num2 = parseFloat(btn_num2.value)
    if (validation(num1, num2)) {
        let result = num1 + num2
        lbl_result.textContent = " Result : " + result
    }
})

// subtraction operation

btn_subtraction.addEventListener('click', () => {
    let num1 = parseFloat(btn_num1.value)
    let num2 = parseFloat(btn_num2.value)
    if (validation(num1, num2)) {
        let result = num1 - num2
        lbl_result.textContent = " Result : " + result
    }
})

// multiplication
btn_multiplication.addEventListener('click', () => {
    let num1 = parseFloat(btn_num1.value)
    let num2 = parseFloat(btn_num2.value)
    if (validation(num1, num2)) {
        let result = num1 * num2
        lbl_result.textContent = " Result : " + result
    }
})

// division
btn_division.addEventListener('click', () => {
    let num1 = parseFloat(btn_num1.value)
    let num2 = parseFloat(btn_num2.value)
    if (validation(num1, num2)) {
        let result = num1 / num2
        lbl_result.textContent = " Result : " + result
    }
})


// modulas operation
btn_modulas.addEventListener('click', () => {
    let num1 = parseFloat(btn_num1.value)
    let num2 = parseFloat(btn_num2.value)
    if (validation(num1, num2)) {
        let result = num1 % num2
        lbl_result.textContent = " Result : " + result
    }
})

// squar opeartion
btn_square.addEventListener('click', () => {
    let num1 = parseFloat(btn_num1.value)
    let num2 = parseFloat(btn_num2.value)
    if (isNaN(num1) && isNaN(num2)) {
        alert("please Enter Valid number")
    } else {
        let result = isNaN(num1) ? num2 * num2 : num1 * num1
        isNaN(num1) ? btn_num1.style.display = 'none' : btn_num2.style.display = 'none';
        lbl_result.textContent = " Result : " + result
    }
})


// cube opeartion
btn_cube.addEventListener('click', () => {
    let num1 = parseFloat(btn_num1.value)
    let num2 = parseFloat(btn_num2.value)
    if (isNaN(num1) && isNaN(num2)) {
        alert("please Enter Valid number")
    } else {
        let result = isNaN(num1) ? num2 ** 3 : num1 ** 3
        isNaN(num1) ? btn_num1.style.display = 'none' : btn_num2.style.display = 'none';
        lbl_result.textContent = " Result : " + result
    }
})


// user input validation function
function validation(num1, num2) {
    if (isNaN(num1) || isNaN(num2)) {
        alert("please Enter Valid numbers")
        return false;
    }
    else {
        return true;
    }
}


// used to clear  result,input box
document.getElementById('btn_clear').addEventListener('click', () => {
    btn_num1.style.display = ''
    btn_num2.style.display = ''
    lbl_result.textContent = ''
    btn_num1.value = ''
    btn_num2.value = ''
})
