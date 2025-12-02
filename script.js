let rooms = [
    { number: 101, type: "Single", status: "Available" },
    { number: 102, type: "Double", status: "Available" },
    { number: 103, type: "Suite", status: "Available" }
];

let bookings = [];

function displayRooms() {
    const roomList = document.getElementById("roomList");
    roomList.innerHTML = "";
    rooms.forEach(room => {
        roomList.innerHTML += `
            <li>Room: ${room.number} | Type: ${room.type} | Status: ${room.status}</li>
        `;
    });
}

function displayBookings() {
    const bookingList = document.getElementById("bookingList");
    bookingList.innerHTML = "";
    bookings.forEach((b, index) => {
        bookingList.innerHTML += `
            <li>
                Guest: ${b.guest} | Room: ${b.room} <br>
                ${b.checkIn} → ${b.checkOut}
                <button onclick="cancelBooking(${index})">Cancel</button>
            </li>
        `;
    });
}

document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let guest = document.getElementById("guestName").value;
    let room = Number(document.getElementById("roomNumber").value);
    let checkIn = document.getElementById("checkIn").value;
    let checkOut = document.getElementById("checkOut").value;

    let selectedRoom = rooms.find(r => r.number === room);

    if (!selectedRoom || selectedRoom.status === "Booked") {
        alert("Room not available!");
        return;
    }

    selectedRoom.status = "Booked";
    bookings.push({ guest, room, checkIn, checkOut });

    displayRooms();
    displayBookings();
});

function cancelBooking(index) {
    let roomNumber = bookings[index].room;
    let room = rooms.find(r => r.number === roomNumber);
    room.status = "Available";

    bookings.splice(index, 1);

    displayRooms();
    displayBookings();
}

displayRooms();
displayBookings();
