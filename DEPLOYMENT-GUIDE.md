# Deployment
## GitHub
Create an empty repository named NEXUS-STUDYMATE-AI, then run inside the project folder:

    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/Rithika04-create/NEXUS-STUDYMATE-AI.git
    git push -u origin main

## Vercel
1. Add New > Project and import the repository.
2. Framework preset: Other. Build command: `npm run build`. Output directory: `dist`.
3. Deploy. No environment variables are needed.
