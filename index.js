const express = require('express');
const morgan = require('morgan');
const { initialDatabase } = require('./database');

initialDatabase(require('./models/TodosModel'));

const app = express();

app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/', require('./router'));

app.listen(process.env.PORT, (e) => {
    if (e) console.error(e);

    console.log('server run on ' + process.env.PORT);
})