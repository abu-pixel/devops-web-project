const http = require('http'); 
const fs = require('fs'); 
const path = require('path'); 
 
const PORT = 8000; 
 
const server = http.createServer((req, res) => { 
    let filePath = '.' + req.url; 
    if (filePath === './') { 
        filePath = './index.html'; 
    } 
 
    const extname = String(path.extname(filePath)).toLowerCase(); 
    const mimeTypes = { 
        '.html': 'text/html', 
        '.js': 'text/javascript', 
        '.css': 'text/css', 
        '.json': 'application/json', 
        '.png': 'image/png', 
        '.jpg': 'image/jpg', 
        '.gif': 'image/gif', 
        '.svg': 'image/svg+xml', 
        '.wav': 'audio/wav', 
        '.mp4': 'video/mp4', 
        '.woff': 'application/font-woff', 
        '.ttf': 'application/font-ttf', 
        '.eot': 'application/vnd.ms-fontobject', 
        '.otf': 'application/font-otf', 
        '.wasm': 'application/wasm' 
    }; 
 
 
    fs.readFile(filePath, (error, content) => { 
        if (error) { 
            if (error.code === 'ENOENT') { 
                res.writeHead(404, { 'Content-Type': 'text/html' }); 
                res.end('<h1>404 - File Not Found</h1><p>The page you are looking for does not exist.</p>', 'utf-8'); 
            } else { 
                res.writeHead(500); 
                res.end('Server Error: ' + error.code); 
            } 
        } else { 
            res.writeHead(200, { 'Content-Type': contentType }); 
            res.end(content, 'utf-8'); 
        } 
    }); 
}); 
 
server.listen(PORT, () => { 
    console.log(`========================================`); 
    console.log(`   ?? WEB SERVER RUNNING`); 
    console.log(`========================================`); 
    console.log(`   Server address: http://localhost:${PORT}`); 
    console.log(`   Press CTRL+C to stop the server`); 
    console.log(`========================================`); 
}); 
