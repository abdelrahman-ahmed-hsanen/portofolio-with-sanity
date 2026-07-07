This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

# Project Setup

Follow these steps to recreate the project from scratch.

## 1. Create a Next.js Application

Create a new Next.js project using the latest version.

## 2. Configure Biome

Use **Biome** as the project's formatter and linter instead of ESLint and Prettier.

## 3. Install Clerk Authentication

Install Clerk and wrap the root layout with `ClerkProvider`.

## 4. Install and Configure Sanity Studio

Create a new Sanity Studio inside the project.

```bash
npm create sanity@latest -- --project fd7n3ah0 --dataset production --template clean --typescript --output-path studio
```

## 5. Install Sanity Packages

Install the required packages for Sanity integration, image handling, typography support, and Live Content API.

```bash
npm install --legacy-peer-deps next-sanity @sanity/image-url @tailwindcss/typography
```

Create the required Sanity configuration files (`client.ts`, `live.ts`, etc.) and add `<SanityLive />` to the root layout to enable live content updates.

## 6. Create Sanity Schemas

Create all required schemas (Profile, Projects, Skills, Experience, Site Settings, etc.).

## 7. Import Dummy Data

Add the **Data** folder to the project and import the sample data into your Sanity dataset.

Before importing, log in to the Sanity CLI:

```bash
sanity login
```

Then run the import script:

```bash
./import-all.sh
```

## 8. Generate TypeScript Types

Generate the latest schema and TypeScript types whenever the Sanity schemas change.

```bash
sanity schema extract && sanity typegen generate
```

## 9. Install shadcn/ui

Initialize shadcn/ui in the project.

```bash
npm dlx shadcn@latest init
```

## 10. Continue Development

After completing the setup, start building components, fetching data with `sanityFetch`, and developing the application.

## 10. For background ui use aceternity ui, i used Background Ripple Effect

```bash
npx shadcn@latest add @aceternity/background-ripple-effect-demo
https://ui.aceternity.com/components/background-ripple-effect
```
