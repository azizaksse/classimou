const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8002;

const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.ico': 'image/x-icon',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
    let filePath;
    
    // Handle root path
    if (req.url === '/') {
        filePath = path.join(__dirname, 'index.html');
    }
    // Handle image requests from public folder
    else if (req.url.startsWith('/images/')) {
        filePath = path.join(__dirname, 'public', req.url);
    }
    // Handle other static files
    else {
        filePath = path.join(__dirname, req.url);
    }
    
    const ext = path.extname(filePath);
    const contentType = mimeTypes[ext] || 'text/plain';
    
    fs.readFile(filePath, (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - File Not Found</h1>');
            } else {
                res.writeHead(500, { 'Content-Type': 'text/html' });
                res.end('<h1>500 - Internal Server Error</h1>');
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data);
        }
    });
});

server.listen(PORT, () => {
    console.log(`🎭 Classimo website is running at:`);
    console.log(`🌐 http://localhost:${PORT}`);
    console.log(`✨ Press Ctrl+C to stop the server`);
});
