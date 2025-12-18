# Theme Configuration Guide

## Anime Style Customization

This blog uses the **Fluid** theme with custom Anime-style modifications.

### 1. Colors
The color scheme is defined in `source/css/anime_style.css`.
You can switch between presets by modifying the variables or using the **Dark Mode** switch on the site.

- **Sakura (Light Mode)**: Pink and warm colors.
- **Deep Sea (Dark Mode)**: Purple and blue tones.

To customize colors, edit `source/css/anime_style.css`:
```css
:root {
  --theme-color: #ff9a9e; /* Main color */
}
```

### 2. Video Background
The video background is controlled by `source/js/anime_effects.js`.

To add or change videos:
1. Open `source/js/anime_effects.js`.
2. Edit the `config.videos` array:
```javascript
const config = {
  videos: [
    "https://your-video-url.mp4",
    "https://another-video.mp4"
  ],
  // ...
};
```
3. You can also adjust `videoBlur` and `videoBrightness`.

### 3. Special Effects
- **Sakura (Falling Petals)**: Enabled by default. Toggle in `anime_effects.js` (`config.sakura.enable`).
- **Cursor Particles**: Enabled by default. Toggle in `anime_effects.js` (`config.cursor.enable`).

### 4. Functional Modules
- **Comments**: Valine is configured in `_config.fluid.yml`. Update `appId` and `appKey`.
- **Music/Video**: Use the `aplayer` and `dplayer` tags in your Markdown posts.
  Example:
  ```markdown
  {% aplayer "Title" "Author" "url" "cover" %}
  ```
