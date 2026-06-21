const express = require('express');
const path = require('path');
const session = require('express-session');

const app = express();

const pagesRoutes = require('./routes/pagesRoutes');
const authRoutes = require('./routes/authRoutes');
const tripRoutesRoutes = require('./routes/tripRoutesRoutes');
const equipmentRoutes = require('./routes/equipmentRoutes');
const communityRoutes = require('./routes/communityRoutes');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
    secret: 'thisismysecretkeyforthetravelproject',
    saveUninitialized: false,
    resave: false
}));

app.use('/trip-routes', tripRoutesRoutes);
app.use('/equipment', equipmentRoutes);
app.use('/community', communityRoutes);
app.use(authRoutes);
app.use(pagesRoutes);

app.use((req, res, next) => {
    res.status(404).render('pages/error', { message: 'Page Not Found' });
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
