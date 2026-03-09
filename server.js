const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const Order = require("./models/Order");

const app = express();
app.use(bodyParser.json());

mongoose.connect("mongodb://localhost:27017/orders");

// Criar pedido
app.post("/order", async (req, res) => {
  try {

    const body = req.body;

    // mapping dos campos
    const order = new Order({
      orderId: body.numeroPedido,
      value: body.valorTotal,
      creationDate: body.dataCriacao,
      items: body.items.map(i => ({
        productId: Number(i.idItem),
        quantity: i.quantidadeItem,
        price: i.valorItem
      }))
    });

    await order.save();

    res.status(201).json(order);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Buscar pedido por número
app.get("/order/:orderId", async (req, res) => {

  try {

    const order = await Order.findOne({ orderId: req.params.orderId });

    if (!order) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }

    res.json(order);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

});


// Listar pedidos
app.get("/order/list", async (req, res) => {

  try {

    const orders = await Order.find();

    res.json(orders);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

});


// Atualizar pedido
app.put("/order/:orderId", async (req, res) => {

  try {

    const order = await Order.findOneAndUpdate(
      { orderId: req.params.orderId },
      req.body,
      { new: true }
    );

    res.json(order);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

});


// Deletar pedido
app.delete("/order/:orderId", async (req, res) => {

  try {

    await Order.deleteOne({ orderId: req.params.orderId });

    res.json({ message: "Pedido deletado com sucesso" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

});

app.listen(3000, () => {
  console.log("API rodando na porta 3000");
});