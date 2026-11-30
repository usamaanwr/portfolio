
/**
 * MY WORK DATA
 *
 * This file contains all portfolio projects.
 *
 * type:
 * - client      → Client websites
 * - fullstack   → Full-stack applications
 * - development → Projects still in development
 *
 * caseStudy:
 * - story    → Why the project was needed
 * - solution → What was developed to address that need
 *
 * tech:
 * - Technologies used to build the project
 *
 * The detail page will display only:
 * 01 / THE STORY
 * 02 / THE SOLUTION
 * 03 / BUILT WITH
 */

// ================================================
// CATEGORY FILTERS
// ================================================

export const workCategories = [
  { label: "All Work", value: "all" },
  { label: "Client Projects", value: "client" },
  { label: "Full-Stack Projects", value: "fullstack" },
  { label: "In Development", value: "development" },
];

// ================================================
// PORTFOLIO PROJECTS
// ================================================

const myWorkData = [
  // ==============================================
  // 01 — ARCO BATH
  // Client Project
  // ==============================================
  {
    slug: "arco-bath",

    title: "Arco Bath",
    type: "client",
    category: "Client Website",
    status: "Live",

    image:
      "https://res.cloudinary.com/dt8ypxkgu/image/upload/v1795936931/uvebdqxcsm3qd6y08dm3.webp",

    description:
      "A visual catalog for exploring sanitary ware collections, reviewing product details and contacting the showroom.",

    caseStudy: {
      // Original client problem
      story:
        "Choosing a bathroom fitting starts well before a showroom visit. Buyers wanted to see the available styles and check product details at home. Arco Bath's collections were difficult to explore online, and visitors had no clear route from finding a product to asking about it.",

      // Original solution and customer journey
      solution:
        "I designed and built a visual catalog organised the way a buyer shops: showers, faucets, ceramics and fittings. Product photography helps someone decide what suits their space, while specifications help them narrow their choices. I also optimised the images for browsing on a phone. Buyers can now browse products, use the inquiry form, send a WhatsApp message, call the showroom or find directions before visiting.",
    },

    /**
     * IMPORTANT:
     * Your original case study lists Next.js,
     * Cloudinary, Vercel and Google Maps.
     *
     * Your previous code listed React/Vite.
     *
     * This stack follows your original case study.
     * Confirm it against the actual deployed project.
     */
    tech: [
      "Next.js",
      "Cloudinary",
      "Vercel",
      "Google Maps",
    ],

    link: "https://arco-bath.com/",
    // github: "https://github.com/usamaanwr/sanitaryStore",
  },

  // ==============================================
  // 02 — MS CROWN STITCH
  // Client Project
  // ==============================================
  {
    slug: "ms-crown-stitch",

    title: "MS Crown Stitch",
    type: "client",
    category: "Client Website",
    status: "Live",

    image:
      "https://res.cloudinary.com/dt8ypxkgu/image/upload/v1795936931/snsbtnzx5da63bbedwag.webp",

    description:
      "A custom embroidery website that lets customers explore samples, upload artwork and request quotations.",

    caseStudy: {
      // Original business problem
      story:
        "A quote request has two parts: what the customer wants embroidered and the artwork the studio needs to price it. The studio's previous WordPress website was slow, and email delivery problems meant an inquiry could go missing before the owner had a chance to respond.",

      // Original implemented workflow
      solution:
        "I rebuilt the website around that handoff. Customers can explore examples of the studio's work, describe their requirements and attach artwork while requesting a quote. I configured email delivery for the studio's domain so the job details and artwork reach the owner's Gmail inbox together. The owner can inspect the design and reply using the inbox they already manage, without needing a separate order-management dashboard.",
    },

    tech: [
      "Next.js",
      "Tailwind CSS",
      "Cloudinary",
      "Resend",
      "Vercel",
    ],

    link: "https://mscrownstitch.com/",
    github: "",
  },


  // ==============================================
  // MALIK BRAND ZONE — CLIENT PROJECT
  // ==============================================
  {
    slug: "malik-brand-zone",

    title: "Malik Brand Zone",
    type: "client",
    category: "E-Commerce Website",
    status: "Live",

    // Main website screenshot.
    // Add the real Cloudinary image URL here.
    image: "https://res.cloudinary.com/dt8ypxkgu/image/upload/v1795936931/hosxrkgyscbhdqkwxcqe.webp",

    // Short introduction shown on the Work card
    // and at the top of the detail page.
    description:
      "An e-commerce store where shoppers can place cash-on-delivery orders and the owner can manage products, stock and order statuses from a phone.",

    caseStudy: {
      /**
       * 01 / THE STORY
       *
       * Why the project was needed.
       * Based on the original client case study.
       */
      story:
        "Malik Brand Zone needed to make online shopping straightforward for customers while allowing the owner to manage the store entirely from a phone. Shoppers needed to see the full cash-on-delivery amount before ordering, while the owner needed quick access to orders and inventory. In the original inventory screen, products showed their price and stock, but only offered a Delete action. Updating stock required leaving the list, making a routine task less convenient on mobile.",

      /**
       * 02 / THE SOLUTION
       *
       * The actual shopping and management workflow.
       */
      solution:
        "I developed a responsive storefront and mobile-friendly admin panel around both workflows. Shoppers can select product options, add items to the cart and review the subtotal, delivery fee and final cash-on-delivery amount at checkout. After placing an order, they receive an order number and a printable order breakdown. The owner can find that order in the admin panel, update its status from Pending to Processing and Shipped, and edit product stock directly from the inventory list using a pre-filled form. Existing product images remain attached when product details are updated.",
    },

    /**
     * 03 / TECH STACK
     *
     * Technologies used in the existing
     * Malik Brand Zone implementation.
     */
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Cloudinary",
      "Vercel",
    ],

    // Live store
    link: "https://malikbrandzone.store/",

    // Add only if the repository is public
    // or you have permission to share it.
    github: "",
  },

  // ==============================================
  // 03 — EXPENSETRACK
  // Full-Stack Personal Project
  // ==============================================
 
