import { RabbitConnect } from '@services/RabbitConnect';
import { ConsumeMessage } from 'amqplib';
import { WorkerParams,Message } from '@interfaces/WorkerInterfaces'
import { IoSocket } from '@services/IoSocket'


export class Worker extends RabbitConnect{
    private _maxRetry: number;
    private _active: string;
    protected exchange: string;
    private _currentMessage: Message;
    private _currentConsumeMessage: ConsumeMessage | null;
    private ioSocket:any;
    constructor({ active, exchange, maxRetry }: WorkerParams) {
        super();
        this._maxRetry = maxRetry || 0;
        this._active = active;
        this.exchange = exchange;
        this._currentMessage = {retry:0,id:0}
        this._currentConsumeMessage = null
        this.ioSocket = new IoSocket()
        this.ioSocket.connect()
    }

    public async subscribe() {
        await this.connect();
        if (this.chanel) {
            this.chanel.consume(this._active, this.checkMessage.bind(this));
        }
    }

    private async checkMessage(msg: ConsumeMessage | null):Promise<void> {
        this._currentConsumeMessage = msg;
        if (msg == null) {
            return
        }
        this.ask(msg)
        console.log(msg.content.toString());
        try {
            this.ioSocket._io.emit('event',msg.content.toString())
        }
        catch ($e) {
            console.log("не является json" + $e)
        }
    }

    protected ask(msg: ConsumeMessage) {
        if (this.chanel) {
            this.chanel.ack(msg)
        }
    }



}