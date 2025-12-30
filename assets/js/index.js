const btnCargarXHR = document.getElementById("cargar-xhr");
 const resultado = document.getElementById("resultado");

  btnCargarXHR.addEventListener("click",() =>{

      resultado.innerHTML = "<p>Cargando usuarios...</p>";
      const xhr = new XMLHttpRequest();
      xhr.open("GET","https://jsonplaceholder.typicode.com/users", true);
      xhr.onload = function(){
          if(xhr.status === 200){
              const usuarios = JSON.parse(this.responseText);

              renderizarusuarios(usuarios);
          } else {
              resultado.innerHTML = "<p>Error al cargar los usuarios</p>";
          }
      };

      xhr.onerror = function(){
          resultado.innerHTML = "<p>Error de conexión</p>";
      };

      xhr.send();
  });
  function renderizarusuarios(usuarios){
    resultado.innerHTML = "";
    const lista = document.createElement("ul");

    usuarios.forEach(usuario => {
        const item = document.createElement("li");

        item.innerHTML = `
        <h4>${usuario.name}</h4>
        <p><strong>Email:</strong> ${usuario.email}</p>
        
        `;
        lista.appendChild(item);

    });
    resultado.appendChild(lista);
  }
// Boton Fetch API
const btnCargarFetch = document.getElementById("cargar-fetch");

  btnCargarFetch.addEventListener("click", () => {
      resultado.innerHTML = "<p>Cargando usuarios...</p>";
      fetch("https://jsonplaceholder.typicode.com/users")
          .then(response => {
              if (response.ok) {
                  return response.json();
              } else {
                  throw new Error("Error en la respuesta del servidor");
              }
          })
          .then(usuarios => {
              renderizarusuarios(usuarios);
          })
          .catch(error => {
              resultado.innerHTML = "<p>Error al cargar los usuarios</p>";
          }); 
  });

function renderizarUsuarios(usuarios) {

    resultado.innerHTML = "";

    usuarios.forEach(usuario => {

        const card = document.createElement("div");
        card.className = "card mb-3";

        card.innerHTML = `
            <div class="card-body">
                <h5 class="card-title">${usuario.name}</h5>
                <p class="card-text mb-1">
                    <strong>Email:</strong> ${usuario.email}
                </p>
            </div>
        `;

        resultado.appendChild(card);
    });
}

