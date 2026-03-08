const express = require('express');
const bodyParser = require('body-parser');
const cacheNoStore = require('./middlewares/cacheNoStore');
const authorsRouter = require('./routes/authors');
const booksRouter = require('./routes/books');
const ordersRouter = require('./routes/orders');

const app = express();

app.use(bodyParser.json());

// Apply the cacheNoStore middleware globally
app.use(cacheNoStore);

app.use('/api/authors', authorsRouter);
app.use('/api/books', booksRouter);
app.use('/api/orders', ordersRouter);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Internal Server Error');
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
