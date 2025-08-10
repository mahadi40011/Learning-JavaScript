let weight = 100;
let height = 1.65;

BMI = weight / height ** 2;
if(BMI < 18.5){
    console.log('Under Weight');
}
else if(BMI < 24.99){
    console.log('Normal');
}
else if(BMI < 29.99){
    console.log('Overweight');
}
else if(BMI < 34.99){
    console.log('Obese');
}
else{
    console.log('Extremly Obese');
}
