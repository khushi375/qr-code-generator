const express = require("express");
const bodyParser = require("body-parser");
const QRCode = require("qrcode");

const app = express();

app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.render("index", { qrCode: null });
});

app.post("/generate", async (req, res) => {

    const text = req.body.text;

    try {

        const qrCode = await QRCode.toDataURL(text);

        res.render("index", { qrCode });

    } catch (err) {

        console.log(err);

        res.send("Error generating QR Code");
    }
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});