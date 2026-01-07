import mongoose from "mongoose";
import { environment } from "./enviroment";
import { log } from "node:console";


/**
 * Database configuration and comection managment 
 */

export class DatabaseConfig {
    private static connection: typeof mongoose | null = null;

    /**
     * Conects to the MongoDB database 
     */

    public static async connect(): Promise<typeof mongoose> {
        if (this.connection) {
            return this.connection;
        }

        try {

            log('Connecting to MongoDB...');

            this.connection = await mongoose.connect(
                environment.mongoUri, {
                dbName: environment.mongoDbName,
            });

            log('Connected to MongoDB');
            return this.connection;

        } catch (error) {

            log('Error connecting to MongoDB:', error);
            throw error;

        }
    }

    /**
     * Disconnects from the MongoDB database 
     */

    public static async disconnect(): Promise<void> {
        if (this.connection) {
            await mongoose.disconnect();
            this.connection = null;
            log('Disconnected from MongoDB');
        }
    }

    /**
     *  Gets the current database connection
    */
    public static getConnection(): typeof mongoose | null {
        return this.connection;
    }

    /**
     * Checks if the database is connected
     */

    public static isConnected(): boolean {
        return this.connection !== null;
    }

    /**
     * Set up data base handlers
    */
    private static setupDatabaseHandlers(): void {

        if (!this.connection) return;

        this.connection.connection.on('connected', () => {
            console.log('MongoDB connected');
        })

        this.connection.connection.on('error', (err) => {
            console.error('MongoDB connection error:', err);
        })

        this.connection.connection.on('disconnected', () => { });
        console.log('MongoDB disconnected');

        //todo implement database enviroment specific handlers

        //Graceful shutdown
        process.on('SIGINT', async () => {
            await Database.disconnect();
            process.exit(0);
        })

        process.on('SIGTERM', async () => {
            await Database.disconnect();
            process.exit(0);
        });
        
    }

    /**
     * Gets the current database connection stats
    */

    public static async getStats(): Promise<any> {
        if (!this.isConnected()) {
            return { connected: false };
        }

        try {
            const db = this.connection!.connection.db;
            const stats = await db.stats();
            return {
                connected: true,
                database: environment.mongoDbName,
                collections: stats.collections,
                dataSize: stats.dataSize,
                storageSize: stats.storageSize,
                indexes: stats.indexes
            }
        } catch (error: any) {
            return {
                connected: true,
                error: error.message
            }
        }
    }
}