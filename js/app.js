const tabs = [
  {
    id: "lowest-price",
    label: "Lowest Price",
    name: "Noom",
    logo: "assets/logo-noom.png",
    headline: "Noom - lowest starting price at $79/mo",
    site: "On Noom’s Website",
    href: "#noom",
  },
  {
    id: "insurance",
    label: "Use my insurance",
    name: "Noom",
    logo: "assets/logo-noom.png",
    headline: "Noom - accepts insurance, HSA/FSA eligible",
    site: "On Noom’s Website",
    href: "#noom",
  },
  {
    id: "coaching",
    label: "Coaching & support",
    name: "Noom",
    logo: "assets/logo-noom.png",
    headline: "Noom - coaching included with GLP-1 program",
    site: "On Noom’s Website",
    href: "#noom",
  },
  {
    id: "brand",
    label: "Brand-name meds",
    name: "Hers",
    logo: "assets/logo-hers.png",
    headline: "Hers - Ozempic®, Wegovy®, Mounjaro® & Zepbound®",
    site: "On Hers’ Website",
    href: "#hers",
  },
  {
    id: "start-fast",
    label: "Start fast",
    name: "Sprout",
    logo: "assets/logo-sprout.png",
    headline: "Sprout - doctor-prescribed within 48 hours",
    site: "On Sprout’s Website",
    href: "#sprout",
  },
  {
    id: "guarantee",
    label: "Money-back guarantee",
    name: "Remedy Meds",
    logo: "assets/logo-remedy.png",
    headline: "Remedy Meds - lose 15% or get a full refund",
    site: "On Remedy Meds’ Website",
    href: "#remedy-meds",
  },
];

const products = [
  {
    id: "noom",
    rank: 1,
    name: "Noom",
    logo: "assets/logo-noom.png",
    featured: true,
    badge: { tone: "gold", icon: "assets/trophy.png", label: "Best Prices" },
    bullets: [
      "Limited Time Offer: Noom's GLP-1 Program For $79/mo",
      "Stronger doses available at $149/mo (was $199)",
      "Accepts insurance but not required - HSA/FSA eligible",
      "100% online prescriptions with fast & free shipping",
      "Delivered to your door in 7 days or less",
    ],
    score: "9.9",
    rating: "OUTSTANDING",
    accordion: {
      title: "Why Noom is most popular?",
      body: "Noom ranked as the best overall provider because it is the best priced option at just $149/month ($79/month microdose). It offers exceptional customer service and unlimited medical consultations at no extra cost.",
    },
  },
  {
    id: "remedy-meds",
    rank: 2,
    name: "Remedy Meds",
    logo: "assets/logo-remedy.png",
    badge: { tone: "blue", icon: "assets/badge-sparkle.png", label: "Best Refund Guarantee" },
    bullets: [
      "Get $120 Off Your First Month",
      "Trusted by over 200,000 members",
      "Lose 15% of your body weight or get a FULL REFUND",
      "No Insurance Needed. No Hidden Fees. Ships immediately!",
    ],
    score: "9.7",
    rating: "EXCELLENT",
  },
  {
    id: "hers",
    rank: 3,
    name: "Hers",
    logo: "assets/logo-hers.png",
    bullets: [
      "Ozempic®, Wegovy®, Mounjaro®, Zepbound®, compounded GLP-1 & oral kits",
      "$0 membership. Pay upfront for 1–12 months",
      "24/7 licensed provider access via app",
    ],
    score: "9.5",
    rating: "VERY GOOD",
  },
  {
    id: "hims",
    rank: 4,
    name: "Hims",
    logo: "assets/logo-hims.png",
    bullets: [
      "100% online, personalized weight loss plans",
      "Licensed providers to check eligibility",
      "No insurance required. Free expedited shipping",
    ],
    score: "9.4",
    rating: "VERY GOOD",
  },
  {
    id: "sprout",
    rank: 5,
    name: "Sprout",
    logo: "assets/logo-sprout.png",
    bullets: [
      "Affordable GLP-1 Medications Starting at Under $7/Day",
      "Quick 2-minute quiz, Doctor-prescribed within 48 hours",
      "Same Price for All Dosages. Free Fast Shipping. No membership or hidden fees EVER!",
    ],
    score: "9.2",
    rating: "VERY GOOD",
  },
  {
    id: "ivim",
    rank: 6,
    name: "Ivim",
    logo: "assets/logo-ivim.png",
    bullets: [
      "Save over 50% on Zepbound, Mounjaro, Ozempic, and Wegovy",
      "Doctor-designed, 100% online Rx with fast, free shipping",
      "Access for $0, qualify in 2 minutes, no insurance needed",
    ],
    score: "9.1",
    rating: "VERY GOOD",
  },
  {
    id: "eden",
    rank: 7,
    name: "Eden",
    logo: "assets/logo-eden.png",
    bullets: [
      "No memberships or hidden costs. Same price at every dose.",
      "Warranty included: Follow the plan and lose up to 10%, or get a refund.",
      "Fast, free shipping + real human support and guidance included.",
    ],
    score: "9.0",
    rating: "VERY GOOD",
  },
];

