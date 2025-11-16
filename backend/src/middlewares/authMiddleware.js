<<<<<<< HEAD
import jwt from "jsonwebtoken";

export default function authMiddleware(req, res, next) {
  const header = req.headers.authorization;

  if (!header) {
    return res.status(401).json({ erro: "Token não informado" });
  }

  // Remove espaços antes/depois
  let token = header.trim();

  // Se vier "Bearer xxxxx"
  if (token.includes(" ")) {
    token = token.split(" ")[1];
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    console.log("Erro ao verificar token:", error);
    return res.status(401).json({ erro: "Token expirado ou inválido" });
  }
}
=======
import jwt from 'jsonwebtoken';

export default function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ error: 'Token não fornecido' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Aqui garantimos que o user está sendo salvo corretamente
    console.log("Token decodificado:", decoded);

    req.user = decoded; // Agora o user.id estará disponível
    next();
  } catch (err) {
    console.error("Erro ao verificar token:", err);
    return res.status(403).json({ error: 'Token inválido' });
  }
}

>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
