function updateClock() {
  // System ka current time lena
  const now = new Date();
  
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  
  // AM/PM set karna
  let ampm = hours >= 12 ? 'PM' : 'AM';

  // 24-hour format ko 12-hour format mein badalna
  hours = hours % 12;
  hours = hours ? hours : 12; // Agar hour 0 hai toh use 12 kar do

  // Agar number 10 se chota hai, toh uske aage '0' lagana (jaise 09:05:02)
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  // Time ka string banana (HH:MM:SS AM/PM)
  const currentTime = `${hours}:${minutes}:${seconds} ${ampm}`;
  
  // HTML mein jo h1 tag hai, usme time ko daalna
  document.getElementById("clock").textContent = currentTime;
}

// Har 1000 milliseconds (1 second) ke baad updateClock function ko chalana
setInterval(updateClock, 1000);

// Page load hote hi ek baar function call karna taaki 1 second ka wait na karna pade
updateClock();