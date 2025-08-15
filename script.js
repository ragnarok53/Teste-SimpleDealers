const modal = document.querySelector(".modal")
const botaoFechar = document.querySelector(".botaoFechar")
const elemento = document.querySelector(".qrcode");
elemento.innerHTML = '';

let qrCode = new QRCode(elemento);

function gerarQRCode() {
    let url = document.querySelector(".url");
    
    if(!url || !url.value.trim()) {
        alert("Está faltando a url!");
        return;
    }
    
    elemento.innerHTML = '';
    qrCode = new QRCode(elemento);
    
    qrCode.makeCode(url.value.trim());

    modal.classList.add("ativo");
}

const botao = document.querySelector(".button");
if(botao) {
    botao.addEventListener("click", gerarQRCode);
}

botaoFechar.addEventListener("click", () => {
  modal.classList.remove("ativo");
});

modal.addEventListener("click", (e) => {
  if(e.target === modal){
    modal.classList.remove("ativo")
  }
})

document.addEventListener('DOMContentLoaded', () => {
    const botoes = document.querySelectorAll(".marca");
    const carros = document.querySelectorAll(".cardCarros");

    const mediaQuery = window.matchMedia('(min-width: 1200px)');

    const mostrarTodosOsCarros = () => {
        carros.forEach(carro => {
            carro.classList.add("ativo");
        });
    };

    const ocultarTodosOsCarros = () => {
        carros.forEach(carro => {
            carro.classList.remove("ativo");
        });
    };

    const gerenciarComportamento = () => {
        if (mediaQuery.matches) {
            mostrarTodosOsCarros();
        } else {
            ocultarTodosOsCarros();

            const primeiroCarro = document.querySelector(".cardCarros:first-of-type");
            if (primeiroCarro) {
                primeiroCarro.classList.add("ativo");
            }
        }
    };

    botoes.forEach(botao => {
        botao.addEventListener("click", () => {
            if (!mediaQuery.matches) {
                ocultarTodosOsCarros();
                const idCarro = botao.getAttribute("data-carro");
                const carroAtivo = document.querySelector("#" + idCarro);
                carroAtivo.classList.add("ativo");
            }
        });
    });

    gerenciarComportamento();
    mediaQuery.addEventListener('change', gerenciarComportamento);
});

function Compartilhar(event) {
  event.preventDefault();

  const contato = event.target
  const titulo = contato.getAttribute("data-titulo");
  const link = contato.getAttribute("data-link");
  const texto = `Salva meu contato: ${titulo}!`;

  if(navigator.share){
    navigator.share({
      title: titulo,
      text: texto,
      url: link,
    })
    .then(() => console.log('Compartilhamento bem-sucedido'))
    .catch((error) => console.log('Erro ao compartilhar:', error));
  }
  else{
    navigator.clipboard.writeText(link)
    .then(() => {
      alert('O link foi copiado para a área de transferência!');
    })
    .catch((error) => {
      console.error('Falha ao copiar o link:', error);
      alert('Não foi possível copiar o link. Por favor, copie manualmente.');
    });
  }
}
document.addEventListener('DOMContentLoaded', () => {
    const iconeCompartilhar = document.querySelector('i.bi-share');
    if (iconeCompartilhar) {
        iconeCompartilhar.addEventListener('click', Compartilhar);
    }
});

function gerarvCard() {
  const nomeCompleto = 'Pedro Paulo Silva';
  const telefone = '5511987654321';
  const email = 'ppSilva@vendedor.com';
  const empresa = 'Makarev';
  const cargo = 'Consultor de vendas';

  const vcardContent = `
    BEGIN:VCARD
    VERSION:3.0
    FN:${nomeCompleto}
    ORG:${empresa}
    TITLE:${cargo}
    TEL;TYPE=CELL:${telefone}
    EMAIL;TYPE=WORK:${email}
    END:VCARD`;

  const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8;' });
  const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${nomeCompleto}.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
const botaoSalvar = document.querySelector('.vCard')
  if (botaoSalvar) {
      botaoSalvar.addEventListener('click', gerarvCard)
  }

document.addEventListener('DOMContentLoaded', () => {
  const iconeQRCode = document.querySelector('.QRCodeBotao')
  const rodape = document.querySelector('footer')

  if (iconeQRCode && rodape) {
      iconeQRCode.addEventListener('click', (event) => {
          event.preventDefault()

          rodape.scrollIntoView({
              behavior: 'smooth'
          });
      });
  }
});

const abrirModal = document.querySelectorAll('.saibaMais');
const fecharModal = document.querySelectorAll('.botaoFecharDetalhes');
const modals = document.querySelectorAll('.modalDetalhes');

abrirModal.forEach(button => {
    button.addEventListener('click', () => {
        const modalId = button.getAttribute('data-target');
        const modal = document.querySelector(modalId);
        if (modal) {
            modal.classList.add('show');
        }
    });
});

fecharModal.forEach(button => {
    button.addEventListener('click', () => {
        const modal = button.closest('.modal');
        if (modal) {
            modal.classList.remove('show');
        }
    });
});

modals.forEach(modal => {
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.classList.remove('show');
        }
    });
});
