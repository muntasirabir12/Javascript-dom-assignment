const dobInput = document.querySelector("#dobInput");
const calcBtn = document.querySelector("#calcBtn");
const result = document.querySelector("#result");

// Date of Birth থেকে বয়স হিসাব করার function
function calculateAge(dob) {
  const birthDate = new Date(dob);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  // এই বছর birthday এখনও না হলে বয়স থেকে ১ কমাতে হবে
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  return age;
}

calcBtn.addEventListener("click", () => {
  const dobValue = dobInput.value;

  if (dobValue === "") {
    result.textContent = "Please select your Date of Birth";
    return;
  }

  const birthDate = new Date(dobValue);
  const today = new Date();

  if (birthDate > today) {
    result.textContent = "Date of Birth cannot be in the future";
    return;
  }

  const age = calculateAge(dobValue);
  result.textContent = `Your Age: ${age} Years`;
});