import express from "express";

const app = express();
app.use(express.json());

// In-memory data
let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho", available: true },
  { id: 2, title: "Atomic Habits", author: "James Clear", available: true },
  { id: 3, title: "1984", author: "George Orwell", available: false },
  { id: 4, title: "Sapiens", author: "Yuval Noah Harari", available: true }
];

let users = [];

// ============================
// ROUTES
// ============================

// Root route
app.get("/", (req, res) => {
  res.send("📚 Welcome to the Library API! Use /books to see all books.");
});

// Get all books
app.get("/books", (req, res) => {
  res.json({ message: "All books", data: books });
});

// Get all users
app.get("/users", (req, res) => {
  res.json({ users });
});

// Subscribe user
app.post("/subscribe", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: "Name is required" });
  users.push({ id: users.length + 1, name });
  res.json({ message: "User subscribed", users });
});

// Borrow a book
app.post("/borrow/:id", (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  if (!book.available) return res.status(400).json({ message: "Book already borrowed" });
  book.available = false;
  res.json({ message: `You borrowed '${book.title}'`, book });
});

// Return a book
app.post("/return/:id", (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  book.available = true;
  res.json({ message: `You returned '${book.title}'`, book });
});

// ============================
// START SERVER
// ============================
const PORT = 4000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
