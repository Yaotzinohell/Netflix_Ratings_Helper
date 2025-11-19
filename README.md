# Netflix Ratings Helper

A Chrome extension that displays IMDB and Rotten Tomatoes ratings directly on Netflix movie and series hover cards.

## Features

- 🎬 Shows IMDB ratings on Netflix hover cards
- 🍅 Displays Rotten Tomatoes scores
- ⚡ Real-time rating fetching via OMDB API
- 🎨 Clean and minimal UI integration

## Installation

### Step 1: Get an OMDB API Key

1. Visit [OMDB API website](http://www.omdbapi.com/apikey.aspx)
2. Sign up for a free API key
3. Copy your API key

### Step 2: Configure the Extension

1. Open `background.js` file
2. Replace the API key on line 1:
   ```javascript
   const OMDB_API_KEY = "YOUR_API_KEY_HERE";
   ```
   Replace `YOUR_API_KEY_HERE` with your actual OMDB API key

### Step 3: Load the Extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right corner)
3. Click **Load unpacked**
4. Select the extension folder (Netflix_Ratings_Helper)
5. The extension should now appear in your extensions list

## Usage

1. Go to [Netflix.com](https://netflix.com)
2. Hover over any movie or TV series
3. Wait for the rating card to appear
4. You will see:
   - ⭐ **IMDB rating**
   - 🍅 **Rotten Tomatoes score**

## File Structure

```
Netflix_Ratings_Helper/
├── manifest.json       # Extension configuration
├── background.js       # API request handler
├── content.js          # Netflix page interaction
├── styles.css          # Rating box styling
└── README.md          # This file
```

## How It Works

1. **content.js** - Monitors Netflix pages for movie/series hover cards
2. **background.js** - Handles API requests to OMDB when a title is detected
3. **styles.css** - Styles the ratings display box

## Troubleshooting

### No ratings showing?

1. **Check the API key**: Make sure you replaced the API key in `background.js` correctly
2. **Check console logs**: 
   - Press `F12` on Netflix
   - Go to **Console** tab
   - Look for logs like:
     - `✓ Detected title: [Movie Name]`
     - `Ratings found - IMDB: [Rating]`
3. **Reload extension**: Go to `chrome://extensions/` and click the refresh icon

### Common Issues

- **"API Error" in console**: Your API key might be invalid or rate-limited
- **"No title found"**: Netflix page structure may have changed
- **Ratings not displaying**: Check if the OMDB API returns valid data for that title

## Getting Help

If the extension stops working:
1. Check the browser console for error messages
2. Verify your OMDB API key is still valid
3. Try reloading the extension from `chrome://extensions/`

## License

Feel free to modify and use this extension for personal use.

## Notes

- Free OMDB API key has request limits
- Some titles may not be available in the OMDB database
- Extension only works on Netflix.com
