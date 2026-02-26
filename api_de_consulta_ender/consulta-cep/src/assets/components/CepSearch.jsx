import { useState } from "react";
import axios from "axios";

export default function CepSearch(){
    const [cep, setCep] = useState("");
    const [endereco, setEndereco] = useState(null);
    const [erro, setErro] = useState("");

    const buscarCep = async() => {
        if(cep.length !== 8){
            setErro("O CEP deve conter 8 Numeros.");
            return;
        }

        try{
            const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
            
            if(response.data.erro){
                setErro("CEP não encontrado, não tem casa.");
                setEndereco(null);
                return;
            }
            setEndereco(response.data);
            setErro("");
        }catch(error){
            setErro("Erro ao consultar o CEP");
            setEndereco(null);
        }

    };
    return(
    
        <div className="container">
            <h2>Consultar de Endereço por CEP</h2>

            <input 
            type="text" 
            placeholder="Digite o CEP (somente números"
            value={cep}
            onChange={(e) => setCep(e.target.value.replace(/\D/g, ""))}
           />

           <button onClick={buscarCep}>Buscar</button>

           {erro && <p style={{color: "red"}}>{erro}</p>}

           {endereco && (
            <div className="result">
                <p><strong>Rua:</strong>{endereco.logradouro}</p>


            </div>

           )}
        

        </div>
    );
}
