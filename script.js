//modo escuro
const toggle = document.querySelector('.switch');
toggle.addEventListener('change',()=>{
    document.body.classList.toggle('dark-mode');
});
const html = document.documentElement;
//abrir e fechar modal
function abrir() {
    document.getElementById("caixaModal").style.display = "block";
    document.getElementById("texto").innerText = "";
}

function fechar() {
    document.getElementById("caixaModal").style.display = "none";
}

window.onclick = function(e) {
    if (e.target == document.getElementById("caixaModal")) {
        fechar();
    }
}


// telefone
function mascara_telefone() {
    var tel = document.getElementById("telefone").value
    console.log(tel)
    tel = tel.slice(0, 14)
    console.log(tel)
    document.getElementById("telefone").value = tel
    tel = document.getElementById("telefone").value.slice(0, 10)
    console.log(tel)

    var tel_formatado = document.getElementById("telefone").value
    if (tel_formatado[0] != "(") {
        if (tel_formatado[0] != undefined) {
            document.getElementById("telefone").value = "(" + tel_formatado[0];
        }
    }

    if (tel_formatado[3] != ")") {
        if (tel_formatado[3] != undefined) {
            document.getElementById("telefone").value = tel_formatado.slice(0, 3) + ")" + tel_formatado[3]
        }
    }

    if (tel_formatado[9] != "-") {
        if (tel_formatado[9] != undefined) {
            document.getElementById("telefone").value = tel_formatado.slice(0, 9) + "-" + tel_formatado[9]
        }
    }
}

// cpf
function mascara_cpf() {
    var cpf_formatado = document.getElementById("cpf").value
    if (cpf_formatado[3] != ".") {
        if (cpf_formatado[3] != undefined) {
            document.getElementById("cpf").value = cpf_formatado.slice(0, 3) + "." + cpf_formatado[3];
        }
    }

    if (cpf_formatado[7] != ".") {
        if (cpf_formatado[7] != undefined) {
            document.getElementById("cpf").value = cpf_formatado.slice(0, 7) + "." + cpf_formatado[7]
        }
    }

    if (cpf_formatado[11] != "-") {
        if (cpf_formatado[11] != undefined) {
            document.getElementById("cpf").value = cpf_formatado.slice(0, 11) + "-" + cpf_formatado[11]
        }
    }

}

// rg

function mascara_rg() {
    var rg_formatado = document.getElementById("rg").value
    if (rg_formatado[2] != ".") {
        if (rg_formatado[2] != undefined) {
            document.getElementById("rg").value = rg_formatado.slice(0, 2) + "." + rg_formatado[2];
        }
    }
    var rg_formatado = document.getElementById("rg").value
    if (rg_formatado[6] != ".") {
        if (rg_formatado[6] != undefined) {
            document.getElementById("rg").value = rg_formatado.slice(0, 6) + "." + rg_formatado[6];
        }
    }

   
}


function enviarInformacoes() {  

    let nome = document.getElementById("nome").value
    let endereco = document.getElementById("endereco").value
    let telefone = document.getElementById("telefone").value
    let cpf = document.getElementById("cpf").value
    let idade = document.getElementById("idade").value
    let rg = document.getElementById("rg").value

    localStorage.setItem("nome",nome)
    localStorage.setItem("endereco",endereco)
    localStorage.setItem("telefone",telefone)
    localStorage.setItem("cpf",cpf)
    localStorage.setItem("idade",idade)
    localStorage.setItem("rg",rg)

    console.log(localStorage.getItem("endereco"))

    
    
}

function pegarInformacoes(){
    let nome = document.getElementById("nome").value
    let endereco = document.getElementById("endereco").value
    let telefone = document.getElementById("telefone").value
    let cpf = document.getElementById("cpf").value
    let idade = document.getElementById("idade").value
    let rg = document.getElementById("rg").value

    localStorage.getItem("nome",nome)
    localStorage.getItem("endereco",endereco)
    localStorage.getItem("telefone",telefone)
    localStorage.getItem("cpf",cpf)
    localStorage.getItem("idade",idade)
    localStorage.getItem("rg",rg)
}

document.addEventListener('DOMContentLoaded', function() {
  
    if(localStorage.getItem('nome')) {
      document.getElementById('nomerec').value = localStorage.getItem('nome');
    }
    if(localStorage.getItem('endereco')) {
      document.getElementById('enderecorec').value = localStorage.getItem('endereco');
    }

    if(localStorage.getItem('telefone')) {
        document.getElementById('telefonerec').value = localStorage.getItem('telefone');
      }

      if(localStorage.getItem('cpf')) {
        document.getElementById('cpfrec').value = localStorage.getItem('cpf');
      }

      if(localStorage.getItem('idade')) {
        document.getElementById('idaderec').value = localStorage.getItem('idade');
      }

      if(localStorage.getItem('rg')) {
        document.getElementById('rgrec').value = localStorage.getItem('rg');
      }
    });