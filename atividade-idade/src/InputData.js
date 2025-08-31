import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { calcularIdade } from "./calculoIdade";
import styles from "./styles";

export default function InputData() {
  const [dataNasc, setDataNasc] = useState("");
  const [resultado, setResultado] = useState(null);

  const handleCalcular = () => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dataNasc)) {
      Alert.alert("Formato inválido", "Digite no formato AAAA-MM-DD");
      return;
    }
    const resultadoCalc = calcularIdade(dataNasc);
    setResultado(resultadoCalc);
  };

  return (
    <>
      <View style={styles.container}>
        <Text style={styles.titulo}>📅 Calcular Idade</Text>

        <Text style={styles.data}>Digite sua data de nascimento:</Text>
        <TextInput
          style={styles.input}
          placeholder="AAAA-MM-DD"
          keyboardType="numeric"
          value={dataNasc}
          onChangeText={setDataNasc}
        />

        <Button title="Calcular" onPress={handleCalcular} />

        {resultado && (
          <View style={styles.resultado}>
            <Text style={styles.texto}>
              Idade: {resultado.anos} anos, {resultado.meses} meses e{" "}
              {resultado.dias} dias
            </Text>
            <Text style={styles.classificacao}>
              Classificação: {resultado.classificacao}
            </Text>
          </View>
        )}
      </View>
    </>
  );
}
