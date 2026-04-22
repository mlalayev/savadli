import jwt from "jsonwebtoken";

const COOKIE_NAME = "savadli_session";

export function getCookieName() {
  return COOKIE_NAME;
}

export function signSession({ userId }) {
  const secret = process.env.JWT_SECRET;
  return jwt.sign({ sub: String(userId) }, secret, { expiresIn: "30d" });
}

export function readSession(token) {
  const secret = process.env.JWT_SECRET;
  const payload = jwt.verify(token, secret);
  return { userId: payload.sub };
}

export function sessionCookieOptions(req) {
  const isProd = process.env.NODE_ENV === "production";
  const domain = process.env.COOKIE_DOMAIN || (isProd ? ".savadli.com" : undefined);
  const sameSite = (process.env.COOKIE_SAMESITE || (isProd ? "none" : "lax")).toLowerCase();

  return {
    httpOnly: true,
    secure: isProd, // required when SameSite=None
    sameSite,
    domain,
    path: "/",
    maxAge: 1000 * 60 * 60 * 24 * 30,
  };
}

export function requireUser(req, res, next) {
  const cookieName = getCookieName();
  const token = req.cookies?.[cookieName];
  if (!token) return res.status(401).json({ error: "UNAUTHORIZED" });
  try {
    const { userId } = readSession(token);
    req.userId = userId;
    return next();
  } catch {
    return res.status(401).json({ error: "UNAUTHORIZED" });
  }
}

