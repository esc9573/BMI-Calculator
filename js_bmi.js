const btn = document.getElementById("btn");
const view = document.getElementById("view");
const resultBox = document.getElementById("result-box");

btn.addEventListener("click", function() {
    const tall = parseFloat(document.getElementById('tall').value) / 100;
    const weight = parseFloat(document.getElementById('weight').value);
    const result = weight / (tall * tall);

    if (isNaN(result) || result <= 0) {
        alert("Please enter valid numbers!");
        return;
    }


    resultBox.classList.remove('hidden');
    let message = "";
    let colorClass = "";

    switch (true) {
        case (result < 18.5):
            message = `Underweight (BMI: ${result.toFixed(1)})`;
            colorClass = "bg-yellow-100 text-yellow-700";
            break;
        case (result >= 18.5 && result <= 24.9):
            message = `Perfect weight (BMI: ${result.toFixed(1)})`;
            colorClass = "bg-green-100 text-green-700";
            break;
        case (result >= 25 && result <= 29.9):
            message = `Overweight (BMI: ${result.toFixed(1)})`;
            colorClass = "bg-orange-100 text-orange-700";
            break;
        case (result >= 30):
            message = `Obese (BMI: ${result.toFixed(1)})`;
            colorClass = "bg-red-100 text-red-700";
            break;
    }


    resultBox.className = `mt-6 p-4 rounded-lg text-center ${colorClass}`;
    view.innerText = message;
});