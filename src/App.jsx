import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Toast from "./components/Toast.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import BookDetails from "./pages/BookDetails.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import Orders from "./pages/Orders.jsx";
import Account from "./pages/Account.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import About from "./pages/About.jsx";
import Settings from "./pages/Settings.jsx";
import Admin from "./pages/Admin.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import AIRecommendationAssistant from "./components/AIRecommendationAssistant.jsx";
import { translations } from "./translations.js";
import { initialBooks, initialOrders, initialReviews } from "./data.js";
import { readStorage, saveStorage } from "./utils/storage.js";

const defaultCart = [];
const loadBookCatalog = () => {
  const saved = readStorage("bookverse-books", []);
  const byId = new Map(initialBooks.map((book) => [book.id, book]));
  saved.forEach((book) => byId.set(book.id, { ...byId.get(book.id), ...book }));
  return [...byId.values()];
};
const defaultWishlist = [1, 5];

export default function App() {
  const [page, setPage] = useState("Home");
  const [selectedBook, setSelectedBook] = useState(null);
  const [books, setBooks] = useState(loadBookCatalog);
  const [cart, setCart] = useState(() =>
    readStorage("bookverse-cart", defaultCart),
  );
  const [wishlist, setWishlist] = useState(() =>
    readStorage("bookverse-wishlist", defaultWishlist),
  );
  const [orders, setOrders] = useState(() =>
    readStorage("bookverse-orders", initialOrders),
  );
  const [reviews, setReviews] = useState(() =>
    readStorage("bookverse-reviews", initialReviews),
  );
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(() => readStorage("bookverse-dark", false));
  const [discount, setDiscount] = useState(0);
  const [language, setLanguage] = useState(() =>
    readStorage("bookverse-language", "en"),
  );
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const [customers, setCustomers] = useState(() =>
    readStorage("bookverse-customers", []),
  );
  const [currentUser, setCurrentUser] = useState(() =>
    readStorage("bookverse-current-user", null),
  );
  const [toast, setToast] = useState("");
  const translationNodes = useRef({
    text: new WeakMap(),
    attributes: new WeakMap(),
  });

  useEffect(() => saveStorage("bookverse-books", books), [books]);
  useEffect(() => saveStorage("bookverse-cart", cart), [cart]);
  useEffect(() => saveStorage("bookverse-wishlist", wishlist), [wishlist]);
  useEffect(() => saveStorage("bookverse-orders", orders), [orders]);
  useEffect(() => saveStorage("bookverse-reviews", reviews), [reviews]);
  useEffect(() => saveStorage("bookverse-dark", dark), [dark]);
  useEffect(() => saveStorage("bookverse-language", language), [language]);
  useEffect(() => saveStorage("bookverse-customers", customers), [customers]);
  useEffect(
    () => saveStorage("bookverse-current-user", currentUser),
    [currentUser],
  );
  useEffect(() => {
    const rootElement = document.querySelector(".app");
    if (!rootElement) return;
    const dictionary = translations[language] || {};
    const maps = translationNodes.current;

    const translateText = (node) => {
      const current = node.nodeValue;
      const saved = maps.text.get(node);
      const original =
        saved && current === saved.translated ? saved.original : current;
      const key = original.trim();
      const translated = dictionary[key]
        ? original.replace(key, dictionary[key])
        : original;
      if (current !== translated) node.nodeValue = translated;
      maps.text.set(node, { original, translated });
    };

    const translateAttributes = (node) => {
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      let saved = maps.attributes.get(node);
      if (!saved) {
        saved = {};
        maps.attributes.set(node, saved);
      }
      ["placeholder", "title", "aria-label", "alt"].forEach((attribute) => {
        const current = node.getAttribute(attribute);
        if (current === null) return;
        const record = saved[attribute];
        const original =
          record && current === record.translated ? record.original : current;
        const translated = dictionary[original] || original;
        if (current !== translated) node.setAttribute(attribute, translated);
        saved[attribute] = { original, translated };
      });
    };

    const walk = (node) => {
      if (node.nodeType === Node.TEXT_NODE) translateText(node);
      else if (node.nodeType === Node.ELEMENT_NODE) {
        translateAttributes(node);
        node.childNodes.forEach(walk);
      }
    };
    walk(rootElement);

    const observer = new MutationObserver((records) => {
      records.forEach((record) => {
        if (record.type === "characterData") translateText(record.target);
        else record.addedNodes.forEach(walk);
        if (record.type === "attributes") translateAttributes(record.target);
      });
    });
    observer.observe(rootElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["placeholder", "title", "aria-label", "alt"],
    });
    return () => observer.disconnect();
  }, [
    language,
    page,
    toast,
    cart.length,
    wishlist.length,
    orders.length,
    books.length,
    query,
  ]);
  const registerCustomer = (details) => {
    const email = details.email.trim().toLowerCase();
    if (customers.some((customer) => customer.email.toLowerCase() === email)) {
      notify("An account with this email already exists. Please sign in.");
      return false;
    }
    const customer = {
      id: `CUS-${Date.now()}`,
      name: details.name.trim(),
      email,
      phone: details.phone.trim(),
      password: details.password,
      city: details.city?.trim() || "",
      joinedAt: new Date().toISOString(),
    };
    setCustomers((previous) => [customer, ...previous]);
    setCurrentUser({
      id: customer.id,
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      city: customer.city,
    });
    notify("Your BookVerse account has been created.");
    return true;
  };
  const loginCustomer = (credentials) => {
    const email = credentials.email.trim().toLowerCase();
    const customer = customers.find(
      (item) =>
        item.email.toLowerCase() === email &&
        item.password === credentials.password,
    );
    if (!customer) {
      notify("Email or password is incorrect.");
      return false;
    }
    setCurrentUser({
      id: customer.id,
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      city: customer.city,
    });
    notify(`Welcome back, ${customer.name}.`);
    return true;
  };
  const logoutCustomer = () => {
    setCurrentUser(null);
    setPage("Home");
    notify("You have been signed out.");
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const visibleBooks = useMemo(
    () =>
      books.filter((b) =>
        `${b.title} ${b.author} ${b.category}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [books, query],
  );

  const notify = useCallback((message) => setToast(message), []);
  const openBook = (book) => {
    setSelectedBook(book);
    setPage("Book details");
  };
  const addToCart = (book) => {
    if (!book || book.stock < 1) {
      notify("This book is currently unavailable.");
      return;
    }
    const current = cart.find((item) => item.bookId === book.id);
    if (current && current.quantity >= book.stock) {
      notify("You have reached the available stock limit.");
      return;
    }
    setCart((items) =>
      current
        ? items.map((item) =>
            item.bookId === book.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          )
        : [
            ...items,
            {
              bookId: book.id,
              title: book.title,
              price: book.price,
              quantity: 1,
            },
          ],
    );
    notify(`${book.title} added to your cart.`);
  };
  const toggleWishlist = (id) => {
    const exists = wishlist.includes(id);
    setWishlist((items) =>
      exists ? items.filter((x) => x !== id) : [...items, id],
    );
    notify(exists ? "Removed from your wishlist." : "Added to your wishlist.");
  };
  const updateQuantity = (id, quantity) => {
    const book = books.find((b) => b.id === id);
    if (quantity < 1) return;
    if (book && quantity > book.stock) {
      notify("Not enough stock available.");
      return;
    }
    setCart((items) =>
      items.map((item) => (item.bookId === id ? { ...item, quantity } : item)),
    );
  };
  const removeItem = (id) => {
    setCart((items) => items.filter((item) => item.bookId !== id));
    notify("Book removed from your cart.");
  };
  const addReview = (review) => {
    setReviews((items) => [
      { ...review, id: Date.now(), name: "Abdul Rahman", date: "Just now" },
      ...items,
    ]);
    notify("Thank you! Your review has been added.");
  };
  const placeOrder = (customer, total) => {
    const order = {
      id: `BV-${Math.floor(10000 + Math.random() * 89999)}`,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      status: "Processing",
      total,
      customer: {
        ...customer,
        id: currentUser?.id || null,
        email: currentUser?.email || customer.email,
      },
      customerId: currentUser?.id || null,
      items: cart.map((item) => ({ ...item })),
    };
    setOrders((items) => [order, ...items]);
    setBooks((items) =>
      items.map((book) => {
        const bought = cart.find((c) => c.bookId === book.id);
        return bought
          ? { ...book, stock: Math.max(0, book.stock - bought.quantity) }
          : book;
      }),
    );
    setCart([]);
    setDiscount(0);
    setSelectedBook(null);
    setPage("Order success");
    notify("Your demo order has been placed!");
  };
  const resetDemo = () => {
    setBooks(initialBooks);
    setCart(defaultCart);
    setWishlist(defaultWishlist);
    setOrders(initialOrders);
    setReviews(initialReviews);
    setDiscount(0);
    setDark(false);
    setQuery("");
    setPage("Home");
    notify("Demo data has been reset.");
  };
  const pageTitles = {
    Home: "Home",
    Shop: "Browse books",
    "Book details": selectedBook?.title || "Book details",
    Cart: "Shopping cart",
    Checkout: "Checkout",
    Orders: "Order history",
    Account: "My account",
    Wishlist: "Wishlist",
    About: "Our story",
    Settings: "Settings",
    "Order success": "Order confirmed",
    Admin: "Admin dashboard",
  };
  const renderPage = () => {
    if (page === "Home")
      return (
        <Home
          books={books}
          onOpen={openBook}
          onAdd={addToCart}
          wishlist={wishlist}
          onFavorite={toggleWishlist}
          setPage={setPage}
        />
      );
    if (page === "Shop")
      return (
        <Shop
          books={visibleBooks}
          query={query}
          onOpen={openBook}
          onAdd={addToCart}
          wishlist={wishlist}
          onFavorite={toggleWishlist}
        />
      );
    if (page === "Book details")
      return (
        <BookDetails
          book={selectedBook}
          books={books}
          reviews={reviews}
          onBack={(book) => {
            if (book) {
              openBook(book);
            } else setPage("Shop");
          }}
          onAdd={addToCart}
          wishlist={wishlist}
          onFavorite={toggleWishlist}
          onReview={addReview}
        />
      );
    if (page === "Cart")
      return (
        <Cart
          cart={cart}
          books={books}
          updateQuantity={updateQuantity}
          removeItem={removeItem}
          setPage={setPage}
          discount={discount}
          setDiscount={setDiscount}
        />
      );
    if (page === "Checkout" && !currentUser)
      return (
        <main className="inner-page">
          <div className="empty-state">
            <h2>Please sign in before checkout</h2>
            <p>Create a customer account or sign in to place an order.</p>
            <button
              className="primary-button"
              onClick={() => setPage("Account")}
            >
              Sign in / Create account
            </button>
          </div>
        </main>
      );
    if (page === "Checkout")
      return (
        <Checkout
          cart={cart}
          books={books}
          discount={discount}
          onPlaceOrder={placeOrder}
          setPage={setPage}
          currentUser={currentUser}
        />
      );
    if (page === "Orders")
      return (
        <Orders
          orders={
            currentUser
              ? orders.filter((order) => order.customerId === currentUser.id)
              : []
          }
          setPage={setPage}
        />
      );
    if (page === "Account")
      return (
        <Account
          setPage={setPage}
          wishlistCount={wishlist.length}
          orders={orders.filter(
            (order) => order.customerId === currentUser?.id,
          )}
          currentUser={currentUser}
          onRegister={registerCustomer}
          onLogin={loginCustomer}
          onLogout={logoutCustomer}
          notify={notify}
        />
      );
    if (page === "Wishlist")
      return (
        <Wishlist
          books={books}
          wishlist={wishlist}
          onOpen={openBook}
          onAdd={addToCart}
          onFavorite={toggleWishlist}
          setPage={setPage}
        />
      );
    if (page === "About") return <About setPage={setPage} />;
    if (page === "Settings")
      return <Settings dark={dark} setDark={setDark} resetDemo={resetDemo} />;
    if (page === "Admin" && !adminAuthenticated)
      return (
        <AdminLogin
          onLogin={() => setAdminAuthenticated(true)}
          setPage={setPage}
        />
      );
    if (page === "Admin" && adminAuthenticated)
      return (
        <Admin
          books={books}
          setBooks={setBooks}
          orders={orders}
          customers={customers}
          setPage={setPage}
          notify={notify}
          onLogout={() => {
            setAdminAuthenticated(false);
            setPage("Home");
          }}
        />
      );
    if (page === "Order success")
      return (
        <main className="inner-page success-page">
          <div className="success-card">
            <span className="success-check">✓</span>
            <span className="eyebrow">THANK YOU FOR YOUR ORDER</span>
            <h1>
              Your next chapter
              <br />
              <em>is on its way.</em>
            </h1>
            <p>
              Your demo order has been successfully created. You can review it
              anytime in your order history.
            </p>
            <div className="success-actions">
              <button
                className="primary-button"
                onClick={() => setPage("Orders")}
              >
                View my orders
              </button>
              <button
                className="outline-button"
                onClick={() => setPage("Shop")}
              >
                Continue browsing
              </button>
            </div>
            <small>Demo checkout · No payment was collected</small>
          </div>
        </main>
      );
    return null;
  };

  const rtl = language !== "en";
  return (
    <div
      className={`app ${dark ? "dark-theme" : ""} ${rtl ? "rtl-layout" : ""}`}
      dir={rtl ? "rtl" : "ltr"}
      lang={language}
    >
      <Header
        page={page}
        setPage={setPage}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        query={query}
        setQuery={setQuery}
        dark={dark}
        setDark={setDark}
        language={language}
        setLanguage={setLanguage}
        currentUser={currentUser}
      />
      {page !== "Checkout" && (
        <div className="page-breadcrumb">
          <span>BookVerse</span>
          <b>/</b>
          <strong>{pageTitles[page]}</strong>
        </div>
      )}
      {renderPage()}
      {page !== "Checkout" && <Footer setPage={setPage} />}
      <AIRecommendationAssistant
        books={books}
        onOpen={openBook}
        onAdd={addToCart}
        wishlist={wishlist}
        onFavorite={toggleWishlist}
      />
      <Toast message={toast} onClose={() => setToast("")} />
    </div>
  );
}
