module.exports = {
  admin: (req, res) => res.send("Panel de Administración"),
  create: (req, res) => res.send("Formulario para crear un nuevo recurso"),
  store: (req, res) => res.send("Guardando nuevo recurso"),
  edit: (req, res) => res.send(`Editar recurso con ID: ${req.params.id}`),
  update: (req, res) => res.send(`Actualizando recurso con ID: ${req.params.id}`),
  delete: (req, res) => res.send(`Eliminando recurso con ID: ${req.params.id}`)
};
