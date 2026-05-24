Deploying to Vercel (Web UI)

1. Push your project to GitHub:

   - Initialize and commit locally (if not already):

     git init
     git add .
     git commit -m "chore: initial commit"

   - Create a repository on GitHub and follow their instructions to add the remote and push:

     git remote add origin https://github.com/<your-username>/<repo-name>.git
     git branch -M main
     git push -u origin main

2. Import to Vercel:

   - Go to https://vercel.com/dashboard
   - Click "New Project" → "Import Git Repository"
   - Choose your GitHub repo and import
   - Build settings (if prompted):
     - Framework: Other
     - Build Command: npm run build
     - Output Directory: dist
   - Click "Deploy"

Notes:
- I added a `vercel.json` file configured to use `dist` as the output directory.
- If you want, I can initialize git and create the initial commit for you locally.
