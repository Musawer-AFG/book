# BookVerse — Online Bookstore (React Frontend)

A complete frontend-only bookstore built with React and Vite. It is designed as a university project with understandable React code, reusable components and interactive shopping functionality.

## Run the project

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

## Folder structure

```text
bookverse-react/
├── public/
├── src/
│   ├── components/
│   │   ├── BookCard.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   └── Toast.jsx
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Account.jsx
│   │   ├── BookDetails.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Home.jsx
│   │   ├── Orders.jsx
│   │   ├── Settings.jsx
│   │   ├── Shop.jsx
│   │   └── Wishlist.jsx
│   ├── utils/
│   │   └── storage.js
│   ├── App.jsx
│   ├── data.js
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```

## Features

- Homepage with featured books, popular picks and promotional sections
- Book catalog with title/author search, category filtering, maximum price filter and sorting
- Grid and list display modes
- Book detail pages with description, metadata, stock status and reviews
- Add/remove wishlist items
- Shopping cart with quantity changes and stock checks
- Coupon code `BOOK10` for a 10% demo discount
- Shipping calculation (free over $50)
- Checkout form with required-field and email validation
- Simulated card or cash-on-delivery payment selection (no real payment)
- Order confirmation and order history
- Customer account page
- Light/dark mode
- Responsive desktop, tablet and mobile layouts
- LocalStorage persistence for cart, wishlist, orders, reviews, theme, language and sample inventory
- Reset demo data option
- Admin dashboard with revenue/order/catalog/low-stock summary
- Admin inventory management: add, edit, search and delete books
- Admin order list
- English, Dari and Pashto language selector with RTL layout for Dari/Pashto

## Technologies

- React 18
- JavaScript
- CSS
- Vite
- Lucide React icons
- Browser LocalStorage

## React concepts used

- Functional components
- Props
- useState
- useEffect
- useMemo
- useCallback
- Event handling
- Conditional rendering
- Rendering lists with keys
- Controlled form inputs
- Derived values and simple calculations
- LocalStorage persistence

## Demo information

This is a frontend-only demonstration. It has no backend, real customer authentication, payment gateway, email delivery, inventory server or actual shipping integration. Orders and customer data are stored locally in the current browser. Book cover images are loaded from Unsplash and require an internet connection.


## Admin dashboard demo login

- Open the **Admin** option in the top navigation.
- Username: `admin`
- Password: `bookverse123`
- Use **Log out** in the dashboard to end the demo admin session.

**Important:** This is a frontend-only university demonstration. The credentials are checked in client-side JavaScript and are visible to anyone who inspects the source code. This is not production-grade authentication. A real store must validate credentials on a secure backend and enforce permissions on the server.


## AI Book Recommendation Assistant

BookVerse includes a floating **BookVerse AI** assistant. Customers can type what they want to read or select a suggested prompt. The assistant ranks books from the local catalog using simple JavaScript keyword/category matching and returns three recommendations. It requires no API key or backend.

This is an AI-inspired recommendation demo, not a live generative AI service. It is intentionally simple and easy to explain in a university presentation.

The starter catalog now contains 24 books across Fiction, Fantasy, Mystery, Romance, Business, Technology, Self-help, History, Education, Science, Biography and Poetry. Existing browser-saved books are merged with the new starter catalog, so books added through the admin panel are retained.
"# book" 
