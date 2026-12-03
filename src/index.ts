import express, { type Express } from "express";
import cors from "cors";
const app: Express = express();
app.use(cors());
const port = process.env.PORT || 8888;

app.get("/health", (req, res) => {
    const fechaArgentina = new Date().toLocaleString('es-AR', {
        timeZone: 'America/Argentina/Buenos_Aires'
    });
    res.json({
        status: "ok", date: new Date().toISOString(),
        fechaArgentina,
    })
})
app.use((req, res) => res.send("no found endpoint"));

app.listen(port, () => console.log(`api running on http://localhost:${port}`))
console.log(new Date().toISOString());
