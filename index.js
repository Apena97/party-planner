// === Constants ===
const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api"; // Base URL for the API
const COHORT = "/2602-Adrian";
const API = BASE + COHORT;

//=== State ===
let parties = [];
let selectedParty;

/** Updates state with parties */
async function getParties() {
  try {
    const response = await fetch(API + "/events");
    const results = await response.json();
    parties = results.data;
    render();
  } catch (error) {
    console.error(error);
  }
}

/** Updates state with a single party */
async function getParty(id) {
  try {
    const response = await fetch(API + "/events/" + id);
    const result = await response.json();
    selectedParty = result.data;
    render();
  } catch (e) {
    console.error(e);
  }
}

// === Components ===

/** Party name that shows more details about the party when clicked */
function PartyListItem(party) {
  const $li = document.createElement("li");

  if (party.id === selectedParty?.id) {
    $li.classList.add("selected");
  }

  $li.innerHTML = `<a href="#selected">${party.name}</a>
  `;
  $li.addEventListener("click", () => getParty(party.id));

  return $li;
}

/** A list of names of all parties */
function PartyList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("parties");

  const $parties = parties.map(PartyListItem);
  $ul.replaceChildren(...$parties);
  return $ul;
}

/** Details about a selected party */
function SelectedParty() {
  if (!selectedParty) {
    const $p = document.createElement("p");
    $p.textContent = "Please select a party to learn more.";
    return $p;
  }

  const $party = document.createElement("section");
  $party.innerHTML = `
    <h3>${selectedParty.name} #${selectedParty.id}</h3>
    <time datetime="${selectedParty.date}">
    ${selectedParty.date.slice(0, 10)}
    </time>
    <adress>${selectedParty.location}</address>
    <p>${selectedParty.description}</p>
  `;
  return $party;
}

//=== Render ===
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
<h1>Party Planner</h1>
<main>
  <section>
    <h2>Upcoming Parties</h2>
    <PartyList></PartyList>
  </section>
  <section id = "selected">
    <h2>Party Details</h2>
    <SelectedParty></SelectedParty>
  </section>
</main>
`;
  $app.querySelector("PartyList").replaceWith(PartyList());
  $app.querySelector("SelectedParty").replaceWith(SelectedParty());
}

async function init() {
  await getParties();
  render();
}

init();
