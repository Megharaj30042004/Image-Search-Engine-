const accessKey = "0s1Z6VoB7m_oPwAeyTSOgQYjpbivs9w83CfBxVGBusc"; // Replace with your API key
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const imageResults = document.getElementById("image-results");
const loadMoreBtn = document.getElementById("load-more");

let page = 1;
let query = "";

async function searchImages() {
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${query}&client_id=${accessKey}&per_page=12`;

    const response = await fetch(url);
    const data = await response.json();

    if (page === 1) imageResults.innerHTML = "";

    data.results.forEach(photo => {
        const img = document.createElement("img");
        img.src = photo.urls.small;
        img.alt = photo.alt_description;
        imageResults.appendChild(img);
    });

    loadMoreBtn.style.display = "block";
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    query = input.value;
    page = 1;
    searchImages();
});

loadMoreBtn.addEventListener("click", () => {
    page++;
    searchImages();
});