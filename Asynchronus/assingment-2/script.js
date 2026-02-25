async function getNews() {
    const container = document.getElementById("news-container");
    container.innerHTML = "Loading fresh news...";

    try {
        // Step 1: Fetch top stories IDs
        const response = await fetch("https://hacker-news.firebaseio.com/v0/topstories.json");
        const ids = await response.json();

        // Step 2: Get the first 5 IDs
        const top5 = ids.slice(0, 5);
        container.innerHTML = ""; // Loading text hatao

        // Step 3: Loop IDs for details
        for (let id of top5) {
            const itemResponse = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
            const news = await itemResponse.json();

            // Step 4: Create HTML and insert into container
            const newsHTML = `
                <div class="news-item">
                    <h3>${news.title}</h3>
                    <p>By: ${news.by} | Score: ${news.score}</p>
                    <a href="${news.url}" target="_blank">Read Story</a>
                </div>
            `;
            container.innerHTML += newsHTML;
        }

    } catch (error) {
        container.innerHTML = "Error: News load nahi ho payi.";
        console.error(error);
    }
}