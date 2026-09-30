const cache = {}; 
const listeners = {};

const CACHE_TIME = 5 * 60 * 1000; // 5 minutes 
const CLEANUP_INTERVAL = 60 * 1000; // Check every minute

const notify = (store) => {
  for(const name in listeners) {
    if(name != store) continue;
    const items = listeners[name];
    for(const index in items) {
        const listener = items[index];
        listener();
    }
  }
}

export function set(id, store, data) {
    cache[`${store}:${id}`] = {
        data: data,
        expires: Date.now() + CACHE_TIME 
    };
    notify(store);
}

export function get(id, store) {
    const item = cache[`${store}:${id}`]
    if(!item) return null;

    return item.data;
}

export function remove(id, store) {
    if(!cache[`${store}:${id}`]) return;

    delete cache[`${store}:${id}`];

    notify(store);
}

export function clear() {
    for (const id in cache) {
        delete cache[id]
    }
}

export function listen(index, store, listener) {
    if(!listeners[store]) {
        listeners[store] = {};
    }

    const storeInfo = listeners[store];
    storeInfo[index] = listener;

    return () => delete storeInfo[index];
}

setInterval(() => {
    const now = Date.now();

    for (const id in cache) {
        if(now >= cache[id].expires) {
            delete cache[id];
        }
    }
}, CLEANUP_INTERVAL);
