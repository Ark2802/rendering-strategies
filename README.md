# Next.js Rendering Strategies Demo

A comprehensive demonstration of the four main rendering strategies in Next.js App Router: **CSR**, **SSR**, **SSG**, and **ISR**.

## 🎯 Objective

This project showcases how different rendering strategies behave in Next.js by building pages that fetch data from the JSONPlaceholder API and display build/render/generation times.

## 🚀 Live Demo

Visit [http://localhost:3000](http://localhost:3000) after running the development server.

## 📋 Features

### 1. **CSR (Client-Side Rendering)** - `/todos-csr`

- ✅ Fetches data on the client side using `useEffect`
- ✅ Shows loading spinner while fetching
- ✅ Displays client render time that updates on every page refresh
- ✅ Great for interactive content, poor for SEO

### 2. **SSR (Server-Side Rendering)** - `/todos-ssr`

- ✅ Fetches data on the server for every request
- ✅ Uses `cache: 'no-store'` to ensure fresh data
- ✅ Shows server render time that updates on every page refresh
- ✅ Excellent for SEO and real-time data

### 3. **SSG (Static Site Generation)** - `/todos-ssg`

- ✅ Fetches data at build time
- ✅ Serves cached HTML for lightning-fast performance
- ✅ Shows build time that remains constant until rebuild
- ✅ Perfect for content that doesn't change frequently

### 4. **ISR (Incremental Static Regeneration)** - `/todos-isr`

- ✅ Static generation with periodic revalidation (every 10 seconds)
- ✅ Uses `next: { revalidate: 10 }` for auto-updates
- ✅ Shows generation time that updates after revalidation interval
- ✅ Best balance between performance and data freshness

### 5. **Comparison Page** - `/compare`

- ✅ Side-by-side comparison of all strategies
- ✅ Pros and cons of each approach
- ✅ When to use each strategy
- ✅ Testing instructions

## 🛠️ Technologies Used

- **Next.js 15.5.2** with App Router
- **React 19.1.0**
- **Tailwind CSS** for styling
- **JSONPlaceholder API** for demo data

## 🏃‍♂️ Getting Started

1. **Clone or navigate to the project:**

   ```bash
   cd rendering-strategies
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Visit [http://localhost:3000](http://localhost:3000)

## 🔍 Testing & Observation

### Timestamp Behavior

- **CSR**: Updates every page refresh (client-side)
- **SSR**: Updates every page refresh (server-side)
- **SSG**: Stays the same until next build
- **ISR**: Updates after 10-second revalidation interval

### Performance Testing

1. **Network Tab**: Check request timing and caching behavior
2. **View Source**: See which pages have server-rendered content
3. **Disable JavaScript**: Test server rendering capabilities
4. **Refresh Tests**: Compare timestamp update patterns

### SEO Testing

- View page source to see pre-rendered content
- CSR pages will show minimal HTML
- SSR/SSG/ISR pages will show full content in HTML

## 📊 When to Use Each Strategy

| Strategy | Best For                            | Use Cases                                    |
| -------- | ----------------------------------- | -------------------------------------------- |
| **CSR**  | Interactive dashboards, SPAs        | User-specific content, no SEO needed         |
| **SSR**  | Dynamic content, real-time data     | E-commerce, news sites, personalized content |
| **SSG**  | Static content, maximum performance | Marketing sites, documentation, blogs        |
| **ISR**  | Semi-static content                 | Product pages, news with periodic updates    |

## 🔧 Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Linting
npm run lint
```

## 📁 Project Structure

```
src/
├── app/
│   ├── page.js              # Home page with navigation
│   ├── todos-csr/
│   │   └── page.js          # Client-Side Rendering demo
│   ├── todos-ssr/
│   │   └── page.js          # Server-Side Rendering demo
│   ├── todos-ssg/
│   │   └── page.js          # Static Site Generation demo
│   ├── todos-isr/
│   │   └── page.js          # Incremental Static Regeneration demo
│   └── compare/
│       └── page.js          # Strategy comparison page
└── components/
    └── TodoList.js          # Reusable todo list component
```

## 🎨 Features

- **Responsive Design**: Works on all device sizes
- **Dark Mode Support**: Automatic dark/light mode
- **Color-coded Strategies**: Each strategy has its own color theme
- **Real API Integration**: Uses JSONPlaceholder for realistic data
- **Performance Optimized**: Demonstrates Next.js optimization features

## 📝 Learning Outcomes

After exploring this demo, you'll understand:

1. **How each rendering strategy works** in Next.js App Router
2. **Performance implications** of different approaches
3. **SEO considerations** for each strategy
4. **When to choose** each rendering method
5. **Caching behavior** and data freshness patterns
6. **Real-world implementation** of Next.js rendering strategies

---

Built with ❤️ using Next.js App Router
