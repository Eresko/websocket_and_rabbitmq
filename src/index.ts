import { Worker } from '@services/Worker';
import dotenv from "dotenv";
dotenv.config();

(async ():Promise<void> => {
    try {
        if ((process.env.MAX_RETRY) && (process.env.QUEUE_AUTO_PUSH)){
            const worker = new Worker({
                active: process.env.QUEUE_AUTO_PUSH,
                exchange: 'postprocessing',
                maxRetry: parseInt(process.env.MAX_RETRY),
            });
            worker.subscribe();
        }


    } catch (error) {
        console.error(error);
        process.exit(1);
    }
})();