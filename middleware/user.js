const { validateToken } = require('../service');

function checkAuthentication(cookie) {
    
    return (req, res, next)=> {
        
        const tokenCookieValue = req.cookies[cookie];
        if(!tokenCookieValue) {
            return res.render("homepage");
        }
        try {
            const userPayload = validateToken(tokenCookieValue);
            req.user = userPayload;
        } catch (error) {
        }
        next();
    }
}

module.exports = {
    checkAuthentication
}