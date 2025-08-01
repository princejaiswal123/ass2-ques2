const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '../db.json');
exports.read = () => JSON.parse(fs.readFileSync(file, 'utf8'))
 exports.write = (data) => fs.writeFileSync(file, JSON.stringify(data, null, 2))
