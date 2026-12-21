# @minahasa.js/http-proxy

HTTP, HTTPS, and WebSocket reverse proxy middleware for Minahasa.js.

[Documentation](https://minahasajs.bintvn.com/guide/plugins/http-proxy) · [npm](https://www.npmjs.com/package/@minahasa.js/http-proxy) · [Changelog](./CHANGELOG.md)

[![npm version](https://img.shields.io/npm/v/@minahasa.js/http-proxy.svg?style=flat-square)](https://www.npmjs.com/package/@minahasa.js/http-proxy)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](./LICENSE)

Public APIs may change between `0.x` releases.

Run this command once the exact versions are available on npm. For candidate archives, install the matching core and plugin tarballs in the same command and keep any transport versions shown here.

```sh
npm install --strict-peer-deps --save-exact minahasa@0.0.14 "@minahasa.js/http-proxy@0.0.2"
```

```ts
import minahasa, { defineApp } from 'minahasa';
import { proxy } from '@minahasa.js/http-proxy';

const app = minahasa();

app.use('/api', proxy('http://127.0.0.1:4100', { stripPrefix: true, ws: true }));

export default defineApp({ app });
```

With this mount, HTTP requests and WebSocket upgrades to `/api/chat` reach `/chat` on the upstream. Set `ws: true` on each mount that forwards upgrades. Import the `ProxyOptions` type from this package when sharing options across mounts.

The proxy expects an upstream on port `4100`.

To mount on a virtual host, add `"@minahasa.js/virtual-host@0.0.1"` to the install command and follow the [virtual-host example](https://minahasajs.bintvn.com/guide/plugins/http-proxy).

## Compatibility with Minahasa 0.0.11

Plugin 0.0.2 also accepts core 0.0.11. Use that core version’s `VirtualHost` import and CLI entry in existing applications. The repository example uses the current candidate versions.

Once plugin 0.0.1 is in the registry, the compatible upgrade command for that core version is below.

```sh
npm install --strict-peer-deps --save-exact minahasa@0.0.11 "@minahasa.js/http-proxy@0.0.1"
```

For released CLI commands with core 0.0.14, install `@minahasa.js/cli` separately. Use a regular dependency when production runs `minahasa start`; otherwise a dev dependency is sufficient. The repository example uses the unreleased global CLI workflow; see the [migration preview](https://github.com/bintvn/minahasa/blob/main/docs/next/global-cli.md). This plugin retains its core peer requirement.
