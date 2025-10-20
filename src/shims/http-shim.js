// HTTP/HTTPS shim for browser environment
// This provides a minimal implementation of Node.js http/https modules for the browser

const httpShim = {
  request: () => {
    throw new Error('HTTP requests should be made using fetch() or axios in the browser');
  },
  get: () => {
    throw new Error('HTTP requests should be made using fetch() or axios in the browser');
  },
  createServer: () => {
    throw new Error('HTTP server cannot be created in the browser');
  },
  Server: () => {
    throw new Error('HTTP server cannot be created in the browser');
  },
  Agent: () => {
    throw new Error('HTTP agent cannot be created in the browser');
  },
  globalAgent: null,
  STATUS_CODES: {},
  METHODS: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS'],
  IncomingMessage: class IncomingMessage {},
  ServerResponse: class ServerResponse {},
  OutgoingMessage: class OutgoingMessage {},
  ClientRequest: class ClientRequest {},
  IncomingHttpHeaders: {},
  OutgoingHttpHeaders: {},
  ServerOptions: {},
  RequestOptions: {},
  AgentOptions: {},
  ClientRequestArgs: {},
  Server: class Server {},
  Agent: class Agent {},
  ClientRequest: class ClientRequest {},
  IncomingMessage: class IncomingMessage {},
  ServerResponse: class ServerResponse {},
  OutgoingMessage: class OutgoingMessage {}
};

// Export both http and https as the same shim
module.exports = httpShim;
module.exports.http = httpShim;
module.exports.https = httpShim;
