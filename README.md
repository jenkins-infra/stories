# Jenkins User Stories

Previously known as Jenkins is the way. This is a platform that showcases real-world success stories from organizations and teams using Jenkins. It highlights how Jenkins is used for CI/CD, automation, scalability, and software delivery across different industries, helping the community learn from practical use cases and engineering experiences.

## Development Setup

### System Requirements

- Requires Node.js (see .tool-versions for the exact version; CI uses the version from packer-images agents)
- npm (Node Package Manager)

## Getting Started

First, fork the repository and clone it.

```bash
git clone <url-from-github>
```

### Change Directory

```bash
cd stories
```

### Install Dependencies

```bash
npm ci
```

### Run the development server:

```bash
npm run dev
```

The application should now be running locally.

Open `http://localhost:5173` on your browser to see the result

### Build the static site

React Router pre-renders the site, including every user story and case study:

```bash
npm run build
```

The generated site is available in `dist`. To preview it locally:

```bash
npm run preview
```

## Code Quality Tools

### Formatting

Ensure consistent code style:

```bash
npm run format
```

## Linting and Story Validation

Run ESLint, YAML linting, and story-schema validation. These checks must pass in CI.

```bash
npm run lint
```


## Contributing Guidelines

1. Create feature branches
2. Write clear commit messages
3. Run formatters before submitting PRs

## Contribution Workflow

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run prettier formatting
5. Add your changes to staging area and commit your changes
6. Push your changes to GitHub
7. Submit a pull request
