// controllers/productController.js

let products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Phone", price: 800 },
];

// Get all products
exports.getProducts = (req, res) => {
  res.json(products);
};

// Get product by ID
exports.getProductById = (req, res) => {
  const product = products.find((p) => p.id === parseInt(req.params.id));
  if (!product)
    return res.status(404).json({ message: "Product not found" });
  res.json(product);
};

// Create new product
exports.createProduct = (req, res) => {
  const { name, price } = req.body;
  if (!name || !price)
    return res.status(400).json({ message: "Name and price are required" });

  const newProduct = {
    id: products.length + 1,
    name,
    price,
  };

  products.push(newProduct);
  res.status(201).json({ message: "Product created", data: newProduct });
};

// Update product
exports.updateProduct = (req, res) => {
  const product = products.find((p) => p.id === parseInt(req.params.id));
  if (!product)
    return res.status(404).json({ message: "Product not found" });

  const { name, price } = req.body;
  if (name) product.name = name;
  if (price) product.price = price;

  res.json({ message: "Product updated", data: product });
};

// Delete product
exports.deleteProduct = (req, res) => {
  const index = products.findIndex((p) => p.id === parseInt(req.params.id));
  if (index === -1)
    return res.status(404).json({ message: "Product not found" });

  const deleted = products.splice(index, 1);
  res.json({ message: "Product deleted", data: deleted });
};
