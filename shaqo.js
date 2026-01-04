document.addEventListener("DOMContentLoaded", () => {

  /* ========== BODY ========== */
  const body = document.body;
  body.style.margin = "0";
  body.style.fontFamily = "Arial, sans-serif";
  body.style.background = "#f2f5f9";

  /* ========== HEADER ========== */
  const header = document.createElement("header");
  header.style.position = "relative";
  body.appendChild(header);

  const title = document.createElement("h1");
  title.textContent = "My JavaScript DOM Website";
  title.style.background = "#3f51b5";
  title.style.color = "white";
  title.style.padding = "20px";
  title.style.margin = "0";
  title.style.textAlign = "center";
  header.appendChild(title);

  /* ========== ☰ ICON ========== */
  const menuIcon = document.createElement("span");
  menuIcon.textContent = "☰";
  menuIcon.style.position = "absolute";
  menuIcon.style.left = "15px";
  menuIcon.style.top = "20px";
  menuIcon.style.fontSize = "24px";
  menuIcon.style.cursor = "pointer";
  menuIcon.style.color = "white";
  header.appendChild(menuIcon);

  /* ========== MENU DATA ========== */
  const menuData = [
    { name: "HOME", page: "home" },
    { name: "SERVICE", page: "service" },
    { name: "ABOUT", page: "about" },
    { name: "CONTACT", page: "contact" }
  ];

  /* ========== TOP MENU ========== */
  const menu = document.createElement("ul");
  menu.style.display = "flex";
  menu.style.justifyContent = "center";
  menu.style.listStyle = "none";
  menu.style.margin = "0";
  menu.style.padding = "10px";
  menu.style.background = "#e8eaf6";
  header.appendChild(menu);

  /* ========== ICON MENU ========== */
  const iconMenu = document.createElement("ul");
  iconMenu.style.display = "none";
  iconMenu.style.position = "absolute";
  iconMenu.style.left = "10px";
  iconMenu.style.top = "70px";
  iconMenu.style.listStyle = "none";
  iconMenu.style.padding = "0";
  iconMenu.style.margin = "0";
  iconMenu.style.background = "white";
  iconMenu.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
  iconMenu.style.borderRadius = "6px";
  header.appendChild(iconMenu);

  /* ========== CONTENT ========== */
  const content = document.createElement("div");
  content.style.margin = "30px auto";
  content.style.width = "85%";
  content.style.padding = "20px";
  content.style.background = "white";
  content.style.borderRadius = "10px";
  body.appendChild(content);

  /* ========== PAGES ========== */
  const pages = {

    home: `
      <h2 style="text-align:center;color:#3f51b5;">Welcome</h2>
      <p style="text-align:center;font-size:18px;">
        This website is built using <b>JavaScript DOM only</b>.
      </p>
    `,

    service: `
      <h2 style="color:#3f51b5;">JavaScript Chapters</h2>
      <ul style="font-size:18px;line-height:2;">
        <li>🔗 <a href="#" id="chapter7">Chapter 7 – Objects in JavaScript</a></li>
        <li>🔗 <a href="#" id="chapter8">Chapter 8 – DOM Manipulation</a></li>
      </ul>

      <div id="serviceOutput"
        style="margin-top:20px;padding:15px;border-radius:8px;
               background:#e8f5e9;color:#1b5e20;min-height:160px;">
        <i>Guji chapter si aad u bilowdo…</i>
      </div>
    `,

    about: `
      <h2 style="text-align:center;color:#3f51b5;">About Me</h2>

      <div style="display:flex;flex-direction:column;
                  align-items:center;gap:12px;margin-top:20px;">

        <img src="ilyaas.jpg" alt="Ilyaas"
          style="width:180px;height:180px;object-fit:cover;
                 border-radius:8px;border:4px solid #3f51b5;" />

        <h3>Ilyaas Ibraahim Yusuf</h3>
        <p><b>ID:</b> C6240179</p>

        <p>📞 <a href="tel:252613362888"
          style="color:#3f51b5;text-decoration:none;">
          252613362888</a></p>

        <table style="margin-top:15px;border-collapse:collapse;
          width:100%;max-width:420px;background:#f5f7ff;">
          <tr style="background:#3f51b5;color:white;">
            <th style="padding:10px;">Contact Type</th>
            <th style="padding:10px;">Link</th>
          </tr>
          <tr>
            <td style="padding:10px;">Gmail</td>
            <td style="padding:10px;">
              <a href="mailto:ilyaasyaxye11@gmail.com">Send Email</a>
            </td>
          </tr>
          <tr>
            <td style="padding:10px;">Website</td>
            <td style="padding:10px;">
              <a href="https://adeeg.com/" target="_blank">Visit Adeeg</a>
            </td>
          </tr>
        </table>
      </div>
    `,

    contact: `
      <h2 style="color:#3f51b5;">Contact Me</h2>
      <form id="contactForm"
        style="max-width:420px;margin:auto;display:flex;
               flex-direction:column;gap:12px;">
        <input id="cname" placeholder="Your Name" />
        <input id="cphone" placeholder="Your Phone" />
        <textarea id="cmsg" placeholder="Your Message"></textarea>
        <button type="submit">Send via WhatsApp</button>
        <p id="formError" style="color:red;display:none;">
          Fadlan dhammaan xogta buuxi ❌
        </p>
      </form>
    `
  };

  function loadPage(page) {
    content.innerHTML = pages[page];
    if (page === "service") serviceLogic();
    if (page === "contact") contactLogic();
  }

  /* ========== CONTACT LOGIC ========== */
  function contactLogic() {
    contactForm.onsubmit = e => {
      e.preventDefault();
      if (!cname.value || !cphone.value || !cmsg.value) {
        formError.style.display = "block";
        return;
      }
      formError.style.display = "none";
      window.open(
        `https://wa.me/252613362888?text=Name:${cname.value}%0APhone:${cphone.value}%0AMessage:${cmsg.value}`,
        "_blank"
      );
    };
  }

  /* ========== SERVICE LOGIC (SIDII HORE) ========== */
  function serviceLogic() {
    const out = document.getElementById("serviceOutput");

    chapter7.onclick = e => {
      e.preventDefault();
      out.innerHTML = `
        <h3>Chapter 7 – Objects</h3>
        <ul>
          <li><a href="#" id="obj1">Object Literal</a></li>
          <li><a href="#" id="obj2">Constructor</a></li>
          <li><a href="#" id="obj3">Class</a></li>
        </ul>
        <div id="res7" style="margin-top:10px;"></div>
      `;
      obj1.onclick = () => res7.innerHTML = "Name: Ilyaas";
      obj2.onclick = () => res7.innerHTML = "Phone: Samsung S24";
      obj3.onclick = () => res7.innerHTML = "Car: Toyota 2024";
    };

    chapter8.onclick = e => {
      e.preventDefault();
      out.innerHTML = `
        <h3>Chapter 8 – DOM</h3>
        <ul>
          <li><a href="#" id="dom1">Change Color</a></li>
          <li><a href="#" id="dom2">Add Text</a></li>
          <li><a href="#" id="dom3">Create Element</a></li>
        </ul>
        <div id="res8" style="margin-top:10px;"></div>
      `;
      dom1.onclick = () => res8.style.color = "green";
      dom2.onclick = () => res8.innerHTML += "<p>Text added</p>";
      dom3.onclick = () => {
        const d = document.createElement("div");
        d.textContent = "New Element";
        res8.appendChild(d);
      };
    };
  }

  /* ========== MENU LOGIC ========== */
  menuData.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item.name;
    li.style.padding = "10px 20px";
    li.style.cursor = "pointer";
    li.onclick = () => loadPage(item.page);
    menu.appendChild(li);

    const li2 = li.cloneNode(true);
    li2.onclick = () => loadPage(item.page);
    iconMenu.appendChild(li2);
  });

  menuIcon.onclick = () =>
    iconMenu.style.display =
      iconMenu.style.display === "block" ? "none" : "block";

  loadPage("home");
});