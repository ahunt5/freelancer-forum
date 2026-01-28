/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;
const NUM_NAMES = 5;
const NUM_OCCUPATIONS = 5;
// create freelancer objects with properties of name, occupation, and price

// State
const freelancers = Array.from({ length: NUM_FREELANCERS }, makeFreelancer);

function makeFreelancer() {
  // define random name, occupation, and price
  const name = NAMES[Math.floor(Math.random() * NUM_NAMES)];
  const occupation = OCCUPATIONS[Math.floor(Math.random() * NUM_OCCUPATIONS)];
  const rate = Math.floor(
    Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min) + PRICE_RANGE.min,
  );
  return {
    name,
    occupation,
    rate,
  };
}
// average price across all freelancers in the array of freelancer objects
function getAverageRate() {
  const total = freelancers.reduce(
    (total, freelancer) => total + freelancer.rate,
    0,
  );
  return total / NUM_FREELANCERS;
}

const averageRate = getAverageRate();

// create a table
// create table head in initial render with column definitions
// create table body for each card
// create 3 tds in each tr to display freelancer's name, occupation, and price

// Components

function AverageRate() {
  const $p = document.createElement("p");

  $p.textContent = `The average rate is $${averageRate.toFixed(2)}`;
  return $p;
}

function FreelancerRow({ name, occupation, rate }) {
  const $tr = document.createElement("tr");
  $tr.innerHTML = `
    <td>${name}</td>
    <td>${occupation}</td>
    <td>$${rate}</td>
  `;
  // append free lancer data as a td to its respective tr
  return $tr;
}

function FreelancerRows() {
  const $tbody = document.createElement("tbody");
  const $freelancers = freelancers.map(FreelancerRow);
  $tbody.replaceChildren(...$freelancers);
  return $tbody;
}

function render() {
  // create app
  const $app = document.querySelector("#app");
  // set baseline html
  $app.innerHTML = `
   <h1>Freelancer Forum</h1>
   <AverageRate></AverageRate>
   <table>
    <thead>
      <tr>
        <th>Name</th>
        <th>Occupation</th>
        <th>Rate</th>
      </tr>
    </thead>
   <tbody id="FreelancerRows"></tbody>
   </table>
  `;
  // replace id freelancerrows with function freelancer rows
  // freelancer rows function actually creates the tds with each freelancer
  $app.querySelector("AverageRate").replaceWith(AverageRate());
  $app.querySelector("#FreelancerRows").replaceWith(FreelancerRows());
}
render();
