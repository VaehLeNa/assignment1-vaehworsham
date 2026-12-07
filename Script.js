
// =================================
// SELECT HTML ELEMENTS
// =================================

const filterButtons = document.querySelectorAll(".filter-btn");
const eventCards = document.querySelectorAll(".event-card");
const monthSections = document.querySelectorAll(".month-section");
const eventCount = document.querySelector("#event-count");


// =================================
// FILTER EVENTS
// =================================

function filterEvents(selectedCategory) {

    // Track the number of visible events
    let visibleEvents = 0;


    // Update active filter button
    filterButtons.forEach(function(button) {

        const isActive =
            button.dataset.filter === selectedCategory;

        button.classList.toggle("active", isActive);

        button.setAttribute(
            "aria-pressed",
            isActive ? "true" : "false"
        );

    });


    // Show or hide event cards
    eventCards.forEach(function(card) {

        const eventCategory = card.dataset.category;

        const shouldShow =
            selectedCategory === "all" ||
            selectedCategory === eventCategory;

        card.classList.toggle("hidden", !shouldShow);

        if (shouldShow) {
            visibleEvents++;
        }

    });


    // Hide months without matching events
    monthSections.forEach(function(month) {

        const visibleCards = month.querySelectorAll(
            ".event-card:not(.hidden)"
        );

        month.classList.toggle(
            "hidden",
            visibleCards.length === 0
        );

    });


    // Update event count
    if (eventCount) {

        eventCount.textContent =
            "Showing " + visibleEvents +
            (visibleEvents === 1 ? " event" : " events");

    }

}


// =================================
// EVENT LISTENERS
// =================================

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedCategory = button.dataset.filter;

        filterEvents(selectedCategory);

    });

});


// =================================
// INITIALIZE EVENT COUNT
// =================================

filterEvents("all");
