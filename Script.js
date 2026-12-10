
document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".filter-btn");
    const eventCards = document.querySelectorAll(".event-card");
    const monthSections = document.querySelectorAll(".month-section");
    const eventCount = document.querySelector("#event-count");

    function filterEvents(selectedCategory) {

        let visibleEvents = 0;

        filterButtons.forEach(function (button) {
            const isActive = button.dataset.filter === selectedCategory;

            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", isActive ? "true" : "false");
        });

        eventCards.forEach(function (card) {
            const eventCategory = card.dataset.category;

            const shouldShow =
                selectedCategory === "all" ||
                selectedCategory === eventCategory;

            card.classList.toggle("hidden", !shouldShow);

            if (shouldShow) {
                visibleEvents++;
            }
        });

        monthSections.forEach(function (month) {
            const visibleCards = month.querySelectorAll(
                ".event-card:not(.hidden)"
            );

            month.classList.toggle("hidden", visibleCards.length === 0);
        });

        if (eventCount) {
            eventCount.textContent =
                "Showing " + visibleEvents +
                (visibleEvents === 1 ? " event" : " events");
        }
    }

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            filterEvents(button.dataset.filter);
        });
    });

    filterEvents("all");

});
