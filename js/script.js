const botaoTopo = document.createElement("button");

botaoTopo.textContent = "↑ Voltar ao topo";
botaoTopo.id = "botao-topo";

botaoTopo.style.position = "fixed";
botaoTopo.style.bottom = "20px";
botaoTopo.style.right = "20px";
botaoTopo.style.padding = "12px 18px";
botaoTopo.style.backgroundColor = "#d98ca3";
botaoTopo.style.color = "white";
botaoTopo.style.border = "none";
botaoTopo.style.borderRadius = "25px";
botaoTopo.style.cursor = "pointer";
botaoTopo.style.zIndex = "9999";

document.body.appendChild(botaoTopo);

botaoTopo.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});