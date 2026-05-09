const http = require('http');

const server = http.createServer((req, res) => {
       res.writeHead(200, {'Content-Type': 'text/plain'});
       res.end('hello from  NODEJS docker ');
});

server.listen(3000, '0.0.0.0', () => {
     console.log('NODEJS server running on port 3000');
});
