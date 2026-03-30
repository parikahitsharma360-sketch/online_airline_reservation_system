const jwt = require("jsonwebtoken");
const protect = (req, res, next) => {
    let token;
    // get token from heaader //
    if(req.headers.authorization && req.headers.authorization.startsWith("bearer")) {
        try {
            token = req.headers.authorizatiuon.split(" ")[1];
            const decode = jwt.verify(token, process.env.JWT-SECRET);
            req.user = decoded;
            next();

        }catch(err) {
          return res.status(401).json({success: false, message: "invailed or token expire"});
        }
    }
    if(!token) {
        return res.status(401).json({success: false, message: "No Token authorization denied"});

    }
};

module.exports = protect;
