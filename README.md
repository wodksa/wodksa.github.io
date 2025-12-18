# Anime Style Hexo Blog

A highly customizable, anime-style personal blog built with [Hexo](https://hexo.io/) and [Fluid Theme](https://github.com/fluid-dev/hexo-theme-fluid).

## Features
- **Visuals**: Sakura effect, Video Backgrounds, Anime Color Palettes (Pink/Purple/Blue).
- **Functional**: Valine Comments, Busuanzi Stats, Music/Video Players.
- **Management**: Ready for [Qexo](https://github.com/Qexo/Qexo) integration.
- **Deployment**: Optimized for Cloudflare Pages.

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Local Preview
```bash
hexo server
```
Visit `http://localhost:4000`.

### 3. Configuration
- **Site Config**: `_config.yml`
- **Theme Config**: `_config.fluid.yml`
- **Anime Effects**: `source/js/anime_effects.js`
- **Styles**: `source/css/anime_style.css`

See [THEME_CONFIG.md](THEME_CONFIG.md) for detailed customization instructions.

## Deployment
See [DEPLOY.md](DEPLOY.md) for deployment to Cloudflare Pages.

## Backup
Automatic weekly backups to GitHub Releases are configured in `.github/workflows/backup.yml`.
