document.querySelectorAll("[data-marketplace]").forEach((marketplace) => {
  const search = marketplace.querySelector("[data-listing-search]");
  const cards = [...marketplace.querySelectorAll(".listing-card")];
  const filterButtons = [...marketplace.querySelectorAll("button[data-listing-filter]")];
  const categoryLinks = [...marketplace.querySelectorAll("a[data-listing-filter]")];
  const count = marketplace.querySelector("[data-results-count]");
  const emptyState = marketplace.querySelector(".no-results");
  let activeFilter = "all";

  const updateListings = () => {
    const query = search.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const matchesFilter = activeFilter === "all" || card.dataset.category === activeFilter;
      const matchesSearch = card.textContent.toLocaleLowerCase().includes(query);
      const isVisible = matchesFilter && matchesSearch;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    count.textContent = `${visibleCount} sample ${visibleCount === 1 ? "listing" : "listings"}`;
    emptyState.hidden = visibleCount > 0;
  };

  const selectFilter = (filter) => {
      activeFilter = filter.dataset.listingFilter;
      filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item.dataset.listingFilter === activeFilter)));
      updateListings();
  };

  filterButtons.forEach((filter) => filter.addEventListener("click", () => selectFilter(filter)));
  categoryLinks.forEach((link) => link.addEventListener("click", () => selectFilter(link)));

  search.addEventListener("input", updateListings);
});
