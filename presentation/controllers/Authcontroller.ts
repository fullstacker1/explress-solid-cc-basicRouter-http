

export class AuthController {

    private readonly controller: AuthService;
    private readonly viewRenderer: AuthViewRenderer;

    /**
    * Creates a new AuthController instance
    * @param authService - Authentication service
    * @param viewRenderer - View renderer for HTML responses
    */

    constructor(authService: AuthenticationService, viewRenderer: AuthViewRenderer) {

        this.authService = authService;
        this.viewRenderer = viewRenderer;

    }

    /**
     * Renders the view of the auth page
     */

     public renderHomePage = (request: Request, response: Response): void => {
    try {
      const html = this.viewRenderer.renderHomePage();
      response.status(200).send(html);
    } catch (error: any) {
      response.status(500).send(this.viewRenderer.renderAuthFailurePage(
        'Error interno del servidor'
      ));
    }
  };

}