module.exports = [
"[project]/src/lib/app-log.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "logEvent",
    ()=>logEvent
]);
// Per-instance throttle so high-frequency events (e.g. real-time polling) don't flood the log
const lastLogged = new Map();
async function logEvent(payload, level, source, message, details, { throttleKey, throttleMs = 15 * 60 * 1000 } = {}) {
    if (throttleKey) {
        const last = lastLogged.get(throttleKey) ?? 0;
        if (Date.now() - last < throttleMs) return;
        lastLogged.set(throttleKey, Date.now());
    }
    try {
        await payload.create({
            collection: 'app-logs',
            overrideAccess: true,
            depth: 0,
            select: {
                level: true
            },
            data: {
                level,
                source,
                message: message.slice(0, 500),
                details
            }
        });
    } catch  {
    // Logging must never break the caller
    }
}
}),
];

//# sourceMappingURL=src_lib_app-log_ts_13j47cnsyd61a._.js.map