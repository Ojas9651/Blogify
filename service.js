const jwt = require('jsonwebtoken');

const securityKey = "@secureIronman@1";

function createToken(user) {
    const payload = {
        id: user.id,
        email: user.email,
        profileImageUrl: user.profileImageUrl,
    };

    const token = jwt.sign(payload, securityKey);

    return token;
}

function validateToken(token) {
    const payload = jwt.verify(token, securityKey);
    return payload;
}

module.exports = {
    createToken,
    validateToken
}