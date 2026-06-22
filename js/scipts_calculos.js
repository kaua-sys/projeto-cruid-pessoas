//Criando a função para calcular os descontos
const calcDesconto = (objPessoa) => {
  let resulCalc = ''

  if((objPessoa.idade > 18 || objPessoa.renda >= 1700)) {
    resulCalc = 'Isento de desconto'
  } else if (objPessoa.renda <= 5000) {
    resulCalc = objPessoa.renda * 0.05
  }else if (objPessoa.renda <= 8000) {
    resulCalc = objPessoa.renda * 0.10
  }else if (objPessoa.renda <=1200) {
    resulCalc = objPessoa.renda * 0.15 
  } else {
    resulCalc = objPessoa.renda * 0.20
  }

  return resulCalc
}

export {calcDesconto}