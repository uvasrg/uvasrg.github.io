$(document).foundation()

document.addEventListener("DOMContentLoaded", function () {
    const morePostsButton = document.getElementById("more-posts");
    if (!morePostsButton) return;

    const hiddenPosts = Array.from(document.querySelectorAll(".home-post-more"));
    if (hiddenPosts.length === 0) {
        morePostsButton.hidden = true;
        return;
    }

    morePostsButton.addEventListener("click", function () {
        const nextPosts = hiddenPosts.filter(function (post) {
            return post.hidden;
        }).slice(0, 5);

        nextPosts.forEach(function (post) {
            post.hidden = false;
        });

        if (hiddenPosts.every(function (post) { return !post.hidden; })) {
            morePostsButton.hidden = true;
        }
    });
});
