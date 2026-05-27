//Function Currying:

//Voluume of Cuboid
function volume(length){
    return function(breadth){
        return function(height){
            return length*breadth*height
        }
    }
}
console.log(volume(2)(4)(6))


//Age Checker
function ageChecker(minAge) {
  return function (age) {
    return age >= minAge;
  };
}

const isAdult = ageChecker(18);
console.log(isAdult(20)); // true
console.log(isAdult(15)); // false



//this keyword:

//call():

const employee1 = {
  name: "Ravi"
};

function showDetails(department, salary) {
  console.log(
    this.name +
      " works in " +
      department +
      " department and earns " +
      salary
  );
}

showDetails.call(employee1, "IT", 50000);


//apply():
const car = {
  brand: "Toyota"
};

function carInfo(model, color) {
  console.log(
    this.brand +
      " car model is " +
      model +
      " and color is " +
      color
  );
}
carInfo.apply(car, ["Innova", "White"]);


//bind():
const user = {
  name: "Meena"
};

function welcome(message) {
  console.log(message + " " + this.name);
}
const greetUser = welcome.bind(user, "Welcome");
greetUser();