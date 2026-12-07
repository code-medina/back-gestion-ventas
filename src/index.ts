import express, { type Express } from "express";
import cors from "cors";
import { authRouter } from "./modules/auth/auth.routes.js";
import { errorHandler } from "./shared/middleware/error-handler.js";

const app: Express = express();
//middleware
app.use(cors());
app.use(express.json());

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
app.use("/api/auth", authRouter);
app.use((req, res) => res.send("no found endpoint"));
app.use(errorHandler);
app.listen(port, () => console.log(`api running on http://localhost:${port}`))
console.log(new Date().toISOString());
