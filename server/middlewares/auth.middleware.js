const jwt = require("jsonwebtoken")

const authMiddleware =  (req, res,next) => {
   try {
     const token = req?.cookies?.token

     console.log(req)
      if (!token) return res.status(401).json({ msg: "No token provided" })

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    if(!decoded) return res.status(500).json({msg: "Unauthorised Access"})
    req.user = decoded
    next()
   } catch (error) {
    return res.status(500).json({msg: "Internal server error", desc:error.message})
   }
}

module.exports = authMiddleware