const express = require('express')
const app = express()
const port = 3000

app.use(express.json());

const transactions = [];

const createTransaction = (value, description) => {
  transactions.push({ value, description })
}

app.post('/', (req, res) => {
  if (!req.body.value || !req.body.description) {
    return res.status(400).send('Must provide value and description');
  }
  createTransaction(req.body.value, req.body.description);
  res.status(201);
})

app.get('/', (req, res) => {
  res.json(transactions);
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
