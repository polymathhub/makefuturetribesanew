const listings = {
  dozer: {
    title: "Tracked bulldozer",
    category: "Earthmoving · Dozer hire",
    group: "Equipment",
    location: "Illustrative supplier · Lagos",
    marketplace: "equipment-hire.html",
    image: "https://images.unsplash.com/photo-1788058032041-420d95c53db1?auto=format&fit=crop&w=1400&q=85",
    alt: "Yellow bulldozer pushing earth at a construction site",
    summary: "A crawler dozer listing for site preparation, pushing and general earthmoving scopes.",
    description: "Use this sample listing to request a machine matched to your ground conditions, work area and programme. The supplier should confirm the exact make, model, operating condition and hire terms before a booking is agreed.",
    specs: [["Equipment type", "Crawler / tracked bulldozer"], ["Make and model", "Confirm with supplier"], ["Blade configuration", "Confirm for the required scope"], ["Condition and year", "Supplier to confirm"], ["Operator and fuel", "Include requirements in your enquiry"], ["Hire period", "Daily, weekly or project term by quotation"]],
    highlights: ["Site clearance and preparation", "Bulk earthmoving and pushing", "Operator option to be confirmed", "Transport and mobilisation quoted separately"],
    requirements: "Work scope, material, site access, required start date and hire duration"
  },
  excavator: {
    title: "Hydraulic excavator",
    category: "Earthmoving · Excavator hire",
    group: "Equipment",
    location: "Illustrative supplier · Lagos",
    marketplace: "equipment-hire.html",
    image: "https://images.unsplash.com/photo-1580901369227-308f6f40bdeb?auto=format&fit=crop&w=1400&q=85",
    alt: "Yellow excavator working on rocky ground",
    summary: "An excavator listing for digging, trenching and material handling on construction sites.",
    description: "Request an excavator configuration that suits the reach, depth, ground conditions and access constraints of your project. Confirm machine class, attachments, operator, mobilisation and availability with the supplier.",
    specs: [["Equipment type", "Hydraulic excavator"], ["Make and model", "Confirm with supplier"], ["Operating weight and reach", "Confirm required machine class"], ["Bucket and attachments", "Specify required attachments"], ["Condition and year", "Supplier to confirm"], ["Hire period", "Daily, weekly or project term by quotation"]],
    highlights: ["Digging and trenching scopes", "Attachments available by request", "Operator option to be confirmed", "Delivery and collection quoted for site location"],
    requirements: "Excavation scope, required reach or depth, attachment needs, site access, dates and hire duration"
  },
  crane: {
    title: "Crane hire package",
    category: "Lifting · Crane hire",
    group: "Equipment",
    location: "Illustrative supplier · Lagos",
    marketplace: "equipment-hire.html",
    image: "https://images.unsplash.com/photo-1599707254554-027aeb4deacd?auto=format&fit=crop&w=1400&q=85",
    alt: "Tower cranes above a building under construction",
    summary: "A sample crane enquiry covering the lifting equipment and project coordination needs.",
    description: "Crane selection and mobilisation depend on the load, lift radius, site layout and approved lifting plan. Share the lifting study or outline requirements so a supplier can confirm a suitable package and quotation.",
    specs: [["Equipment type", "Crane package; configuration to be confirmed"], ["Rated capacity", "Supplier to select against the lift plan"], ["Reach and setup", "Confirm from site and lift requirements"], ["Operator and rigging", "Include in the request if required"], ["Lifting plan", "Required before mobilisation"], ["Availability and hire term", "Supplier confirmation required"]],
    highlights: ["For planned lifting scopes", "Operator and rigging support by request", "Lifting plan and site assessment required", "Mobilisation and setup included only if quoted"],
    requirements: "Load details, lift radius, site plan, lifting plan, location, dates and operator/rigging needs"
  },
  grader: {
    title: "Motor grader",
    category: "Earthmoving · Grader hire",
    group: "Equipment",
    location: "Illustrative supplier · Lagos",
    marketplace: "equipment-hire.html",
    image: "https://images.unsplash.com/photo-1778098683745-1fbe2b78fe03?auto=format&fit=crop&w=1400&q=85",
    alt: "Road grader levelling a dusty construction road",
    summary: "A motor grader listing for road formation, levelling and site grading work.",
    description: "Request a grader for the road or earthworks scope and confirm the machine configuration, operator, mobilisation and programme with the supplier. All machine details and availability remain subject to confirmation.",
    specs: [["Equipment type", "Motor grader"], ["Make and model", "Confirm with supplier"], ["Blade and attachments", "Confirm against the scope"], ["Condition and year", "Supplier to confirm"], ["Operator", "Available only if confirmed in quotation"], ["Hire period", "Daily, weekly or project term by quotation"]],
    highlights: ["Road formation and maintenance", "Site levelling and grading", "Operator option to be confirmed", "Delivery and mobilisation quoted separately"],
    requirements: "Road/site scope, work area, location, access conditions, dates and hire duration"
  },
  "survey-kit": {
    title: "Surveying & setting-out kit",
    category: "Engineering · Survey equipment hire",
    group: "Equipment",
    location: "Illustrative supplier · Lagos",
    marketplace: "equipment-hire.html",
    image: "https://images.unsplash.com/photo-1562601622-d344391156fb?auto=format&fit=crop&w=1400&q=85",
    alt: "Surveyor using a measuring level on a road",
    summary: "A sample surveying equipment request for site measurement and construction setting-out.",
    description: "Specify the survey task and precision requirements so the supplier can confirm suitable instruments, accessories, calibration records and any technician support. Kit contents and availability are illustrative.",
    specs: [["Equipment type", "Surveying / setting-out kit"], ["Instrument make and model", "Confirm with supplier"], ["Kit contents", "List to be confirmed before hire"], ["Calibration", "Request current certificate if needed"], ["Training or technician", "Specify if required"], ["Hire period", "By quotation"]],
    highlights: ["Site measurement and setting-out", "Instrument and accessories confirmed per request", "Calibration documentation available only if confirmed", "Collection, delivery or technician support by arrangement"],
    requirements: "Survey task, required accuracy, site location, hire dates, accessories and support needs"
  },
  "family-home": {
    title: "Modern family residence",
    category: "Residential · For rent",
    group: "Property",
    location: "Illustrative location · Lagos",
    marketplace: "real-estate.html",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    alt: "Contemporary home with landscaped grounds",
    summary: "A three-bedroom residential rental example with parking and a furnished option.",
    description: "This sample home is intended for prospective tenants to enquire about availability, viewing arrangements and lease terms. Confirm the property address, furnishing, utilities, fees and tenancy documents directly before making any commitment.",
    specs: [["Property type", "Residential house"], ["Bedrooms", "3, illustrative"], ["Furnishing", "Furnished option to be confirmed"], ["Parking", "Listed; capacity to be confirmed"], ["Rent, deposit and fees", "Discuss with the property contact"], ["Availability and lease", "Confirm dates and terms"]],
    highlights: ["Family-sized residential layout", "Furnished option listed", "Parking listed", "Viewing and tenancy terms by enquiry"],
    requirements: "Preferred viewing date, move-in timeframe, household requirements and any questions"
  },
  "city-apartment": {
    title: "City apartment",
    category: "Residential · For rent",
    group: "Property",
    location: "Illustrative location · Lagos",
    marketplace: "real-estate.html",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
    alt: "Bright apartment interior with a contemporary finish",
    summary: "A two-bedroom city apartment example with secure access.",
    description: "Enquire to confirm the apartment location, current availability, security arrangements, included services and lease conditions. The listing is an illustrative preview, not a live offer.",
    specs: [["Property type", "Apartment"], ["Bedrooms", "2, illustrative"], ["Access", "Secure access listed; confirm arrangements"], ["Furnishing", "Confirm with property contact"], ["Rent, deposit and fees", "Discuss with the property contact"], ["Availability and lease", "Confirm dates and terms"]],
    highlights: ["Two-bedroom apartment example", "Secure access listed", "Viewing request available", "Lease and move-in terms subject to confirmation"],
    requirements: "Preferred viewing date, move-in timeframe, furnishing preference and questions"
  },
  "office-workspace": {
    title: "Flexible office workspace",
    category: "Commercial · For rent",
    group: "Property",
    location: "Illustrative location · Lagos",
    marketplace: "real-estate.html",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
    alt: "Flexible modern office interior",
    summary: "A commercial office workspace example with an open-plan layout and meeting rooms.",
    description: "Use the enquiry to discuss workspace capacity, floor area, fit-out, services, access and lease options. Verify the address and all commercial terms with the property contact before proceeding.",
    specs: [["Property type", "Commercial office"], ["Layout", "Open-plan, illustrative"], ["Meeting rooms", "Listed; count and capacity to be confirmed"], ["Floor area and occupancy", "Confirm with property contact"], ["Lease, service charge and fees", "Discuss with the property contact"], ["Availability and access", "Confirm dates and arrangements"]],
    highlights: ["Open-plan workspace example", "Meeting rooms listed", "For office use", "Viewing and lease terms by enquiry"],
    requirements: "Team size, desired floor area, move-in date, lease term and viewing preference"
  },
  "development-site": {
    title: "Urban development opportunity",
    category: "Development · For sale",
    group: "Property",
    location: "Illustrative location · Lagos",
    marketplace: "real-estate.html",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=85",
    alt: "Contemporary urban development and architecture",
    summary: "A sample property opportunity for development use, with site information available by enquiry.",
    description: "Request a discussion about the site location, title documentation, planning status, permitted use, access and due-diligence materials. No land area, asking price or legal status is represented as verified in this preview.",
    specs: [["Opportunity type", "Urban development property"], ["Land area and boundaries", "To be confirmed by property contact"], ["Title and tenure", "Documents must be verified independently"], ["Planning status and permitted use", "Confirm with relevant authorities"], ["Asking price and transaction costs", "Discuss with the property contact"], ["Site access and viewing", "Arrange by enquiry"]],
    highlights: ["Development use listed", "Site details available on enquiry", "Independent legal and planning due diligence recommended", "Viewing and terms subject to confirmation"],
    requirements: "Intended use, due-diligence questions, preferred viewing date and contact details"
  },
  cement: {
    title: "General-purpose cement",
    category: "Concrete · Cement supply",
    group: "Materials",
    location: "Illustrative supplier · Lagos",
    marketplace: "building-materials.html",
    image: "https://images.unsplash.com/photo-1773394089934-3e29f2a3d6a9?auto=format&fit=crop&w=1400&q=85",
    alt: "Bagged cement ready for a construction project",
    summary: "A bagged cement supply example with bulk quantities and delivery available by quotation.",
    description: "Tell the supplier the required cement type, quantity, delivery location and timing. Confirm product standard, packaging, batch documentation, stock and transport costs before placing an order.",
    specs: [["Product", "General-purpose cement"], ["Packaging", "Bagged; pack size to be confirmed"], ["Standard and certification", "Supplier documentation to be confirmed"], ["Quantity", "Enter estimate in enquiry"], ["Stock and lead time", "Confirm with supplier"], ["Delivery", "Location and offloading requirements needed for quote"]],
    highlights: ["Bagged supply listed", "Bulk enquiries welcome", "Delivery quoted for project location", "No live price or stock commitment"],
    requirements: "Cement type or standard, estimated bags/tonnes, delivery address, access and required date"
  },
  rebar: {
    title: "Reinforcing steel bar",
    category: "Steel · Reinforcement supply",
    group: "Materials",
    location: "Illustrative supplier · Lagos",
    marketplace: "building-materials.html",
    image: "https://images.unsplash.com/photo-1580810734898-5e1753f23337?auto=format&fit=crop&w=1400&q=85",
    alt: "Steel reinforcement bars and mesh",
    summary: "A reinforcement steel example with multiple sizes and cut-and-bend enquiries.",
    description: "Share the project bar schedule or required diameters, grades, lengths and fabrication needs. Confirm material certificates, tolerances, stock, transport and offloading with the supplier.",
    specs: [["Product", "Reinforcing steel bar"], ["Diameter, grade and length", "Specify from project requirements"], ["Cut and bend", "Available only if confirmed in quotation"], ["Mill certificates", "Request and verify with supplier"], ["Quantity", "Enter estimate in enquiry"], ["Delivery", "Location, access and offloading to be quoted"]],
    highlights: ["Multiple sizes listed", "Cut-and-bend enquiry option", "Material certification to be confirmed", "Quote depends on schedule and quantity"],
    requirements: "Bar schedule, grade/standard, quantity, cut-and-bend needs, delivery location and date"
  },
  aggregates: {
    title: "Sand, stone & fill supply",
    category: "Aggregates · Bulk supply",
    group: "Materials",
    location: "Illustrative supplier · Lagos",
    marketplace: "building-materials.html",
    image: "https://images.unsplash.com/photo-1785791516517-aae4ca2fcfcb?auto=format&fit=crop&w=1400&q=85",
    alt: "Sand and gravel stockpiles for construction",
    summary: "A bulk aggregate example for sand, stone or fill, with material and delivery specified per project.",
    description: "Specify the material type, grading or intended use, required volume and delivery conditions. Ask for source and quality documentation where relevant; all material descriptions and supply are subject to supplier confirmation.",
    specs: [["Product", "Sand, stone or fill; select in enquiry"], ["Grading and quality", "Specify project requirement; supplier to confirm"], ["Quantity", "Enter estimated volume or tonnage"], ["Source and test documents", "Request if required for the project"], ["Stock and lead time", "Confirm with supplier"], ["Delivery", "Location, truck access and offloading needed for quote"]],
    highlights: ["Project quantities by request", "Material type confirmed per order", "Delivery quote depends on site access", "Quality evidence to be requested where needed"],
    requirements: "Material type, grading/use, estimated volume or tonnes, delivery location, access and date"
  },
  "masonry-blocks": {
    title: "Concrete blocks & masonry",
    category: "Masonry · Building materials",
    group: "Materials",
    location: "Illustrative supplier · Lagos",
    marketplace: "building-materials.html",
    image: "https://images.unsplash.com/photo-1775049525334-6a797b803823?auto=format&fit=crop&w=1400&q=85",
    alt: "Concrete blocks and masonry materials",
    summary: "A masonry supply example for block types and bulk orders with delivery quoted to site.",
    description: "Ask for block dimensions, strength class, finish and quantities that meet your drawings and local requirements. Confirm product test evidence, breakage allowance, loading and delivery with the supplier.",
    specs: [["Product", "Concrete blocks / masonry"], ["Block dimensions and type", "Select from supplier range"], ["Strength or performance class", "Specify and verify against project requirements"], ["Quantity", "Enter estimated count in enquiry"], ["Stock and lead time", "Confirm with supplier"], ["Delivery", "Site access and offloading to be quoted"]],
    highlights: ["Block types by supplier range", "Bulk orders supported by enquiry", "Delivery quoted to project location", "Technical properties must be confirmed"],
    requirements: "Block type/dimensions, required strength, estimated count, delivery location, access and date"
  }
};

