let boton = document.querySelector('#btnPartidos')

let resultado = document.querySelector('#resultado')

let partidos = [

    

    {
        fecha: '16 de agosto de 2026',
        hora: '17:00',
        local: 'River Plate',
        visitante: 'Argentinos Juniors',
        resultado: '2 - 0',
        jugado: true
    },

    {
        fecha: '17 de agosto de 2026',
        hora: '17:00',
        local: 'Lanús',
        visitante: 'Independiente',
        resultado: '1 - 3',
        jugado: true
    },




    {
        fecha: '21 de agosto de 2026',
        hora: '20:00',
        local: 'Estudiantes (Río Cuarto)',
        visitante: 'San Lorenzo',
        jugado: false
    },


    {
        fecha: '22 de agosto de 2026',
        hora: '18:30',
        local: 'Independiente',
        visitante: 'Independiente Rivadavia',
        jugado: false
    },

    {
        fecha: '22 de agosto de 2026',
        hora: '21:00',
        local: 'Newell’s',
        visitante: 'Banfield',
        jugado: false
    },

    {
        fecha: '22 de agosto de 2026',
        hora: '21:00',
        local: 'Huracán',
        visitante: 'Deportivo Riestra',
        jugado: false
    },

    {
        fecha: '23 de agosto de 2026',
        hora: '14:45',
        local: 'Sarmiento',
        visitante: 'Estudiantes',
        jugado: false
    },

    {
        fecha: '23 de agosto de 2026',
        hora: '14:45',
        local: 'Barracas Central',
        visitante: 'Platense',
        jugado: false
    },

    {
        fecha: '23 de agosto de 2026',
        hora: '17:00',
        local: 'Belgrano',
        visitante: 'Defensa y Justicia',
        jugado: false
    }

]


boton.onclick = function () {

    resultado.innerHTML = ''

    partidos.forEach(partido => {

        if (partido.jugado) {

            resultado.innerHTML += `

                <div class="partido terminado">

                    <div class="liga">
                        🇦🇷 LIGA PROFESIONAL
                    </div>

                    <p class="estado">
                        FINALIZADO
                    </p>

                    <p class="fecha">
                         ${partido.fecha}
                    </p>

                    <div class="equipos">

                        <div class="equipo local">
                            <span></span>
                            <h2>${partido.local}</h2>
                        </div>

                        <div class="resultado">
                            ${partido.resultado}
                        </div>

                        <div class="equipo visitante">
                            <span></span>
                            <h2>${partido.visitante}</h2>
                        </div>

                    </div>

                </div>

            `

        } else {

            resultado.innerHTML += `

                <div class="partido">

                    <div class="liga">
                        🇦🇷 LIGA PROFESIONAL
                    </div>

                    <p class="estado proximo">
                        PRÓXIMO PARTIDO
                    </p>

                    <p class="fecha">
                        ${partido.fecha}
                    </p>

                    <p class="hora">
                         ${partido.hora}
                    </p>

                    <div class="equipos">

                        <div class="equipo local">
                            <span></span>
                            <h2>${partido.local}</h2>
                        </div>

                        <div class="vs">
                            VS
                        </div>

                        <div class="equipo visitante">
                            <span</span>
                            <h2>${partido.visitante}</h2>
                        </div>

                    </div>

                </div>

            `

        }

    })

}