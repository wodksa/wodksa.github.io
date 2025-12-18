# Deployment Guide

## 1. GitHub Pages Deployment

### Option A: GitHub Actions (Recommended)
This project is configured with a GitHub Action (`.github/workflows/pages.yml`) to automatically deploy to GitHub Pages when you push to the `master` or `main` branch.

1.  **Push to GitHub**:
    ```bash
    git remote add origin https://github.com/your-username/your-repo.git
    git branch -M main
    git push -u origin main
    ```
2.  **Configure Repository**:
    - Go to Repository **Settings** -> **Pages**.
    - Under **Build and deployment**, select **Source** as **GitHub Actions**.
    - The deployment will trigger automatically on the next push.

### Option B: Cloudflare Pages (Alternative)


1.  **Push to GitHub**:
    - Push this repository to your GitHub account.

2.  **Cloudflare Pages Setup**:
    - Go to [Cloudflare Dashboard](https://dash.cloudflare.com/).
    - Navigate to **Pages** -> **Create a project** -> **Connect to Git**.
    - Select your repository.
    - **Build Settings**:
        - **Framework preset**: Hexo
        - **Build command**: `hexo generate`
        - **Build output directory**: `public`
    - Click **Save and Deploy**.

3.  **Custom Domain** (Optional):
    - In your Pages project settings, go to "Custom domains" and follow the instructions.

## 2. Qexo Backend (Admin Panel)

[Qexo](https://github.com/Qexo/Qexo) is a powerful online editor for Hexo.

### Deployment on Vercel
1.  Fork the [Qexo repository](https://github.com/Qexo/Qexo).
2.  Deploy it on Vercel.
3.  Configure the Environment Variables in Vercel:
    - `GH_TOKEN`: Your GitHub Personal Access Token (with repo permissions).
    - `GH_REPO`: `username/repo`
4.  Access your Qexo URL and complete the initialization.

### Local Admin (Fallback)
This project includes `hexo-admin` (optional) for local editing.
To use it:
1.  Run `hexo server -d`.
2.  Visit `http://localhost:4000/admin`.
