const fs = require('fs');
const path = require('path');

function walk(dir) {
  fs.readdirSync(dir).forEach(f => {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) {
      walk(p);
    } else if (p.endsWith('.js') || p.endsWith('.jsx')) {
      let c = fs.readFileSync(p, 'utf8');
      if (c.includes("'http://:5000")) {
        c = c.replace(/'http:\/\/:5000/g, "`http://${window.location.hostname}:5000");
        fs.writeFileSync(p, c);
        console.log('Fixed ' + p);
      } else if (c.includes("`http://:5000")) {
        c = c.replace(/`http:\/\/:5000/g, "`http://${window.location.hostname}:5000");
        fs.writeFileSync(p, c);
        console.log('Fixed backticks ' + p);
      }
    }
  });
}

walk('./src');
