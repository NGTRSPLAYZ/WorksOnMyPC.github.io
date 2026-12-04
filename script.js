
// ==================================
// WorksOnMyPC — Website JavaScript
// ==================================

document.addEventListener("DOMContentLoaded", function () {

    // ==================================
    // HOMEPAGE SEARCH FUNCTION
    // ==================================

    const searchInput = document.getElementById("searchInput");
    const languageCards = document.querySelectorAll(".language-card");
    const noResultsMessage = document.getElementById("noResults");

    // Only execute search if the elements exist
    if (searchInput && noResultsMessage) {

        searchInput.addEventListener("input", function () {

            const searchText = searchInput.value.trim().toLowerCase();
            let visibleCount = 0;

            languageCards.forEach(function (card) {

                const languageName =
                    (card.dataset.name || "").toLowerCase();

                const isMatch = languageName.includes(searchText);

                card.style.display = isMatch ? "flex" : "none";

                if (isMatch) {
                    visibleCount++;
                }

            });

            noResultsMessage.style.display =
                visibleCount > 0 ? "none" : "block";

        });

    }


    // ==================================
    // BLOG FUNCTIONS
    // ==================================

    const blogCards = document.querySelectorAll(".blog-card");

    blogCards.forEach(function (card, index) {

        const postId = card.id || `post-${index + 1}`;

        // ==================================
        // LIKE FUNCTION
        // ==================================

        const likeButton = card.querySelector(".like-button");
        const likeCount = card.querySelector(".like-count");

        if (likeButton && likeCount) {

            const likesKey = postId + "-likes";
            const likedKey = postId + "-liked";

            let likes = Number(localStorage.getItem(likesKey)) || 0;
            let liked = localStorage.getItem(likedKey) === "true";

            function updateLikeButton() {

                likeCount.textContent = likes;

                likeButton.firstChild.textContent =
                    liked ? "❤️ Liked " : "♡ Like ";

            }

            // Display saved likes
            updateLikeButton();

            likeButton.addEventListener("click", function () {

                if (liked) {
                    likes = Math.max(0, likes - 1);
                    liked = false;
                } else {
                    likes++;
                    liked = true;
                }

                localStorage.setItem(likesKey, likes);
                localStorage.setItem(likedKey, liked);

                updateLikeButton();

            });

        }


        // ==================================
        // SHARE FUNCTION
        // ==================================

        const shareButton = card.querySelector(".share-button");

        if (shareButton) {

            shareButton.addEventListener("click", async function () {

                const title = card.querySelector("h2")?.textContent
                    || "WorksOnMyPC Blog";

                const shareLink =
                    window.location.href.split("#")[0] + "#" + postId;

                try {

                    if (navigator.share) {

                        await navigator.share({
                            title: title,
                            text: "Check out this programming blog!",
                            url: shareLink
                        });

                    } else if (navigator.clipboard &&
                               window.isSecureContext) {

                        await navigator.clipboard.writeText(shareLink);

                        alert("Blog link copied successfully!");

                    } else {

                        prompt("Copy this blog link:", shareLink);

                    }

                } catch (error) {

                    if (error.name !== "AbortError") {
                        alert("Unable to share the blog post.");
                    }

                }

            });

        }


        // ==================================
        // COMMENTS SECTION
        // ==================================

        let commentsSection =
            card.querySelector(".comments-section");

        // Create comments section if missing
        if (!commentsSection) {

            commentsSection = document.createElement("div");
            commentsSection.className = "comments-section";

            const heading = document.createElement("h3");
            heading.textContent = "Comments";

            const form = document.createElement("form");
            form.className = "comment-form";

            const nameInput = document.createElement("input");
            nameInput.type = "text";
            nameInput.className = "comment-name";
            nameInput.placeholder = "Your name";
            nameInput.required = true;

            const commentInput = document.createElement("textarea");
            commentInput.className = "comment-input";
            commentInput.placeholder = "Write a comment";
            commentInput.required = true;

            const button = document.createElement("button");
            button.type = "submit";
            button.className = "comment-button";
            button.textContent = "Post comment";

            form.append(nameInput, commentInput, button);

            const list = document.createElement("div");
            list.className = "comment-list";

            commentsSection.append(heading, form, list);

            card.appendChild(commentsSection);

        }


        // Get comment elements
        const commentForm =
            commentsSection.querySelector(".comment-form");

        const nameInput =
            commentsSection.querySelector(".comment-name");

        const commentInput =
            commentsSection.querySelector(".comment-input");

        const commentList =
            commentsSection.querySelector(".comment-list");


        // ==================================
        // SAVE AND DISPLAY COMMENTS
        // ==================================

        const commentsKey = postId + "-comments";

        let comments = [];

        try {
            comments = JSON.parse(
                localStorage.getItem(commentsKey) || "[]"
            );

            if (!Array.isArray(comments)) {
                comments = [];
            }

        } catch (error) {
            comments = [];
        }


        function displayComments() {

            commentList.replaceChildren();

            comments.forEach(function (comment) {

                const commentBox = document.createElement("p");
                commentBox.className = "comment-item";

                commentBox.textContent =
                    comment.name + ": " + comment.text;

                commentList.appendChild(commentBox);

            });

        }


        // Display existing comments
        displayComments();


        // ==================================
        // POST COMMENT
        // ==================================

        commentForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = nameInput.value.trim();
            const message = commentInput.value.trim();

            if (!name || !message) {
                return;
            }

            const newComment = {
                name: name,
                text: message
            };

            comments.push(newComment);

            localStorage.setItem(
                commentsKey,
                JSON.stringify(comments)
            );

            displayComments();

            commentForm.reset();

        });

    });

});
