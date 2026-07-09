# Portfolio CMS with Next.js, Sanity & Clerk

This project is built with **Next.js**, **Sanity CMS**, **Clerk Authentication**, **shadcn/ui**, and **Tailwind CSS**. Follow the steps below to recreate the project from scratch.

---

# 🚀 Getting Started

## 1. Create a Next.js Project

Create a new project using the latest version of Next.js.

---

## 2. Set Up Biome

This project uses **Biome** for formatting and linting instead of ESLint and Prettier.

Check and format your code:

```bash
npx @biomejs/biome check --write
```

Automatically apply safe and unsafe fixes:

```bash
npx @biomejs/biome check --write --unsafe
```

---

## 3. Install Clerk Authentication

Install Clerk and wrap your root layout with the `ClerkProvider`.

---

## 4. Create a Sanity Studio

Create a new Sanity Studio inside the project.

```bash
npm create sanity@latest -- --project fd7n3ah0 --dataset production --template clean --typescript --output-path studio
```

---

## 5. Install Sanity Dependencies

Install the required packages for Sanity integration.

```bash
npm install --legacy-peer-deps next-sanity @sanity/image-url @tailwindcss/typography
```

Then configure Sanity by creating the necessary files such as:

- `client.ts`
- `live.ts`
- `env.ts`
- `image.ts`

Finally, add the live content component to your root layout:

```tsx
<SanityLive />
```

This enables real-time content updates from Sanity.

---

## 6. Create Your Schemas

Create all required document schemas, including:

- Profile
- Projects
- Skills
- Experience
- Site Settings
- Social Links
- Testimonials
- ...and any additional content models required by your application.

---

## 7. Import the Sample Data

Copy the **Data** folder into the project.

Log in to the Sanity CLI:

```bash
sanity login
```

Then import all documents:

```bash
./import-all.sh
```

---

## 8. Generate TypeScript Types

Whenever your Sanity schemas change, regenerate the schema and TypeScript types.

```bash
sanity schema extract
sanity typegen generate
```

---

## 9. Install shadcn/ui

Initialize shadcn/ui:

```bash
npm dlx shadcn@latest init
```

---

## 10. Add the Sidebar

Install the sidebar component:

```bash
npx shadcn@latest add sidebar
```

Wrap your application with the required providers:

```tsx
<SidebarProvider>
  <SidebarInset>{children}</SidebarInset>
  <AppSidebar side="right" />
</SidebarProvider>

<SanityLive />
```

---

## 11. Add the Background Effect

This project uses the **Background Ripple Effect** from Aceternity UI.

Install it with:

```bash
npx shadcn@latest add @aceternity/background-ripple-effect-demo
```

Reference:

https://ui.aceternity.com/components/background-ripple-effect

---

## 12. Start Building

You're now ready to build the application.

You can begin by:

- Creating reusable UI components
- Fetching content with `sanityFetch`
- Building pages with the App Router
- Managing content through Sanity Studio
- Styling with Tailwind CSS and shadcn/ui

Happy coding! 🚀
