// MutationObserver to detect dynamically added UI blocks on Netflix
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    mutation.addedNodes.forEach((node) => {
      if (node.nodeType === 1) {
        // Check if this node itself is a titleCard or contains one
        const titleCard = node.classList?.contains("titleCard--container") 
          ? node 
          : node.querySelector?.(".titleCard--container");
        
        const metadataContainer = node.querySelector?.(".videoMetadata--container");
        
        if (titleCard && metadataContainer) {
          console.log("Found titleCard with metadata, calling injectRatings");
          injectRatings(node);
        }
      }
    });
  });
});

// start observing the whole document
observer.observe(document.body, { childList: true, subtree: true });


// Handle rating injection
function injectRatings(container) {
  console.log("injectRatings called with container:", container);
  
  // Find title from aria-label in titleCard--container
  const titleCard = container.classList?.contains("titleCard--container")
    ? container
    : container.querySelector(".titleCard--container");
  
  console.log("Title card found:", titleCard);
  
  if (!titleCard) {
    console.warn("No title card found in container");
    return;
  }

  const title = titleCard.getAttribute("aria-label")?.trim();
  console.log("Extracted title from aria-label:", title);
  
  if (!title) {
    console.warn("Title is empty");
    return;
  }

  console.log("✓ Detected title:", title);

  // Avoid duplicate rating boxes
  if (container.querySelector(".ratings-box")) {
    console.log("Ratings box already exists, skipping");
    return;
  }

  // Ask background to fetch ratings
  try {
    chrome.runtime.sendMessage({ action: "fetchRatings", title }, (response) => {
      console.log("Response received:", response);
      
      if (!response) {
        console.error("No response from API");
        return;
      }

      if (response.error) {
        console.error("API Network Error:", response.error);
        return;
      }

      if (response.Error) {
        console.warn("OMDB API Error for title '" + title + "':", response.Error);
        console.log("Full response:", response);
        return;
      }

      const imdb = response.imdbRating || "N/A";
      const rt =
        response.Ratings?.find((r) => r.Source === "Rotten Tomatoes")?.Value || "N/A";
      console.log("✓ Ratings found - IMDB:", imdb, "RT:", rt);

      // Create rating UI
      const ratingBox = document.createElement("div");
      ratingBox.className = "ratings-box";
      ratingBox.innerHTML = `
          ⭐ IMDB: <b>${imdb}</b>
          <span style="margin-left: 15px;">
          🍅 Rotten: <b>${rt}</b>
          </span>
      `;

      const meta = container.querySelector(".videoMetadata--container");
      if (meta) {
        meta.appendChild(ratingBox);
        console.log("✓ Ratings injected successfully into container");
      } else {
        console.warn("Could not find .videoMetadata--container to inject ratings");
      }
    });
  } catch (err) {
    console.error("Error sending message to background:", err);
  }
}
