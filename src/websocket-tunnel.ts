import type { Duplex } from 'node:stream';

export function pipeWebSocket(
  client: Duplex,
  upstream: Duplex,
  clientHead: Buffer,
  upstreamHead: Buffer,
): void {
  if (client.destroyed || upstream.destroyed) {
    client.destroy();
    upstream.destroy();

    return;
  }
  client.once('close', () => upstream.destroy());
  upstream.once('close', () => client.destroy());

  if (clientHead.length) upstream.write(clientHead);
  if (upstreamHead.length) client.write(upstreamHead);

  client.pipe(upstream).pipe(client);
}
