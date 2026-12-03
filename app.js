const express = require("express");
const cors = require("cors")
const app = express();

app.use(cors()) // Permite com que o REACT acesse as rotas
app.use(express.json()); // middleware registrado antes das rotas que precisam ter acesso ao body

const PORT = 2026;

const alunos = []
const cursos = []
const professores = []

app.get("/", (req,res) => {
    res.send("Rota principal");
});

// alunos
app.get("/alunos", (req, res) => { 
    res.json(alunos);
});

let proximoId = 0;
proximoId++;


app.post("/alunos", (req,res) => {
    const aluno = {
        id: proximoId,
        nome: req.body.nome,
        curso: req.body.curso
    };
    proximoId++;
    alunos.push(aluno);
    console.log(alunos);
    res.status(201).json(aluno);
});

app.get("/alunos/:id", (req,res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            mensagem: "ID inválido"
        })
    }

    const aluno = alunos.find ((aluno) => {
        return aluno.id === id
    })

    if (!aluno) {
    return res.status(404).json({
        mensagem: "Aluno não encontrado"
    })

    }

    res.status(200).json(aluno)
});

app.get("/alunos/:id", (req,res) => {
    console.log(alunos)
    res.json(req.params)
})


alunos.find (
    aluno => aluno.id === id
);


app.put("/alunos/:id", (req, res) => {
    const id = Number(req.params.id)
    const aluno = alunos.find((a) => a.id === id)

    if (!aluno) {
        return res.status(404).json({ mensagem: "Aluno não encontrado"})
    }

    aluno.nome = req.body.nome ?? aluno.nome
    aluno.curso = req.body.curso ?? aluno.curso

    res.status(200).json(aluno)
})

app.delete("/alunos/:id", (req, res) => {
    const id = Number(req.params.id)
    const index = alunos.findIndex((a) => a.id === id)

    if (index === -1) {
        return res.status(404).json({ mensagem: "Aluno não encontrado" })
    }

    alunos.splice(index, 1)
    res.status(200).json({ mensagem: "Aluno excluído com sucesso "})
})

// cursos
app.get("/cursos", (req, res) => { 
    res.json(cursos);
});

let proximoIdCurso = 0;
proximoIdCurso++;

app.post("/cursos", (req,res) => {
    const curso = {
        id: proximoIdCurso,
        nome: req.body.nome,
        duracao: req.body.duracao
    };
    proximoIdCurso++;
    cursos.push(curso);
    console.log(cursos);
    res.status(201).json(curso);
});

app.get("/cursos/:id", (req,res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            mensagem: "ID inválido"
        })
    }

    const curso = cursos.find ((curso) => {
        return curso.id === id
    })

    if (!curso) {
    return res.status(404).json({
        mensagem: "curso não encontrado"
    })

    }

    res.status(200).json(curso)
});

app.get("/cursos/:id", (req,res) => {
    console.log(cursos)
    res.json(req.params)
})

cursos.find (
    curso => curso.id === id
);

app.put("/cursos/:id", (req, res) => {
    const id = Number(req.params.id)
    const curso = cursos.find((c) => c.id === id)

    if (!curso) {
        return res.status(404).json({ mensagem: "Curso não encontrado"})
    }

    curso.nome = req.body.nome ?? curso.nome
    curso.duracao = req.body.duracao ?? curso.duracao

    res.status(200).json(curso)
})

app.delete("/cursos/:id", (req, res) => {
    const id = Number(req.params.id)
    const index = cursos.findIndex((c) => c.id === id)

    if (index === -1) {
        return res.status(404).json({ mensagem: "Curso não encontrado" })
    }

    cursos.splice(index, 1)
    res.status(200).json({ mensagem: "Curso excluído com sucesso "})
})

// professores
app.get("/professores", (req, res) => { 
    res.json(professores);
});

let proximoIdProf = 0;
proximoIdProf++;

app.post("/professores", (req,res) => {
    const professor = {
        id: proximoIdProf,
        nome: req.body.nome,
        area: req.body.area
    };
    proximoIdProf++;
    professores.push(professor);
    console.log(professores);
    res.status(201).json(professor);
});

app.get("/professores/:id", (req,res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            mensagem: "ID inválido"
        })
    }

    const professor = professores.find ((professor) => {
        return professor.id === id
    })

    if (!professor) {
    return res.status(404).json({
        mensagem: "Professor não encontrado"
    })

    }

    res.status(200).json(professor)
});

app.get("/professores/:id", (req,res) => {
    console.log(professores)
    res.json(req.params)
})


professores.find (
    professor => professor.id === id
);

app.put("/professores/:id", (req, res) => {
    const id = Number(req.params.id)
    const professor = professores.find((p) => p.id === id)

    if (!professor) {
        return res.status(404).json({ mensagem: "Professor não encontrado"})
    }

    professor.nome = req.body.nome ?? professor.nome
    professor.area = req.body.area ?? professor.area

    res.status(200).json(professor)
})

app.delete("/professores/:id", (req, res) => {
    const id = Number(req.params.id)
    const index = professores.findIndex((p) => p.id === id)

    if (index === -1) {
        return res.status(404).json({ mensagem: "Professor não encontrado" })
    }

    professores.splice(index, 1)
    res.status(200).json({ mensagem: "Professor excluído com sucesso "})
})

app.listen(PORT, () => {
    console.log(`Servidor está rodando na porta ${PORT}`)
})
