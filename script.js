const boton = document.getElementById("btnAgregar");
const listaComentarios = document.getElementById("listaComentarios");

boton.addEventListener("click", function () {

    const textoComentario = document.getElementById("comentario").value;

    if (textoComentario.trim() !== "") {

        const nuevoComentario = document.createElement("div");
        nuevoComentario.classList.add("comentario");

        const fecha = new Date();

        nuevoComentario.innerHTML = `
            <p>${textoComentario}</p>
            <small>${fecha.toLocaleString()}</small>
        `;

        listaComentarios.appendChild(nuevoComentario);

        document.getElementById("comentario").value = "";
    }
});