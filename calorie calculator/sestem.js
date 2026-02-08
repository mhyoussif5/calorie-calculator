document.getElementById('calculate-btn').addEventListener('click', function () {

  /* ===== Get Inputs ===== */
  var weight = parseFloat(document.getElementById('your-weight').value);
  var heightCm = parseFloat(document.getElementById('your-height').value);
  var age = parseInt(document.getElementById('your-age').value);
  var gender = document.getElementById('select').value;

  if (!weight || !heightCm || !age || gender === "0") {
    alert("Please fill all fields");
    return;
  }

  /* ===== BMI ===== */
  var heightM = heightCm / 100;
  var bmi = weight / (heightM * heightM);
  document.getElementById('output').textContent =
    'Your BMI is: ' + bmi.toFixed(2);

  /* ===== BMI Category ===== */
  let category = "";

  if (age < 18) {
    if (gender === "male") {
      if (bmi < 15) category = "underweight";
      else if (bmi < 18.5) category = "underweight";
      else if (bmi < 23) category = "normal";
      else if (bmi < 27) category = "overweight";
      else category = "obese";
    } else {
      if (bmi < 14.5) category = "underweight";
      else if (bmi < 18) category = "underweight";
      else if (bmi < 22) category = "normal";
      else if (bmi < 26) category = "overweight";
      else category = "obese";
    }
  } else {
    if (bmi < 18.5) category = "underweight";
    else if (bmi < 25) category = "normal";
    else if (bmi < 30) category = "overweight";
    else category = "obese";
  }

  document.getElementById('category').textContent =
    "Category: " + category.toUpperCase();

  /* ===== BMR ===== */
  let bmr;
  if (gender === "male") {
    bmr = 10 * weight + 6.25 * heightCm - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * heightCm - 5 * age - 161;
  }

  document.getElementById('mody').textContent =
    "Your BMR is: " + bmr.toFixed(0) + " kcal/day";

  /* ===== Diet Systems ===== */
  const diets = {
    under18: {
      underweight: `
        <b>Goal:</b> Healthy Weight Gain<br>
        Breakfast: Egg + Bread + Milk + Banana<br>
        Lunch: Rice/Pasta + Chicken + Vegetables<br>
        Dinner: Beans/Cheese + Yogurt<br>
        Snack: Dates / Peanuts
      `,
      normal: `
        <b>Goal:</b> Maintain Weight<br>
        Breakfast<br>
        Egg or Beans<br>
        Whole Wheat Bread<br>
        Fruit<br>
        Lunch<br>
        Carbohydrates + Protein<br>
        Salad<br>
        Dinner<br>
        Yogurt + Bread<br>
        Cheese or Egg<br>
        Snack<br>
        Fruit
      `,
      overweight: `
        Goal: Weight Loss Without Deprivation<br>
        Breakfast<br>
        Boiled Egg<br>
        Bread  Age<br>
        Cucumber/Tomato<br>
        Lunch<br>
        Grilled Chicken<br>
        Vegetables<br>
        A Little Rice<br>
        Dinner<br>
        Light Yogurt<br>
        Fruit<br>
        No:<br>
        Sodas<br>
        Too Many Sweets
      `,
      obese: `
        Goal: Gradual Weight Loss<br>
        Breakfast<br>
        Egg<br>
        Vegetables<br>
        Lunch<br>
        Protein + Vegetables Only<br>
        No Rice or Pasta<br>
        Dinner<br>
        Yogurt or a Piece of Fruit
      `
    },
    adult: {
      underweight: `
        <b>High-Calorie Healthy Diet</b><br>
        3 Main Meals<br>
        2 Snacks<br>
        Examples<br>
        Oatmeal + Milk<br>
        Rice + Chicken<br>
        Nuts<br>
        Dates + Milk
      `,
      normal: `
        <b>Balanced Diet</b><br>
        Complete Breakfast<br>
        Balanced Lunch<br>
        Light Dinner<br>
        Basis<br>
        Carbohydrates + Protein + Vegetables
      `,
      overweight: `
        <b>Reduced Calories</b><br>
        Low Carbohydrates<br>
        Less Fat<br>
        Drink Plenty of Water<br>
        Example<br>
        Eggs / Tuna<br>
        Vegetables<br>
        One Fruit a Day
      `,
      obese: `
        <b>Low-Calorie Diet</b><br>
       Light Breakfast<br>
        Lunch: Protein + Vegetables<br>
        Dinner: Yogurt or Fruit<br>
        ❌ Prohibited:<br>
        Sugar<br>
        Fried Foods<br>
        White Bread
      `
    }
  };

  var ageGroup = age < 18 ? "under18" : "adult";
  document.getElementById('your-food').innerHTML =
    diets[ageGroup][category];

});
