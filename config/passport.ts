import passport, { initialize } from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { environment } from './enviroment';
import User  from '../model/user';
/*
 * Passport configuration
 * This passport setup all Passport strategies
 */

export class PassportConfig {
  
  /**
   * Initializes Passport with all strategies
   */
  public static initialize(): typeof passport {
    // Configure serialization
    this.configureSerialization();
    
    // Configure Google Strategy
    this.configureGoogleStrategy();
    
    return passport;
  }
  
  /**
   * Configures user serialization for sessions
   */
  private static configureSerialization(): void {
    // Serialize user for session storage
    passport.serializeUser((user: any, done) => {
      done(null, user.id);
    });
    
    // Deserialize user from session
    passport.deserializeUser(async (id: string, done) => {
      try {
       const user = await User.findById(id).exec()
        done(null, user)
      } catch (error: any) {
        done(error as Error, undefined);
      }
    });
  }
  
  /**
   * Configures Google OAuth strategy
   */
  private static configureGoogleStrategy(): void {
    passport.use(new GoogleStrategy({
      clientID: environment.googleClientId,
      clientSecret: environment.googleClientSecret,
      callbackURL: environment.googleCallbackUrl,
      scope: ['profile', 'email']
    },async  (accessToken, refreshToken, profile, done) => {
      try {
       const googleId = profile.id
                
                let user = await User.findOne({ googleId }).exec()

                if (!user) {
                    user = await User.create({
                        googleId,
                        name: profile.displayName,
                        email: profile.emails?.[0]?.value,
                        picture: profile.photos?.[0]?.value
                    })
                }
                done(null, user)
        // done(null, {
        //   provider: 'google',
        //   accessToken,
        //   refreshToken,
        //   profile
        // });
      } catch (error: any) {
        done(error as Error, undefined);
      }
    }));
  }
  
  /**
   * Gets Passport instance
   */
  public static getPassport(): typeof passport {
    return passport;
  }
}