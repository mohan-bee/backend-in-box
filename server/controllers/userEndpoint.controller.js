const pool = require("../src/config/db")

const getRequest = async (req,res) => {
    try {
        const {endPointId} = req.params
        const data = await pool.query(`
            SELECT * FROM endpoints WHERE id = $1           
            `, [endPointId])
        console.log(data)
        return res.status(200).json({msg: "Data got successfully" , data: data.rows[0].schema})
    } catch (error) {
        return res.status(500).json({msg: "Internal server error", desc: error.message})
    }
}

module.exports = {getRequest}