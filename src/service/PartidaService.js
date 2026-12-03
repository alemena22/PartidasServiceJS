import { Router } from "express";
const partidaRouter = Router()

const partidas = [
    { id: 1, jugador: "Carlos", numeroSecreto: 7, intentos: 0, estado: "EN_CURSO", ganado: false },
    { id: 2, jugador: "Ana", numeroSecreto: 3, intentos: 2, estado: "FINALIZADA", ganado: true }
]

let idPartida = 2;

partidaRouter.get("/", (req, res) =>{
    res.status(200).json(partidas)
})

partidaRouter.post("/", (req, res)=>{
    const {jugador} = req.body

    if(!jugador || jugador.trim() === ""){
        res.status(400).json({ error: "El nombre es obligatorio" })
        return
    }

    idPartida++
    
    const numeroSecreto = Math.floor(Math.random() * 10) + 1;

    const nuevaPartida = {
        id: idPartida,
        jugador: jugador.trim(),
        numeroSecreto: numeroSecreto,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    }

    partidas.push(nuevaPartida)
    res.status(201).json(nuevaPartida)

})

partidaRouter.post("/:id", (req, res)=>{
    const id = Number(req.params.id)
    const {numero} = req.body
    const partida = partidas.find(partida => partida.id === id)

    if(!partida){
        res.status(404).json({error: "Partida no encontrada"})
        return
    }

    if(partida.estado === "FINALIZADA"){
        res.status(400).json({error: "No se puede jugar en partidas ya finalizadas"})
        return
    }

    partida.intentos++

    if(partida.numeroSecreto === numero){
        partida.ganado = true
        partida.estado = "FINALIZADA"
        res.send("Has ganado")
    }else if(partida.numeroSecreto > numero){
        res.send("El número secreto es mayor")
    }else if(partida.numeroSecreto < numero){
        res.send("El número secreto es menor")
    }
})

export default partidaRouter;