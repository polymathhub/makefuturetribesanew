import { useEffect } from "react";
import isDeveloperPreview from "../utils/isDeveloperPreview.js";

function createMarketplaceListings() {
  return {
    dozer: {
      title: "Tracked bulldozer",
      category: "Earthmoving · Dozer hire",
      group: "Equipment",
      location: "Illustrative supplier · Lagos",
      marketplace: "/expertise/equipment-hire",
      image: "https://images.unsplash.com/photo-1788058032041-420d95c53db1?auto=format&fit=crop&w=1400&q=85",
      alt: "Yellow bulldozer pushing earth at a construction site",
      summary: "A crawler dozer listing for site preparation, pushing and general earthmoving scopes.",
      description: "Use this sample listing to request a machine matched to your ground conditions, work area and programme. The supplier should confirm the exact make, model, operating condition and hire terms before a booking is agreed.",
      specs: [["Equipment type", "Crawler / tracked bulldozer"], ["Make and model", "Confirm with supplier"], ["Blade configuration", "Confirm for the required scope"], ["Condition and year", "Supplier to confirm"], ["Operator and fuel", "Include requirements in your enquiry"], ["Hire period", "Daily, weekly or project term by quotation"]],
      highlights: ["Site clearance and preparation", "Bulk earthmoving and pushing", "Operator option to be confirmed", "Transport and mobilisation quoted separately"],
      requirements: "Work scope, material, site access, required start date and hire duration",
    },
    excavator: {
      title: "Hydraulic excavator",
      category: "Earthmoving · Excavator hire",
      group: "Equipment",
      location: "Illustrative supplier · Lagos",
      marketplace: "/expertise/equipment-hire",
      image: "https://images.unsplash.com/photo-1580901369227-308f6f40bdeb?auto=format&fit=crop&w=1400&q=85",
      alt: "Yellow excavator working on rocky ground",
      summary: "An excavator listing for digging, trenching and material handling on construction sites.",
      description: "Request an excavator configuration that suits the reach, depth, ground conditions and access constraints of your project. Confirm machine class, attachments, operator, mobilisation and availability with the supplier.",
      specs: [["Equipment type", "Hydraulic excavator"], ["Make and model", "Confirm with supplier"], ["Operating weight and reach", "Confirm required machine class"], ["Bucket and attachments", "Specify required attachments"], ["Condition and year", "Supplier to confirm"], ["Hire period", "Daily, weekly or project term by quotation"]],
      highlights: ["Digging and trenching scopes", "Attachments available by request", "Operator option to be confirmed", "Delivery and collection quoted for site location"],
      requirements: "Excavation scope, required reach or depth, attachment needs, site access, dates and hire duration",
    },
    crane: {
      title: "Crane hire package",
      category: "Lifting · Crane hire",
      group: "Equipment",
      location: "Illustrative supplier · Lagos",
      marketplace: "/expertise/equipment-hire",
      image: "https://images.unsplash.com/photo-1599707254554-027aeb4deacd?auto=format&fit=crop&w=1400&q=85",
      alt: "Tower cranes above a building under construction",
      summary: "A sample crane enquiry covering the lifting equipment and project coordination needs.",
      description: "Crane selection and mobilisation depend on the load, lift radius, site layout and approved lifting plan. Share the lifting study or outline requirements so a supplier can confirm a suitable package and quotation.",
      specs: [["Equipment type", "Crane package; configuration to be confirmed"], ["Rated capacity", "Supplier to select against the lift plan"], ["Reach and setup", "Confirm from site and lift requirements"], ["Operator and rigging", "Include in the request if required"], ["Lifting plan", "Required before mobilisation"], ["Availability and hire term", "Supplier confirmation required"]],
      highlights: ["For planned lifting scopes", "Operator and rigging support by request", "Lifting plan and site assessment required", "Mobilisation and setup included only if quoted"],
      requirements: "Load details, lift radius, site plan, lifting plan, location, dates and operator/rigging needs",
    },
    grader: {
      title: "Motor grader",
      category: "Earthmoving · Grader hire",
      group: "Equipment",
      location: "Illustrative supplier · Lagos",
      marketplace: "/expertise/equipment-hire",
      image: "https://images.unsplash.com/photo-1778098683745-1fbe2b78fe03?auto=format&fit=crop&w=1400&q=85",
      alt: "Road grader levelling a dusty construction road",
      summary: "A motor grader listing for road formation, levelling and site grading work.",
      description: "Request a grader for the road or earthworks scope and confirm the machine configuration, operator, mobilisation and programme with the supplier. All machine details and availability remain subject to confirmation.",
      specs: [["Equipment type", "Motor grader"], ["Make and model", "Confirm with supplier"], ["Blade and attachments", "Confirm against the scope"], ["Condition and year", "Supplier to confirm"], ["Operator", "Available only if confirmed in quotation"], ["Hire period", "Daily, weekly or project term by quotation"]],
      highlights: ["Road formation and maintenance", "Site levelling and grading", "Operator option to be confirmed", "Delivery and mobilisation quoted separately"],
      requirements: "Road/site scope, work area, location, access conditions, dates and hire duration",
    },
    "survey-kit": {
      title: "Surveying & setting-out kit",
      category: "Engineering · Survey equipment hire",
      group: "Equipment",
      location: "Illustrative supplier · Lagos",
      marketplace: "/expertise/equipment-hire",
      image: "https://images.unsplash.com/photo-1562601622-d344391156fb?auto=format&fit=crop&w=1400&q=85",
      alt: "Surveyor using a measuring level on a road",
      summary: "A sample surveying equipment request for site measurement and construction setting-out.",
      description: "Specify the survey task and precision requirements so the supplier can confirm suitable instruments, accessories, calibration records and any technician support. Kit contents and availability are illustrative.",
      specs: [["Equipment type", "Surveying / setting-out kit"], ["Instrument make and model", "Confirm with supplier"], ["Kit contents", "List to be confirmed before hire"], ["Calibration", "Request current certificate if needed"], ["Training or technician", "Specify if required"], ["Hire period", "By quotation"]],
      highlights: ["Site measurement and setting-out", "Instrument and accessories confirmed per request", "Calibration documentation available only if confirmed", "Collection, delivery or technician support by arrangement"],
      requirements: "Survey task, required accuracy, site location, hire dates, accessories and support needs",
    },
    "family-home": {
      title: "Modern family residence",
      category: "Residential · For rent",
      group: "Property",
      location: "Illustrative location · Lagos",
      marketplace: "/expertise/real-estate",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
      alt: "Contemporary home with landscaped grounds",
      summary: "A three-bedroom residential rental example with parking and a furnished option.",
      description: "This sample home is intended for prospective tenants to enquire about availability, viewing arrangements and lease terms. Confirm the property address, furnishing, utilities, fees and tenancy documents directly before making any commitment.",
      specs: [["Property type", "Residential house"], ["Bedrooms", "3, illustrative"], ["Furnishing", "Furnished option to be confirmed"], ["Parking", "Listed; capacity to be confirmed"], ["Rent, deposit and fees", "Discuss with the property contact"], ["Availability and lease", "Confirm dates and terms"]],
      highlights: ["Family-sized residential layout", "Furnished option listed", "Parking listed", "Viewing and tenancy terms by enquiry"],
      requirements: "Preferred viewing date, move-in timeframe, household requirements and any questions",
    },
    "city-apartment": {
      title: "City apartment",
      category: "Residential · For rent",
      group: "Property",
      location: "Illustrative location · Lagos",
      marketplace: "/expertise/real-estate",
      image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
      alt: "Bright apartment interior with a contemporary finish",
      summary: "A sample two-bedroom apartment with secure access listed.",
      description: "Ask for availability, the precise location and current lease terms. Viewing, fees and included services must be confirmed directly.",
      specs: [["Property type", "City apartment"], ["Bedrooms", "2, illustrative"], ["Access", "Secure access listed; confirm details"], ["Furnishing", "Confirm with property contact"], ["Rent, deposit and fees", "Discuss by enquiry"], ["Availability and lease", "Confirm dates and terms"]],
      highlights: ["Two-bedroom apartment example", "Secure access listed", "Viewing by arrangement", "Terms confirmed by enquiry"],
      requirements: "Preferred viewing date, move-in timeframe, household requirements and any questions",
    },
    "office-workspace": {
      title: "Flexible office workspace",
      category: "Commercial · Workspace",
      group: "Property",
      location: "Illustrative location · Lagos",
      marketplace: "/expertise/real-estate",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
      alt: "Flexible modern office interior",
      summary: "A sample open-plan workspace with meeting rooms noted.",
      description: "Enquire about floor area, services, access, availability and lease structure before arranging a viewing.",
      specs: [["Property type", "Commercial office"], ["Layout", "Open plan with meeting rooms noted"], ["Services", "Confirm included facilities"], ["Access", "Confirm with property contact"], ["Rent and fees", "Discuss by enquiry"], ["Availability and lease", "Confirm dates and terms"]],
      highlights: ["Flexible office layout", "Meeting rooms noted", "Commercial terms by enquiry", "Viewing by arrangement"],
      requirements: "Team size, desired start date, space requirements and preferred viewing times",
    },
    "development-site": {
      title: "Development opportunity",
      category: "Property · For sale",
      group: "Property",
      location: "Illustrative location · Lagos",
      marketplace: "/expertise/real-estate",
      image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=85",
      alt: "Contemporary urban development and architecture",
      summary: "A sample development opportunity for an initial enquiry.",
      description: "Request verified location, title, planning status, site area, access and commercial terms before evaluating a potential purchase.",
      specs: [["Property type", "Development opportunity"], ["Site area", "Confirm with property contact"], ["Title and planning", "Request supporting documentation"], ["Access and services", "Confirm during due diligence"], ["Price and fees", "Discuss by enquiry"], ["Availability", "Confirm directly"]],
      highlights: ["Development-led enquiry", "Site and title information to be verified", "Planning status to be confirmed", "Due diligence required"],
      requirements: "Intended use, development scope, funding timeframe and due-diligence questions",
    },
    cement: {
      title: "General-purpose cement",
      category: "Concrete · Cement",
      group: "Materials",
      location: "Illustrative supplier · Lagos",
      marketplace: "/expertise/building-materials",
      image: "https://images.unsplash.com/photo-1773394089934-3e29f2a3d6a9?auto=format&fit=crop&w=1400&q=85",
      alt: "Bagged cement ready for a construction project",
      summary: "Bagged supply for project quantities, with delivery options confirmed by quote.",
      description: "Specify the required standard, packaging, quantity and delivery location. Supplier, product documentation, stock and pricing must be confirmed before an order.",
      specs: [["Material", "General-purpose cement"], ["Packaging", "Bagged; confirm size"], ["Applicable standard", "Confirm for project requirements"], ["Quantity", "Specify estimated order quantity"], ["Delivery", "Confirm site, access and timing"], ["Price and stock", "Quote and availability required"]],
      highlights: ["Project quantities by quotation", "Product standard to be confirmed", "Delivery options by enquiry", "Illustrative listing, not live stock"],
      requirements: "Specification or standard, quantity, project location and required delivery date",
    },
    rebar: {
      title: "Reinforcing steel bar",
      category: "Steel · Reinforcement",
      group: "Materials",
      location: "Illustrative supplier · Lagos",
      marketplace: "/expertise/building-materials",
      image: "https://images.unsplash.com/photo-1580810734898-5e1753f23337?auto=format&fit=crop&w=1400&q=85",
      alt: "Steel reinforcement bars and mesh",
      summary: "Multiple sizes listed, with cut-and-bend requirements handled by enquiry.",
      description: "Share bar sizes, grade, quantities and any cut-and-bend schedule. Confirm certification, stock, price and delivery with the supplier.",
      specs: [["Material", "Reinforcing steel bar"], ["Grade and standard", "Confirm project specification"], ["Bar sizes", "Specify required diameters"], ["Cut and bend", "Provide schedule if needed"], ["Quantity", "Estimate by size"], ["Price and delivery", "Quote required"]],
      highlights: ["Multiple sizes by request", "Cut-and-bend requirements by enquiry", "Certification to be confirmed", "Illustrative listing, not live stock"],
      requirements: "Steel grade, bar sizes, quantities, fabrication schedule and delivery location",
    },
    aggregates: {
      title: "Sand, stone & fill supply",
      category: "Aggregates · Fill",
      group: "Materials",
      location: "Illustrative supplier · Lagos",
      marketplace: "/expertise/building-materials",
      image: "https://images.unsplash.com/photo-1785791516517-aae4ca2fcfcb?auto=format&fit=crop&w=1400&q=85",
      alt: "Sand and gravel stockpiles for construction",
      summary: "Specify material type, project quantity and delivery location for a supplier quote.",
      description: "Confirm aggregate grading, source, quantity, test information and delivery access with the supplier before placing an order.",
      specs: [["Material", "Sand, stone or fill"], ["Grading", "Specify project requirement"], ["Source and test data", "Request supplier confirmation"], ["Quantity", "Estimate volume or tonnage"], ["Delivery", "Confirm access and programme"], ["Price and stock", "Quote and availability required"]],
      highlights: ["Multiple aggregate types by enquiry", "Project quantities quoted", "Delivery depends on site access", "Illustrative listing, not live stock"],
      requirements: "Material type, grading, quantity, site location, access and delivery schedule",
    },
    "masonry-blocks": {
      title: "Concrete masonry blocks",
      category: "Masonry · Blocks",
      group: "Materials",
      location: "Illustrative supplier · Lagos",
      marketplace: "/expertise/building-materials",
      image: "https://images.unsplash.com/photo-1775049525334-6a797b803823?auto=format&fit=crop&w=1400&q=85",
      alt: "Concrete blocks and masonry materials",
      summary: "A sample masonry block enquiry for construction project supply.",
      description: "Confirm block size, strength class, applicable standard, quantity and delivery requirements with the supplier.",
      specs: [["Material", "Concrete masonry block"], ["Size and type", "Confirm project specification"], ["Strength class", "Request product details"], ["Quantity", "Estimate total blocks"], ["Delivery", "Confirm access and timing"], ["Price and stock", "Quote and availability required"]],
      highlights: ["Block types by enquiry", "Specification confirmation required", "Delivery quoted by location", "Illustrative listing, not live stock"],
      requirements: "Block size and type, strength, quantity, site access and required delivery date",
    },
  };
}

