-- Generado por scripts/contenido_a_sql.py el 27/11/2026 14:23
-- Importar en phpMyAdmin (base de Máxima) → pestaña Importar.
SET NAMES utf8mb4;
START TRANSACTION;
INSERT INTO productos (slug, nombre, descripcion, caracteristicas, como_funciona, imagen, galeria, orden, publicado) VALUES ('bobinadoras-para-transformadores-de-potencia', 'Bobinadoras para transformadores de potencia', 'Máquina desarrollada para la construcción de bobinas de los transformadores de potencia, modelo BP 2500 – 550.', '[BP 2500-550]
Longitud máxima entre puntas: 2.500 mm
Diámetro máximo de bobina: 1.800 mm
Torque máximo: 5.500 Nm
Potencia motor de husillo: 7,5 HP a 1.400 rpm
Freno electromagnético: en motor
Velocidad mínima: 1 rpm
Velocidad máxima: 15 rpm
Interfaz de usuario con pantalla: Display
Alimentación eléctrica: 380 Vca + N (50 Hz)
Conexión a tierra segura: requiere
Consumo eléctrico: 6 Kw
Fijación (cantidad-diámetro): 8 x 16 mm
Longitud aproximada: 4.000 mm
Altura aproximada: 1.600 mm
Profundidad aproximada: 800 mm', 'Seteo y funcionamiento de la máquina:
- Velocidad máxima de giro en el eje.
- Contador de espiras.
- Sentido de giro de la bobina (horario – antihorario).
- Bobinado por pedal.
- Mantenimiento de los parámetros del bobinado en caso de corte de energía.
- Información en pantalla de cantidad de espiras.
- Arranque y desaceleración progresiva.
- Freno de planchuelas desplazable en el ancho del bobinado.
- Mordaza de freno neumático de accionamiento manual.
- Devanador automático de bobinado (opcional).
- Seguidor automático del freno de la planchuela (opcional).

Adicionales:
- Puente presor, para mantener presionada la última espira del bobinado.
- Devanador automático para llevar el avance del paquete de espiras en el bobinado.
- Avance automático del freno del paquete de planchuelas, según avanza el bobinado.', 'bobinadora-potencia-2.webp', '["bobinadora-potencia-1.webp", "bobinadora-potencia-2.webp", "bobinadora-potencia-3.webp"]', 1, 1) ON DUPLICATE KEY UPDATE nombre=VALUES(nombre), descripcion=VALUES(descripcion), caracteristicas=VALUES(caracteristicas), como_funciona=VALUES(como_funciona), imagen=VALUES(imagen), galeria=VALUES(galeria), orden=VALUES(orden), publicado=VALUES(publicado);
INSERT INTO productos (slug, nombre, descripcion, caracteristicas, como_funciona, imagen, galeria, orden, publicado) VALUES ('forradora-de-alta-velocidad', 'Forradora de alta velocidad', 'Máquina desarrollada para el forrado de alambres o planchuelas usados en la construcción de bobinas de transformadores; de alta velocidad de forrado, para ser usada principalmente con materiales de forrado sintéticos.

Muy fácil de usar, con pantalla tipo touch desde donde se ingresan datos como la longitud a forrar, la velocidad de forrado, el ancho del material, etc.

Silenciosa; segura; de bajo mantenimiento, y alta producción.', 'Posee dos cabezales, cada uno de los cuales puede colocar una capa de forrado.
El giro de los cabezales puede ser seteado, de forma tal que ambos pueden girar en el mismo sentido, o en sentido cruzado.
La máquina también se puede utilizar con un solo cabezal activo.', 'A través de una pantalla de interfase tipo Touch se cargan los datos necesarios para el forrado, como ser la cantidad de metros a forrar o el ancho total del material ya forrado. También se pueden visualizar los metros ya forrados, o la producción por turnos.

Posee un soporte de rollos de material a forrar, con freno, y un encarretador de material forrado. Este encarretador, en la medida que recoge el material, lo va devanando. El devanador no desplaza el material, sino que mueve el carretel para evitar deformaciones del material forrado. Para el devanado será necesario setear manualmente el ancho del carretel y, con el dato cargado por pantalla del ancho del material forrado, será suficiente para el correcto desplazamiento del devanador.

La máquina tiene una pendiente de aceleración suave, y velocidad variable. Posee un sistema de pare automático en caso de corte o faltante de material de forrado en cualquiera de los cabezales. En caso de corte de alguno de los materiales de forrado; o apertura de la tapa de protección; o accionamiento de los botones de emergencia, la máquina se detendrá de inmediato.', 'forradora-de-alta-velocidad.webp', '["forradora-de-alta-velocidad.webp"]', 2, 1) ON DUPLICATE KEY UPDATE nombre=VALUES(nombre), descripcion=VALUES(descripcion), caracteristicas=VALUES(caracteristicas), como_funciona=VALUES(como_funciona), imagen=VALUES(imagen), galeria=VALUES(galeria), orden=VALUES(orden), publicado=VALUES(publicado);
INSERT INTO productos (slug, nombre, descripcion, caracteristicas, como_funciona, imagen, galeria, orden, publicado) VALUES ('bobinadoras-con-devanador-automatico', 'Bobinadoras con devanador automático', 'Estas máquinas bobinadoras automáticas permiten la construcción de las bobinas de los transformadores de distribución eléctrica, de forma muy eficiente.', '[Ru-01]
Diámetro máximo de la bobina: 300 mm
Longitud máxima de la bobina: 300 mm
Velocidad mínima de rotación: 80 rpm
Velocidad máxima de rotación: 500 rpm
Cantidad máxima de derivaciones: 12
Cantidad máxima de espiras: 9999
Paso mínimo de devanado: 0,25 mm
Mecánica del devanador: servomotor
Potencia motor de husillo: 3 H.P.
Freno en: motor
Interfaz de usuario con pantalla: Soft Touch de 6"
Alimentación eléctrica: monofásica
Longitud: 1.200 mm
Altura: 1.000 mm
Profundidad: 900 mm
[Mi-01]
Diámetro máximo de la bobina: 500 mm
Longitud máxima de la bobina: 400 mm
Velocidad mínima de rotación: 50 rpm
Velocidad máxima de rotación: 450 rpm
Cantidad máxima de derivaciones: 12
Cantidad máxima de espiras: 9999
Paso mínimo de devanado: 0,35 mm
Mecánica del devanador: servomotor
Potencia motor de husillo: 4 H.P.
Freno en: motor
Interfaz de usuario con pantalla: Soft Touch de 6"
Alimentación eléctrica: trifásica
Longitud: 1.700 mm
Altura: 1.800 mm
Profundidad: 900 mm
[Fo-02]
Diámetro máximo de la bobina: 600 mm
Longitud máxima de la bobina: 1.100 mm
Velocidad mínima de rotación: 20 rpm
Velocidad máxima de rotación: 240 rpm
Cantidad máxima de derivaciones: 12
Cantidad máxima de espiras: 9999
Paso mínimo de devanado: 0,50 mm
Mecánica del devanador: servomotor
Potencia motor de husillo: 5,5 H.P.
Freno en: husillo
Interfaz de usuario con pantalla: Soft Touch de 6"
Alimentación eléctrica: trifásica
Longitud: 2.300 mm
Altura: 1.850 mm
Profundidad: 900 mm
[Ru-02/3]
Diámetro máximo sobre bancada: 400 mm
Longitud máxima entre puntas: 700 mm
Velocidad mínima de rotación: 15 rpm
Velocidad máxima de rotación: 420 rpm
Cantidad máxima de derivaciones: 12
Cantidad máxima de espiras: 9.999 (*)
Paso de devanado mín. / máx.: 0,15 / 25 mm
Precisión del devanador: 0,01 mm
Mecánica del devanador: motor paso a paso
Potencia motor de husillo: 4 HP a 1.500 rpm
Torque máximo disponible: 8 Kgm
Freno electromagnético en: motor
Interfaz de usuario: pantalla + teclado
Alimentación eléctrica: 3x380 Vca + N 50 Hz
Conexión a tierra segura: requiere
Consumo eléctrico estimado: 5 Kw
Fijación (cantidad-diámetro): 4 x 12 mm
Permite platos monta bobina: Sí
Longitud aproximada: 1.800 mm
Altura aproximada: 1.600 mm
Profundidad aproximada: 900 mm
Peso aproximado: 480 kg
Avance máx. del devanador a 10 rpm (potenciómetro en mínimo): 25 mm por vuelta
Avance máx. del devanador a 80 rpm: 25 mm por vuelta
Avance máx. del devanador a 110 rpm: 20 mm por vuelta
Avance máx. del devanador a 210 rpm: 10 mm por vuelta
Avance máx. del devanador a 350 rpm: 7 mm por vuelta
Avance máx. del devanador a 420 rpm (potenciómetro en máximo): 6 mm por vuelta
(*) Contando las vueltas con un decimal. Sin decimal, el total de espiras es de 99.999.
[Fo-02/3]
[Di-04/15/2]
[BM 28-40-15]
Diámetro máximo de bobina: 280 mm
Longitud máxima entre puntas: 400 mm
Velocidad mínima de rotación: 40 rpm
Velocidad máxima de rotación: 750 rpm
Cantidad máxima de derivaciones: 14
Cantidad máxima de espiras: 9999
Paso de devanado mín. / máx.: 0,10 – 2,5 mm
Mecánica del devanador: motor paso a paso
Potencia motor de husillo: 1,5 HP a 900 rpm
Relación motor / husillo: 1 a 1
Torque máximo disponible: 1,2 Kgm
Capacidad de arrastre en diámetro máx.: 10 Kg
Peso máximo de bobina: 30 Kg
Freno electromagnético: motor
Interfaz de usuario con pantalla: Display + teclado
Alimentación eléctrica: 220 Vca + N (50 Hz)
Conexión a tierra segura: requiere
Consumo eléctrico: 1,5 Kw
Fijación (cantidad-diámetro): 4 x 10 mm
Longitud aproximada: 1.120 mm
Altura aproximada: 650 mm
Profundidad aproximada: 400 mm', 'Carga de datos: por pantalla, donde se ingresan datos como ser la cantidad de espiras a cada derivación; curva de aceleración; velocidad máxima de giro; diámetro del material a bobinar; número de espiras por capa; etc.

Bobinado: posee un devanador de material que está “enclavijado” electrónicamente con el giro del husillo, y avanza según el ancho del material (dato que se carga por pantalla). Dicho devanador puede trabajar entre topes para la longitud de cada capa de bobinado o bien por número de espiras por capa. En este caso, dos vueltas antes de llegar al número de espira seteado la máquina anula el pedal y entra en una curva de frenado deteniendo el giro en la espira correspondiente. Lo mismo sucede cuando llega al número de espiras correspondiente a cada derivación, emitiendo en ambos casos una señal luminosa de aviso.

Durante los preparativos de la bobina, la máquina está en marcha lenta (avante o retroceso), para permitir los ajustes necesarios. Al pulsar el botón “marcha” la máquina queda lista para bobinar en modo automático. Lo hará pisando el pedal correspondiente o bien pulsando el botón de automático (libera al operario). Al llegar a la espira correspondiente la máquina se detiene y el pedal queda solo en marcha lenta para permitir la colocación de aislaciones. Pulsando nuevamente “marcha” se continúa el bobinado.

Emergencia: al pulsar el botón correspondiente la máquina se detiene con su máxima capacidad de frenado, indicando con una señal luminosa intermitente. Solo permanece activo el pedal de marcha lenta.

Características de seteo y funcionamiento (el programa es el mismo para todas nuestras máquinas bobinadoras):
- Velocidad máxima de giro en el eje.
- Diámetro de alambre.
- Modificación de diámetro de alambre durante el bobinado.
- N° de espiras por capa.
- Modificación de cantidad de espiras por capa durante el bobinado.
- N° de espiras totales.
- Cantidad de espiras a cada derivación.
- Parada intermedia en cada capa (separadores de cinta).
- Sentido de giro de la bobina (horario – antihorario).
- Guardado en memoria de las recetas de bobinas.
- Bobinado por pedal o automático con pulsador.
- Habilitación / parada del devanador automático.
- Corrección de la posición del devanador durante el bobinado.
- Mantenimiento de los parámetros del bobinado en caso de corte de energía.
- Información en pantalla del proceso de bobinado.
- Mantenimiento de la tensión del alambre (anti-cabeceo).
- Arranque y desaceleración progresiva.
- Posibilidad de realizar dos bobinados, con puesta a cero intermedia.', 'maquina-bobinadora-automatica-1.webp', '["maquina-bobinadora-automatica-1.webp", "bobinadora-devanador-ru-02-3-1.webp", "bobinadora-devanador-ru-02-3-2.webp", "bobinadora-devanador-ru-02-3-3.webp", "bobinadora-devanador-ru-02-3-4.webp", "bobinadora-devanador-panel.webp"]', 3, 1) ON DUPLICATE KEY UPDATE nombre=VALUES(nombre), descripcion=VALUES(descripcion), caracteristicas=VALUES(caracteristicas), como_funciona=VALUES(como_funciona), imagen=VALUES(imagen), galeria=VALUES(galeria), orden=VALUES(orden), publicado=VALUES(publicado);
INSERT INTO productos (slug, nombre, descripcion, caracteristicas, como_funciona, imagen, galeria, orden, publicado) VALUES ('bobinadora-de-mesa', 'Bobinadora de mesa', 'A nuestra probada serie de máquinas bobinadoras hemos incorporado un modelo de máquina semi-automática, de mesa, para realizar los bobinados de transformadores eléctricos, especialmente desarrollada para bobinas de pequeños tamaños (tipo “rurales” o capacitores).

Posee un sistema automático para el devanado del material a bobinar. El programa es el mismo para todas nuestras máquinas bobinadoras.', '[BM 28-40-15]
Diámetro máximo de bobina: 280 mm
Longitud máxima entre puntas: 400 mm
Velocidad mínima de rotación: 40 rpm
Velocidad máxima de rotación: 750 rpm
Cantidad máxima de derivaciones: 14
Cantidad máxima de espiras: 9999
Paso de devanado mín. / máx.: 0,10 – 2,5 mm
Mecánica del devanador: motor paso a paso
Potencia motor de husillo: 1,5 HP a 900 rpm
Relación motor / husillo: 1 a 1
Torque máximo disponible: 1,2 Kgm
Capacidad de arrastre en diámetro máx.: 10 Kg
Peso máximo de bobina: 30 Kg
Freno electromagnético: motor
Interfaz de usuario con pantalla: Display + teclado
Alimentación eléctrica: 220 Vca + N (50 Hz)
Conexión a tierra segura: requiere
Consumo eléctrico: 1,5 Kw
Fijación (cantidad-diámetro): 4 x 10 mm
Longitud aproximada: 1.120 mm
Altura aproximada: 650 mm
Profundidad aproximada: 400 mm', 'Características de seteo y funcionamiento:
- Velocidad máxima de giro en el eje.
- Diámetro de alambre.
- Modificación de diámetro de alambre durante el bobinado.
- N° de espiras por capa.
- Modificación de cantidad de espiras por capa durante el bobinado.
- N° de espiras totales.
- Cantidad de espiras a cada derivación.
- Parada intermedia en cada capa (separadores de cinta).
- Sentido de giro de la bobina (horario – antihorario).
- Guardado en memoria de las recetas de bobinas.
- Bobinado por pedal o automático con pulsador.
- Habilitación / parada del devanador automático.
- Corrección de la posición del devanador durante el bobinado.
- Mantenimiento de los parámetros del bobinado en caso de corte de energía.
- Información en pantalla del proceso de bobinado.
- Mantenimiento de la tensión del alambre (anti-cabeceo).
- Arranque y desaceleración progresiva.
- Posibilidad de realizar dos bobinados, con puesta a cero intermedia.

Garantía: seis meses por defecto de construcción.', 'bobinadora-de-mesa-3.webp', '["bobinadora-de-mesa-1.webp", "bobinadora-de-mesa-2.webp", "bobinadora-de-mesa-3.webp", "bobinadora-de-mesa-4.webp", "bobinadora-de-mesa-5.webp"]', 4, 1) ON DUPLICATE KEY UPDATE nombre=VALUES(nombre), descripcion=VALUES(descripcion), caracteristicas=VALUES(caracteristicas), como_funciona=VALUES(como_funciona), imagen=VALUES(imagen), galeria=VALUES(galeria), orden=VALUES(orden), publicado=VALUES(publicado);
INSERT INTO productos (slug, nombre, descripcion, caracteristicas, como_funciona, imagen, galeria, orden, publicado) VALUES ('checkweiger', 'Checkweiger', 'Eficaz máquina automática para el control y descarte de envases que estén fuera del peso requerido.

Asegura que el producto entregado esté según lo indicado y evita los reclamos comerciales o pérdidas por sobrepeso.', 'Según los requerimientos puede:
Ser construida en acero pintado o en acero inoxidable.
Poseer contenedor de productos descartados.
Poseer indicador totalizador de envases fallados.
Contar con una salida para interconexión a P.C.', 'La máquina automática para el control de peso de productos envasados está diseñada para ser instalada en la línea de producción; más precisamente al final de la misma, y previa al envío a depósito. Se construye de acuerdo al tipo y peso de los envases a controlar.

La máquina verifica el peso del producto, descartando los que están por arriba y/o debajo del peso estipulado. De esta forma se evita enviar al mercado productos por debajo de lo indicado en la etiqueta, y también los que exceden el peso (evitando pérdidas por sobrepeso).', 'checkweiger-4.webp', '["checkweiger-1.webp", "checkweiger-2.webp", "checkweiger-3.webp", "checkweiger-4.webp", "checkweiger-5.webp"]', 5, 1) ON DUPLICATE KEY UPDATE nombre=VALUES(nombre), descripcion=VALUES(descripcion), caracteristicas=VALUES(caracteristicas), como_funciona=VALUES(como_funciona), imagen=VALUES(imagen), galeria=VALUES(galeria), orden=VALUES(orden), publicado=VALUES(publicado);
INSERT INTO productos (slug, nombre, descripcion, caracteristicas, como_funciona, imagen, galeria, orden, publicado) VALUES ('balanza-llenadora', 'Balanza llenadora', 'Máquina llenadora de bolsas, de alta velocidad de llenado, eficiente, precisa y confiable.

Es un equipo diseñado para el dosificado y llenado de bolsas con materiales granulados secos, como ser: pellets de P.V.C. o similares; alimentos balanceados; harinas; rebozador; etc. Puede ser utilizado para llenar bolsas valvuladas o abiertas.', 'Control integrado totalmente digital, con sensor de carga y tornillo alimentador, más variador electrónico de velocidad del motor, que permite programar distintos caudales para el llenado.
Alimentación gravimétrica del producto desde silo, tolva, big-bag, etc.
Panel de operaciones estanco tipo IP-54 con teclado a membrana, y comandos industriales de alta resistencia para arranque y parada del ciclo (con «stand-by»). Display digital indicador del peso y de la operación al instante.
Chasis en acero SAE 1020 pintado en Epoxi; con pico llenador en acero inoxidable.
Opcionales: corrección automática de la dosificación; contador / acumulador de pesadas en el display; transferencia de datos a PC, vía RS-232C o red RS-485; tolva de lecho fluido; equipo cargador en acero inoxidable.
Dimensiones: alto 1.700 mm · ancho 450 mm · profundidad 1.600 mm.', 'Estos dosificadores gravimétricos, ya sean para bolsas abiertas o valvuladas, pueden ser de llenado directo (la balanza pesa en la medida que se llena la bolsa), o de llenado indirecto. En este caso el pesaje es en un paso intermedio, y luego el equipo cargador llena la bolsa con el material ya pesado.', 'balanza-llenadora-4.webp', '["balanza-llenadora-1.webp", "balanza-llenadora-2.webp", "balanza-llenadora-3.webp", "balanza-llenadora-4.webp", "balanza-llenadora-5.webp", "balanza-llenadora-6.webp", "balanza-llenadora-7.webp"]', 6, 1) ON DUPLICATE KEY UPDATE nombre=VALUES(nombre), descripcion=VALUES(descripcion), caracteristicas=VALUES(caracteristicas), como_funciona=VALUES(como_funciona), imagen=VALUES(imagen), galeria=VALUES(galeria), orden=VALUES(orden), publicado=VALUES(publicado);
INSERT INTO productos (slug, nombre, descripcion, caracteristicas, como_funciona, imagen, galeria, orden, publicado) VALUES ('forradora-de-tres-cabezales', 'Forradora de tres cabezales', 'Máquina diseñada para el forrado o empapelado de alambres y/o planchuelas usadas en la confección de bobinas de transformadores, capaz de colocar hasta cuatro papeles por cada uno de los tres cabezales que posee.

Tiene la propiedad de poder conformar “binatos” en una sola operación. De fácil manejo; es muy versátil y de gran producción.', 'La máquina posee tres cabezales forradores, cada uno de los cuales puede albergar hasta cuatro rollos de papel. Los mismos serán montados en sendos soportes con freno (regulables en tensión) y posee un sistema electrónico de parada automática de modo tal de detener la marcha en caso del corte o finalización del papel de forrado.
Los rollos de papel a utilizar para el forrado pueden ser de hasta 280 mm de diámetro y para el recambio de los rollos de papel no es necesario el corte del material a forrar.
La velocidad de giro de los cabezales forradores podrá variarse electrónicamente (y de forma independiente); así como también la velocidad de avance del material.', 'En el ingreso del material a forrar está instalado un sistema enderezador del material, y a la entrada y salida de los platos posee guiadores para mantener en posición el material a forrar.

Para el conformado de binatos, el primer cabezal forra uno de los conductores, luego del cual se adiciona la segunda planchuela, de forma superpuesta. Así superpuestas, las planchuelas pasan por los dos siguientes cabezales, los cuales pueden colocar hasta cuatro capas de papel cada uno. Las velocidades de giro de los cabezales, como así también el sentido de giro, se pueden variar de forma independiente.

Los cabezales tienen una cobertura de forma tal que impide al operario ingresar sus manos estando la máquina en funcionamiento. Al abrir alguna de las puertas de protección, la máquina se detiene en situación de emergencia.

El material es traccionado con un sistema tipo “oruga”, para evitar los endurecimientos propios de hacerlo girar sobre una rueda de tracción.

El devanador admite un carretel cuyo diámetro menor es de 480 mm, diámetro mayor 1000 mm y un ancho máximo de 350 mm. Nuestro sistema de devanador mantiene fija la línea de avance de la planchuela y mueve el carretel, evitando endurecimientos del material forrado. La capacidad máxima de peso a soportar en el carrete de devanado es de 250 kg. El devanador posee un embrague para mantener constante la tensión del material a devanar.

El ancho a devanar (ancho del interior del carretel) se puede regular manualmente de forma práctica y sencilla. También permite regular el paso del devanado, lo que se realiza desde la pantalla del tablero. En la pantalla también se pueden setear los metros a forrar y se visualiza el totalizador de metros forrados.', 'forradora-de-tres-cabezales-2.webp', '["forradora-de-tres-cabezales-1.webp", "forradora-de-tres-cabezales-2.webp", "forradora-de-tres-cabezales-3.webp", "forradora-de-tres-cabezales-4.webp", "forradora-de-tres-cabezales-5.webp", "forradora-de-tres-cabezales-6.webp", "forradora-de-tres-cabezales-7.webp"]', 7, 1) ON DUPLICATE KEY UPDATE nombre=VALUES(nombre), descripcion=VALUES(descripcion), caracteristicas=VALUES(caracteristicas), como_funciona=VALUES(como_funciona), imagen=VALUES(imagen), galeria=VALUES(galeria), orden=VALUES(orden), publicado=VALUES(publicado);
INSERT INTO noticias (slug, titulo, cuerpo, fecha, publicado) VALUES ('nuevo-sitio-web', 'Estrenamos sitio web', 'Renovamos nuestro sitio para que sea más fácil conocer nuestros productos, desarrollos a medida y novedades.

Desde esta sección vamos a compartir noticias cortas sobre nuestro trabajo.', '2026-11-27', 1) ON DUPLICATE KEY UPDATE titulo=VALUES(titulo), cuerpo=VALUES(cuerpo), fecha=VALUES(fecha), publicado=VALUES(publicado);
COMMIT;
