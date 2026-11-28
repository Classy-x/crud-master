const passport = require('passport');
const jwt = require('jsonwebtoken');

module.exports = (app) => {

  // Existing routes stay here
  // app.post('/login', ...)
  // app.post('/register', ...)

  // Google login
  app.get(
    '/auth/google',
    passport.authenticate('google', {
      scope: ['profile', 'email'],
    })
  );

  // Google callback
  app.get(
    '/auth/google/callback',
    passport.authenticate('google', {
      session: false,
      failureRedirect: 'http://localhost:3000/login',
    }),
    async (req, res) => {
      try {
        const profile = req.user;

        const user = {
          id: profile.id,
          name: profile.displayName,
          email: profile.emails[0].value,
        };

        // Generate SAME JWT as your existing auth
        const token = jwt.sign(user, process.env.JWT_SECRET, {
          expiresIn: '1d',
        });

        // Redirect to Next.js frontend
        res.redirect(
          `http://localhost:3000/success?token=${token}&name=${encodeURIComponent(
            user.name
          )}`
        );

      } catch (error) {
        res.status(500).json({
          message: 'Google authentication failed',
        });
      }
    }
  );
};