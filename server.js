const express = require('express');
const bodyParser = require('body-parser');
const authorsRouter = require('./routes/authorRoutes');
const booksRouter = require('./routes/bookRoutes');
const ordersRouter = require('./routes/orderRoutes');

const app = express();

app.use(bodyParser.json());

app.use('/api/authors', authorsRouter);
app.use('/api/books', booksRouter);
app.use('/api/orders', ordersRouter);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Internal Server Error');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});