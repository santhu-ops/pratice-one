import express from "express";

const app = express();

const PORT = 3000;

const users = [
  {
    id: 1,
    user_name: "santhosh",
    user_age: 21,
    user_role: "FullStack Developer",
  },
  {
    id: 2,
    user_name: "santhosh",
    user_age: 21,
    user_role: "FullStack Developer",
  },
  {
    id: 3,
    user_name: "siva",
    user_age: 21,
    user_role: "FullStack Developer",
  },
  {
    id: 4,
    user_name: "ram",
    user_age: 21,
    user_role: "FullStack Developer",
  },
  {
    id: 5,
    user_name: "rakesh",
    user_age: 21,
    user_role: "FullStack Developer",
  },
];

const products = [
  {
    id: 1,
    product_name: "mobile",
    brand: "iphone",
  },
  {
    id: 2,
    product_name: "laptop",
    brand: "iphone",
  },
  {
    id: 3,
    product_name: "bike",
    brand: "pulsar",
  },
];

app.get("/api/products", (req, res) => {
  res.send(products);
});

// routes prams
app.get("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).send({ msg: "Invalid number" });
  }

  const product = products.find((product) => product.id === id);

  if (product) {
    return res.send(product);
  }

  return res.status(404).send({ msg: "Product not found" });
});

app.get("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).send({ msg: "Invalid ID" });
  }

  const user = users.find((user) => user.id === id);

  if (user) {
    return res.send(user);
  }

  return res.status(404).send({ msg: "User not found" });
});

// QUERY PARAMS

app.get("/api/user", (req, res) => {
  console.log(req.query);

  const {
    query: { filter, value },
  } = req;

  if (filter && value) {
    const filteredUsers = users.filter((user) =>
      user[filter]?.toString().toLowerCase().includes(value.toLowerCase()),
    );

    return res.send(filteredUsers);
  }

  return res.send(users);
});

// ROOT

app.get("/", (req, res) => {
  res.send({ msg: "root" });
});

// use middleware

app.use(express.json());

// Post REQUEST

app.post("/api/users", (req, res) => {
  console.log(req.body);
  const { body } = req; // we need body
  const newUser = { id: users[users.length - 1].id + 1, ...body };
  // here first newuser creat pani old user length eduthu -1 pani plus id ad pandro
  users.push(newUser);
  return res.status(201).send(newUser);
});

app.listen(PORT, () => {
  console.log(`App is running on port ${PORT}`);
});
