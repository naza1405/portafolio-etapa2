module.exports = {
  login: (req, res) => res.send("Página de Inicio de Sesión"),
  loginProcess: (req, res) => res.send("Procesando Inicio de Sesión"),
  register: (req, res) => res.send("Página de Registro"),
  registerProcess: (req, res) => res.send("Procesando Registro"),
  logout: (req, res) => res.send("Cerrando Sesión")
};
