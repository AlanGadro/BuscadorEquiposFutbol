const formulario = document.querySelector('.search-form')
let equipoBuscado;

formulario.addEventListener('submit', formSubmit)

function buscarEquipo(equipoBuscado) {
    fetch(`https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t=${equipoBuscado}`)
        .then(res => {
            try {
                return res.json();
            } catch (error) {
                console.log(error);
            }
        })
        .then(resultado => mostrarEquipo(resultado.teams[0]))
        .catch(() => alerta('El equipo no se encontro', 'error'));
}

function formSubmit(e) {
    e.preventDefault();
    
    equipoBuscado = document.querySelector('form #search').value.trim();

    if(equipoBuscado === '' || equipoBuscado.length < 3 || equipoBuscado.length > 30 || isNaN(equipoBuscado) === false) {
        alerta('El equipo es incorrecto', 'error')
        return;
    }
    buscarEquipo(equipoBuscado);
}

function alerta(msj, tipo) {
    // Elimina alertas previas si existen
    const alertaPrevia = formulario.querySelector('.alerta');
    if (alertaPrevia) alertaPrevia.remove();

    const alertaMsj = document.createElement('p');
    alertaMsj.textContent = msj;
    alertaMsj.className = `alerta ${tipo}`; // Puedes usar la clase 'error' para estilos

    formulario.appendChild(alertaMsj);

    setTimeout(() => {
        alertaMsj.remove();
    }, 3000);
}

function mostrarEquipo(equipo) {    
    const { strBadge, strTeam, strTeamAlternate, strKeywords, intFormedYear, strLeague, strDescriptionES, strDescriptionEN, strStadium, intStadiumCapacity, strLocation } = equipo;

    // Elimina todo del contenedor
    const container = document.querySelector('.container');
    container.innerHTML = ''; 

    // Contenedor de toda la informacion
    const divInfo = document.createElement('DIV');
    divInfo.className = 'divInfo';

    // Flecha de retroceso
    const arrow = document.createElement('img');
    arrow.src = '/arrow-back-up.svg';
    arrow.classList.add('arrow-back');
    arrow.addEventListener('click', () => window.location.reload());
    
    // Div estadio
    const divCancha = document.createElement('DIV');
    divCancha.className = 'divCancha';
    
    divCancha.innerHTML = `
        <h2>Estadio</h2>
        <h3>${strStadium}</h3>
        <h2>Capacidad</h2>
        <h3>${intStadiumCapacity}</h3>
        <h2>Localia</h2>
        <h3>${strLocation}</h3>
    `;
    
    //Div equipo
    const divEquipo = document.createElement('DIV');
    divEquipo.className = 'divEquipo'

    divEquipo.innerHTML = `
        <h1>${strTeam}</h1>
        <h3>${strLeague}</h3>
        <h3>${intFormedYear}</h3>
        <div class="cuadro">
            <img src="${strBadge}" alt="escudo de ${strTeam}">
        </div>
        <p>${strKeywords}</p>
    `;

    // Div info extra
    const divInfoExtra = document.createElement('DIV');
    divInfoExtra.className = 'divInfoExtra';

divInfoExtra.innerHTML = `
    <h2>Información</h2>
    <h3>${strTeamAlternate || 'Sin nombre alternativo'}</h3>
    <div class="descripcion">
        <p>${strDescriptionES || strDescriptionEN || 'No hay información disponible.'}</p>
    </div>
`;

    divInfo.appendChild(arrow);
    divInfo.appendChild(divCancha);
    divInfo.appendChild(divEquipo);
    divInfo.appendChild(divInfoExtra);
    container.appendChild(divInfo);
}
