export interface WorkerParams {
    maxRetry?: number; // Максимальное количество повторов обработки
    active: string; // Имя активной очереди
    exchange: string; // Имя обменника из которого пришло сообщение
}
export interface Message{
    retry: number;
    id: number;
}