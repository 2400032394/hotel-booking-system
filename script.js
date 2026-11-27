const roomList = [
  { id: 101, type: "Single Room", price: 1000 },
  { id: 102, type: "Double Room", price: 1800 },
  { id: 103, type: "Deluxe Room", price: 2500 },
];

let selectedRoom = null;
let guest = null;
let checkedIn = false;

function searchRooms() {
  const rooms = document.getElementById("rooms");

  rooms.innerHTML = roomList
    .map(
      (room) => `
        <div>
            <h3>${room.type}</h3>
            <p>Room Number: ${room.id}</p>
            <p>Price: ₹${room.price} per night</p>
            <button onclick="selectRoom(${room.id})">Book Room</button>
        </div>
    `,
    )
    .join("");
}

function selectRoom(id) {
  selectedRoom = roomList.find((room) => room.id === id);
  document.getElementById("message").innerText =
    selectedRoom.type + " selected successfully!";
}

function registerGuest() {
  const name = document.getElementById("guestName").value;
  const email = document.getElementById("guestEmail").value;

  if (!name || !email || !selectedRoom) {
    alert("Enter guest details and select a room first!");
    return;
  }

  guest = { name, email };

  document.getElementById("message").innerText =
    "Guest registered successfully: " + guest.name;
}

function checkIn() {
  if (!guest || !selectedRoom) {
    alert("Register a guest and select a room first!");
    return;
  }

  checkedIn = true;
  alert("Check-in successful for " + guest.name);
}

function checkOut() {
  if (!checkedIn) {
    alert("Please check in first!");
    return;
  }

  const checkin = new Date(document.getElementById("checkin").value);
  const checkout = new Date(document.getElementById("checkout").value);

  const nights = Math.ceil((checkout - checkin) / (1000 * 60 * 60 * 24));

  if (!Number.isFinite(nights) || nights <= 0) {
    alert("Enter valid check-in and check-out dates!");
    return;
  }

  const total = nights * selectedRoom.price;

  document.getElementById("billing").innerText =
    "Guest: " +
    guest.name +
    " | Room: " +
    selectedRoom.type +
    " | Nights: " +
    nights +
    " | Total Bill: ₹" +
    total;

  checkedIn = false;
}
