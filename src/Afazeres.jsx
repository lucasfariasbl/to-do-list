import React, { useState, useEffect } from "react";
import "./Afazeres.css"
import listaIcone from "./assets/icon.webp"

function Afazeres () {
    
    const listaStorage = localStorage.getItem("Lista");

    const [lista, setLista] = useState(listaStorage ? JSON.parse(listaStorage) : []);
    const [novoItem, setNovoItem] = useState("");
    
    useEffect(() => {
        localStorage.setItem("Lista", JSON.stringify(lista))
    }, [lista])

    function adicionaItem(form) {
        form.preventDefault();

        if (!novoItem) {
            return;
        }

        setLista([...lista, {text: novoItem, isCompleted: false}]);
        setNovoItem("");
        document.getElementById("inputEntrada").focus();
    }

    function click(index) {
        const listaAux = [...lista];
        lista[index].isCompleted = !listaAux[index].isCompleted;
        setLista(listaAux);
    }

    function deletar(index) {
        const listaAux = [...lista];
        listaAux.splice(index, 1);
        setLista(listaAux);
    }

    function deleteAll() {
        setLista([]);
    }

    return (
        <div>
            <h1>Lista de Tarefas</h1>
            <form onSubmit={adicionaItem}>
                <input id="inputEntrada"
                    type="text" 
                    value={novoItem}
                    onChange={(e) => {setNovoItem(e.target.value)} }
                    placeholder="Digite aqui sua tarefa"
                    />
                <button className="add" type="submit">Add</button>
            </form>
            <div className="listaTarefas">
                
                    {lista.length < 1 
                        ? 
                        <img className="icone" src={listaIcone}/> 
                        : 
                        lista.map((item, index) => (
                            <div
                                key={index} 
                                className={item.isCompleted ? "item completo" : "item incompleto"}>
                                <span onClick={() => {click(index)}}>{item.text}</span>
                                <button onClick={() => {deletar(index)}}  className="delete">DEL</button>
                            </div>
                            
                        ))
                        }

                    {lista.length > 0 && 
                        <button onClick={() => {deleteAll()}} className="deleteAll">Deletar todas as tarefas</button>}
            </div>
        </div>
    )
}

export default Afazeres