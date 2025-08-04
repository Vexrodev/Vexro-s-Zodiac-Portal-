// Intro animation logic
window.addEventListener("DOMContentLoaded", () => {
  const logo = document.getElementById("logo");
  const tagline = document.getElementById("tagline");
  const intro = document.getElementById("intro");
  const main = document.getElementById("mainContent");

  // Show letters one by one
  logo.innerHTML = "VEXRO".split("").map(letter => `<span>${letter}</span>`).join("");

  // Reveal tagline after letters
  setTimeout(() => {
    tagline.classList.remove("hidden");
    tagline.classList.add("show");
  }, 2000);

  // Fade out intro after a delay
  setTimeout(() => {
    intro.style.opacity = "0";
  }, 5000);

  // Hide intro and show main content
  setTimeout(() => {
    intro.style.display = "none";
    main.classList.remove("hidden");
  }, 6000);
});

// Horoscope form logic
document.getElementById('userForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const birthdate = new Date(document.getElementById('birthdate').value);
  const month = birthdate.getMonth() + 1;
  const day = birthdate.getDate();

  const zodiac = getZodiacSign(day, month);

  const result = document.getElementById('result');
  result.classList.remove('hidden');
  result.innerHTML = `
    <h2>Hello, ${name} 👋</h2>
    <p>Your Zodiac Sign is <strong>${zodiac}</strong>!</p>
    <p>${getZodiacDescription(zodiac)}</p>
  `;
});

function getZodiacSign(day, month) {
  const zodiacSigns = [
    { sign: "Capricorn", from: [12, 22], to: [1, 19] },
    { sign: "Aquarius", from: [1, 20], to: [2, 18] },
    { sign: "Pisces", from: [2, 19], to: [3, 20] },
    { sign: "Aries", from: [3, 21], to: [4, 19] },
    { sign: "Taurus", from: [4, 20], to: [5, 20] },
    { sign: "Gemini", from: [5, 21], to: [6, 20] },
    { sign: "Cancer", from: [6, 21], to: [7, 22] },
    { sign: "Leo", from: [7, 23], to: [8, 22] },
    { sign: "Virgo", from: [8, 23], to: [9, 22] },
    { sign: "Libra", from: [9, 23], to: [10, 22] },
    { sign: "Scorpio", from: [10, 23], to: [11, 21] },
    { sign: "Sagittarius", from: [11, 22], to: [12, 21] }
  ];

  for (let i = 0; i < zodiacSigns.length; i++) {
    const { sign, from, to } = zodiacSigns[i];
    if ((month === from[0] && day >= from[1]) || (month === to[0] && day <= to[1])) {
      return sign;
    }
  }
  return "Unknown";
}

function getZodiacDescription(sign) {
  const descriptions = {
    Aries: "Bold, ambitious, and ready to take on the world.",
    Taurus: "Grounded, loyal, and deeply connected to the Earth.",
    Gemini: "Curious, witty, and loves to talk.",
    Cancer: "Emotional, nurturing, and intuitive.",
    Leo: "Confident, charismatic, and a natural leader.",
    Virgo: "Detail-oriented, analytical, and practical.",
    Libra: "Balanced, charming, and values harmony.",
    Scorpio: "Intense, passionate, and a bit mysterious.",
    Sagittarius: "Adventurous, philosophical, and free-spirited.",
    Capricorn: "Disciplined, ambitious, and serious-minded.",
    Aquarius: "Innovative, eccentric, and values individuality.",
    Pisces: "Dreamy, empathetic, and highly intuitive."
  };
  return descriptions[sign] || "No description found.";
}
// After showDetailedResult is defined, add:

function toggleScorpioExtras(show) {
  const constellation = document.getElementById("scorpio-constellation");
  const plutoIcon = document.getElementById("pluto-icon");
  if (show) {
    constellation.classList.add("visible");
    // Append Pluto icon next to result title if not already appended
    const resultTitle = document.getElementById("resultTitle");
    if (!resultTitle.querySelector("#pluto-icon")) {
      resultTitle.appendChild(plutoIcon);
    }
  } else {
    constellation.classList.remove("visible");
    // Remove Pluto icon from result title if present
    const resultTitle = document.getElementById("resultTitle");
    if (resultTitle.querySelector("#pluto-icon")) {
      resultTitle.removeChild(plutoIcon);
    }
  }
}

// Modify showDetailedResult to call toggleScorpioExtras:
function showDetailedResult(name, month, zodiac) {
  const detailedResult = document.getElementById("detailedResult");
  detailedResult.classList.remove("hidden");
  detailedResult.style.animation = "fadeInScale 1s ease forwards";
  const resultTitle = document.getElementById("resultTitle");
  resultTitle.textContent = `${zodiac} Horoscope for ${name}`;

  const detailedText = getDetailedHoroscope(zodiac);

  const resultContent = document.getElementById("resultContent");
  resultContent.innerHTML = `
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Birth Month:</strong> ${month}</p>
    <p><strong>Zodiac Sign:</strong> ${zodiac}</p>
    <hr />
    ${detailedText}
  `;

  // Show constellation & Pluto only for Scorpio
  toggleScorpioExtras(zodiac === "Scorpio");

  window.scrollTo({ top: 0, behavior: 'smooth' });
}
