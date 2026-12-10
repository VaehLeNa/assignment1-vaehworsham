
document.addEventListener("DOMContentLoaded", () => {

    // Find the event filter buttons and event elements
    const filterButtons = document.querySelectorAll(".filter-btn");
    const eventCards = document.querySelectorAll(".event-card");
    const monthSections = document.querySelectorAll(".month-section");
    const eventCount = document.getElementById("event-count");

    // Filter events by category
    function filterEvents(category) {

        let visibleCount = 0;

        // Update the selected filter button
        filterButtons.forEach((button) => {
            const selected = button.dataset.filter === category;

            button.classList.toggle("active", selected);
            button.setAttribute("aria-pressed", selected);
        });

        // Show matching events and hide the rest
        eventCards.forEach((card) => {

            const eventCategory = card.dataset.category;

            const showEvent =
                category === "all" || eventCategory === category;

            card.classList.toggle("hidden", !showEvent);

            if (showEvent) {
                visibleCount++;
            }
        });

        // Hide month sections with no visible events
        monthSections.forEach((month) => {

            const visibleEvents = month.querySelectorAll(
                ".event-card:not(.hidden)"
            );

            month.classList.toggle(
                "hidden",
                visibleEvents.length === 0
            );
        });

        // Update the event counter
        if (eventCount) {
            eventCount.textContent =
                `Showing ${visibleCount} ${visibleCount === 1 ? "event" : "events"}`;
        }

    }

    // Activate each category filter
    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const category = button.dataset.filter;

            filterEvents(category);

        });

    });

    // Display all events when the page first loads
    filterEvents("all");

});

