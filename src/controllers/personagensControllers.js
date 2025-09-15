import dados from "./../models/dados.js";
const { personagens } = dados;

const getAllpersonagens = (req, res) => {
    const resultado = personagens;
  
    res.status(200).json({
      total: resultado.length,
      personagens: resultado,
    });
  };

  const getPersonagensById = (req, res) => {
    let id = parseInt(req.params.id);
  
    const personagem = personagens.find((p) => p.id === id);
  
    if (!personagem) {
        return res.status(404).json({
            success: false,
            message: "PERSONAGEM não encontrado nos registros!"
        });
    }

    res.status(200).json({
        success: true,
        personagem: personagem
    });
};

  const createPersonagens = (req, res) => {
    const { nome, tipo, anoFabricacao, cor, quantidadeEstoque } = req.body;
  
    if (!nome || !tipo || !anoFabricacao || !cor || !quantidadeEstoque) {
      return res.status(400).json({
        success: false,
        message: "Nome e profissão da barbie são obrigatórios!!"
      });
    }

    const novoId = personagens.length + 1;

    const novoPersonagem = {
        id: novoId,
        nome: nome,
        tipo: tipo,
        anoFabricacao: parseInt(anoFabricacao),
        cor: cor,
        quantidadeEstoque: parseInt(quantidadeEstoque)
      };

      personagens.push(novoPersonagem);

    res.status(201).json({
    success: true,
    message: "  personagem criada com sucesso!",
    personagem: novoPersonagem,
    
  });
};
    
    //deletar
    const deletePersonagens = (req, res) => {
    let id = parseInt(req.params.id);
  
    const personagemParaRemover = personagens.find((p) => p.id === id);
  
    if (!personagemParaRemover) {
      return res.status(404).json({
        success: false,
        message: `personagem com id ${id} não encontrada!`,
      });
    }

    const personagensFiltrados = personagens.filter((personagem) => personagem.id !== id);

    personagens.splice(0, personagens.length, ...personagensFiltrados);
  
    res.status(200).json({
      success: true,
      message: `personagem removido com sucesso!`,
      personagemParaRemover: personagemParaRemover,
    });
  };

  //put
    const updatePersonagem = (req, res) => {
        const id = parseInt(req.params.id);
        const { nome, tipo, anoFabricacao, cor, quantidadeEstoque } = req.body;

        const idParaEditar = id;
        if (isNaN(idParaEditar)){
            return res.status(400).json({
            success: false,
            message: `O id deve ser um numero valido`    
            })
        }

        const personagemExiste = personagens.find(p => p.id === idParaEditar);
        if(!personagemExiste){
            res.status(200).json({
                success: false,
                message: `O personagem com id ${idParaEditar} não existe`
              });
        }
        const personagensAtualizados = personagens.map(personagem => personagem.id === idParaEditar ? {
            ...personagem,
            ...(nome && {nome}),
            ...(tipo && {tipo}),
            ...(anoFabricacao && {anoFabricacao}),
            ...(cor && {cor}),
            ...(quantidadeEstoque && {quantidadeEstoque})
        }
        : personagem);


    

    personagens.splice(0,personagens.lenght, ...personagensAtualizados);
    
    const personagemEditado = createPersonagens.find(p => c.id === idParaEditar);
    res.status(200).json({
        success: true,
        message: `Dados atualizados!!`,
        personagem: personagemEditado
        });
    }
  
  export { getAllpersonagens, getPersonagensById, createPersonagens, deletePersonagens, updatePersonagem };