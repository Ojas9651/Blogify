const mongoose = require('mongoose');

async function databaseConnection(url) {
    return await mongoose.connect(url);
}

module.exports = {databaseConnection};