const router = require("express").Router();
const axios = require("axios")
const jwt = require("jsonwebtoken");
const pool = require("./db")

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const GOOGLE_REDIRECT_URI = "http://localhost:8080/auth/google/callback";


router.get("/auth/google", (req, res) => {
  const redirectUrl =
    `https://accounts.google.com/o/oauth2/v2/auth?` +
    `client_id=${GOOGLE_CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(GOOGLE_REDIRECT_URI)}` +
    `&response_type=code&scope=openid%20email%20profile`;

  res.redirect(redirectUrl);
});


router.get("/auth/google/callback", async (req, res) => {
  const code = req.query.code;

  try {

    const tokenRes = await axios.post("https://oauth2.googleapis.com/token", null, {
      params: {
        client_id: GOOGLE_CLIENT_ID,
        client_secret: GOOGLE_CLIENT_SECRET,
        code,
        grant_type: "authorization_code",
        redirect_uri: GOOGLE_REDIRECT_URI,
      },
    });

    const { id_token, access_token } = tokenRes.data;


    const userInfo = await axios.get(
      `https://www.googleapis.com/oauth2/v3/userinfo?access_token=${access_token}`
    );

    const { sub: googleId, email, name } = userInfo.data;


    let result = await pool.query("SELECT * FROM users WHERE google_id = $1", [googleId]);
    let user;

    if (result.rows.length === 0) {

      const insert = await pool.query(
        "INSERT INTO users (google_id, email, name) VALUES ($1, $2, $3) RETURNING *",
        [googleId, email, name]
      );
      user = insert.rows[0];
    } else {
      user = result.rows[0];
    }

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.cookie("token", token, {
        maxAge: 7 * 60 * 60 * 1000,
        sameSite: "strict",
        secure: false,
        httpOnly: true
    });
    

    res.redirect("http://localhost:3000/project")
    // res.json({ token, user });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send("Authentication failed");
  }
});

module.exports = router;
