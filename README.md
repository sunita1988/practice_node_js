# Node.js GitHub Actions Practice

A small Node.js HTTP application for learning GitHub Actions.

## Requirements
- Node.js 20 or newer
- npm
- Docker (optional)

## Run locally
```bash
npm ci
npm start
```

Open http://localhost:3000/ and http://localhost:3000/health.

## Run checks
```bash
npm run lint
npm test
```

## Build and run with Docker
```bash
docker build -t nodejs-practice:local .
docker run --rm -p 3000:3000 nodejs-practice:local
```

## GitHub Actions
The workflow in `.github/workflows/ci.yml` runs on pushes and pull requests to `main`.
It tests the application on Node.js 20 and 22 using a matrix strategy.

## Practice extensions
1. Separate build and test jobs using `needs`.
2. Workflow and job environment variables.
3. GitHub Environments for dev and production.
4. Concurrency and permissions.
5. Dependabot and CodeQL.
6. Trivy filesystem and Docker image scans.
7. Build and push the image to Azure Container Registry.
8. Deploy to Azure App Service, VM, or AKS.
9. Add a self-hosted runner on an Azure VM.
