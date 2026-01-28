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
function makeFreelancer() {
  // define random name, occupation, and price
  const name = NAMES[Math.floor(Math.random() * NUM_NAMES)];
  const occupation = OCCUPATIONS[Math.floor(Math.random() * NUM_OCCUPATIONS)];
  const price = Math.floor(
    Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min) + PRICE_RANGE.min,
  );
  return {
    name,
    occupation,
    price,
  };
}
// average price across all freelancers in the array of freelancer objects
function freelancerAverage(freelancers) {
  let totalPrice = 0;
  freelancers.forEach(({ price }) => (totalPrice += price));
  return totalPrice / NUM_FREELANCERS;
}
const freelancers = Array.from({ length: NUM_FREELANCERS }, makeFreelancer);
const freelancersAveraged = freelancerAverage(freelancers);

// create a table
// create table head in initial render with column definitions
// create table body for each card
// create 3 tds in each tr to display freelancer's name, occupation, and price

function FreelancerCard(freelancer) {
  const $tr = document.createElement("tr");
  const $tdName = document.createElement("td");
  const $tdOccupation = document.createElement("td");
  const $tdPrice = document.createElement("td");
  $tr.innerhtml = `
  <tr>
  </tr>
  `;
  $tdName.innerhtml = `
    <td>${freelancers.name}</td>
    `;
  $tdOccupation.innerhtml = `
    <td>${freelancers.occupation}</td>
    `;
  $tdPrice.innerhtml = `
    <td>${freelancers.price}</td>
    `;
  // append free lancer data as a td to its respective tr
  $tr.appendChild($tdName);
  $tr.appendChild($tdOccupation);
  $tr.appendChild($tdPrice);
  return $tr;
}

function FreelancerRows() {
  const $tbody = document.createElement("tbody");
  const $freelancer = freelancers.map(FreelancerCard);
  $tbody.replaceChildren(...$freelancer);
  return $tbody;
}

function render() {
  // create app
  const $app = document.querySelector("#app");
  // set baseline html
  $app.innerHTML = `
   <h1>Freelancer Forum</h1>
   <p>Freelancer average price: $${freelancersAveraged}</p>
   <table>
   <thead>
   <tr>
    <th>Name</th>
    <th>Occupation</th>
    <th>Price</th>
   <tbody id="FreelancerRows"></tbody>
   </table>
  `;
  // replace id freelancerrows with function freelancer rows
  // freelancer rows function actually creates the tds with each freelancer
  $app.querySelector("#FreelancerRows").replaceWith(FreelancerRows());
}
render();
