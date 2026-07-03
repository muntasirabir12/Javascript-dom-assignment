const clockElement = document.querySelector('#clock');
const dateElement = document.querySelector('#date');

function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12;
  hours = hours === 0 ? 12 : hours; // 0 কে 12 বানানো (12-hour format এর জন্য)

  hours = String(hours).padStart(2, '0');
  minutes = String(minutes).padStart(2, '0');
  seconds = String(seconds).padStart(2, '0');

  clockElement.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const dayName = days[now.getDay()];
  const monthName = months[now.getMonth()];
  const date = now.getDate();
  const year = now.getFullYear();

  dateElement.textContent = `${dayName}, ${monthName} ${date}, ${year}`;
}

// প্রথমবার সাথে সাথে দেখানোর জন্য
updateClock();

// প্রতি সেকেন্ডে আপডেট
setInterval(updateClock, 1000);