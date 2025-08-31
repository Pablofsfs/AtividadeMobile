export function calcularIdade(dataNasc) {
  const hoje = new Date();
  const [ano, mes, dia] = dataNasc.split("-").map(Number);
  const nascimento = new Date(ano, mes - 1, dia);

  let anos = hoje.getFullYear() - nascimento.getFullYear();
  let meses = hoje.getMonth() - nascimento.getMonth();
  let dias = hoje.getDate() - nascimento.getDate();

  if (dias < 0) {
    meses -= 1;
    dias += new Date(hoje.getFullYear(), hoje.getMonth(), 0).getDate();
  }

  if (meses < 0) {
    anos -= 1;
    meses += 12;
  }

  let classificacao = "";
  if (anos <= 19) classificacao = "Jovem";
  else if (anos <= 59) classificacao = "Adulto";
  else classificacao = "Idoso";

  return { anos, meses, dias, classificacao };
}
