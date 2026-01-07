

export interface AuthenticationConfig {
    defaultSuccessRedirect: string;

    /** Default redirect URL for authentication failure */
    defaultFailureRedirect: string;

    /** Session configuration */
    session: {
        /** Session secret key */
        secret: string;
        /** Session cookie settings */
        cookie: {
            /** Maximum age in milliseconds */
            maxAge: number;
            /** Whether cookie should be secure */
            secure: boolean;
            /** Whether cookie should be http only */
            httpOnly: boolean;
        };
    }
}

export class authenticationServices {

}