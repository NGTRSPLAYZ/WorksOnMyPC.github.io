// ==================================
// WorksOnMyPC — Homepage search
// ==================================

const searchInput = document.getElementById("searchInput");
const languageCards = document.querySelectorAll(".language-card");
const noResultsMessage = document.getElementById("noResults");

// Filter the language cards as the user types.
searchInput.addEventListener("input", function () {
    const searchText = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    languageCards.forEach(function (card) {
        const languageName = card.dataset.name;
        const isMatch = languageName.includes(searchText);

        card.style.display = isMatch ? "flex" : "none";

        if (isMatch) {
            visibleCount++;
        }
    });

    noResultsMessage.style.display =
        visibleCount > 0 ? "none" : "block";
});
