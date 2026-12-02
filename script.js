const botoesCurtir = document.querySelectorAll(".curtir");

botoesCurtir.forEach(function (botaoCurtir) {
    let curtiu = false;

    botaoCurtir.addEventListener("click", function () {
        const contador = botaoCurtir.querySelector("span");
        let valorAtual = Number(contador.textContent);

        if (!curtiu) {
            contador.textContent = valorAtual + 1;
            curtiu = true;
        } else {
            contador.textContent = valorAtual - 1;
            curtiu = false;
        }
    });
});

const btnTema = document.querySelector(".btn-tema");

if (btnTema) {
    btnTema.addEventListener("click", function () {
        document.body.classList.toggle("tema-escuro");
    });
}