    const http = require('node:http');

    http.createServer((request, response) => {
        response.end('Hello Client!');

    }).listen(3000)