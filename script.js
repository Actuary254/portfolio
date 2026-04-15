const menu = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menu.addEventListener("click", () => {
  nav.classList.toggle("active");
});

lucide.createIcons();

function getFormData() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const service = document.getElementById("service").value;
  const details = document.getElementById("details").value;

  return { name, email, service, details };
}

function sendEmail() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const service = document.getElementById("service").value;
  const details = document.getElementById("details").value;

  const subject = `New Project Request - ${service}`;

  const body = 
`Name: ${name}
Email: ${email}
Service: ${service}

Project Details:
${details}`;

  const gmailUrl = 
`https://mail.google.com/mail/?view=cm&fs=1&to=kiariegideon72@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.open(gmailUrl, "_blank");
}

function sendWhatsApp() {
  const { name, email, service, details } = getFormData();

  const message = `
*New Project Request*

Name: ${name}
Email: ${email}
Service: ${service}

Details:
${details}
`;

  const url =
    `https://wa.me/254796926575?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}