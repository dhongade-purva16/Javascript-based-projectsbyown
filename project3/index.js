const userweight = document.getElementById("Weighti");
const userheight = document.getElementById("Heighti");
const button = document.getElementById("clickBtn");
const outputBox = document.getElementById("output");

button.addEventListener("click", function () {
  const String1 = userweight.value;
  const String2 = userheight.value;

  const weight = Number(String1);
  const height = Number(String2);
  
  const heightInMeters = height / 100
  const BMI = weight / (heightInMeters ** 2);

  let result;
  if (BMI < 18.5) result = "Underweight";
  else if (BMI < 25) result = "Normal";
  else result = "Overweight";

  outputBox.textContent = result;
});
