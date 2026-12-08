# InDat

The app behind [indat.tech](https://www.indat.tech "website").

## 🎯 Getting Started

To get started with this boilerplate, follow these steps:

1. Install the dependencies (Node 26, see `.nvmrc`). The repo pins Yarn 4 in
   `.yarn/releases`, so any global `yarn` (even Yarn 1) runs that version:

```bash
yarn install --immutable
```

Yarn refuses package versions published less than 7 days ago
(`npmMinimalAgeGate` in `.yarnrc.yml`), as a guard against compromised releases.

2. Run the development server:

```bash
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📃 Scripts Overview

The following scripts are available in the `package.json`:

- `dev`: Starts the development server with colorized output
- `build`: Builds the app for production
- `start`: Starts the production server
- `lint`: Lints the code using ESLint
- `lint:fix`: Automatically fixes linting errors
- `prettier`: Checks the code for proper formatting
- `prettier:fix`: Automatically fixes formatting issues
- `analyze`: Analyzes the bundle sizes for Client, Server and Edge environments
- `test`: Runs unit and integration tests
- `typecheck`: Type-checks the project with TypeScript
- `deps:check`: Fails on unused or undeclared dependencies ([knip](https://knip.dev), config in `knip.jsonc`)
- `format`: Formats the code with Prettier
- `preinstall`: Ensures the project is installed with Yarn, not npm
- `coupling-graph`: **Generates a coupling and cohesion graph for the components**

`deps:check`, `typecheck` and `test` run in CI (`.github/workflows/ci.yml`) on every pull request and push to `main`.

## 🔗 Coupling Graph

The `coupling-graph` script is a useful tool that helps visualize the coupling and connections between your project's internal modules. It's built using the [Madge](https://github.com/pahen/madge) library. To generate the graph, simply run the following command:

```bash
yarn coupling-graph
```

This will create a `graph.svg` file, which contains a graphical representation of the connections between your components. You can open the file with any SVG-compatible viewer.

![graph](https://user-images.githubusercontent.com/28964599/233662744-3ba89713-8466-49cd-9be7-e6fb38191f58.png)

## 🧪 Testing

Run Jest tests using `yarn test`

### 💻 Environment Variables handling

[T3 Env](https://env.t3.gg/) is a library that provides environmental variables checking at build time, type validation and transforming.

Config file is located at `env.mjs`.
