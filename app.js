
const mi_usuario_Git = 'criss-22';
const perfilContainer = document.getElementById("perfil-github");

fetch(`https://api.github.com/users/${mi_usuario_Git}`)
    .then(respuesta => respuesta.json())
    .then(data => {
        const porfile = data;
        
        console.log("Datos recibidos:", porfile);

        perfilContainer.innerHTML = `
            <img src="${porfile.avatar_url}" alt="Foto de Cristopher" 
                class="rounded-circle mb-3 border border-primary shadow" width="140">
            <h2 class="fw-bold">${porfile.name}</h2>
            <p class="text-primary">${porfile.bio}</p>
            <p class="text-secondary"><i class="bi bi-geo-alt-fill"></i> ${porfile.location}</p>
            <span class="badge text-bg-primary"> <i class="bi bi-github"></i> Repositorios: ${porfile.public_repos}</span>
            <span class="badge text-bg-success"> <i class="bi bi-people"></i> Seguidores: ${porfile.followers}</span>
        `;
    })
    .catch(error => console.error("Hubo un error:", error));


const cargarMisProyectos=()=>{
    const contenedor=document.getElementById("repositorios-grid")
    const urlproyect = `https://api.github.com/users/${mi_usuario_Git}/repos?sort=updated&per_page=10&type=owner`;
    fetch(urlproyect)
    .then(respuesta=>respuesta.json())
    .then(data=>{
        const proyectos=data;
        contenedor.innerHTML = "";

        proyectos.forEach(repo=>{
            contenedor.innerHTML+=`
            <div class="col-md-4 mb-3">
                    <div class="card bg-dark border-primary text-white h-100">
                        <div class="card-body">
                            <h5>${repo.name}</h5>
                            <p class="small text-secondary">${repo.description}</p>
                            <a href="${repo.html_url}" target="_blank" class="btn btn-outline-primary">Ver código <i class="bi bi-code-square"></i></a>
                        </div>
                    </div>
                </div>`;
        })

    })
}

const obtenerSeguidores=()=>{
    const contenedor_followers=document.getElementById("seguidores-section")
    const urlseguidores=`https://api.github.com/users/${mi_usuario_Git}/followers?per_page=5`;
    fetch(urlseguidores)
    .then(respuesta=>respuesta.json())
    .then(data=>{
        const followers=data;
        contenedor_followers.innerHTML="";

        followers.forEach(seguidores=>{
        contenedor_followers.innerHTML+=`
        <a href="${seguidores.html_url}" target="_blank" title="${seguidores.login}">
        <img src="${seguidores.avatar_url}" class="follower-img" alt="${seguidores.login}">
        </a>
        `;
        })
    })
}
cargarMisProyectos();
obtenerSeguidores();


