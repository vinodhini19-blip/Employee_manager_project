let employees = [];

/* FORM VALIDATION + OBJECT + PUSH */
document.getElementById("empForm").onsubmit = function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let salary = Number(document.getElementById("salary").value);
  let department = document.getElementById("dept").value;

  if (!name || !salary || !department) {
    alert("All fields required");
    return;
  }

  let emp = { name, salary, department };
  employees.push(emp); // push

  this.reset();
  showEmployees();
};

/* DELETE → pop */
function deleteEmployee() {
  employees.pop();
  showEmployees();
}

/* DISPLAY → arrow function + template literals */
const showEmployees = () => {

  let copy = [...employees]; // spread (copy array)
  let html = "";

  // for-of loop
  for (let emp of copy) {

    // destructuring
    let { name, salary, department } = emp;

    // condition
    let status = salary > 30000 ? "High Salary" : "Low Salary";

    html += `
      <p>
        ${name.toUpperCase()} | ${department} | ₹${salary}
        <b>(${status})</b>
      </p>
    `;
  }

  document.getElementById("output").innerHTML = html;
};

/* MAP, FILTER, REDUCE */
function showAverage() {

  let salaries = employees.map(e => e.salary); // map

  let high = employees.filter(e => e.salary > 30000); // filter

  let total = employees.reduce((sum, e) => sum + e.salary, 0); // reduce

  let avg = employees.length ? (total / employees.length).toFixed(2) : 0;

  document.getElementById("output").innerHTML =
    `Total Salary: ₹${total}<br>Average Salary: ₹${avg}`;
}

/* REST PARAMETER */
function sumSalaries(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}

/* PROMISE – FAKE LOADING */
function fakeLoad() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Loaded"), 1500);
  });
}

/* AJAX – LOAD API EMPLOYEES */
function loadAPI() {

  document.getElementById("output").innerHTML = "Loading...";

  fakeLoad().then(() => {

    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {

        // shift example
        data.shift();

        for (let user of data.slice(0, 3)) {
          employees.push({
            name: user.name,
            salary: 40000,
            department: "API"
          });
        }

        showEmployees();
      });
  });
}

/* JSON */
let jsonData = JSON.stringify(employees);
let backToObj = JSON.parse(jsonData);