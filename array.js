let alunos_lindos = ["Arthur,", "Maria", "João", "Ana", "Carlos"];  
console.log(alunos_lindos);
console.log(alunos_lindos[1]);//arthur

alunos_lindos.push("Beatriz");//adicionao no final do array
console.log(alunos_lindos);

alunos_lindos.pop();//tira o ultimo elemento do array
console.log(alunos_lindos); 

alunos_lindos.unshift("Beatriz");//adiciona no inicio do array
console.log(alunos_lindos);

alunos_lindos.shift();//tira o primeiro elemento do array
console.log(alunos_lindos);

alunos_lindos[1] = "arthur" //trca o valor do elemento do indice
console.log(alunos_lindos); 