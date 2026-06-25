export const renderPost = (post) => {
    document.getElementById("title").textContent = post.title;
    document.getElementById("body").textContent = post.body;
}