window.FTListings = listings;
window.FTIsDeveloperPreview = () => {
  const forceGate = new URLSearchParams(window.location.search).has("forceGate");
  const localHost = ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
  return (window.location.protocol === "file:" || localHost) && !forceGate;
};

const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);

const currentCart = () => JSON.parse(sessionStorage.getItem("ft-enquiry-cart") || "[]");
const setCartCount = () => {
  const count = currentCart().length;
  document.querySelectorAll("[data-enquiry-count]").forEach(node => {
    node.textContent = String(count);
    node.hidden = count === 0;
  });
};

const listingId = new URLSearchParams(window.location.search).get("item");
const listing = listings[listingId];
const detailRoot = document.querySelector("[data-listing-detail]");
const gate = document.querySelector("[data-detail-gate]");
const missing = document.querySelector("[data-detail-missing]");

if (detailRoot) {
  if (!listing) {
    missing.hidden = false;
    detailRoot.hidden = true;
  } else {
    document.title = `${listing.title} | Future Tribes`;
    const hasDemoAccess = sessionStorage.getItem("ft-demo-account") === "active";
    const canView = window.FTIsDeveloperPreview() || hasDemoAccess;

    if (!canView) {
      detailRoot.hidden = true;
      gate.hidden = false;
      document.querySelector("[data-gate-title]").textContent = listing.title;
      document.querySelector("[data-gate-category]").textContent = listing.category;
      document.querySelector("[data-gate-image]").src = listing.image;
      document.querySelector("[data-gate-image]").alt = listing.alt;
      document.querySelector("[data-gate-return]").href = `${listing.marketplace}#listings`;
      const returnTo = `${window.location.pathname}${window.location.search}`;
      document.querySelector("[data-gate-signup]").href = `../account.html?returnTo=${encodeURIComponent(returnTo)}`;
      document.querySelector("[data-gate-login]").href = `../account.html?mode=login&returnTo=${encodeURIComponent(returnTo)}`;
    } else {
      detailRoot.hidden = false;
      document.querySelector("[data-detail-category]").textContent = listing.category;
      document.querySelector("[data-detail-title]").textContent = listing.title;
      document.querySelector("[data-detail-location]").textContent = listing.location;
      document.querySelector("[data-detail-summary]").textContent = listing.summary;
      document.querySelector("[data-detail-description]").textContent = listing.description;
      document.querySelector("[data-detail-image]").src = listing.image;
      document.querySelector("[data-detail-image]").alt = listing.alt;
      document.querySelector("[data-detail-marketplace]").href = listing.marketplace;
      document.querySelector("[data-detail-marketplace-label]").textContent = `Back to ${listing.group.toLowerCase()}`;
      document.querySelector("[data-detail-requirements]").textContent = listing.requirements;
      document.querySelector("[data-detail-specs]").innerHTML = listing.specs.map(([label, value]) =>
        `<div class="detail-spec"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`
      ).join("");
      document.querySelector("[data-detail-highlights]").innerHTML = listing.highlights.map(item =>
        `<li>${escapeHtml(item)}</li>`
      ).join("");

      const quantityControl = document.querySelector("[data-detail-quantity]");
      if (listing.group !== "Materials") quantityControl.hidden = true;
      document.querySelector("[data-add-to-enquiry]").addEventListener("click", () => {
        const cart = currentCart();
        const existing = cart.find(item => item.id === listingId);
        const quantity = listing.group === "Materials"
          ? document.querySelector("[data-detail-quantity-input]").value.trim()
          : "";

        if (existing) existing.quantity = quantity;
        else cart.push({ id: listingId, quantity });
        sessionStorage.setItem("ft-enquiry-cart", JSON.stringify(cart));
        window.location.href = "enquiry-checkout.html";
      });
    }
  }
}

