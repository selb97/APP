const express = require('express');
const path = require('path');
const helmet = require('helmet');

const usersRouter = require('./features/users/routes');


// --- CONSTANTS
const PORT = 3000;
const IP_ADDR = '0.0.0.0';


// --- Setup 
const app = express();

app.set('trust proxy', 1);                 
app.use(helmet({                           
    contentSecurityPolicy: {               // Fjern når secure: true
        directives: { upgradeInsecureRequests: null },
    },
}));

// --- EJS templates live in /views
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'))


// --- Static files (css, js, images) live in /public
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(require('./sessions.js'));


require('./test.js');



// --- Routes

app.use(usersRouter);




app.get('/', (req, res) => {
  res.render('index');
});

app.get('/session-test', (req, res) => {
  req.session.views = (req.session.views || 0 ) +1;
  res.send(`You have visited this page ${req.session.views} times`);
})


app.listen(PORT, IP_ADDR, () => {
  console.log('Server is running on port 3000')
});



