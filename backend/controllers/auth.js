const User = require("../models/User");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const https = require("https");

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

const userResponse = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  token: generateToken(user._id),
});

const verifyGoogleCredential = (credential) => {
  return new Promise((resolve, reject) => {
    const url = `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(
      credential
    )}`;

    const request = https.get(url, (response) => {
      let body = "";

      response.setEncoding("utf8");
      response.on("data", (chunk) => {
        body += chunk;
      });
      response.on("end", () => {
        let payload;

        try {
          payload = JSON.parse(body);
        } catch {
          reject(new Error("Invalid Google verification response"));
          return;
        }

        if (response.statusCode < 200 || response.statusCode >= 300) {
          reject(
            new Error(
              payload.error_description ||
                payload.error ||
                "Invalid Google credential"
            )
          );
          return;
        }

        resolve(payload);
      });
    });

    request.on("error", reject);
    request.setTimeout(5000, () => {
      request.destroy(new Error("Google verification timed out"));
    });
  });
};

exports.registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ name, email, password });

    return res.status(201).json(userResponse(user));
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      return res.json(userResponse(user));
    }

    return res.status(401).json({ message: "Invalid email or password" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.googleAuth = async (req, res) => {
  const { credential } = req.body;

  if (!GOOGLE_CLIENT_ID) {
    return res.status(500).json({ message: "Google sign-in is not configured" });
  }

  if (!credential) {
    return res.status(400).json({ message: "Google credential is required" });
  }

  try {
    const profile = await verifyGoogleCredential(credential);

    if (profile.aud !== GOOGLE_CLIENT_ID) {
      return res.status(401).json({ message: "Invalid Google client" });
    }

    if (
      profile.iss !== "accounts.google.com" &&
      profile.iss !== "https://accounts.google.com"
    ) {
      return res.status(401).json({ message: "Invalid Google issuer" });
    }

    if (profile.email_verified !== "true" && profile.email_verified !== true) {
      return res.status(401).json({ message: "Google email is not verified" });
    }

    const email = profile.email.toLowerCase();
    let user = await User.findOne({ email });
    let statusCode = 200;

    if (user) {
      user.googleId = user.googleId || profile.sub;
      user.avatar = user.avatar || profile.picture;
      await user.save();
    } else {
      user = await User.create({
        name: profile.name || email.split("@")[0],
        email,
        password: crypto.randomBytes(32).toString("hex"),
        googleId: profile.sub,
        avatar: profile.picture,
        authProvider: "google",
      });
      statusCode = 201;
    }

    return res.status(statusCode).json(userResponse(user));
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }
};
