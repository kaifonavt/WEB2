const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const ROUTES = {
    '/': 'index.html',
    '/about': 'about.html',
    '/contact': 'contact.html',
};

const server =
    http.createServer((req, res)=> {
    const method = req.method || 'GET';
    const rawUrl = req.url || '/';
    const pathname = rawUrl.split('?')[0];

    console.log(`${method} ${rawUrl}`);

    if (method !== 'GET' && method !== 'HEAD') {
        const notFoundPath = path.join(__dirname, 'views', '404.html');
        sendFile(res, notFoundPath, 'text/html; charset=utf-8', 404);
        return;
    }

    if (pathname === '/public/style.css' || pathname === '/style.css') {
        const cssPath = path.join(__dirname, 'public', 'style.css');
        sendFile(res, cssPath, 'text/css; charset=utf-8', 200);
        return;
    }

    if (Object.prototype.hasOwnProperty.call(ROUTES, pathname)) {
        const viewPath = path.join(__dirname, 'views', ROUTES[pathname]);
        sendFile(res, viewPath, 'text/html; charset=utf-8', 200);
        return;
    }

    const notFoundPath = path.join(__dirname, 'views', '404.html');
    sendFile(res, notFoundPath, 'text/html; charset=utf-8', 404);
});

function sendFile(res, filePath, contentType, statusCode = 200) {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            if (statusCode !== 500) {
                const errorPagePath = path.join(__dirname, 'views', '404.html');
                fs.readFile(errorPagePath, (notFoundErr, notFoundData) =>
                {
                    if (notFoundErr) {
                        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
                        res.end('500 Internal Server Error');
                        return;
                    }
                    res.writeHead(statusCode, { 'Content-Type': 'text/html; charset=utf-8' });
                    res.end(notFoundData);
                });
                return;
            }

            res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end('<h1>500 Internal Server Error</h1><p>Failed to read file on server.</p>');
            return;
        }

        res.writeHead(statusCode, { 'Content-Type': contentType });
        res.end(data);
    });
}

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});