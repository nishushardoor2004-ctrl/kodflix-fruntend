const express = require('express');
const app = express();
const authRouter = require('./routes/auth');

app.use(express.json());
app.use('/api', authRouter);

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
