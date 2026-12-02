CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price INT NOT NULL,
  stock INT NOT NULL DEFAULT 0
);

INSERT INTO products (name, price, stock) VALUES
  ('Keyboard', 150000, 10),
  ('Mouse', 75000, 25),
  ('Monitor', 1200000, 5);