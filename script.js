document.addEventListener('DOMContentLoaded', function() {
    
    
    const cepInput = document.getElementById('cep');
    const buscarBtn = document.getElementById('buscar');
    const resultadoDiv = document.getElementById('resultado');

    
    if (!cepInput || !buscarBtn || !resultadoDiv) {
        console.error('Erro: elementos não encontrados. Verifique os ids no HTML.');
        return;
    }

    
    async function buscarCEP() {
        const cep = cepInput.value.replace(/\D/g, ''); 

        
        if (cep.length !== 8) {
            resultadoDiv.innerHTML = '<p style="color:red">❌ CEP inválido. Digite 8 números.</p>';
            return;
        }

        
        resultadoDiv.innerHTML = '<p>🔄 Buscando...</p>';

        try {
            
            const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const dados = await resposta.json();

            
            if (dados.erro) {
                resultadoDiv.innerHTML = '<p style="color:red">❌ CEP não encontrado.</p>';
                return;
            }

            
            resultadoDiv.innerHTML = `
                <p><strong>Logradouro:</strong> ${dados.logradouro || 'Não informado'}</p>
                <p><strong>Bairro:</strong> ${dados.bairro || 'Não informado'}</p>
                <p><strong>Cidade:</strong> ${dados.localidade || 'Não informado'}</p>
                <p><strong>Estado:</strong> ${dados.uf || 'Não informado'}</p>
            `;

        } catch (error) {
            resultadoDiv.innerHTML = '<p style="color:red">❌ Erro ao buscar CEP. Tente novamente.</p>';
            console.error('Erro na requisição:', error);
        }
    }

    
    buscarBtn.addEventListener('click', buscarCEP);

    
    cepInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            buscarCEP();
        }
    });

    
    cepInput.focus();

}); 