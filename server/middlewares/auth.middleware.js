const jwt = require("jsonwebtoken")

const authMiddleware =  (req, res,next) => {
   try {
     const token = req?.cookies?.token

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    req.user = decoded

    next()
   } catch (error) {
    return res.status(500).json({msg: "Internal server error", desc:error.message})
   }
}

module.exports = authMiddleware