const tablist = document.querySelector(".priority-tabs");
const logo = document.getElementById("priority-logo");
const headline = document.getElementById("priority-headline");
const site = document.getElementById("priority-site");
const link = document.getElementById("priority-link");
const panel = document.getElementById("priority-panel");
const productsRoot = document.getElementById("products");

function renderResult(tab) {
  logo.src = tab.logo;
  logo.alt = tab.name;
  headline.textContent = tab.headline;
  site.textContent = tab.site;
  link.href = tab.href;
  panel.setAttribute("aria-labelledby", `tab-${tab.id}`);
}

function setActive(nextId) {
  tabs.forEach((tab) => {
    const button = document.getElementById(`tab-${tab.id}`);
    const selected = tab.id === nextId;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
  });

  renderResult(tabs.find((tab) => tab.id === nextId));
}

tabs.forEach((tab, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "priority-tab";
  button.id = `tab-${tab.id}`;
  button.setAttribute("role", "tab");
  button.setAttribute("aria-controls", "priority-panel");
  button.setAttribute("aria-selected", String(index === 0));
  button.tabIndex = index === 0 ? 0 : -1;
  button.textContent = tab.label;
  button.addEventListener("click", () => setActive(tab.id));
  tablist.append(button);
});

tablist.addEventListener("keydown", (event) => {
  const currentIndex = tabs.findIndex(
    (tab) => document.getElementById(`tab-${tab.id}`).tabIndex === 0
  );
  let nextIndex = currentIndex;

  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    nextIndex = (currentIndex + 1) % tabs.length;
  } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
  } else if (event.key === "Home") {
    nextIndex = 0;
  } else if (event.key === "End") {
    nextIndex = tabs.length - 1;
  } else {
    return;
  }

  event.preventDefault();
  setActive(tabs[nextIndex].id);
  document.getElementById(`tab-${tabs[nextIndex].id}`).focus();
});

function productCard(product) {
  const badge = product.badge
    ? `<div class="product-card__badge product-card__badge--${product.badge.tone}">
        <span class="product-card__badge-icon">
          <img src="${product.badge.icon}" alt="" width="16" height="16" />
        </span>
        ${product.badge.label}
      </div>`
    : "";

  const bullets = product.bullets
    .map(
      (item) => `<li>
        <span class="product-card__check">
          <img src="assets/check.png" alt="" width="20" height="20" />
        </span>
        <span>${item}</span>
      </li>`
    )
    .join("");

  const accordion = product.accordion
    ? `<div class="product-card__accordion">
        <button type="button" class="product-card__accordion-btn" aria-expanded="false">
          <span class="product-card__accordion-icon">
            <img src="assets/accordion-sparkle.svg" alt="" width="14" height="14" />
          </span>
          <span>${product.accordion.title}</span>
          <span class="product-card__chevron">
            <img src="assets/accordion-chevron.svg" alt="" width="12" height="10" />
          </span>
        </button>
        <div class="product-card__accordion-panel" hidden>
          <p>${product.accordion.body}</p>
        </div>
      </div>`
    : "";

  return `<article class="product-card${product.featured ? " product-card--featured" : ""}" id="${product.id}">
    ${badge}
    <div class="product-card__body">
      <div class="product-card__brand">
        <p class="product-card__rank">${product.rank}</p>
        <div class="product-card__logo">
          <img src="${product.logo}" alt="${product.name}" />
        </div>
      </div>
      <ul class="product-card__list">${bullets}</ul>
      <div class="product-card__aside">
        <div class="product-card__score">
          <p class="product-card__number">${product.score}</p>
          <span class="product-card__divider" aria-hidden="true"></span>
          <div class="product-card__stars">
            <span class="product-card__star">
              <img src="assets/star-filled.png" alt="" width="13" height="12" />
            </span>
            <p>${product.rating}</p>
          </div>
        </div>
        <a class="product-card__cta" href="#${product.id}">
          Visit Site
          <span class="product-card__cta-icon">
            <img src="assets/visit-arrow.svg" alt="" width="24" height="24" />
          </span>
        </a>
        <p class="product-card__goto">Go to ${product.name}</p>
      </div>
    </div>
    ${accordion}
  </article>`;
}

productsRoot.innerHTML = products.map(productCard).join("");

productsRoot.addEventListener("click", (event) => {
  const button = event.target.closest(".product-card__accordion-btn");
  if (!button) return;

  const expanded = button.getAttribute("aria-expanded") === "true";
  const panelEl = button.nextElementSibling;
  button.setAttribute("aria-expanded", String(!expanded));
  panelEl.hidden = expanded;
});

renderResult(tabs[0]);
