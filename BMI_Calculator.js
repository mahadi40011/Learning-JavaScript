function calculateBMI(weight, height) {
  BMI = weight / height ** 2;
  if (BMI < 18.5) {
    return "Under Weight"
  } else if (BMI < 24.99) {
    return "Normal"
  } else if (BMI < 29.99) {
    return "Overweight"
  } else if (BMI < 34.99) {
    return "Obese"
  } else {
    return "Extremly Obese"
  }
}
const bmi = calculateBMI(100, 1.65);
console.log(bmi);
