import { connect, Connection, Channel, ConsumeMessage } from 'amqplib';
export class RabbitConnect {
    private _uri: string;
    private _connection:any;
    private _chanel: Channel | null;
    constructor() {
        // Строка подключения к rabbit будет браться из окружения
        this._uri = process.env.RABBIT_URI || 'amqp://localhost';
        this._chanel = null;
        this._connection = null;
    }
    protected async connect() {

        this._connection = await connect(this._uri);
        this._chanel = await this._connection.createChannel();

    }
    protected async disconnect() {
        if (this._chanel) {
            await this._chanel.close();
            return this._connection.close();
        }

    }
    protected get chanel() {
        return this._chanel;
    }
}