{
  // Unique URL for the project detail page
  slug: "expense-track",

  title: "ExpenseTrack",

  // My Work category filtering
  type: "fullstack",
  category: "Full-Stack Application",

  status: "Live",

  // Add the actual application screenshot URL
  image: "https://res.cloudinary.com/mahatta427/image/upload/v1795952673/screencapture-expense-tracker-sage-alpha-65-vercel-app-2026-11-29-16_38_36_efkmdp.png",

  // Short introduction for the My Work card
  description:
    "A personal budget management application that tracks monthly expenses, calculates daily spending limits and keeps a dated transaction history.",

  /**
   * PROJECT CASE STUDY
   *
   * The detail page reads these two fields:
   * - story
   * - solution
   */
  caseStudy: {
    /**
     * 01 / THE STORY
     *
     * Why ExpenseTrack was developed.
     */
    story:
      "Managing monthly expenses becomes difficult when you don't know how much of your budget is still available or how much you can safely spend each day. I built ExpenseTrack to help users manage their monthly budget, maintain a record of daily expenses, and understand how spending affects their remaining balance.",

    /**
     * 02 / THE SOLUTION
     *
     * Features based on the actual application.
     */
    solution:
      "ExpenseTrack lets users set a monthly budget and add, view, update or delete expense records. Every transaction is available in a date-based history. The application calculates spending against the monthly budget and provides a daily spending allowance based on the remaining budget and days in the month. For example, with a PKR 30,000 monthly budget, users can monitor their spending and see when they cross their budget limit. Expense records can also be exported as a PDF or shared through WhatsApp.",
  },

  // Technology stack
  tech: [
    "Next.js",
    "Supabase",
  ],

  // Live application
  link:
    "https://expense-tracker-9cu8.vercel.app/login",

  // Source code
  github:
    "https://github.com/usamaanwr/expense-tracker",
},

  // ==============================================
  // 04 — AUTHENTICATION SYSTEM
  // Full-Stack Project
  // ==============================================
  {
    slug: "authentication-system",

    title: "Authentication System",
    type: "fullstack",
    category: "Full-Stack Application",
    status: "Live",

    image: "https://res.cloudinary.com/dt8ypxkgu/image/upload/v1796061728/lawfto0aisw9ccagkcsz.png",

    description:
      "A full-stack authentication system with JWT-based sessions, protected routes and user profile management.",

    /**
     * A separate original case study was not supplied
     * for this project.
     *
     * The following text describes only the features
     * included in your existing project data.
     */
    caseStudy: {
      story:
        "Applications with private accounts need authentication, controlled access to protected routes and a way to maintain user sessions.",

      solution:
        "I developed a full-stack authentication system using JWT access and refresh tokens, HTTP-only cookies and protected routes. The application also includes frontend and backend validation and profile image uploads through Cloudinary.",
    },

    tech: [
      "React.js",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Cloudinary",
      "DaisyUI",
    ],

    link: "https://authentication-a3fc.vercel.app",

    github:
      "https://github.com/usamaanwr/authentication",
  },

  // ==============================================
  // 05 — ESTATEHUB
  // In Development
  // ==============================================
  
{
  slug: "estate-hub",

  title: "EstateHub",
  type: "development",
  category: "Real Estate Marketplace",
  status: "In Development",

  // Add an actual project screenshot when available.
  image: "https://res.cloudinary.com/dt8ypxkgu/image/upload/v1795979908/msrunldnneiylw0stpps.png",

  // Short introduction for the My Work listing.
  description:
    "A real estate marketplace where sellers submit properties for admin approval before they become visible to buyers.",

  /**
   * CASE STUDY
   *
   * Content focuses on the actual property
   * submission and approval workflow.
   */
  caseStudy: {
    /**
     * THE STORY
     *
     * Why this system is needed.
     */
    story:
      "In a real estate marketplace, sellers need a place to list their properties, but every submitted listing shouldn't appear publicly without review. Property information needs to be checked before buyers can see it, and administrative controls should remain accessible only to authorised users. I started building EstateHub around this process: giving sellers a way to manage their property listings while keeping publication under admin control.",

    /**
     * THE SOLUTION
     *
     * How seller submissions, admin approval
     * and buyer visibility are handled.
     */
    solution:
      "EstateHub allows sellers to add properties with their details and images. A newly submitted property stays unpublished until the admin reviews and approves it. The admin manages these approvals through protected routes that regular users cannot access. Once a property is approved, it can appear in the listings available to buyers. This separates property submission from publication, giving the admin control over what becomes publicly visible.",
  },

  // Technologies used in the project.
  tech: [
    "Next.js",
    "Node.js",
    "Express",
    "PostgreSQL",
    "Prisma ORM",
    "JWT",
    "Cloudinary",
  ],

  // No public production deployment yet.
  link: "",

  github: "https://github.com/usamaanwr/estate-hub",
},

];

// Default export used by MyWork components.
export default myWorkData;
