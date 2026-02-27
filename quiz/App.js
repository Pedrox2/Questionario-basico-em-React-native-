import React, { useState } from 'react';
import { View, Text, Button, TouchableOpacity, StyleSheet } from 'react-native';
import { perguntas } from './components/Perguntas';

export default () => {
  const [perguntaAtual, setPerguntaAtual] = useState(0); // índice da pergunta atual
  const [respostaSelecionada, setRespostaSelecionada] = useState(null);
  const [pontuacao, setPontuacao] = useState(0);
  const [mostrarResultado, setMostrarResultado] = useState(false);

  const verificarResposta = (indice) => {
    setRespostaSelecionada(indice);

    if (indice === perguntas[perguntaAtual].respostaCorreta) {
      setPontuacao((prevPontuacao) => prevPontuacao + 1);
    }

    setTimeout(() => {
      if (perguntaAtual + 1 < perguntas.length) {
        setPerguntaAtual(perguntaAtual + 1);
        setRespostaSelecionada(null);
      } else {
        setMostrarResultado(true);
      }
    }, 1000);
  };

  const reiniciarQuiz = () => {
    setPerguntaAtual(0);
    setPontuacao(0);
    setMostrarResultado(false);
    setRespostaSelecionada(null);
  };

  return (
    <View style={styles.container}>
      {mostrarResultado ? (
        <View style={styles.resultado}>
          <Text style={styles.titulo}>Fim do Quiz!</Text>
          <Text style={styles.texto}>Você acertou {pontuacao} de {perguntas.length} perguntas</Text>
          <Button title="Reiniciar Quiz" onPress={reiniciarQuiz} />
        </View>
      ) : (
        <View>
          <Text style={styles.titulo}>Pergunta {perguntaAtual + 1}/{perguntas.length}</Text>
          <Text style={styles.texto}>{perguntas[perguntaAtual].pergunta}</Text>
          {perguntas[perguntaAtual].opcoes.map((opcao, indice) => (
            <TouchableOpacity
              key={indice}
              style={[
                styles.botao,
                respostaSelecionada === indice
                  ? indice === perguntas[perguntaAtual].respostaCorreta
                    ? styles.botaoCorreto
                    : styles.botaoIncorreto
                  : null,
              ]}
              onPress={() => verificarResposta(indice)}
            >
              <Text style={styles.textoBotao}>{opcao}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#ccc',
    alignItems: 'center',
  },
  resultado: {
    alignItems: 'center',
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  texto: {
    fontSize: 18,
    marginBottom: 20,
  },
  botao: {
    alignSelf: 'center',
    borderColor: '#aaa',
    borderWidth: 1,
    width: 250,
    marginVertical: 10,
    padding: 25,
    borderRadius: 5,
    alignItems: 'center',
  },
  textoBotao: {
    fontSize: 17,
  },
  botaoCorreto: {
    backgroundColor: '#C8E6C9',
    borderColor: '#388E3C',
  },
  botaoIncorreto: {
    backgroundColor: '#ffcdd2',
    borderColor: '#d22f2f', 
  },
});