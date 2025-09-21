let parentMenus = [
  {
    label: "Dashboard",
    id: "dashboard",
    icon: "fas fa-home",
    submenus: {
      Administration: [
        { label: "Users", id: "users" },
        { label: "Roles", id: "roles" },
        {
          label: "Settings",
          id: "settings",
          submenus: [
            { label: "General", id: "settings-general" },
            { label: "Security", id: "settings-security" }
          ]
        }
      ],
      Reports: [
        { label: "Sales Report", id: "sales-report" },
        { label: "Inventory Report", id: "inventory-report" }
      ]
    }
  },
  {
    label: "Projects",
    id: "projects",
    icon: "fas fa-folder",
    submenus: {
      "Active Projects": [
        { label: "Alpha", id: "alpha" },
        { label: "Beta", id: "beta" }
      ],
      Archived: [
        {
          label: "2024 Archives",
          id: "archives-2024",
          submenus: [
            { label: "Q1", id: "q1" },
            { label: "Q2", id: "q2" }
          ]
        }
      ]
    }
  },
  {
    label: "Analytics",
    id: "analytics",
    icon: "fas fa-chart-line",
    submenus: {
      Business: [
        { label: "Overview", id: "overview" },
        {
          label: "Deep Dive",
          id: "deep-dive",
          submenus: [
            { label: "Traffic", id: "traffic" },
            { label: "Conversions", id: "conversions" }
          ]
        }
      ]
    }
  },
  {
    label: "Settings",
    id: "general-settings",
    icon: "fas fa-cog"
  }
];

let childmenus = document.querySelector(".childmenus");
let parentmenuContainer = document.querySelector(".parentmenus");
let sidebar = document.querySelector(".sidebar");
let toggleBtn = document.querySelector(".toggle-btn");

const embedParentMenus = () => {
  for (let menu of parentMenus) {
    let button = document.createElement("button");
    button.classList.add("parentmenuitem");
    button.id = menu.id;

    let icon = document.createElement("i");
    icon.className = menu.icon || "fas fa-circle";
    button.appendChild(icon);

    let span = document.createElement("span");
    span.innerText = menu.label;
    button.appendChild(span);

    if (menu.id === "dashboard") {
      button.classList.add("active");
      handleParentChildMenus(menu.id);
    }

    parentmenuContainer.appendChild(button);
  }
};

const handleParentChildMenus = (pid) => {
  childmenus.innerHTML = "";
  let parentMenu = parentMenus.find((menu) => menu.id === pid);
  if (parentMenu.submenus && Object.keys(parentMenu.submenus).length) {
    for (let group of Object.keys(parentMenu.submenus)) {
      let groupContainer = document.createElement("div");
      groupContainer.classList.add("groupmenu");

      let groupNode = document.createElement("span");
      groupNode.innerText = group;
      groupContainer.appendChild(groupNode);

      for (let submenu of parentMenu.submenus[group]) {
        if (submenu.submenus && submenu.submenus.length) {
          let ssmGroupContainer = document.createElement("div");
          let subMenuTag = document.createElement("button");
          subMenuTag.innerText = submenu.label;
          let arrow = document.createElement("span");
          arrow.classList.add("arrow");
          arrow.innerText = "▼";
          subMenuTag.appendChild(arrow);

          let ssmContainer = document.createElement("ul");
          ssmContainer.classList.add("collapsed");

          for (let ssm of submenu.submenus) {
            let ssmItem = document.createElement("li");
            ssmItem.innerText = ssm.label;
            ssmContainer.appendChild(ssmItem);
          }

          subMenuTag.addEventListener("click", () => {
            let isCollapsed = ssmContainer.classList.contains("collapsed");
            ssmContainer.classList.toggle("collapsed", !isCollapsed);
            ssmContainer.classList.toggle("uncollapsed", isCollapsed);
            arrow.innerText = isCollapsed ? "▲" : "▼";
          });

          ssmGroupContainer.appendChild(subMenuTag);
          ssmGroupContainer.appendChild(ssmContainer);
          groupContainer.appendChild(ssmGroupContainer);
        } else {
          let subMenuTag = document.createElement("p");
          subMenuTag.innerText = submenu.label;
          groupContainer.appendChild(subMenuTag);
        }
      }

      childmenus.appendChild(groupContainer);
    }
  } else {
    childmenus.innerText = "No Menus";
  }
};

embedParentMenus();

let allParentMenuitems = document.querySelectorAll(".parentmenuitem");
for (let pMenuItem of allParentMenuitems) {
  pMenuItem.addEventListener("click", (e) => {
    let pId = e.currentTarget.getAttribute("id");
    if (pId) {
      childmenus.innerHTML = "";
      allParentMenuitems.forEach((btn) => btn.classList.remove("active"));
      e.currentTarget.classList.add("active");
      handleParentChildMenus(pId);
    }
  });
}

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
  localStorage.setItem(
    "sidebar-collapsed",
    sidebar.classList.contains("collapsed")
  );
});

if (localStorage.getItem("sidebar-collapsed") === "true") {
  sidebar.classList.add("collapsed");
}
