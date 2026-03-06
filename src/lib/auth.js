import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET;

export function signJwt(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: "7d" });
}

export function verifyJwt(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}

export function getToken(req) {
  const auth = req.headers.get("authorization");
  if (!auth) return null;

  const parts = auth.split(" ");
  if (parts.length !== 2) return null;

  return parts[1];
}

export function requireAuth(req) {
  const token = getToken(req);
  if (!token) return null;

  return verifyJwt(token);
}