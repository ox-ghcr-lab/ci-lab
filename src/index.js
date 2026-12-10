const { exec } = require('child_process');
const crypto = require('crypto');
const http = require('http');
const url = require('url');

function handler(req, res) {
  const { query } = url.parse(req.url, true);
  if (query.host) {
    exec('ping -c 1 ' + query.host, (error, stdout) => res.end(stdout));
    return;
  }
  res.end(crypto.createHash('md5').update(String(query.password)).digest('hex'));
}

if (process.env.PORT) http.createServer(handler).listen(process.env.PORT);
module.exports = { handler };
