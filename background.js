const OMDB_API_KEY = "ce56d428";

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "fetchRatings") {
        const url = `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&t=${encodeURIComponent(request.title)}`;

        fetch(url)
            .then(res => res.json())
            .then(data => {
                console.log("API Response:", data);
                sendResponse(data);
            })
            .catch(err => {
                console.error("API Error:", err);
                sendResponse({ error: err.message });
            });

        return true;
    }
});