import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#c1d4a1",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 25,
  },
  data:{
    fontSize: 20,
    margin: 5,
  },
    input: {
    borderWidth: 1,
    borderColor: "#888",
    borderRadius: 8,
    padding: 10,
    marginTop:250,
    marginVertical: 10,
    width: "80%",
    textAlign: "center",
  },
  resultado: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#ddd",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
  },
  texto: {
    fontSize: 18,
  },
  classificacao: {
    marginTop: 10,
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default styles;
