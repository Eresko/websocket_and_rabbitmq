import { Server  } from 'socket.io';
import { createServer } from 'http';
import fs from 'fs';
export class IoSocket {

    public _io:any;
   

    public async connect() {
        let Cert = process.env.CERT_FILE
        if (!Cert) {
            throw new Error("CERT_FILE environment variable is not set");
        }
        let key = process.env.KEY_FILE
        if (!key) {
            throw new Error("KEY_FILE environment variable is not set");
        }
        const httpsServer = createServer();
        this.createIo(httpsServer)

        this._io.on('connection', async function(socket:any){
            console.log(socket.id)
            let clientId = socket.id;
            let id = socket.handshake.query['id']
            socket.on('disconnecting', () => {
                console.log(socket.rooms)
                console.log('user disconnected');
            });
        })
        this.createHttp()

    }
    protected createIo(httpsServer:any):void {
        let origin  = process.env.ORIGIN
        if (!origin) {
            throw new Error("ORIGIN environment variable is not set");
        }
        this._io = new Server(httpsServer, {
            cors: {
                origin: origin,
                methods: ["GET", "POST"]
            }
        });
    }
    protected createHttp():void {
        const port = process.env.PORT || 8189;
        if (!port) {
            throw new Error("PORT environment variable is not set");
        }
        httpsServer.listen(port,
            function() {
                console.log('Listen at ' + port);
            }
        );
    }
}