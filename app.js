let pets = JSON.parse(localStorage.getItem("pets")) || [];
let selectedPetId = null;

const petsList = document.getElementById("petsList");
const petDetails = document.getElementById("petDetails");
const eventsList = document.getElementById("eventsList");
const petForm = document.getElementById("petForm");
const eventForm = document.getElementById("eventForm");

function save() {
  localStorage.setItem("pets", JSON.stringify(pets));
}

function renderPets() {
  petsList.innerHTML = "";
  pets.forEach(pet => {
    const li = document.createElement("li");
    li.textContent = pet.name;
    li.onclick = () => selectPet(pet.id);
    petsList.appendChild(li);
  });
}

function selectPet(id) {
  selectedPetId = id;
  const pet = pets.find(p => p.id === id);
  petDetails.innerHTML = `
    <strong>${pet.name}</strong><br>
    ${pet.species || ""} ${pet.breed || ""}<br>
    ${pet.notes || ""}
  `;
  renderEvents(pet);
  eventForm.classList.remove("hidden");
}

function renderEvents(pet) {
  eventsList.innerHTML = "";
  pet.events.forEach(ev => {
    const li = document.createElement("li");
    li.textContent = `${ev.date} — ${ev.type}`;
    eventsList.appendChild(li);
  });
}

petForm.onsubmit = e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(petForm));
  pets.push({
    id: Date.now(),
    ...data,
    events: []
  });
  save();
  renderPets();
  petForm.reset();
};

eventForm.onsubmit = e => {
  e.preventDefault();
  const pet = pets.find(p => p.id === selectedPetId);
  const data = Object.fromEntries(new FormData(eventForm));
  pet.events.push(data);
  save();
  renderEvents(pet);
  eventForm.reset();
};

renderPets();
