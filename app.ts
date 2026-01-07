import { Server, createServer } from './presentation/server'
import { createRouter, getRoutesInfo } from './presentation/routes';

export class App {

    private server: Server;

    /**
 * Creates a new BasicApplication instance
 */
    constructor() {
        // Create server with default configuration
        this.server = new Server(createServer());

        //Mount routes
        this.server.use('/', createRouter());

        // Healt check checkpoint 
        this.server.getApp().get('/health', (request, response) => {
            response.status(200).json({
                status: 'healthy',
                timestamp: new Date().toISOString(),
                routes: getRoutesInfo().map(r => ({
                    method: r.method,
                    path: r.path,
                    description: r.description
                }))
            })
        })

        //404 headler
        this.server.getApp().use((request, response) => {
            response.status(404).json({
                status: 'error rpute not found ',
                timestamp: new Date().toISOString(),
                availableRoutes: getRoutesInfo().map(r => `${r.method} ${r.path}`)
            })
        })

        //Error handler 
        this.server.getApp().use((error: any, request: any, response: any, next: any) => {
            console.error('server error', error);
            response.status(500).json({
                error: 'Internal server error',
                message: error.message
            });
        })

    }

    //starts the application
    public async start(): Promise<void> {
        console.log('🚀 Starting Basic Application...');
        console.log('📋 Available routes:');
        getRoutesInfo().forEach(route => {
            console.log(`   ${route.method} ${route.path} - ${route.description || 'No description'}`);
        });
        await this.server.start();
        console.log('🎉 Application started successfully');
    }

    /**
   * Stops the application
   */
    public async stop(): Promise<void> {
        await this.server.stop();
    }

}

const app = new App();

app.start().catch((error) => {
    console.log('Failed to start the app', error);
    process.exit(1)
})


// Graceful shutdown
process.on('SIGTERM', async () => {
    console.log('Received SIGTERM, shutting down...');
    await app.stop();
    process.exit(0);
});

process.on('SIGINT', async () => {
    console.log('Received SIGINT, shutting down...');
    await app.stop();
    process.exit(0);
});

export default app;
