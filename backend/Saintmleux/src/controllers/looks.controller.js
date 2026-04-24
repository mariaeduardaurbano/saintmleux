const prisma = require("../data/prisma");

const novoLook = async (req, res) => {
  try {
    const look = req.body;

    const newLook = await prisma.looks.create({
      data: look
    });

    res.status(201).json(newLook);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao cadastrar look" });
  }
};

const listarLooks = async (req, res) => {
    const look = await prisma.looks.findMany();

    res.status(200).json(look);
};

const buscarLook = async (req, res) => {
    const { id } = req.params;

    const look = await prisma.looks.findUnique({
        where: { id: Number(id) }
    });

    res.status(200).json(look);
};

const apagarLook = async (req, res) => {
  try {
    const { id } = req.params;

    const look = await prisma.looks.delete({
      where: {
        id: Number(id), 
      },
    });

    return res.json(look);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao deletar look." });
  }
};

const atualizarlooks = async (req, res) => {
    const { id } = req.params;
    const dados = req.body;

    const look = await prisma.looks.update({
       where: { id: Number(id) },
        data: dados
    });

   res.status(200).json(look);
};

console.log(prisma)

module.exports = {
    novoLook,
    listarLooks,
    buscarLook,
    apagarLook,
    atualizarlooks
}