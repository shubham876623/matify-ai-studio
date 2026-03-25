// ! function() {
//     try {
//         var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
//             t = (new e.Error).stack;
//         t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "f3284d3d-94b1-4a5f-9096-3487b3e9f3b9", e._sentryDebugIdIdentifier = "sentry-dbid-f3284d3d-94b1-4a5f-9096-3487b3e9f3b9")
//     } catch (e) {}
// }(), (() => {
//     "use strict";
//     var e = {},
//         t = {};

//     function r(a) {
//         var n = t[a];
//         if (void 0 !== n) return n.exports;
//         var c = t[a] = {
//                 exports: {}
//             },
//             s = !0;
//         try {
//             e[a].call(c.exports, c, c.exports, r), s = !1
//         } finally {
//             s && delete t[a]
//         }
//         return c.exports
//     }
//     r.m = e, (() => {
//         var e = [];
//         r.O = (t, a, n, c) => {
//             if (a) {
//                 c = c || 0;
//                 for (var s = e.length; s > 0 && e[s - 1][2] > c; s--) e[s] = e[s - 1];
//                 e[s] = [a, n, c];
//                 return
//             }
//             for (var o = 1 / 0, s = 0; s < e.length; s++) {
//                 for (var [a, n, c] = e[s], i = !0, d = 0; d < a.length; d++)(!1 & c || o >= c) && Object.keys(r.O).every(e => r.O[e](a[d])) ? a.splice(d--, 1) : (i = !1, c < o && (o = c));
//                 if (i) {
//                     e.splice(s--, 1);
//                     var f = n();
//                     void 0 !== f && (t = f)
//                 }
//             }
//             return t
//         }
//     })(), r.n = e => {
//         var t = e && e.__esModule ? () => e.default : () => e;
//         return r.d(t, {
//             a: t
//         }), t
//     }, (() => {
//         var e, t = Object.getPrototypeOf ? e => Object.getPrototypeOf(e) : e => e.__proto__;
//         r.t = function(a, n) {
//             if (1 & n && (a = this(a)), 8 & n || "object" == typeof a && a && (4 & n && a.__esModule || 16 & n && "function" == typeof a.then)) return a;
//             var c = Object.create(null);
//             r.r(c);
//             var s = {};
//             e = e || [null, t({}), t([]), t(t)];
//             for (var o = 2 & n && a;
//                 "object" == typeof o && !~e.indexOf(o); o = t(o)) Object.getOwnPropertyNames(o).forEach(e => s[e] = () => a[e]);
//             return s.default = () => a, r.d(c, s), c
//         }
//     })(), r.d = (e, t) => {
//         for (var a in t) r.o(t, a) && !r.o(e, a) && Object.defineProperty(e, a, {
//             enumerable: !0,
//             get: t[a]
//         })
//     }, r.f = {}, r.e = e => Promise.all(Object.keys(r.f).reduce((t, a) => (r.f[a](e, t), t), [])), r.u = e => 4123 === e ? "static/chunks/29c8c609.d9c529bfe5de5d09.js" : 1763 === e ? "static/chunks/749c9a0c.7a11196e285d5a3b.js" : 6851 === e ? "static/chunks/79ff2c8e.eec0dac29be3adaf.js" : 7936 === e ? "static/chunks/7936.b52defa7abc1f408.js" : 6078 === e ? "static/chunks/6078.51d1761c36590dc5.js" : 6226 === e ? "static/chunks/6226.6ed971dc8eacf323.js" : 9531 === e ? "static/chunks/9531.68b8698967ae88b8.js" : 4125 === e ? "static/chunks/4125.97a3f942d2ed59ed.js" : 9940 === e ? "static/chunks/9940.f23d4771cd24509b.js" : 1963 === e ? "static/chunks/1963.19d9b647a5dd3147.js" : 3918 === e ? "static/chunks/3918.825e65d61196bbec.js" : 1164 === e ? "static/chunks/1164.659f62e32507aa60.js" : 5811 === e ? "static/chunks/5811.fc9a508b2b122b9b.js" : 4937 === e ? "static/chunks/4937.d6b62a0ab128e2e1.js" : 4978 === e ? "static/chunks/4978.790f32d39c0db0bf.js" : 6270 === e ? "static/chunks/6270.5a024a938b403dee.js" : 6749 === e ? "static/chunks/6749.977e4f1dd771ab7f.js" : 9909 === e ? "static/chunks/9909.46ff6bc0dfe318a3.js" : "static/chunks/" + e + "-" + ({
//         595: "87c660e397926ea8",
//         1029: "1dd5b6508907005e",
//         1356: "03bd138cce8acd53",
//         1461: "a8246dc8abf9dc3e",
//         1479: "4352bc0e6a8bdc90",
//         2921: "45b3c746c5db1910",
//         4458: "5cff6af10983fb03",
//         4744: "7d5c65b0d1ccf62a",
//         4823: "8a4229183a09a814",
//         5125: "564e3a8d29207058",
//         5217: "0f65a94210831c95",
//         5334: "b1386d0548e3de8e",
//         5411: "14b75732cbaf17a2",
//         5458: "58489ff5c6c6f499",
//         5464: "cbde92a106830764",
//         6595: "48fdfe161c8b7c9f",
//         7507: "22cea97952493242",
//         8747: "5a4f4a1707411cde",
//         8853: "0fbd2efd38677fbc"
//     })[e] + ".js", r.miniCssF = e => "static/css/dfe8d4d8aa1c1b95.css", r.g = function() {
//         if ("object" == typeof globalThis) return globalThis;
//         try {
//             return this || Function("return this")()
//         } catch (e) {
//             if ("object" == typeof window) return window
//         }
//     }(), r.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), (() => {
//         var e = {},
//             t = "_N_E:";
//         r.l = (a, n, c, s) => {
//             if (e[a]) return void e[a].push(n);
//             if (void 0 !== c)
//                 for (var o, i, d = document.getElementsByTagName("script"), f = 0; f < d.length; f++) {
//                     var u = d[f];
//                     if (u.getAttribute("src") == a || u.getAttribute("data-webpack") == t + c) {
//                         o = u;
//                         break
//                     }
//                 }
//             o || (i = !0, (o = document.createElement("script")).charset = "utf-8", o.timeout = 120, r.nc && o.setAttribute("nonce", r.nc), o.setAttribute("data-webpack", t + c), o.src = r.tu(a)), e[a] = [n];
//             var l = (t, r) => {
//                     o.onerror = o.onload = null, clearTimeout(b);
//                     var n = e[a];
//                     if (delete e[a], o.parentNode && o.parentNode.removeChild(o), n && n.forEach(e => e(r)), t) return t(r)
//                 },
//                 b = setTimeout(l.bind(null, void 0, {
//                     type: "timeout",
//                     target: o
//                 }), 12e4);
//             o.onerror = l.bind(null, o.onerror), o.onload = l.bind(null, o.onload), i && document.head.appendChild(o)
//         }
//     })(), r.r = e => {
//         "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
//             value: "Module"
//         }), Object.defineProperty(e, "__esModule", {
//             value: !0
//         })
//     }, (() => {
//         var e;
//         r.tt = () => (void 0 === e && (e = {
//             createScriptURL: e => e
//         }, "undefined" != typeof trustedTypes && trustedTypes.createPolicy && (e = trustedTypes.createPolicy("nextjs#bundler", e))), e)
//     })(), r.tu = e => r.tt().createScriptURL(e), r.p = "/_next/", (() => {
//         var e = (e, t, r, a) => {
//                 var n = document.createElement("link");
//                 return n.rel = "stylesheet", n.type = "text/css", n.onerror = n.onload = c => {
//                     if (n.onerror = n.onload = null, "load" === c.type) r();
//                     else {
//                         var s = c && ("load" === c.type ? "missing" : c.type),
//                             o = c && c.target && c.target.href || t,
//                             i = Error("Loading CSS chunk " + e + " failed.\n(" + o + ")");
//                         i.code = "CSS_CHUNK_LOAD_FAILED", i.type = s, i.request = o, n.parentNode.removeChild(n), a(i)
//                     }
//                 }, n.href = t, ! function(e) {
//                     if ("function" == typeof _N_E_STYLE_LOAD) {
//                         let {
//                             href: t,
//                             onload: r,
//                             onerror: a
//                         } = e;
//                         _N_E_STYLE_LOAD(0 === t.indexOf(window.location.origin) ? new URL(t).pathname : t).then(() => null == r ? void 0 : r.call(e, {
//                             type: "load"
//                         }), () => null == a ? void 0 : a.call(e, {}))
//                     } else document.head.appendChild(e)
//                 }(n), n
//             },
//             t = (e, t) => {
//                 for (var r = document.getElementsByTagName("link"), a = 0; a < r.length; a++) {
//                     var n = r[a],
//                         c = n.getAttribute("data-href") || n.getAttribute("href");
//                     if ("stylesheet" === n.rel && (c === e || c === t)) return n
//                 }
//                 for (var s = document.getElementsByTagName("style"), a = 0; a < s.length; a++) {
//                     var n = s[a],
//                         c = n.getAttribute("data-href");
//                     if (c === e || c === t) return n
//                 }
//             },
//             a = a => new Promise((n, c) => {
//                 var s = r.miniCssF(a),
//                     o = r.p + s;
//                 if (t(s, o)) return n();
//                 e(a, o, n, c)
//             }),
//             n = {
//                 8068: 0
//             };
//         r.f.miniCss = (e, t) => {
//             n[e] ? t.push(n[e]) : 0 !== n[e] && ({
//                 7213: 1
//             })[e] && t.push(n[e] = a(e).then(() => {
//                 n[e] = 0
//             }, t => {
//                 throw delete n[e], t
//             }))
//         }
//     })(), (() => {
//         var e = {
//             8068: 0,
//             3698: 0,
//             6338: 0,
//             7213: 0,
//             4124: 0,
//             6096: 0,
//             3065: 0,
//             5455: 0,
//             415: 0,
//             6301: 0
//         };
//         r.f.j = (t, a) => {
//             var n = r.o(e, t) ? e[t] : void 0;
//             if (0 !== n)
//                 if (n) a.push(n[2]);
//                 else if (/^(41(24|5)|6(096|301|338)|3065|3698|5455|7213|8068)$/.test(t)) e[t] = 0;
//             else {
//                 var c = new Promise((r, a) => n = e[t] = [r, a]);
//                 a.push(n[2] = c);
//                 var s = r.p + r.u(t),
//                     o = Error();
//                 r.l(s, a => {
//                     if (r.o(e, t) && (0 !== (n = e[t]) && (e[t] = void 0), n)) {
//                         var c = a && ("load" === a.type ? "missing" : a.type),
//                             s = a && a.target && a.target.src;
//                         o.message = "Loading chunk " + t + " failed.\n(" + c + ": " + s + ")", o.name = "ChunkLoadError", o.type = c, o.request = s, n[1](o)
//                     }
//                 }, "chunk-" + t, t)
//             }
//         }, r.O.j = t => 0 === e[t];
//         var t = (t, a) => {
//                 var n, c, [s, o, i] = a,
//                     d = 0;
//                 if (s.some(t => 0 !== e[t])) {
//                     for (n in o) r.o(o, n) && (r.m[n] = o[n]);
//                     if (i) var f = i(r)
//                 }
//                 for (t && t(a); d < s.length; d++) c = s[d], r.o(e, c) && e[c] && e[c][0](), e[c] = 0;
//                 return r.O(f)
//             },
//             a = self.webpackChunk_N_E = self.webpackChunk_N_E || [];
//         a.forEach(t.bind(null, 0)), a.push = t.bind(null, a.push.bind(a))
//     })(), r.nc = void 0
// })();


  // Global error handler
        window.addEventListener('error', function(event) {
            console.error('Script error:', event);
            document.getElementById('app').innerHTML = `
              
            `;
            return true; // Prevent default error handling
        });

        // Main application code
        document.addEventListener('DOMContentLoaded', function() {
            try {
                // Your application logic here
                console.log('Application loaded successfully');
                
                // Example of your code that might throw errors
                const element = document.getElementById('non-existent');
                // element.innerHTML = 'This will throw an error if element is null';
                
            } catch (error) {
                console.error('Application error:', error);
                document.getElementById('app').innerHTML = `
                    <div class="error-message">
                        <h2>Application Error</h2>
                        <p>${error.message}</p>
                        <button onclick="window.location.reload()">Reload Page</button>
                    </div>
                `;
            }
        });