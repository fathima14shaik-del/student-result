let students = [
  { name: "Arun", math: 90, science: 85, english: 88, year: "2025-26" },
  { name: "Meena", math: 75, science: 70, english: 80, year: "2025-26" },
  { name: "Kiran", math: 55, science: 60, english: 58, year: "2025-26" },
  { name: "Sara", math: 40, science: 45, english: 38, year: "2025-26" },
  { name: "John", math: 88, science: 90, english: 84, year: "2025-26" },
  { name: "Priya", math: 67, science: 72, english: 70, year: "2025-26" },
  { name: "David", math: 73, science: 68, english: 75, year: "2025-26" },
  { name: "Anu", math: 95, science: 93, english: 96, year: "2025-26" }
];

// grade
function getGrade(p) {
  if (p >= 90) return "A+";
  else if (p >= 75) return "A";
  else if (p >= 60) return "B";
  else if (p >= 50) return "C";
  else return "F";
}

// pass/fail
function getStatus(p) {
  return p >= 50 ? "Pass" : "Fail";
}

// TABLE RENDER
function renderTable() {
  const table = document.getElementById("studentTable");
  table.innerHTML = "";

  students.forEach((s, index) => {
    const total = s.math + s.science + s.english;
    const percent = (total / 300) * 100;
    const grade = getGrade(percent);
    const status = getStatus(percent);

    table.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.math}</td>
        <td>${s.science}</td>
        <td>${s.english}</td>
        <td>${total}</td>
        <td>${percent.toFixed(2)}%</td>
        <td>${grade}</td>
        <td class="${status === "Pass" ? "pass" : "fail"}">${status}</td>
        <td><button onclick="showCertificate(${index})">View</button></td>
      </tr>
    `;
  });
}

// ADD STUDENT
function addStudent() {
  const name = document.getElementById("name").value;
  const math = parseInt(document.getElementById("math").value);
  const science = parseInt(document.getElementById("science").value);
  const english = parseInt(document.getElementById("english").value);
  const year = document.getElementById("year").value;

  if (!name || !year || isNaN(math) || isNaN(science) || isNaN(english)) {
    alert("Enter all details");
    return;
  }

  students.push({ name, math, science, english, year });

  renderTable();
}

// SHOW CERTIFICATE
function showCertificate(i) {
  const s = students[i];

  const total = s.math + s.science + s.english;
  const percent = (total / 300) * 100;
  const status = getStatus(percent);

  document.getElementById("c_name").innerText = s.name;
  document.getElementById("c_year").innerText = s.year;
  document.getElementById("c_math").innerText = s.math;
  document.getElementById("c_science").innerText = s.science;
  document.getElementById("c_english").innerText = s.english;
  document.getElementById("c_total").innerText = total;
  document.getElementById("c_percent").innerText = percent.toFixed(2);
  document.getElementById("c_status").innerText = status;

  document.getElementById("certificate").style.display = "block";
}

// DOWNLOAD PDF
function downloadPDF() {
  const element = document.getElementById("certificate");
  html2pdf().from(element).save("certificate.pdf");
}

// INIT
renderTable();