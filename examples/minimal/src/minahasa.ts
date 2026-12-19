import { proxy } from '@minahasa.js/http-proxy';
import { defineApp } from 'minahasa';
import { VirtualHost } from '@minahasa.js/virtual-host';

const localhost = new VirtualHost({
  default: true,
});

localhost.get('/', (_request, response) => {
  response.status(200).json({
    success: true,
    message: `Welcome to ${process.env['APP_NAME']}`,
  });
});

localhost.use('/api', proxy('http://127.0.0.1:4100', { stripPrefix: true, ws: true }));

export default defineApp({
  vhosts: { localhost },
});
