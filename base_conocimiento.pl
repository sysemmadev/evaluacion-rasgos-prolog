
% --- PREGUNTAS ---
pregunta(1, '1. A menudo noto pequenos sonidos que otros no notan. (s/n): ').
pregunta(2, '2. Usualmente noto detalles que otros no ven. (s/n): ').
pregunta(3, '3. Me resulta facil hacer mas de una cosa a la vez. (s/n): ').
pregunta(4, '4. Si me interrumpen, puedo volver a lo que hacia rapidamente. (s/n): ').
pregunta(5, '5. Me resulta facil "leer entre lineas" al hablar con alguien. (s/n): ').
pregunta(6, '6. Se exactamente cuando me toca hablar en una conversacion. (s/n): ').
pregunta(7, '7. Me fascinan los numeros, fechas o patrones. (s/n): ').
pregunta(8, '8. Me resulta dificil imaginar lo que otra persona esta sintiendo. (s/n): ').
pregunta(9, '9. Disfruto conocer a gente nueva y socializar en grupos. (s/n): ').
pregunta(10, '10. Noto facilmente si alguien se aburre de lo que estoy diciendo. (s/n): ').

% --- VALORES Y PUNTUACIONES ---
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