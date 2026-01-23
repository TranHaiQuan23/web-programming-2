function calculateAverage() {
    const height = parseFloat(document.getElementById("heightInput").value);
    const width = parseFloat(document.getElementById("widthInput").value);
    if (!isNaN(height) && !isNaN(width)) {
        const area = (height + width) / 2; 
        document.getElementById("result").innerHTML = "Area: " + area;
    } else {
        document.getElementById("result").innerHTML = "Please enter valid numbers for height and width.";
    }
}

function calculateTotalMinute() {
    const height = parseFloat(document.getElementById("heightInput").value);
    const width = parseFloat(document.getElementById("widthInput").value);
    if (!isNaN(height) && !isNaN(width)) {
        const area = height * 60 + width; 
        document.getElementById("result").innerHTML = "Area: " + area + " minutes";
    } else {
        document.getElementById("result").innerHTML = "Please enter valid numbers for height and width.";
    }
}

function calculateBMI() {
    const height = parseFloat(document.getElementById("heightInput").value);
    const weight = parseFloat(document.getElementById("widthInput").value); 
    if (!isNaN(height) && !isNaN(weight)) {
        const bmi = weight / (height ** 2); 
        document.getElementById("result").innerHTML = "BMI: " + bmi.toFixed(2); 
    } else {
        document.getElementById("result").innerHTML = "Please enter valid numbers for height and weight.";
    }
}

function calculateArea() {
    const height = parseFloat(document.getElementById("heightInput").value);
    const width = parseFloat(document.getElementById("widthInput").value);
    if (!isNaN(height) && !isNaN(width)) {
        const area = height * width; 
        document.getElementById("result").innerHTML = "Area: " + area;
    } else {
        document.getElementById("result").innerHTML = "Please enter valid numbers for height and width.";
    }
}

function calculatePerimester() {
    const height = parseFloat(document.getElementById("heightInput").value);
    const width = parseFloat(document.getElementById("widthInput").value);
    if (!isNaN(height) && !isNaN(width)) {
        const perimeter = (height + width) * 2; 
        document.getElementById("result").innerHTML = "Perimeter: " + perimeter;
    } else {
        document.getElementById("result").innerHTML = "Please enter valid numbers for height and width.";
    }
}

function findMaxValue() {
    const input1 = parseFloat(document.getElementById("heightInput").value);
    const input2 = parseFloat(document.getElementById("widthInput").value);

    if (!isNaN(input1) && !isNaN(input2)) {
        const maxValue = Math.max(input1, input2); // Compare input1 and input2
        document.getElementById("result").innerHTML = "Maximum Value: " + maxValue;
    } else {
        document.getElementById("result").innerHTML = "Please enter valid numbers for both inputs.";
    }
}