const EventEmitter = require('events');

class NotificationEmitter extends EventEmitter{
    constructor(){
        super()
    }
}

const eventManager = new NotificationEmitter();

module.exports = eventManager;