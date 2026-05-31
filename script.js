document.addEventListener('DOMContentLoaded', () => {
    
    const session = pl.create();
    let preguntaActual = 1;
    const totalPreguntas = 10;
    let respuestasUsuario = [];
    let porcentajeFinal = 0; 

    const codigoProlog = `
    :- dynamic(respuesta_usuario/2).

    pregunta(1, '1. A menudo noto pequenos sonidos que otros no notan.').
    pregunta(2, '2. Usualmente noto detalles que otros no ven.').
    pregunta(3, '3. Me resulta facil hacer mas de una cosa a la vez.').
    pregunta(4, '4. Si me interrumpen, puedo volver a lo que hacia rapidamente.').
    pregunta(5, '5. Me resulta facil leer entre lineas al hablar con alguien.').
    pregunta(6, '6. Se exactamente cuando me toca hablar en una conversacion.').
    pregunta(7, '7. Me fascinan los numeros, fechas o patrones.').
    pregunta(8, '8. Me resulta dificil imaginar lo que otra persona esta sintiendo.').
    pregunta(9, '9. Disfruto conocer a gente nueva y socializar en grupos.').
    pregunta(10, '10. Noto facilmente si alguien se aburre de lo que estoy diciendo.').

    valor_respuesta(1, s, 1). valor_respuesta(1, n, 0).
    valor_respuesta(2, s, 1). valor_respuesta(2, n, 0).
    valor_respuesta(3, s, 0). valor_respuesta(3, n, 1). 
    valor_respuesta(4, s, 0). valor_respuesta(4, n, 1). 
    valor_respuesta(5, s, 0). valor_respuesta(5, n, 1). 
    valor_respuesta(6, s, 0). valor_respuesta(6, n, 1). 
    valor_respuesta(7, s, 1). valor_respuesta(7, n, 0).
    valor_respuesta(8, s, 1). valor_respuesta(8, n, 0).
    valor_respuesta(9, s, 0). valor_respuesta(9, n, 1). 
    valor_respuesta(10, s, 0). valor_respuesta(10, n, 1).
    `;

    const pantallaInicio = document.getElementById('pantalla-inicio');
    const pantallaQuiz = document.getElementById('pantalla-quiz');
    const pantallaResultado = document.getElementById('pantalla-resultado');
    const textoPregunta = document.getElementById('texto-pregunta');
    const progresoTexto = document.getElementById('progreso-texto');
    const barraProgreso = document.getElementById('progress-bar');
    const interpretacion = document.getElementById('interpretacion');
    
    const btnIniciar = document.getElementById('btn-iniciar');
    const textoTiempo = document.getElementById('texto-tiempo');
    const tooltipContainer = document.querySelector('.tooltip-container');
    const loaderContainer = document.getElementById('loader-container');
    const radios = document.querySelectorAll('.input');

    const chartCircle = document.getElementById('chart-circle');
    const chartPercentage = document.getElementById('chart-percentage');
    const toast = document.getElementById('toast');

    btnIniciar.addEventListener('click', inicializarProlog);
    document.getElementById('btn-reiniciar').addEventListener('click', () => location.reload());
    document.getElementById('btn-share').addEventListener('click', compartirResultados);

    radios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const respuesta = e.target.value;
            setTimeout(() => {
                respuestasUsuario.push(`asserta(respuesta_usuario(${preguntaActual}, ${respuesta})).`);
                preguntaActual++;
                radios.forEach(r => r.checked = false);
                cargarPreguntaProlog(preguntaActual);
            }, 350);
        });
    });

    function inicializarProlog() {
      
        btnIniciar.style.display = 'none';
        textoTiempo.style.display = 'none';
        if(tooltipContainer) tooltipContainer.style.display = 'none';
        loaderContainer.style.display = 'flex';

        setTimeout(() => {
            session.consult(codigoProlog, {
                success: function() {
                    pantallaInicio.style.display = 'none';
                    pantallaQuiz.style.display = 'block';
                    cargarPreguntaProlog(preguntaActual);
                },
                error: function(err) {
                    console.error(err);
                    alert("Error interno compilando la base de conocimientos.");
                    btnIniciar.style.display = 'flex';
                    textoTiempo.style.display = 'block';
                    if(tooltipContainer) tooltipContainer.style.display = 'inline-block';
                    loaderContainer.style.display = 'none';
                }
            });
        }, 1800);
    }

    function cargarPreguntaProlog(id) {
        textoPregunta.classList.remove('fade-in');
        void textoPregunta.offsetWidth; 
        textoPregunta.classList.add('fade-in');

        if(id <= totalPreguntas) {
            progresoTexto.textContent = `Pregunta ${id} de ${totalPreguntas}`;
            const porcentaje = ((id - 1) / totalPreguntas) * 100;
            barraProgreso.style.width = `${porcentaje}%`;
            
            session.query(`pregunta(${id}, Texto).`);
            session.answer({
                success: function(answer) {
                    let texto = answer.lookup("Texto").toString().replace(/'/g, ""); 
                    texto = texto.replace(/^\d+\.\s*/, "");
                    textoPregunta.textContent = texto;
                }
            });
        } else {
            evaluarEnProlog();
        }
    }

    function evaluarEnProlog() {
        pantallaQuiz.style.display = 'none';
        pantallaResultado.style.display = 'block';
        pantallaResultado.classList.add('fade-in');

        respuestasUsuario.forEach(comando => {
            session.query(comando);
            session.answer({}); 
        });

        session.query("findall(Puntos, (respuesta_usuario(ID, Resp), valor_respuesta(ID, Resp, Puntos)), Lista).");
        session.answer({
            success: function(answer) {
                const listaStr = answer.lookup("Lista").toString();
                const listaArr = JSON.parse(listaStr);
                
                const puntajeBruto = listaArr.reduce((a, b) => a + b, 0);
                porcentajeFinal = (puntajeBruto / totalPreguntas) * 100;
                
                chartPercentage.textContent = `${porcentajeFinal}%`;
                
                setTimeout(() => {
                    chartCircle.setAttribute('stroke-dasharray', `${porcentajeFinal}, 100`);
                }, 100);

                let interpretacionText = "";
                if (puntajeBruto >= 0 && puntajeBruto <= 3) {
                    chartCircle.classList.add('color-low');
                    interpretacionText = `<strong>Interpretación:</strong> Baja coincidencia de rasgos del espectro (<strong>${porcentajeFinal}%</strong>).<br><br><strong>Consejo:</strong> Sigue aprendiendo sobre la neurodivergencia para fomentar la empatía y la inclusión en tu entorno.`;
                } else if (puntajeBruto >= 4 && puntajeBruto <= 6) {
                    chartCircle.classList.add('color-mid');
                    interpretacionText = `<strong>Interpretación:</strong> Coincidencia moderada de algunos rasgos (<strong>${porcentajeFinal}%</strong>).<br><br><strong>Consejo:</strong> Si sientes que estos rasgos te generan dificultades en tu día a día, hablar con un profesional de la salud mental te brindará excelentes herramientas de autoconocimiento.`;
                } else if (puntajeBruto >= 7 && puntajeBruto <= 10) {
                    chartCircle.classList.add('color-high');
                    interpretacionText = `<strong>Interpretación:</strong> Alta coincidencia de rasgos del espectro (<strong>${porcentajeFinal}%</strong>).<br><br><strong>Consejo:</strong> Un diagnóstico profesional no es una etiqueta, sino un mapa para entenderte mejor. Te animamos a buscar un especialista; conocer el funcionamiento de tu cerebro es una experiencia muy liberadora.`;
                }
                
                interpretacion.innerHTML = interpretacionText;
            }
        });
    }

    function mostrarToast() {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3500);
    }

    function compartirResultados() {
        const textoCompartir = `¡Acabo de obtener una coincidencia del ${porcentajeFinal}% en la Evaluación de Rasgos del Sistema Experto Prolog! ¿Te animas a hacerlo?`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Evaluación de Rasgos - Sistema Experto',
                text: textoCompartir,
                url: window.location.href
            }).catch(console.error);
        } else {
            navigator.clipboard.writeText(textoCompartir + " - " + window.location.href)
                .then(() => { mostrarToast(); })
                .catch(err => console.error('Error al copiar: ', err));
        }
    }
});