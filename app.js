const http = require('http');

const server = http.createServer((req, res) => {
    res.end('Hello! This is Kiran Panjwani. GitHub action pr test');
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});