const listings = createMarketplaceListings();

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function readCart() {
  try {
    const stored = JSON.parse(sessionStorage.getItem("ft-enquiry-cart") ?? "[]");
    return Array.isArray(stored) ? stored.filter((item) => item && listings[item.id]) : [];
  } catch (error) {
    console.error("Could not read the enquiry cart from this session.", error);
    return [];
  }
}

function saveCart(cart) {
  try {
    sessionStorage.setItem("ft-enquiry-cart", JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save the enquiry cart to this session.", error);
    return false;
  }
  updateEnquiryCount(cart.length);
  return true;
}

function updateEnquiryCount(count) {
  document.querySelectorAll("[data-enquiry-count]").forEach((node) => {
    node.textContent = String(count);
    node.hidden = count === 0;
  });
}

export default function usePageInteractions(pathname) {
  useEffect(() => {
    const cleanups = [];
    const listen = (element, eventName, handler) => {
      if (!element) return;
      element.addEventListener(eventName, handler);
      cleanups.push(() => element.removeEventListener(eventName, handler));
    };

    document.querySelectorAll("[data-marketplace]").forEach((marketplace) => {
      const search = marketplace.querySelector("[data-listing-search]");
      const cards = [...marketplace.querySelectorAll(".listing-card")];
      const filterButtons = [...marketplace.querySelectorAll("button[data-listing-filter]")];
      const categoryLinks = [...marketplace.querySelectorAll("a[data-listing-filter]")];
      const count = marketplace.querySelector("[data-results-count]");
      const emptyState = marketplace.querySelector(".no-results");
      let activeFilter = new URLSearchParams(window.location.search).get("category") ?? "all";

      const updateListings = () => {
        const query = search?.value.trim().toLocaleLowerCase() ?? "";
        let visibleCount = 0;
        cards.forEach((card) => {
          const matchesFilter = activeFilter === "all" || card.dataset.category === activeFilter;
          const matchesSearch = card.textContent.toLocaleLowerCase().includes(query);
          const isVisible = matchesFilter && matchesSearch;
          card.hidden = !isVisible;
          if (isVisible) visibleCount += 1;
        });
        if (count) count.textContent = `${visibleCount} sample ${visibleCount === 1 ? "listing" : "listings"}`;
        if (emptyState) emptyState.hidden = visibleCount > 0;
        filterButtons.forEach((button) => {
          button.setAttribute("aria-pressed", String(button.dataset.listingFilter === activeFilter));
        });
      };

      const selectFilter = (filter) => {
        activeFilter = filter.dataset.listingFilter;
        updateListings();
      };
      filterButtons.forEach((button) => listen(button, "click", () => selectFilter(button)));
      categoryLinks.forEach((link) => listen(link, "click", () => selectFilter(link)));
      listen(search, "input", updateListings);
      updateListings();
    });

    const heroVideo = document.querySelector(".hero-video");
    document.querySelectorAll(".hero-mode [data-video]").forEach((tab) => {
      listen(tab, "click", () => {
        document.querySelectorAll(".hero-mode [data-video]").forEach((item) => {
          const isActive = item === tab;
          item.classList.toggle("active", isActive);
          item.setAttribute("aria-pressed", String(isActive));
        });
        if (!heroVideo) return;
        heroVideo.src = `/${tab.dataset.video.replace(/^\/+/, "")}`;
        heroVideo.load();
        const playback = heroVideo.play();
        if (playback) playback.catch((error) => console.warn("The selected hero video could not autoplay.", error));
      });
    });

    const howModeButtons = [...document.querySelectorAll("[data-how-mode]")];
    howModeButtons.forEach((button) => {
      listen(button, "click", () => {
        const mode = button.dataset.howMode;
        howModeButtons.forEach((item) => {
          item.setAttribute("aria-pressed", String(item === button));
        });
        document.querySelectorAll("[data-how-panel]").forEach((panel) => {
          panel.hidden = panel.dataset.howPanel !== mode;
        });
      });
    });

    const menuToggle = document.querySelector(".menu-toggle");
    const primaryNav = document.querySelector("#primary-nav");
    const closeMobileNav = () => {
      menuToggle?.setAttribute("aria-expanded", "false");
      menuToggle?.setAttribute("aria-label", "Open navigation");
      primaryNav?.classList.remove("is-open");
    };
    listen(menuToggle, "click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      primaryNav?.classList.toggle("is-open", !isOpen);
    });
    primaryNav?.querySelectorAll("a").forEach((link) => listen(link, "click", closeMobileNav));
    listen(document, "keydown", (event) => {
      if (event.key === "Escape") closeMobileNav();
    });
    listen(document, "click", (event) => {
      if (event.target instanceof Element && !event.target.closest(".nav")) closeMobileNav();
    });

    const motionItems = document.querySelectorAll(
      ".section-head, .service, .about-media, .about-copy, .sector, .step, .location, .leader-card, .quote-card, .partner-panel, .cta-box",
    );
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      motionItems.forEach((item) => {
        item.classList.add("motion-item");
        revealObserver.observe(item);
      });
      cleanups.push(() => revealObserver.disconnect());
    } else {
      motionItems.forEach((item) => item.classList.add("is-visible"));
    }

    const journeyOrbit = document.querySelector(".journey-orbit");
    if (journeyOrbit) {
      const cards = [...journeyOrbit.querySelectorAll(".journey-stage")];
      let frontCard = 0;
      const renderOrbit = () => {
        cards.forEach((card, index) => {
          const position = (index - frontCard + cards.length) % cards.length;
          card.classList.toggle("is-front", position === 0);
          card.classList.toggle("is-right", position === 1);
          card.classList.toggle("is-left", position === cards.length - 1);
          card.setAttribute("aria-pressed", String(position === 0));
        });
      };
      cards.forEach((card, index) => listen(card, "click", () => {
        frontCard = index;
        renderOrbit();
      }));
      renderOrbit();
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      let interval;
      const startOrbit = () => {
        if (reducedMotion.matches || interval) return;
        interval = window.setInterval(() => {
          frontCard = (frontCard + 1) % cards.length;
          renderOrbit();
        }, 4500);
      };
      const stopOrbit = () => {
        if (!interval) return;
        window.clearInterval(interval);
        interval = undefined;
      };
      startOrbit();
      listen(document, "visibilitychange", () => {
        if (document.hidden) stopOrbit();
        else startOrbit();
      });
      listen(reducedMotion, "change", (event) => {
        if (event.matches) stopOrbit();
        else startOrbit();
      });
      cleanups.push(stopOrbit);
    }

    const accountSlides = [...document.querySelectorAll("[data-account-slide]")];
    const slideButtons = [...document.querySelectorAll("[data-slide-index]")];
    let activeSlide = 0;
    let slideTimer;
    const showAccountSlide = (index) => {
      if (!accountSlides[index]) return;
      activeSlide = index;
      accountSlides.forEach((slide, slideIndex) => {
        slide.classList.toggle("is-active", slideIndex === index);
      });
      slideButtons.forEach((button, buttonIndex) => {
        button.setAttribute("aria-pressed", String(buttonIndex === index));
      });
      const caption = document.querySelector("[data-slide-caption]");
      if (caption) {
        const captions = ["Equipment for the work ahead.", "Surveying the next step.", "Built for demanding ground.", "Shaping a route forward."];
        caption.textContent = captions[index];
      }
    };
    const stopAccountSlideshow = () => {
      if (!slideTimer) return;
      window.clearInterval(slideTimer);
      slideTimer = undefined;
    };
    const startAccountSlideshow = () => {
      stopAccountSlideshow();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      slideTimer = window.setInterval(() => showAccountSlide((activeSlide + 1) % accountSlides.length), 5500);
    };
    slideButtons.forEach((button) => listen(button, "click", () => {
      showAccountSlide(Number(button.dataset.slideIndex));
      startAccountSlideshow();
    }));
    if (accountSlides.length) {
      showAccountSlide(0);
      startAccountSlideshow();
      listen(document, "visibilitychange", () => {
        if (document.hidden) stopAccountSlideshow();
        else startAccountSlideshow();
      });
      cleanups.push(stopAccountSlideshow);
    }

    const modeButtons = [...document.querySelectorAll("[data-mode]")];
    const signupForm = document.getElementById("signup-form");
    const loginForm = document.getElementById("login-form");
    const statusMessage = document.querySelector(".form-status");
    const readDemoRole = () => {
      try {
        return sessionStorage.getItem("ft-demo-role");
      } catch (error) {
        console.error("Could not read the demo account role from this session.", error);
        statusMessage.textContent = "This browser session cannot access demo account storage.";
        return null;
      }
    };
    const saveDemoRole = (role) => {
      try {
        sessionStorage.setItem("ft-demo-role", role);
        sessionStorage.setItem("ft-demo-account", "active");
        return true;
      } catch (error) {
        console.error("Could not save the demo account role to this session.", error);
        statusMessage.textContent = "This browser session could not save the demo role. Check your storage settings and try again.";
        return false;
      }
    };
    const setAccountMode = (mode) => {
      if (!signupForm || !loginForm) return;
      const isSignup = mode === "signup";
      signupForm.hidden = !isSignup;
      loginForm.hidden = isSignup;
      modeButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
      });
      if (statusMessage) statusMessage.textContent = "";
    };
    modeButtons.forEach((button) => {
      listen(button, "click", () => setAccountMode(button.dataset.mode));
    });
    setAccountMode(
      new URLSearchParams(window.location.search).get("mode") === "login" ? "login" : "signup",
    );

    const accountForms = ["signup-form", "login-form"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    accountForms.forEach((form) => listen(form, "submit", (event) => {
      event.preventDefault();
      const returnTo = new URLSearchParams(window.location.search).get("returnTo");
      if (isDeveloperPreview()) {
        const role = form.id === "signup-form"
          ? new FormData(form).get("role")
          : readDemoRole();
        if (!role) {
          if (form.id === "login-form" && !statusMessage.textContent) {
            statusMessage.textContent = "No demo role is saved in this browser session. Create a demo account first.";
          }
          return;
        }
        if (returnTo) {
          const destination = new URL(returnTo, window.location.href);
          if (destination.origin !== window.location.origin) {
            statusMessage.textContent = "The requested return address is not valid.";
            return;
          }
          if (!saveDemoRole(role)) return;
          statusMessage.textContent = "Demo access ready. No account information was sent or saved.";
          window.setTimeout(() => window.location.replace(destination.href), 500);
          return;
        }
        if (!saveDemoRole(role)) return;
        statusMessage.textContent = "Opening your role dashboard. No account information was sent or saved.";
        window.setTimeout(() => window.location.replace(`/dashboard/${role}`), 250);
        return;
      }
      statusMessage.textContent =
        "Sign-in and registration are not connected to an account service. No account information was sent or saved.";
    }));

    if (pathname === "/expertise/listing-details") {
      const listingId = new URLSearchParams(window.location.search).get("item");
      const listing = listings[listingId];
      const detailRoot = document.querySelector("[data-listing-detail]");
      const gate = document.querySelector("[data-detail-gate]");
      const missing = document.querySelector("[data-detail-missing]");
      const setText = (selector, value) => {
        const element = document.querySelector(selector);
        if (element) element.textContent = value;
      };
      const setAttribute = (selector, name, value) => {
        const element = document.querySelector(selector);
        if (element) element.setAttribute(name, value);
      };

      if (detailRoot && !listing) {
        if (missing) missing.hidden = false;
        detailRoot.hidden = true;
      } else if (detailRoot && listing) {
        document.title = `${listing.title} | Future Tribes`;
        const hasDemoAccess = sessionStorage.getItem("ft-demo-account") === "active";
        const canView = isDeveloperPreview() || hasDemoAccess;
        if (!canView) {
          detailRoot.hidden = true;
          if (gate) gate.hidden = false;
          setText("[data-gate-title]", listing.title);
          setText("[data-gate-category]", listing.category);
          setAttribute("[data-gate-image]", "src", listing.image);
          setAttribute("[data-gate-image]", "alt", listing.alt);
          setAttribute("[data-gate-return]", "href", `${listing.marketplace}#listings`);
          const returnTo = `${window.location.pathname}${window.location.search}`;
          setAttribute("[data-gate-signup]", "href", `/account?returnTo=${encodeURIComponent(returnTo)}`);
          setAttribute("[data-gate-login]", "href", `/account?mode=login&returnTo=${encodeURIComponent(returnTo)}`);
        } else {
          detailRoot.hidden = false;
          setText("[data-detail-category]", listing.category);
          setText("[data-detail-title]", listing.title);
          setText("[data-detail-location]", listing.location);
          setText("[data-detail-summary]", listing.summary);
          setText("[data-detail-description]", listing.description);
          setAttribute("[data-detail-image]", "src", listing.image);
          setAttribute("[data-detail-image]", "alt", listing.alt);
          setAttribute("[data-detail-marketplace]", "href", listing.marketplace);
          setText("[data-detail-marketplace-label]", `Back to ${listing.group.toLowerCase()}`);
          setText("[data-detail-requirements]", listing.requirements);
          const specs = document.querySelector("[data-detail-specs]");
          if (specs) {
            specs.innerHTML = listing.specs.map(([label, value]) =>
              `<div class="detail-spec"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`,
            ).join("");
          }
          const highlights = document.querySelector("[data-detail-highlights]");
          if (highlights) {
            highlights.innerHTML = listing.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
          }
          const quantityControl = document.querySelector("[data-detail-quantity]");
          if (quantityControl && listing.group !== "Materials") quantityControl.hidden = true;
          listen(document.querySelector("[data-add-to-enquiry]"), "click", () => {
            const cart = readCart();
            const existing = cart.find((item) => item.id === listingId);
            const quantity = listing.group === "Materials"
              ? document.querySelector("[data-detail-quantity-input]")?.value.trim() ?? ""
              : "";
            if (existing) existing.quantity = quantity;
            else cart.push({ id: listingId, quantity });
            if (saveCart(cart)) window.location.href = "/expertise/enquiry-checkout";
          });
        }
      }
    }

    if (pathname === "/expertise/enquiry-checkout") {
      const root = document.querySelector("[data-enquiry-checkout]");
      const checkoutLayout = root?.querySelector(".checkout-layout");
      const authDialog = document.querySelector("[data-checkout-auth-dialog]");
      const signupForm = document.querySelector("[data-checkout-signup]");
      const loginForm = document.querySelector("[data-checkout-login]");
      const authStatus = document.querySelector("[data-checkout-auth-status]");
      const checkoutForm = document.querySelector("[data-enquiry-form]");
      const checkoutItems = document.querySelector("[data-checkout-items]");
      const cartEmpty = document.querySelector("[data-cart-empty]");
      const checkoutStatus = document.querySelector("[data-checkout-status]");
      const cart = readCart();
      const hasDemoAccess = sessionStorage.getItem("ft-demo-account") === "active";

      if (!isDeveloperPreview() && !hasDemoAccess && checkoutLayout && authDialog) {
        checkoutLayout.hidden = true;
        authDialog.showModal();
        listen(authDialog, "cancel", (event) => {
          event.preventDefault();
          if (authStatus) authStatus.textContent = "Sign up or log in is required before continuing to your enquiry.";
        });

        document.querySelectorAll("[data-checkout-auth-mode]").forEach((button) => {
          listen(button, "click", () => {
            const signupSelected = button.dataset.checkoutAuthMode === "signup";
            if (signupForm) signupForm.hidden = !signupSelected;
            if (loginForm) loginForm.hidden = signupSelected;
            document.querySelectorAll("[data-checkout-auth-mode]").forEach((item) => {
              item.setAttribute("aria-pressed", String(item === button));
            });
            if (authStatus) authStatus.textContent = "";
          });
        });

        [signupForm, loginForm].filter(Boolean).forEach((form) => listen(form, "submit", (event) => {
          event.preventDefault();
          if (!form.reportValidity()) return;
          if (!["localhost", "127.0.0.1", "::1"].includes(window.location.hostname)) {
            if (authStatus) authStatus.textContent = "Account sign-up and login are not connected yet. Your enquiry has not been submitted.";
            return;
          }
          sessionStorage.setItem("ft-demo-account", "active");
          window.location.reload();
        }));
      } else {
        updateEnquiryCount(cart.length);
        if (cartEmpty) cartEmpty.hidden = cart.length > 0;
        if (checkoutForm && cart.length === 0) checkoutForm.hidden = true;
        if (checkoutItems) {
          checkoutItems.innerHTML = cart.map((item, index) => {
            const product = listings[item.id];
            const quantity = product.group === "Materials"
              ? `<label class="cart-quantity">Estimated quantity<input name="quantity-${index}" type="text" value="${escapeHtml(item.quantity || "")}" placeholder="e.g. 20 bags or 5 tonnes" data-cart-quantity="${escapeHtml(item.id)}"></label>`
              : `<p class="cart-item-kind">${escapeHtml(product.category)} · quote on request</p>`;
            return `<article class="cart-item">
              <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.alt)}">
              <div class="cart-item-copy">
                <p class="listing-type">${escapeHtml(product.category)}</p>
                <h2><a href="/expertise/listing-details?item=${encodeURIComponent(item.id)}">${escapeHtml(product.title)}</a></h2>
                <p>${escapeHtml(product.location)}</p>${quantity}
              </div>
              <button class="remove-cart-item" type="button" data-remove-item="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(product.title)} from enquiry">Remove</button>
            </article>`;
          }).join("");
          listen(checkoutItems, "click", (event) => {
            if (!(event.target instanceof Element)) return;
            const button = event.target.closest("[data-remove-item]");
            if (!button) return;
            const updated = readCart().filter((item) => item.id !== button.dataset.removeItem);
            if (saveCart(updated)) window.location.reload();
          });
          listen(checkoutItems, "input", (event) => {
            if (!(event.target instanceof Element)) return;
            const input = event.target.closest("[data-cart-quantity]");
            if (!input) return;
            const updated = readCart();
            const item = updated.find((entry) => entry.id === input.dataset.cartQuantity);
            if (item) {
              item.quantity = input.value;
              saveCart(updated);
            }
          });
        }
        listen(checkoutForm, "submit", (event) => {
          event.preventDefault();
          if (checkoutStatus) {
            checkoutStatus.textContent = "Enquiry preview complete. No details were sent and no order was placed.";
          }
        });
      }
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pathname]);
}
