let totalmarks = "700";
let obtainedmarks = "0";
function calculate() {
  let totalmarksphysics = document.getElementById("totalmarksphysics").value;
  let obtainedmarksphysics = document.getElementById(
    "obtainedmarksphysics"
  ).value;
  let totalmarkschemistry = document.getElementById(
    "totalmarkschemistry"
  ).value;
  let obtainedmarkschemistry = document.getElementById(
    "obtainedmarkschemistry"
  ).value;
  let totalmarksmath = document.getElementById("totalmarksmath").value;
  let obtainedmarksmath = document.getElementById("obtainedmarksmath").value;
  let totalmarksenglish = document.getElementById("totalmarksenglish").value;
  let obtainedmarksenglish = document.getElementById(
    "obtainedmarksenglish"
  ).value;
  let totalmarksurdu = document.getElementById("totalmarksurdu").value;
  let obtainedmarksurdu = document.getElementById("obtainedmarksurdu").value;
  let totalmarksbiology = document.getElementById("totalmarksbiology").value;
  let obtainedmarksbiology = document.getElementById(
    "obtainedmarksbiology"
  ).value;
  let totalmarksislamiyat = document.getElementById(
    "totalmarksislamiyat"
  ).value;
  let obtainedmarksislamiyat = document.getElementById(
    "obtainedmarksislamiyat"
  ).value;
  let totalmarks =
    parseFloat(totalmarksphysics) +
    parseFloat(totalmarkschemistry) +
    parseFloat(totalmarksmath) +
    parseFloat(totalmarksenglish) +
    parseFloat(totalmarksurdu) +
    parseFloat(totalmarksislamiyat) +
    parseFloat(totalmarksbiology);
  let obtainedmarks =
    parseFloat(obtainedmarksphysics) +
    parseFloat(obtainedmarkschemistry) +
    parseFloat(obtainedmarksmath) +
    parseFloat(obtainedmarksenglish) +
    parseFloat(obtainedmarksurdu) +
    parseFloat(obtainedmarksislamiyat) +
    parseFloat(obtainedmarksbiology);
  let percentage = (obtainedmarks / totalmarks) * 100;
  let grade = "Not Assigned";
  if (percentage >= 90) {
    grade = "A+";
  } else if (percentage >= 80) {
    grade = "A";
  } else if (percentage >= 70) {
    grade = "B";
  } else if (percentage >= 60) {
    grade = "C";
  } else if (percentage >= 50) {
    grade = "D";
  } else if (percentage < 50) {
    grade = "E";
  } else if (percentage < 40) {
    grade = "F";
  }
  const form = document.getElementById("marksForm"); // form ko select kiya

  if (form.checkValidity()) {
    // agar sab required inputs fill hain
    alert(
      `Total Marks: ${totalmarks}\nObtained Marks: ${obtainedmarks}\nPercentage: ${percentage.toFixed(
        2
      )}%\nGrade: ${grade}`
    );
  } else {
    // agar koi input empty hai to browser ka required message show hoga
    form.reportValidity();
  }
}
