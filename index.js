const inputEl = document.getElementById("screen");
const resultEl = document.getElementById('result')
const resultCatEl = document.getElementById('resultCat')

const btnEl = document.getElementById("calculate");
// console.log(weightEl)
btnEl.addEventListener("click", ()=>{
   const weight = parseFloat(document.getElementById('weight').value)
   const height = parseFloat(document.getElementById('height').value)
   const bmi = BMI(weight, height)
   const bmiCat = bmiCategory(bmi)
   resultEl.innerHTML = `BMI: ${bmi} kg/m`
   resultCatEl.innerHTML = `BMI-CAT: ${bmiCat}`
   console.log(bmi)


})


function BMI(w, h) {
    const bmi = w / Math.sqrt(h)
    return bmi.toFixed(2)
}

function bmiCategory(bmi){
if(bmi < 20) {
    return 'Underweight'
} else if(bmi < 25){
    return 'Normal Weight'
}else if (bmi < 30){
    return 'Over weight'
} else{
    return 'obese'
}
}

