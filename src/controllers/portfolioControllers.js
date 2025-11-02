module.exports = {
  portfolio: (req, res) => res.send("Página del Portfolio"),
  itemDetail: (req, res) => res.send(`Detalle del item con ID: ${req.params.id}`),
  addItem: (req, res) => res.send(`Item agregado con ID: ${req.params.id}`)
};
