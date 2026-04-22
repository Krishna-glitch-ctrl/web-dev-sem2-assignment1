const eventForm = document.getElementById("eventForm");
const rightBox = document.getElementById("rightBox");
const eventListContainer = document.querySelector("#rightBox .event.list");
const placeholder = document.querySelector(".placeholder");

const eventCardsContainer = document.createElement("div");
eventCardsContainer.id = "eventCardsContainer";
eventCardsContainer.style.display = "flex";
eventCardsContainer.style.flexWrap = "wrap";
eventCardsContainer.style.gap = "10px";
rightBox.appendChild(eventCardsContainer);

function createEventCard(title, date, category, description) {
  const card = document.createElement("div");
  card.className = "eachList";
  card.innerHTML = `
    <h4>${title}</h4>
    <p>${date}</p>
    <p>${category}</p>
    <p>${description}</p>
    <button class="delBtn">&#10007</button>
  `;
  return card;
}
function eventSubmitHandler(event) {
  event.preventDefault();
  const title = eventForm.title.value.trim();
  const date = eventForm.date.value;
  const category = eventForm.categories.value;
  const description = eventForm.description.value.trim();

  if (!title || !date || !description) {
    alert("Please fill in all required fields!");
    return;
  }
  const newCard = createEventCard(title, date, category, description);
  eventCardsContainer.appendChild(newCard);

  if (placeholder) placeholder.style.display = "none";
  eventForm.reset();
}
rightBox.addEventListener("click", (e) => {
  if (e.target.classList.contains("delBtn")) {
    e.target.parentElement.remove();
    checkEmpty();
  } else if (e.target.textContent === "Clear All Events") {
    eventCardsContainer.innerHTML = "";
    placeholder.style.display = "block";
  } else if (e.target.textContent === "Add Sample Events") {
    addSampleEvents();
  }
});
function checkEmpty() {
  if (eventCardsContainer.children.length === 0) {
    placeholder.style.display = "block";
  }
}
function addSampleEvents() {
  const samples = [
    { title: "College Meetup", date: "2026-02-20", category: "Meetup", description: "Annual tech meetup." },
    { title: "Hackathon", date: "2026-03-05", category: "Hackathon", description: "48-hour coding challenge." },
  ];
  samples.forEach((s) => {
    const card = createEventCard(s.title, s.date, s.category, s.description);
    eventCardsContainer.appendChild(card);
  });
  placeholder.style.display = "none";
}