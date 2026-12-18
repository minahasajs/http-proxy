# @minahasa.js/http-proxy

HTTP, HTTPS, and WebSocket reverse proxy middleware for Minahasa.js v0.0.10.

[Documentation](https://minahasajs.bintvn.com/guide/plugins/http-proxy) · [npm](https://www.npmjs.com/package/@minahasa.js/http-proxy) · [Changelog](./CHANGELOG.md)

[![npm version](https://img.shields.io/npm/v/@minahasa.js/http-proxy.svg?style=flat-square)](https://www.npmjs.com/package/@minahasa.js/http-proxy)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](./LICENSE)

Public APIs may change between `0.x` releases.

```sh
npm install minahasa @minahasa.js/http-proxy
```

```ts
import { defineApp, VirtualHost } from 'minahasa';
import { proxy } from '@minahasa.js/http-proxy';

const localhost = new VirtualHost({ default: true });

localhost.use('/api', proxy('http://127.0.0.1:4100', { stripPrefix: true, ws: true }));

export default defineApp({ vhosts: { localhost } });
```

With this mount, HTTP requests and WebSocket upgrades to `/api/chat` reach `/chat` on the upstream. Set `ws: true` on each mount that forwards upgrades. Import the `ProxyOptions` type from this package when sharing options across mounts.

The example in `examples/minimal` expects an upstream on port `4100`.
