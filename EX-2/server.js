// server.js
const http = require('http');
const { url } = require('inspector');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    console.log(`Received ${method} request for ${url}`);

    if (url === '/' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        return res.end(`
            <html>
                <head><title>Home</title></head>

                <body>
                    <h1>Welcome to the Home Page</h1>
                    <p>This is a simple Node.js server.</p>
                </body>
            </html>
        `);
    } else if (url === '/about-us' && method === 'GET') {
        res.writeHead(200, { 'Content-Type' : 'text/html'});
        return res.end('About us: at CADT, we love node.js!');
    } else if (url === '/contact-us' && method === 'GET') {
        res.writeHead(200, { 'Content-Type' : 'text/html'});
        return res.end('Contact us: email@example.com');
    } else if (url === '/products' && method === 'GET') {
        res.writeHead(200, { 'Content-Type' : 'text/html'});
        return res.end('Our products: Node.js courses, tutorials, and more!');
    }else if (url === '/projects' && method === 'GET') {
        res.writeHead(200, { 'Content-Type' : 'text/html'});
        return res.end('Our projects: Node.js open-source projects and collaborations!');
    }
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('404 Not Found');
    }

});

server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});
