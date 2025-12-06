const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const { getDb } = require('../utils/db');

passport.serializeUser((user, done) => done(null, user._id));
passport.deserializeUser(async (id, done) => {
    const user = await getDb().collection('users').findOne({ _id: id });
    done(null, user);
});

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: process.env.GOOGLE_CALLBACK_URL
        },
        async (_, __, profile, done) => {
            const users = getDb().collection('users');
            let user = await users.findOne({ _id: profile.id });

            if (!user) {
                user = {
                    _id: profile.id,
                    name: profile.displayName,
                    email: profile.emails[0].value,
                    createdAt: new Date()
                };
                await users.insertOne(user);
            }
            done(null, user);
        }
    )
);
