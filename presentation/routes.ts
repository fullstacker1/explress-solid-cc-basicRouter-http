/**
 * Basic Routes Template
 * A simple route structure without authentication, sessions, or OAuth
 */

import { timeStamp } from 'console';
import { Router, Request, Response, NextFunction } from 'express'


/**
 * Route configuration interface
 */

export interface RouteConfig {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'OPTIONS' | 'HEAD';
    path: string;
    handler: (req: Request, res: Response, next: NextFunction) => void;
    description?: string;
    middleware?: ((req: Request, res: Response, next: NextFunction) => void)[];
}

/**
 * API Response type
 */
export interface ApiResponse<T = any> {
    success: boolean,
    data?: T,
    error?: string,
    timeSDtamp: string
}

//request response helpers
export function jsonResponse<T>(res: Response, data: T, statusCode: number = 200): void {
    res.status(statusCode).json({
        success: true,
        data,
        timeSDtamp: new Date().toISOString()
    } as ApiResponse<T>)
}


//send an error resposne
export function errorResponse(res: Response, message: string, statusCode: number = 400): void {

    res.status(statusCode).json({
        success: false,
        error: message,
        timeSDtamp: new Date().toISOString()
    } as ApiResponse)
}

/**
 * Gets the request body as a typed object
 */

export function getBody<T>(req: Request): T {
    return req.body as T
}

/**
 * Gets a query parameter with type casting
 */

export function getQueryParam(req: Request, param: string, type: 'string' | 'number' | 'boolean' = 'string'): string | number | boolean | undefined {
    const value = req.query[param]
    if (value === undefined) return undefined

    switch (type) {
        case 'number':
            return Number.parseFloat(value as string);
        case 'boolean':
            return value === ' true' || value === '1';
        default:
            return value as string;
    }
}

/**
 * 404 handler
 */
function handleNotFound(_req: Request, res: Response): void {
    errorResponse(res, 'Route not found', 404);
}


/**
 * Error handler
 */
function handleError(err: Error, _req: Request, res: Response, _next: NextFunction): void {
    console.error('Server error:', err);
    errorResponse(res, 'Internal server error', 500);
}

/**
 * render home page
 */

function renderHomePage(_req: Request, res: Response): void {
    res.send(`
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Basic Routes Template</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .container {
            background: white;
            padding: 2rem;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            text-align: center;
            max-width: 500px;
            width: 90%;
        }
        h1 { color: #333; margin-bottom: 1rem; }
        p { color: #666; margin-bottom: 1.5rem; }
        .btn {
            background: #4285f4;
            color: white;
            padding: 12px 24px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            text-decoration: none;
            display: inline-block;
            margin: 5px;
        }
        .btn:hover { background: #3367d6; }
        .api-section {
            margin-top: 2rem;
            text-align: left;
            background: #f5f5f5;
            padding: 1rem;
            border-radius: 5px;
        }
        .api-section h3 { margin-bottom: 0.5rem; color: #333; }
        .api-section code {
            display: block;
            background: #333;
            color: #fff;
            padding: 0.5rem;
            border-radius: 3px;
            margin: 0.25rem 0;
            font-size: 0.9rem;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🔧 Basic Routes Template</h1>
        <p>Una estructura de rutas simple sin autenticación</p>
        <div>
            <a href="/api/users" class="btn">Users API</a>
            <a href="/api/health" class="btn">Health</a>
        </div>
        <div class="api-section">
            <h3>Endpoints disponibles:</h3>
            <code>GET / - Página principal</code>
            <code>GET /api/users - Lista de usuarios</code>
            <code>GET /api/users/:id - Usuario por ID</code>
            <code>GET /api/health - Estado del servidor</code>
            <code>GET /api/info - Información de la API</code>
        </div>
    </div>
</body>
</html>`);
}

/**
 * Health check handler
 */
function healthCheck(_req: Request, res: Response): void {
    jsonResponse(res, {
        status: 'healthy',
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        timestamp: new Date().toISOString()
    });
}

/**** route definition ******/
/**
 * Creates and configures all application routes
 * @returns Configured Express Router
 */

export function createRouter(): Router {

    const router = Router()

    router.get('/', renderHomePage)
    router.get('/api/health',healthCheck )

    return router
}

/**
 * Gets route information for documentation
 */
export function getRoutesInfo(): RouteConfig[] {
    return [
        {
            method: 'GET',
            path: '/',
            handler: renderHomePage,
            description: 'Home page'
        },
        {
            method: 'GET',
            path: '/api/health',
            handler: healthCheck,
            description: 'Health check endpoint'
        },

    ];
}

export default {
    createRouter,
    getRoutesInfo,
    jsonResponse,
    errorResponse
};