const express = require("express");
const axios = require("axios");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

app.post("/send-email", async (req, res) => {
  const { name, email, product, quantity, message } = req.body;

  try {
    const response = await axios.post(
      "https://api.brevo.com/v3/smtp/email",
      {
        sender: { name: "Mi Tienda", email: "oswaldomora4444@gmail.com" },
        to: [{ email: email, name: name }],
        subject: `Gracias por tu compra de ${product}`,
        htmlContent: `
          <h3>Hola ${name}!</h3>
          <p>Gracias por comprar en nuestra tienda. Hemos recibido tu pedido:</p>
          <ul>
            <li>Producto: ${product}</li>
            <li>Cantidad: ${quantity}</li>
          </ul>
          <p>Mensaje adicional: ${message}</p>
          <p>¡Gracias por confiar en nosotros! </p>
        `
      },
      {
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json",
          "Accept": "application/json"
        }
      }
    );

    res.status(200).json({ message: "Correo enviado" });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ message: "Error al enviar el correo", error: error.response?.data || error.message });
  }
});

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));