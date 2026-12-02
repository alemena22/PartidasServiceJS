import express from "express"
import cors from "cors"
import partidaRouter from "./service/PartidaService.js"

const app = express()
app.use(cors())
app.use(express.json())

app.use("/partidas", partidaRouter);

export default app