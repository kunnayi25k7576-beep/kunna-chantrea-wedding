// RSVP form logic
document.getElementById("rsvpForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("guestName").value;
  const attend = document.getElementById("attendance").value;
  const response = document.getElementById("responseMsg");

  if (attend === "yes") {
    response.innerHTML = សូមអរគុណ ${name} ❤️ ដែលនឹងអញ្ជើញចូលរួមជាមួយយើង!;
  } else {
    response.innerHTML = សូមអរគុណ ${name} ❤️ សង្ឃឹមថានឹងបានជួបគ្នាពេលក្រោយ។;
  }
});