const http = require('http');

http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, {'Content-Type': 'text/html'})
        res.end('<h1>Welcome!</h1>');
    } else if (req.url === '/about') {
        res.writeHead(200, {'Content-Type': 'text/html'})
        res.end('<h1>My name is Mikhayevich Artur. I am from group IT-2511</h1>');
    } else if (req.url === '/time') {
        res.writeHead(200, {'Content-Type': 'text/html'})
        const currentTime = new Date().toLocaleString();
        res.end(`<p>Current server time: ${currentTime}</p>`)
    } else {
        res.writeHead(404, {'Content-Type': 'text/html'})
        res.end('<h1>404 - Pages not Found!</h1>');
    }
    console.log(req.url);
})
    .listen(3000)