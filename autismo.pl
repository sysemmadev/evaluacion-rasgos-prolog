
:- dynamic respuesta_usuario/2.

:- consult('base_conocimiento.pl').

iniciar_test :-
    writeln('========================================='),
    writeln('       CUESTIONARIO DE EVALUACION        '),
    writeln('  Responde con "s." para Si, y "n." para No  '),
    writeln('========================================='),
    retractall(respuesta_usuario(_, _)),
    hacer_pregunta(1), hacer_pregunta(2), hacer_pregunta(3),
    hacer_pregunta(4), hacer_pregunta(5), hacer_pregunta(6),
    hacer_pregunta(7), hacer_pregunta(8), hacer_pregunta(9),
    hacer_pregunta(10),
    calcular_resultado.

hacer_pregunta(ID) :-
    pregunta(ID, Texto),
    write(Texto),
    read(Respuesta),
    asserta(respuesta_usuario(ID, Respuesta)).

calcular_resultado :-
    findall(Puntos, 
            (respuesta_usuario(ID, Resp), valor_respuesta(ID, Resp, Puntos)), 
            ListaPuntos),
    sum_list(ListaPuntos, Total),
    writeln('========================================='),
    format(' RESULTADOS: ~w Puntos de 10~n', [Total]),
    writeln('========================================='),
    evaluar_puntaje(Total).

evaluar_puntaje(Total) :-
    Total >= 0, Total =< 3, !,
    writeln('Interpretacion: Baja probabilidad de rasgos del espectro.'),
    writeln('CONSEJO DE APOYO: Sigue aprendiendo sobre la neurodivergencia para fomentar la empatia y la inclusion en tu entorno.').

evaluar_puntaje(Total) :-
    Total >= 4, Total =< 6, !,
    writeln('Interpretacion: Probabilidad moderada (algunos rasgos detectados).'),
    writeln('CONSEJO DE APOYO: Si sientes que estos rasgos te generan dificultades o estres en tu dia a dia, hablar con un profesional de la salud mental te brindara excelentes herramientas de autoconocimiento.').

evaluar_puntaje(Total) :-
    Total >= 7, Total =< 10, !,
    writeln('Interpretacion: Alta probabilidad de rasgos del espectro.'),
    writeln('CONSEJO DE APOYO: Un diagnostico profesional no es una etiqueta, sino un mapa para entenderte mejor. Te animamos a buscar un especialista; conocer el funcionamiento de tu cerebro puede ser una experiencia muy liberadora y positiva.').