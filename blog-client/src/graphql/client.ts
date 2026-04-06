import { Client, cacheExchange, fetchExchange, subscriptionExchange } from 'urql';
import { createClient as createWSClient } from 'graphql-ws';

const wsClient = createWSClient({
  url: `ws://localhost:5214/graphql?access_token=${localStorage.getItem('authToken')}`,
});

export const client = new Client({
  url: 'http://localhost:5214/graphql',
  exchanges: [
    cacheExchange,
    fetchExchange,
    subscriptionExchange({
    forwardSubscription: (operation) => {
        return {
        subscribe: (sink) => {
            const dispose = wsClient.subscribe(operation as any, sink);
            return {
            unsubscribe: dispose,
            };
        },
        };
    },
    }),
  ],
  fetchOptions: () => {
    const token = localStorage.getItem('authToken');
    return {
      headers: {
        authorization: token ? `Bearer ${token}` : '',
      },
    };
  },
});