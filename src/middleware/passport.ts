import { Strategy as JwtStrategy, ExtractJwt, StrategyOptions } from "passport-jwt";
import { PassportStatic } from "passport";
import { JWT_KEY } from "../config";
import User from "../model/User";

// ✅ MAKE SURE JWT_KEY IS LOADED
if (!JWT_KEY) {
  console.error("❌ ERROR: JWT_KEY is not defined in environment variables!");
  console.error("Please check your .env file and make sure JWT_KEY is set.");
  process.exit(1); // Exit if no JWT key
}

const options: StrategyOptions = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: JWT_KEY, // ✅ Use JWT_KEY from config
};

export default (passport: PassportStatic) => {
  passport.use(
    new JwtStrategy(options, async (jwt_payload, done) => {
      try {
        const user = await User.findById(jwt_payload.userId);
        
        if (user) {
          return done(null, user);
        }
        
        return done(null, false);
      } catch (error) {
        console.error("JWT Strategy Error:", error);
        return done(error, false);
      }
    })
  );
};