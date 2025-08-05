function generateResume() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const summary = document.getElementById("summary").value;
  const education = document.getElementById("education").value;
  const experience = document.getElementById("experience").value;
  const skills = document.getElementById("skills").value;
  const profilePic = document.getElementById("profilePic").files[0];

  const reader = new FileReader();
  reader.onloadend = function () {
    const profileURL = reader.result;

    const html = `
      <div id="resumeContent">
        <div class="header">
          <img src="${profileURL}" alt="Profile Picture">
          <div class="header-info">
            <h2>${name}</h2>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
          </div>
        </div>

        <div class="section">
          <h3>Summary</h3>
          <p>${summary}</p>
        </div>

        <div class="section">
          <h3>Education</h3>
          <p>${education}</p>
        </div>

        <div class="section">
          <h3>Experience</h3>
          <p>${experience}</p>
        </div>

        <div class="section">
          <h3>Skills</h3>
          <p>${skills}</p>
        </div>
      </div>

      <button onclick="downloadPDF()" style="margin-top: 20px; background: #2ecc71;">📥 Download PDF</button>
    `;

    document.getElementById("output").innerHTML = html;
  };

  if (profilePic) {
    reader.readAsDataURL(profilePic);
  } else {
    alert("Please upload a profile picture.");
  }
}

function downloadPDF() {
  const element = document.getElementById("resumeContent");

  const options = {
    margin: 0.5,
    filename: 'my_resume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
  };

  html2pdf().set(options).from(element).save();
}
