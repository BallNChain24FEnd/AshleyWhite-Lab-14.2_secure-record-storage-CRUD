import jwt from "jsonwebtoken";

// JWT configuration
const secret = process.env.JWT_SECRET;
const expiration = "2h";

// Verify the user's authentication token
export const authMiddleware = (req, res, next) => {
    const authorization = req.headers.authorization;

    // Check for a Bearer token
    if (!authorization || !authorization.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "You must be logged in to do that."
        });
    }

    const token = authorization.split(" ")[1];

    try {
        // Verify the token and extract the user data
        const { data } = jwt.verify(token, secret, {
            maxAge: expiration
        });

        // Make the authenticated user available to other routes
        req.user = data;

        next();
    } catch (error) {
        console.log("JWT Error:", error.name);
        console.log("JWT Message:", error.message);

        return res.status(401).json({
            message: "Invalid or expired token."
        });
    }
};

// Generate a signed JWT
export const signToken = ({ username, email, _id }) => {
    const payload = {
        username,
        email,
        _id
    };

    return jwt.sign(
        { data: payload },
        secret,
        { expiresIn: expiration }
    );
};
