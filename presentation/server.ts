import express, { Application, Router } from "express"

/**
 * Server configuration interface
 */
interface ServerConfig {
    port: number
}

/**
 * Basic Express server without session or authentication
 */
export class Server {

    private readonly app: Application;
    private readonly config: ServerConfig;
    private serverInstance: any

    /**
   * Creates a new BasicServer instance
   * @param config - Server configuration
   */
    constructor(config: ServerConfig) {
        this.app = express();
        this.config = config;
        this.setUpMiddleware()
    }

    /**
  * Sets up Express middleware (minimal, no session)
  */

    private setUpMiddleware(): void {
        // body parsing 
        this.app.use((request, response, next) => {
            response.setHeader('X-Content-Type-Options', 'nosniff');
            response.setHeader('X-Frame-Options', 'DENY');
            response.setHeader('X-XSS-Protection', '1; mode=block');
            next();
        })

        //reuqest loggin
        this.app.use((request, response, next) => {
            console.log(`${new Date().toISOString()} - ${request.method} ${request.path}`);
            next();
        })

    }

    /**
     * Mounts a router at the specified path
     * @param path - Base path for the router
     * @param router - Router to mount
     */

    public use(path: string, router: Router): void {
        this.app.use(path, router)
    }

    /**
     * Starts the server
     */

    public start(): Promise<void> {
        return new Promise((resolve) => {
            this.serverInstance = this.app.listen(this.config.port, () => {
                console.log(`🚀 Server running on port ${this.config.port}`);
                console.log(`📱 http://localhost:${this.config.port}`);
                resolve();
            })
        })
    }

    /**
     * Stops the server
     */
    public stop(): Promise<void> {
        return new Promise((resolve) => {
            if (this.serverInstance) {
                this.serverInstance.close(() => {
                    console.log('🛑 Server stopped');
                    resolve();
                });
            } else {
                resolve();
            }
        });
    }

    /**
     * Gets the Express application instance
     */
    public getApp(): Application {
        return this.app;
    }
}

/**
 * Default server configuration
 */
export function createServer(): ServerConfig {
    return {
        port: parseInt(process.env.PORT || '3000', 10)
    };

}