if (document.querySelector("[data-enquiry-checkout]")) {
  const root = document.querySelector("[data-enquiry-checkout]");
  const checkoutLayout = root.querySelector(".checkout-layout");
  const authDialog = document.querySelector("[data-checkout-auth-dialog]");
  const authModeButtons = document.querySelectorAll("[data-checkout-auth-mode]");
  const authSignupForm = document.querySelector("[data-checkout-signup]");
  const authLoginForm = document.querySelector("[data-checkout-login]");
  const authStatus = document.querySelector("[data-checkout-auth-status]");
  const checkoutForm = document.querySelector("[data-enquiry-form]");
  const checkoutItems = document.querySelector("[data-checkout-items]");
  const cartEmpty = document.querySelector("[data-cart-empty]");
  const checkoutStatus = document.querySelector("[data-checkout-status]");
  const cart = currentCart();
  const hasDemoAccess = sessionStorage.getItem("ft-demo-account") === "active";

  if (!window.FTIsDeveloperPreview() && !hasDemoAccess) {
    checkoutLayout.hidden = true;
    authDialog.showModal();
    authDialog.addEventListener("cancel", event => {
      event.preventDefault();
      authStatus.textContent = "Sign up or log in is required before continuing to your enquiry.";
    });

    const setAuthMode = mode => {
      const isSignup = mode === "signup";
      authSignupForm.hidden = !isSignup;
      authLoginForm.hidden = isSignup;
      authModeButtons.forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.checkoutAuthMode === mode));
      });
      authStatus.textContent = "";
    };

    authModeButtons.forEach(button => {
      button.addEventListener("click", () => setAuthMode(button.dataset.checkoutAuthMode));
    });

    [authSignupForm, authLoginForm].forEach(form => {
      form.addEventListener("submit", event => {
        event.preventDefault();
        if (!form.reportValidity()) return;

        if (!["localhost", "127.0.0.1", "::1"].includes(window.location.hostname)) {
          authStatus.textContent = "Account sign-up and login are not connected yet. Your enquiry has not been submitted.";
          return;
        }

        sessionStorage.setItem("ft-demo-account", "active");
        window.location.reload();
      });
    });
  } else {
    document.querySelectorAll("[data-enquiry-count]").forEach(node => {
      node.textContent = String(cart.length);
      node.hidden = cart.length === 0;
    });

    if (cart.length === 0) {
      cartEmpty.hidden = false;
      checkoutForm.hidden = true;
    } else {
      checkoutItems.innerHTML = cart.map((item, index) => {
        const product = listings[item.id];
        if (!product) return "";
        const quantity = product.group === "Materials"
          ? `<label class="cart-quantity">Estimated quantity<input name="quantity-${index}" type="text" value="${escapeHtml(item.quantity || "")}" placeholder="e.g. 20 bags or 5 tonnes" data-cart-quantity="${escapeHtml(item.id)}"></label>`
          : `<p class="cart-item-kind">${escapeHtml(product.category)} · quote on request</p>`;
        return `<article class="cart-item">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.alt)}">
          <div class="cart-item-copy">
            <p class="listing-type">${escapeHtml(product.category)}</p>
            <h2><a href="listing-details.html?item=${encodeURIComponent(item.id)}">${escapeHtml(product.title)}</a></h2>
            <p>${escapeHtml(product.location)}</p>${quantity}
          </div>
          <button class="remove-cart-item" type="button" data-remove-item="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(product.title)} from enquiry">Remove</button>
        </article>`;
      }).join("");

      checkoutItems.addEventListener("click", event => {
        const button = event.target.closest("[data-remove-item]");
        if (!button) return;
        const updated = currentCart().filter(item => item.id !== button.dataset.removeItem);
        sessionStorage.setItem("ft-enquiry-cart", JSON.stringify(updated));
        window.location.reload();
      });
      checkoutItems.addEventListener("input", event => {
        const input = event.target.closest("[data-cart-quantity]");
        if (!input) return;
        const updated = currentCart();
        const target = updated.find(item => item.id === input.dataset.cartQuantity);
        if (target) {
          target.quantity = input.value;
          sessionStorage.setItem("ft-enquiry-cart", JSON.stringify(updated));
        }
      });

      checkoutForm.addEventListener("submit", event => {
        event.preventDefault();
        if (!checkoutForm.reportValidity()) return;
        checkoutStatus.textContent = "Enquiry preview complete. No payment was taken and no supplier was notified.";
        checkoutForm.reset();
        sessionStorage.removeItem("ft-enquiry-cart");
        setCartCount();
      });
    }
  }
}

setCartCount();
