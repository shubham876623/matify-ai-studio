! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            r = (new e.Error).stack;
        r && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[r] = "9795f2d8-7ca2-40ee-94ac-fc0ca561aa0f", e._sentryDebugIdIdentifier = "sentry-dbid-9795f2d8-7ca2-40ee-94ac-fc0ca561aa0f")
    } catch (e) {}
}(), (self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7358], {
        19393: () => {},
        59979: (e, r, n) => {
            "use strict";
            var t = n(70930),
                i = n(29695),
                o = n(14037);
            globalThis.__sentryRewritesTunnelPath__ = "/motion-news", globalThis.SENTRY_RELEASE = {
                id: "25b1993b23e1b39c772a977dfbf0fc8e4a0fd84d"
            }, globalThis.__sentryBasePath = void 0, globalThis.__rewriteFramesAssetPrefixPath__ = "";
            (0, t.Ts)({
                dsn: "https://dec3f2544578d3130e8b5202b1858b62@o4509329284071424.ingest.de.sentry.io/4509329286561872",
                environment: "production",
                tracesSampleRate: .005,
                debug: !1,
                replaysSessionSampleRate: 0,
                replaysOnErrorSampleRate: .008,
                normalizeDepth: 10,
                integrations: [(0, i.w)({
                    maskAllText: !0
                }), (0, o.X)({
                    depth: 10
                })],
                ignoreErrors: ["AbortError", "InvalidStateError", "TimeoutError"],
                beforeSend(e, r) {
                    let n = r.originalException;
                    if (null !== n && "object" == typeof n) {
                        if (n.isAxiosError) return null;
                        if (n.isAxiosError) {
                            var t;
                            let e = (null == (t = n.config) ? void 0 : t.url) || "";
                            if (e.includes("/jobs/image2video") || e.includes("/jobs/image2video-mix") || e.includes("/jobs/text2image") || 401 === n.status) return null
                        }
                    }
                    return null !== n && n instanceof Error && ("AbortError" === n.name || "InvalidStateError" === n.name || "TimeoutError" === n.name) ? null : e
                }
            })
        },
        61813: (e, r, n) => {
            Promise.resolve().then(n.t.bind(n, 17297, 23)), Promise.resolve().then(n.t.bind(n, 81959, 23)), Promise.resolve().then(n.t.bind(n, 17989, 23)), Promise.resolve().then(n.t.bind(n, 88785, 23)), Promise.resolve().then(n.t.bind(n, 63886, 23)), Promise.resolve().then(n.t.bind(n, 9766, 23)), Promise.resolve().then(n.t.bind(n, 15278, 23)), Promise.resolve().then(n.t.bind(n, 19390, 23)), Promise.resolve().then(n.t.bind(n, 98924, 23)), Promise.resolve().then(n.t.bind(n, 32753, 23)), Promise.resolve().then(n.t.bind(n, 46752, 23)), Promise.resolve().then(n.t.bind(n, 3865, 23)), Promise.resolve().then(n.t.bind(n, 72103, 23)), Promise.resolve().then(n.bind(n, 60743))
        }
    },
    e => {
        var r = r => e(e.s = r);
        e.O(0, [4850, 8441, 7250], () => (r(59979), r(1666), r(61813))), _N_E = e.O()
    }
]);