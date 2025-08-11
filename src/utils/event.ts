import EventEmitter from 'events';

class EventBus extends EventEmitter {}

const eventBus = new EventBus();

export function emitEvent(event: string, data: any) {
  eventBus.emit(event, data);
}

export function onEvent(event: string, listener: (data: any) => void) {
  eventBus.on(event, listener);
}
