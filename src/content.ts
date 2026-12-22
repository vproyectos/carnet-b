// Todo el texto del sitio vive aquí: temas, preguntas, chuletas y copy.
// Los componentes solo leen de este archivo.

/** Dibujos disponibles en src/components/Art.tsx. */
export type VisualKey =
  | 'stop'
  | 'yield'
  | 'roundabout'
  | 'crosswalk'
  | 'trafficLight'
  | 'noEntry'
  | 'speed'
  | 'noOvertake'
  | 'priority'
  | 'danger'
  | 'rightOnly'
  | 'highway'
  | 'city'
  | 'car'
  | 'wheel'
  | 'brake'
  | 'belt'
  | 'beer'
  | 'phone'
  | 'sleep'
  | 'rain'
  | 'fog'
  | 'snow'
  | 'tunnel'
  | 'key'
  | 'oil'
  | 'battery'
  | 'triangle'
  | 'vest'
  | 'firstAid'
  | 'siren'
  | 'bike'
  | 'child'
  | 'truck'
  | 'cargo'
  | 'clock'
  | 'heart'
  | 'seat'
  | 'steering'
  | 'eye'
  | 'pill'
  | 'radar'
  | 'helmet'
  | 'lights'
  | 'road'
  | 'cone'

export const brand = {
  name: 'Carnet B',
  tagline: 'Aprende el permiso B jugando. Poco texto, mucho dibujo.',
  short: 'El permiso B en dibujos, preguntas y chuletas.',
  footerCredit: 'Hecho para estudiar el permiso B sin aburrirte',
  footerNote: 'Sin cuenta y sin anuncios. Tu progreso se guarda en este navegador.',
  source: 'Temario basado en el manual del permiso B de la DGT',
  sourceUrl: 'https://vialtest.com/manual-del-conductor/permiso-B',
}

export const nav = [
  { to: '/play', label: 'Jugar' },
  { to: '/temas', label: 'Los 17 temas' },
  { to: '/chuletas', label: 'Chuletas' },
  { to: '/tutorial', label: 'Cómo jugar' },
] as const

export const footerLinks = [
  { to: '/play', label: 'Jugar' },
  { to: '/temas', label: 'Los 17 temas' },
  { to: '/chuletas', label: 'Chuletas' },
  { to: '/tutorial', label: 'Cómo jugar' },
] as const

/* ------------------------------------------------------------------ */
/*  Temas                                                              */
/* ------------------------------------------------------------------ */

export const categories = [
  { id: 'all', label: 'Todos' },
  { id: 'coche', label: 'El coche' },
  { id: 'vias', label: 'Las vías' },
  { id: 'normas', label: 'Normas' },
  { id: 'senales', label: 'Señales' },
  { id: 'seguridad', label: 'Seguridad' },
] as const

export type FilterId = (typeof categories)[number]['id']
export type CategoryId = Exclude<FilterId, 'all'>

export const categoryLabel: Record<CategoryId, string> = {
  coche: 'El coche',
  vias: 'Las vías',
  normas: 'Normas',
  senales: 'Señales',
  seguridad: 'Seguridad',
}

export { temas } from './temas'
export type { Essential, Tema } from './temas'

export const temasPage = {
  title: 'Los 17 temas',
  intro: 'Lo esencial de cada tema en fichas con dibujo. Toca uno para repasarlo y practicarlo.',
  filterLabel: 'Filtrar por categoría',
  practiced: (ok: number, total: number) => `${ok}/${total} aciertos`,
  unpracticed: 'Sin practicar',
  open: 'Ver tema',
  modalEssentials: 'Apuntes del tema',
  modalTip: 'Truco para recordarlo',
  practice: 'Practicar este tema',
  allTemas: 'Jugar con todos los temas',
  close: 'Cerrar',
  empty: 'No hay temas en esta categoría.',
}

/* ------------------------------------------------------------------ */
/*  Preguntas                                                          */
/* ------------------------------------------------------------------ */

export type Question = {
  id: string
  tema: number
  visual: VisualKey
  /** Texto o número que se pinta dentro del dibujo (p. ej. la velocidad). */
  value?: string
  prompt: string
  options: string[]
  answer: number
  why: string
}

export const questions: Question[] = [
  // Tema 1 · Tipos de vehículos
  { id: 't1-1', tema: 1, visual: 'car', value: '3.500 kg', prompt: '¿Cuánto puede pesar como máximo un turismo con el permiso B?', options: ['3.500 kg', '2.500 kg', '4.250 kg'], answer: 0, why: 'El permiso B permite turismos de hasta 3.500 kg y 9 plazas.' },
  { id: 't1-2', tema: 1, visual: 'car', prompt: '¿Cuántas plazas, incluida la del conductor, puede tener un vehículo de permiso B?', options: ['5', '9', '7'], answer: 1, why: 'Hasta 9 plazas, contando la del conductor.' },
  { id: 't1-3', tema: 1, visual: 'wheel', prompt: '¿Qué es un ciclomotor?', options: ['Un coche pequeño', 'Una moto de 125 cc', 'Un vehículo de hasta 50 cc y 45 km/h'], answer: 2, why: 'Ciclomotor: motor de hasta 50 cc y velocidad máxima de 45 km/h.' },
  { id: 't1-4', tema: 1, visual: 'key', value: '3 años', prompt: 'Con el permiso B, ¿cuándo puedes llevar una moto de 125 cc?', options: ['A los 3 años de tener el B', 'Desde el primer día', 'Nunca con el B'], answer: 0, why: 'Hacen falta 3 años de antigüedad con el permiso B.' },

  // Tema 2 · Uso de las vías públicas
  { id: 't2-1', tema: 2, visual: 'highway', prompt: '¿Quiénes NO pueden entrar en una autopista?', options: ['Turismos y motos', 'Peatones, ciclistas y ciclomotores', 'Furgonetas'], answer: 1, why: 'La autopista es solo para vehículos a motor rápidos.' },
  { id: 't2-2', tema: 2, visual: 'speed', value: '60', prompt: '¿Cuál es la velocidad mínima en autopista para un turismo?', options: ['50 km/h', '60 km/h', '80 km/h'], answer: 1, why: 'En autopista y autovía no se circula por debajo de 60 km/h.' },
  { id: 't2-3', tema: 2, visual: 'road', prompt: 'En una vía con varios carriles, ¿por cuál se circula normalmente?', options: ['Por el derecho', 'Por el izquierdo', 'Por el central'], answer: 0, why: 'El carril derecho es el carril normal de circulación.' },
  { id: 't2-4', tema: 2, visual: 'cone', prompt: '¿Se puede dar marcha atrás en una autovía?', options: ['Sí, si hay poco tráfico', 'Sí, para volver a una salida', 'No, está prohibido'], answer: 2, why: 'En autopista y autovía la marcha atrás está prohibida siempre.' },

  // Tema 3 · Velocidad
  { id: 't3-1', tema: 3, visual: 'speed', value: '120', prompt: 'Turismo en autopista. ¿Cuál es la velocidad máxima?', options: ['120 km/h', '110 km/h', '130 km/h'], answer: 0, why: 'Autopista y autovía: máximo 120 km/h.' },
  { id: 't3-2', tema: 3, visual: 'speed', value: '90', prompt: 'Turismo en carretera convencional. ¿Cuál es la velocidad máxima?', options: ['100 km/h', '90 km/h', '80 km/h'], answer: 1, why: 'Carretera convencional: máximo 90 km/h.' },
  { id: 't3-3', tema: 3, visual: 'city', value: '50', prompt: 'En ciudad, calle con dos sentidos. ¿Cuál es la velocidad máxima?', options: ['30 km/h', '20 km/h', '50 km/h'], answer: 2, why: 'En vía urbana con dos sentidos: máximo 50 km/h.' },
  { id: 't3-4', tema: 3, visual: 'speed', value: '30', prompt: 'En ciudad, calle de un solo sentido. ¿Cuál es la velocidad máxima?', options: ['30 km/h', '50 km/h', '40 km/h'], answer: 0, why: 'Calle de un único sentido: máximo 30 km/h.' },
  { id: 't3-5', tema: 3, visual: 'brake', prompt: 'Si duplicas la velocidad, la distancia de frenado…', options: ['Se duplica', 'Se multiplica por 4', 'No cambia'], answer: 1, why: 'Al doble de velocidad, la distancia de frenado se multiplica por 4.' },

  // Tema 4 · Maniobras
  { id: 't4-1', tema: 4, visual: 'road', prompt: '¿Por qué lado se adelanta?', options: ['Por la derecha', 'Por la izquierda', 'Da igual'], answer: 1, why: 'La regla general es adelantar por la izquierda.' },
  { id: 't4-2', tema: 4, visual: 'crosswalk', prompt: '¿Dónde está prohibido adelantar?', options: ['En rectas con visibilidad', 'En autovías', 'En curvas sin visibilidad y pasos a nivel'], answer: 2, why: 'Sin visibilidad o en pasos a nivel y cebras, no se adelanta.' },
  { id: 't4-3', tema: 4, visual: 'bike', prompt: '¿Qué distancia lateral dejas al adelantar a un ciclista?', options: ['1,5 m', '0,5 m', '3 m'], answer: 0, why: 'Deja al menos 1,5 m de distancia lateral al ciclista.' },
  { id: 't4-4', tema: 4, visual: 'eye', prompt: 'Antes de cambiar de carril…', options: ['Solo pongo el intermitente', 'Espejos, intermitente y miro el ángulo muerto', 'Solo miro el espejo interior'], answer: 1, why: 'Mira los espejos, señala con el intermitente y comprueba el ángulo muerto.' },
  { id: 't4-5', tema: 4, visual: 'car', prompt: 'Al estacionar en una bajada…', options: ['Giro las ruedas hacia el bordillo', 'Giro las ruedas hacia la calzada', 'No hace falta freno de mano'], answer: 0, why: 'En bajada, las ruedas hacia el bordillo; en subida, hacia fuera.' },

  // Tema 5 · Prioridad de paso
  { id: 't5-1', tema: 5, visual: 'stop', prompt: 'Llegas a un STOP. ¿Qué haces?', options: ['Reduzco y paso', 'Solo paro si viene alguien', 'Paro siempre y cedo el paso'], answer: 2, why: 'El STOP obliga a detenerse siempre y ceder el paso.' },
  { id: 't5-2', tema: 5, visual: 'yield', prompt: 'La señal de ceda el paso tiene forma de…', options: ['Triángulo invertido', 'Círculo rojo', 'Rombo amarillo'], answer: 0, why: 'Ceda el paso: triángulo con el vértice hacia abajo.' },
  { id: 't5-3', tema: 5, visual: 'roundabout', prompt: 'En una rotonda, ¿quién tiene prioridad?', options: ['El que entra', 'El que ya circula dentro', 'El más rápido'], answer: 1, why: 'Quien entra en la rotonda debe ceder el paso.' },
  { id: 't5-4', tema: 5, visual: 'priority', prompt: 'Cruce sin señales. ¿A quién cedes el paso?', options: ['Al que viene por la izquierda', 'Al que viene por la derecha', 'Al vehículo más grande'], answer: 1, why: 'Sin señales, se cede el paso al que viene por la derecha.' },
  { id: 't5-5', tema: 5, visual: 'siren', prompt: 'Se acerca una ambulancia con sirena.', options: ['Acelero para no estorbar', 'Sigo igual', 'Me aparto a la derecha y paro si hace falta'], answer: 2, why: 'Facilita siempre el paso a los vehículos de emergencia.' },

  // Tema 6 · Transporte de personas y mercancías
  { id: 't6-1', tema: 6, visual: 'belt', prompt: '¿Quién debe llevar cinturón de seguridad?', options: ['Todos los ocupantes', 'Solo el conductor', 'Solo los de delante'], answer: 0, why: 'El cinturón es obligatorio en todos los asientos.' },
  { id: 't6-2', tema: 6, visual: 'child', value: '135 cm', prompt: '¿Hasta qué estatura necesita un niño silla infantil?', options: ['Hasta 100 cm', 'Hasta 135 cm', 'Hasta 160 cm'], answer: 1, why: 'Por debajo de 135 cm, sistema de retención infantil adecuado.' },
  { id: 't6-3', tema: 6, visual: 'cargo', prompt: 'La carga que llevas en el coche…', options: ['Puede sobresalir por delante', 'No hace falta sujetarla', 'No puede tapar luces ni matrícula'], answer: 2, why: 'La carga va sujeta y sin tapar luces, matrícula ni señales.' },
  { id: 't6-4', tema: 6, visual: 'car', prompt: '¿Cuántas personas pueden ir en un turismo de 5 plazas?', options: ['5, ni una más', '6 si caben', 'Las que quepan'], answer: 0, why: 'No se puede superar el número de plazas autorizadas.' },

  // Tema 7 · Alumbrado y señalización óptica
  { id: 't7-1', tema: 7, visual: 'lights', prompt: 'Luces cortas (de cruce). ¿Cuál es su alcance?', options: ['40 m', '100 m', '150 m'], answer: 0, why: 'Las luces cortas alcanzan unos 40 m.' },
  { id: 't7-2', tema: 7, visual: 'lights', prompt: 'Luces largas (de carretera). ¿Cuál es su alcance?', options: ['60 m', '100 m', '40 m'], answer: 1, why: 'Las luces largas alcanzan unos 100 m.' },
  { id: 't7-3', tema: 7, visual: 'fog', prompt: 'Con niebla densa, ¿qué luces usas?', options: ['Largas', 'Solo posición', 'Cortas + antiniebla delantera y trasera'], answer: 2, why: 'Con niebla: cortas y antiniebla. Las largas se reflejan.' },
  { id: 't7-4', tema: 7, visual: 'tunnel', prompt: '¿Qué luces llevas dentro de un túnel?', options: ['Cortas', 'Largas', 'Ninguna'], answer: 0, why: 'En túnel, luces cortas siempre.' },
  { id: 't7-5', tema: 7, visual: 'car', prompt: 'Una luz blanca encendida en la parte de atrás es…', options: ['Luz de freno', 'Luz de marcha atrás', 'Intermitente'], answer: 1, why: 'Marcha atrás: blanca. Freno: roja. Intermitente: naranja.' },

  // Tema 8 · Señales de circulación
  { id: 't8-1', tema: 8, visual: 'noEntry', prompt: '¿Qué significa esta señal?', options: ['Prohibido entrar', 'Obligatorio seguir', 'Peligro'], answer: 0, why: 'Círculo rojo con barra blanca: prohibido entrar.' },
  { id: 't8-2', tema: 8, visual: 'danger', prompt: 'Señal triangular con el vértice hacia arriba. ¿Qué indica?', options: ['Prohibición', 'Obligación', 'Peligro'], answer: 2, why: 'Triángulo: señal de peligro.' },
  { id: 't8-3', tema: 8, visual: 'rightOnly', prompt: 'Señal circular azul. ¿Qué indica?', options: ['Obligación', 'Prohibición', 'Peligro'], answer: 0, why: 'Círculo azul: obligación.' },
  { id: 't8-4', tema: 8, visual: 'trafficLight', prompt: '¿Qué manda más?', options: ['El semáforo', 'El agente', 'La señal vertical'], answer: 1, why: 'Orden: agente, semáforo, señal vertical y marca vial.' },
  { id: 't8-5', tema: 8, visual: 'priority', prompt: '¿Qué significa el rombo amarillo?', options: ['Ceda el paso', 'STOP', 'Prioridad en el cruce'], answer: 2, why: 'Rombo amarillo: tienes prioridad en las intersecciones.' },
  { id: 't8-6', tema: 8, visual: 'noOvertake', prompt: '¿Qué prohíbe esta señal?', options: ['Adelantar', 'Girar a la derecha', 'Parar'], answer: 0, why: 'Círculo con dos coches: prohibido adelantar.' },

  // Tema 9 · El permiso de conducir
  { id: 't9-1', tema: 9, visual: 'key', prompt: '¿Cuál es la edad mínima para el permiso B?', options: ['17 años', '18 años', '21 años'], answer: 1, why: 'El permiso B se puede sacar a los 18 años.' },
  { id: 't9-2', tema: 9, visual: 'steering', prompt: '¿Cuántos puntos tiene el carnet por puntos?', options: ['8', '15', '12'], answer: 2, why: 'Todos los conductores empiezan con 12 puntos.' },
  { id: 't9-3', tema: 9, visual: 'car', prompt: 'Hasta los 65 años, el permiso B es válido…', options: ['10 años', '5 años', '2 años'], answer: 0, why: 'Validez de 10 años hasta los 65; después, cada 5 años.' },
  { id: 't9-4', tema: 9, visual: 'clock', value: 'ITV', prompt: 'Un turismo nuevo. ¿Cuándo pasa la primera ITV?', options: ['A los 2 años', 'A los 4 años', 'Cada año'], answer: 1, why: 'Primera ITV a los 4 años; luego cada 2 hasta los 10.' },
  { id: 't9-5', tema: 9, visual: 'road', prompt: '¿Qué documento NO hace falta llevar en el coche?', options: ['El seguro', 'La ficha técnica', 'El recibo del taller'], answer: 2, why: 'Obligatorios: permiso, permiso de circulación, ficha técnica, seguro e ITV.' },

  // Tema 10 · Estado físico del conductor
  { id: 't10-1', tema: 10, visual: 'beer', prompt: 'Conductor novel: tasa máxima de alcohol en aire espirado.', options: ['0,15 mg/l', '0,25 mg/l', '0,5 mg/l'], answer: 0, why: 'Novatos y profesionales: 0,15 mg/l en aire (0,3 g/l en sangre).' },
  { id: 't10-2', tema: 10, visual: 'beer', prompt: 'Tasa general de alcohol en aire espirado.', options: ['0,15 mg/l', '0,25 mg/l', '0,60 mg/l'], answer: 1, why: 'General: 0,25 mg/l en aire (0,5 g/l en sangre).' },
  { id: 't10-3', tema: 10, visual: 'sleep', prompt: 'Empiezas a notar sueño al volante.', options: ['Abro la ventana y sigo', 'Bebo café y sigo', 'Paro y descanso'], answer: 2, why: 'El café no quita el sueño. Para y descansa.' },
  { id: 't10-4', tema: 10, visual: 'phone', prompt: 'Para usar el móvil en el coche…', options: ['Solo con manos libres y sin distraerte', 'Puedo sujetarlo con la mano', 'Puedo escribir despacio'], answer: 0, why: 'No se puede sujetar el móvil con la mano.' },
  { id: 't10-5', tema: 10, visual: 'clock', value: '2 h', prompt: '¿Cada cuánto conviene parar en un viaje largo?', options: ['Cada 5 horas', 'Cada 2 horas', 'Solo para repostar'], answer: 1, why: 'Haz una parada y estira las piernas cada 2 horas.' },

  // Tema 11 · Los demás usuarios
  { id: 't11-1', tema: 11, visual: 'crosswalk', prompt: 'Un peatón va a cruzar por el paso de cebra.', options: ['Le dejas pasar', 'Tocas el claxon', 'Pasas primero'], answer: 0, why: 'En el paso de cebra, el peatón siempre tiene prioridad.' },
  { id: 't11-2', tema: 11, visual: 'bike', value: '1,5 m', prompt: 'Adelantas a un ciclista. Debes dejar…', options: ['1 m', '1,5 m', '0,5 m'], answer: 1, why: 'Distancia lateral mínima de 1,5 m al adelantar a un ciclista.' },
  { id: 't11-3', tema: 11, visual: 'siren', prompt: 'Ves un vehículo de emergencia con luces y sirena.', options: ['Sigues como vas', 'Te pegas detrás de él', 'Le facilitas el paso'], answer: 2, why: 'Apártate a la derecha y facilita el paso.' },
  { id: 't11-4', tema: 11, visual: 'child', prompt: 'Un autobús escolar está parado.', options: ['Extrema la precaución: pueden bajar niños', 'Adelanta rápido', 'Toca el claxon'], answer: 0, why: 'Los niños pueden cruzar sin mirar. Mucha precaución.' },
  { id: 't11-5', tema: 11, visual: 'wheel', prompt: 'Una persona con silla de ruedas va a cruzar.', options: ['No tiene prioridad', 'Tiene prioridad', 'Solo en la acera'], answer: 1, why: 'Las personas con movilidad reducida tienen prioridad.' },

  // Tema 12 · Visibilidad y peligros de la vía
  { id: 't12-1', tema: 12, visual: 'fog', prompt: 'Con niebla, ¿qué luces NO debes usar?', options: ['Largas', 'Cortas', 'Antiniebla'], answer: 0, why: 'Las largas se reflejan en la niebla y deslumbran.' },
  { id: 't12-2', tema: 12, visual: 'rain', prompt: 'Sientes aquaplaning: el coche flota sobre el agua.', options: ['Freno a fondo', 'Suelta el acelerador sin frenar', 'Giro el volante'], answer: 1, why: 'No frenes ni gires. Suelta el acelerador y sujeta el volante.' },
  { id: 't12-3', tema: 12, visual: 'tunnel', prompt: 'Entras en un túnel. ¿Qué haces?', options: ['Enciendo las largas', 'Paro dentro si hay atasco', 'Quito las gafas de sol y pongo cortas'], answer: 2, why: 'En túnel: luces cortas y buena visibilidad.' },
  { id: 't12-4', tema: 12, visual: 'snow', prompt: 'Vas a cruzar una zona nevada. ¿Qué llevas?', options: ['Cadenas o neumáticos de invierno', 'Nada especial', 'Solo la luz de posición'], answer: 0, why: 'Con nieve o hielo, cadenas o neumáticos de invierno.' },
  { id: 't12-5', tema: 12, visual: 'eye', prompt: 'Te deslumbra un coche que viene de frente.', options: ['Miro sus faros fijamente', 'Miro a la derecha y reduzco', 'Acelero para cruzarme antes'], answer: 1, why: 'Aparta la vista a la derecha, reduce y usa cortas.' },

  // Tema 13 · Adherencia, neumáticos y frenos
  { id: 't13-1', tema: 13, visual: 'wheel', value: '1,6 mm', prompt: 'Dibujo mínimo de un neumático de turismo.', options: ['1,6 mm', '1 mm', '3 mm'], answer: 0, why: 'La profundidad mínima del dibujo es 1,6 mm.' },
  { id: 't13-2', tema: 13, visual: 'wheel', prompt: '¿Cuándo se mide la presión de los neumáticos?', options: ['En caliente', 'En frío', 'Después de rodar'], answer: 1, why: 'La presión se mide en frío, con los neumáticos parados.' },
  { id: 't13-3', tema: 13, visual: 'brake', prompt: '¿Qué hace el ABS?', options: ['Evita que las ruedas se bloqueen al frenar', 'Aumenta la velocidad', 'Aparca solo'], answer: 0, why: 'El ABS frena sin bloquear las ruedas y permite seguir girando.' },
  { id: 't13-4', tema: 13, visual: 'steering', prompt: 'Se revienta una rueda en marcha.', options: ['Freno de golpe', 'Giro bruscamente el volante', 'Sujeto el volante y suelto el acelerador'], answer: 2, why: 'Sujeta firme el volante, no frenes y deja reducir la velocidad.' },
  { id: 't13-5', tema: 13, visual: 'rain', prompt: 'Con la carretera mojada, la distancia de frenado…', options: ['Aumenta', 'Disminuye', 'No cambia'], answer: 0, why: 'Con lluvia hay menos agarre y se necesita más distancia.' },

  // Tema 14 · Seguridad y conducción económica
  { id: 't14-1', tema: 14, visual: 'wheel', prompt: 'Llevar los neumáticos con poca presión…', options: ['Ahorra combustible', 'Gasta más y se desgasta peor', 'Es más seguro'], answer: 1, why: 'Presión baja: más consumo, más desgaste y más riesgo.' },
  { id: 't14-2', tema: 14, visual: 'steering', prompt: 'Para consumir menos combustible…', options: ['Anticípate y usa marchas largas', 'Frena fuerte y acelera', 'Lleva el motor muy revolucionado'], answer: 0, why: 'Conducción suave y marchas largas: menos consumo.' },
  { id: 't14-3', tema: 14, visual: 'cargo', prompt: 'Llevas peso extra que no necesitas.', options: ['Es obligatorio', 'Ahorra combustible', 'Consume más'], answer: 2, why: 'Cuanto más peso, más consume el coche.' },
  { id: 't14-4', tema: 14, visual: 'seat', prompt: 'El reposacabezas debe estar…', options: ['A la altura de la cabeza', 'Muy bajo, en el cuello', 'No importa'], answer: 0, why: 'El reposacabezas se ajusta a la altura de la cabeza.' },
  { id: 't14-5', tema: 14, visual: 'brake', prompt: '¿Cuándo se gasta más combustible?', options: ['A velocidad constante', 'Con frenazos y aceleraciones bruscas', 'Con marchas largas'], answer: 1, why: 'Las frenadas y aceleraciones bruscas disparan el consumo.' },

  // Tema 15 · Sistemas ADAS
  { id: 't15-1', tema: 15, visual: 'radar', prompt: '¿Qué hace el control de crucero adaptativo (ACC)?', options: ['Aparca solo', 'Mantiene la distancia con el coche de delante', 'Cambia de carril solo'], answer: 1, why: 'El ACC ajusta la velocidad para mantener la distancia de seguridad.' },
  { id: 't15-2', tema: 15, visual: 'steering', prompt: '¿Qué hace el ESP?', options: ['Evita derrapes y pérdida de control', 'Frena solo en ciudad', 'Enciende las luces'], answer: 0, why: 'El ESP es el control de estabilidad: corrige derrapes.' },
  { id: 't15-3', tema: 15, visual: 'brake', prompt: '¿Qué hace la frenada autónoma de emergencia (AEB)?', options: ['Acelera sola', 'Mantiene el carril', 'Frena si detecta una colisión'], answer: 2, why: 'El AEB frena solo si detecta un riesgo de choque.' },
  { id: 't15-4', tema: 15, visual: 'eye', prompt: 'Con sistemas ADAS, ¿quién conduce de verdad?', options: ['El conductor', 'El coche', 'Nadie'], answer: 0, why: 'Los ADAS ayudan, pero la responsabilidad es del conductor.' },
  { id: 't15-5', tema: 15, visual: 'car', prompt: '¿Qué hace el aviso de ángulo muerto?', options: ['Frena siempre', 'Avisa de coches que no ves por el espejo', 'Aparca solo'], answer: 1, why: 'Detecta vehículos en tu punto ciego y te avisa.' },

  // Tema 16 · Accidentes y primeros auxilios
  { id: 't16-1', tema: 16, visual: 'triangle', prompt: '¿Qué significan las siglas PAS?', options: ['Proteger, Avisar, Socorrer', 'Parar, Andar, Salir', 'Pisar, Acelerar, Seguir'], answer: 0, why: 'Ante un accidente: Proteger, Avisar y Socorrer.' },
  { id: 't16-2', tema: 16, visual: 'firstAid', prompt: 'Un herido está inconsciente pero respira.', options: ['Lo siento', 'Le doy agua', 'Lo pongo en posición lateral de seguridad'], answer: 2, why: 'Inconsciente que respira: posición lateral de seguridad.' },
  { id: 't16-3', tema: 16, visual: 'heart', prompt: 'RCP: ¿cuántas compresiones y ventilaciones?', options: ['30 compresiones y 2 ventilaciones', '10 compresiones y 1 ventilación', '5 compresiones y 5 ventilaciones'], answer: 0, why: 'Masaje cardiaco: 30 compresiones por cada 2 ventilaciones.' },
  { id: 't16-4', tema: 16, visual: 'helmet', prompt: 'Un motorista accidentado lleva casco.', options: ['No le quites el casco', 'Quítaselo rápido', 'Siéntalo en el coche'], answer: 0, why: 'No muevas al herido ni le quites el casco si no es imprescindible.' },
  { id: 't16-5', tema: 16, visual: 'phone', prompt: '¿A qué número llamas en una emergencia?', options: ['010', '112', '091'], answer: 1, why: 'El 112 es el teléfono de emergencias.' },

  // Tema 17 · Mantenimiento del automóvil
  { id: 't17-1', tema: 17, visual: 'oil', prompt: 'Se enciende el testigo rojo del aceite.', options: ['Sigo hasta casa', 'Paro el motor cuanto antes', 'Acelero'], answer: 1, why: 'Testigo rojo de aceite: para el motor cuanto antes.' },
  { id: 't17-2', tema: 17, visual: 'wheel', prompt: '¿Cada cuánto se revisa la presión de los neumáticos?', options: ['Una vez al mes', 'Una vez al año', 'Nunca'], answer: 0, why: 'Revisa la presión una vez al mes y antes de un viaje largo.' },
  { id: 't17-3', tema: 17, visual: 'battery', prompt: 'Antes de un viaje largo, ¿qué revisas?', options: ['Solo la radio', 'Solo el limpiaparabrisas', 'Aceite, frenos, neumáticos y luces'], answer: 2, why: 'Aceite, frenos, neumáticos y luces: lo básico antes de salir.' },
  { id: 't17-4', tema: 17, visual: 'lights', prompt: 'Llevas una luz fundida.', options: ['Es peligroso y hay que cambiarla', 'No pasa nada', 'Solo importa de día'], answer: 0, why: 'Una luz fundida reduce tu seguridad y es motivo de sanción.' },
  { id: 't17-5', tema: 17, visual: 'oil', prompt: 'El nivel de refrigerante sirve para…', options: ['Aumentar la velocidad', 'Evitar que el motor se caliente', 'Limpiar el parabrisas'], answer: 1, why: 'El refrigerante mantiene el motor a su temperatura correcta.' },

  // Ampliación de apuntes
  { id: 't1-5', tema: 1, visual: 'cargo', value: '750 kg', prompt: 'Con el permiso B, ¿qué remolque ligero puedes llevar?', options: ['Hasta 750 kg', 'Hasta 1.500 kg', 'Cualquiera'], answer: 0, why: 'Remolque de 750 kg o menos: basta el permiso B.' },
  { id: 't1-6', tema: 1, visual: 'car', prompt: '¿Qué es la tara?', options: ['El peso máximo con carga', 'El peso del vehículo sin pasajeros ni carga', 'Solo el peso de la carga'], answer: 1, why: 'Tara: vehículo con su equipo y lleno, pero sin personal, pasajeros ni carga.' },
  { id: 't1-7', tema: 1, visual: 'wheel', prompt: 'Un ciclomotor de dos ruedas no puede pasar de…', options: ['125 cc y 80 km/h', '75 cc y 50 km/h', '50 cc y 45 km/h'], answer: 2, why: 'Ciclomotor: hasta 50 cc y 45 km/h como máximo.' },
  { id: 't1-8', tema: 1, visual: 'car', value: '4.250 kg', prompt: 'Con el permiso B + código 96, ¿cuánto puede pesar el conjunto?', options: ['3.500 kg', '4.250 kg', '5.000 kg'], answer: 1, why: 'B96 permite conjuntos de más de 3.500 kg y hasta 4.250 kg, tras una prueba.' },
  { id: 't1-9', tema: 1, visual: 'truck', prompt: '¿Qué es un vehículo mixto adaptable?', options: ['Un coche con remolque', 'Un vehículo para transporte y carga', 'Un autobús pequeño'], answer: 1, why: 'El mixto adaptable sirve para transportar personas y mercancías.' },
  { id: 't1-10', tema: 1, visual: 'firstAid', prompt: '¿Quién es el tomador del seguro?', options: ['El que contrata la póliza', 'El que va al volante', 'El que figura en el registro'], answer: 0, why: 'Tomador: la persona que contrata el seguro. Titular: figura en el registro.' },
  { id: 't1-11', tema: 1, visual: 'truck', prompt: '¿Qué vehículo especial puedes llevar con el permiso B?', options: ['Camiones de 7.000 kg', 'Vehículos especiales agrícolas de cualquier masa', 'Autobuses de 12 plazas'], answer: 1, why: 'B autoriza los especiales agrícolas de cualquier masa y los no agrícolas de hasta 3.500 kg.' },
  { id: 't2-5', tema: 2, visual: 'road', prompt: '¿Quién debe circular por el arcén derecho cuando es transitable?', options: ['Los turismos', 'Los ciclomotores y ciclos', 'Los camiones'], answer: 1, why: 'Ciclomotores, ciclos, VPMR y especiales de hasta 3.500 kg van por el arcén derecho.' },
  { id: 't2-6', tema: 2, visual: 'crosswalk', prompt: '¿Por dónde caminan los peatones si no hay acera?', options: ['Por el arcén o borde izquierdo', 'Por el arcén derecho', 'Por el centro de la calzada'], answer: 0, why: 'Sin acera, los peatones van por su izquierda, de frente al tráfico.' },
  { id: 't2-7', tema: 2, visual: 'cone', value: 'RAS', prompt: 'En los carriles especiales, ¿qué significa la S?', options: ['Sentido contrario', 'Salida', 'Señal'], answer: 0, why: 'RAS: Reversible, Adicional y Sentido contrario.' },
  { id: 't2-8', tema: 2, visual: 'road', prompt: 'En un carril reversible, ¿qué velocidad se aplica?', options: ['Siempre 80 km/h', 'Los límites generales o señalizados', 'Siempre 60 km/h'], answer: 1, why: 'En el reversible no se aplican los 60–80 km/h: rigen los límites generales.' },
  { id: 't2-9', tema: 2, visual: 'truck', prompt: '¿Puedes parar un momento en un carril bus?', options: ['Sí, un momento', 'No: prohibido parar, estacionar y adelantar', 'Solo para bajar pasajeros'], answer: 1, why: 'En el carril bus no se puede parar, estacionar ni adelantar.' },
  { id: 't2-10', tema: 2, visual: 'wheel', prompt: 'Un VMP puede circular por…', options: ['Aceras y autovías', 'Autopistas', 'Vías ciclistas autorizadas'], answer: 2, why: 'Los VMP pueden ir por vías ciclistas autorizadas, nunca por aceras, autopistas ni autovías.' },
  { id: 't2-11', tema: 2, visual: 'wheel', prompt: 'Motos por el arcén en tramos autorizados: ¿velocidad máxima?', options: ['30 km/h', '50 km/h', '60 km/h'], answer: 0, why: 'Solo en tramos autorizados, en fila de uno y a 30 km/h como máximo.' },
  { id: 't2-12', tema: 2, visual: 'lights', prompt: '¿Qué luz llevas de día en un carril adicional?', options: ['Ninguna', 'Luz de cruce', 'Solo posición'], answer: 1, why: 'En los carriles RAS la luz de cruce es obligatoria de día y de noche.' },
  { id: 't2-13', tema: 2, visual: 'highway', prompt: '¿Está permitido hacer autostop en autopista?', options: ['Sí', 'Solo de día', 'No'], answer: 2, why: 'En autopista y autovía está prohibido hacer autostop.' },
  { id: 't3-6', tema: 3, visual: 'road', value: '30', prompt: '¿Cuál es la velocidad máxima en una vía sin pavimentar?', options: ['30 km/h', '50 km/h', '70 km/h'], answer: 0, why: 'En vías sin pavimentar el máximo es 30 km/h.' },
  { id: 't3-7', tema: 3, visual: 'bike', prompt: 'Adelantas a un ciclista fuera de poblado. ¿A qué velocidad?', options: ['Al límite de la vía', '20 km/h por debajo del límite', 'A 40 km/h'], answer: 1, why: 'Al adelantar usuarios vulnerables fuera de poblado: 20 km/h por debajo y 1,5 m.' },
  { id: 't3-8', tema: 3, visual: 'speed', value: '60', prompt: '¿Cuál es la velocidad mínima en autovía?', options: ['60 km/h', '40 km/h', '50 km/h'], answer: 0, why: 'En autopista y autovía no se circula por debajo de 60 km/h.' },
  { id: 't3-9', tema: 3, visual: 'truck', value: '80', prompt: 'Autobús con viajeros de pie: velocidad máxima en autovía.', options: ['100 km/h', '90 km/h', '80 km/h'], answer: 2, why: 'Autobuses con viajeros de pie o sin cinturones: máximo 80 km/h.' },
  { id: 't3-10', tema: 3, visual: 'child', value: '10', prompt: 'Velocidad máxima en una zona de estancia y juego (S-28).', options: ['10 km/h', '20 km/h', '30 km/h'], answer: 0, why: 'En la zona S-28 el límite es 10 km/h y el peatón tiene prioridad.' },
  { id: 't3-11', tema: 3, visual: 'speed', prompt: '¿Puedes superar el límite en 20 km/h para adelantar?', options: ['Sí, en carreteras convencionales', 'No, ya no se permite', 'Solo a camiones'], answer: 1, why: 'Desde 2022 no se puede superar el límite al adelantar.' },
  { id: 't3-12', tema: 3, visual: 'eye', prompt: 'El efecto túnel consiste en que la velocidad…', options: ['Aumenta el campo visual', 'Reduce el campo visual', 'Solo afecta de noche'], answer: 1, why: 'A más velocidad, menos campo visual: el efecto túnel.' },
  { id: 't3-13', tema: 3, visual: 'truck', value: '−10', prompt: '¿Cuánto se reduce el límite para un vehículo de transporte escolar?', options: ['10 km/h', '20 km/h', 'No se reduce'], answer: 0, why: 'Escolares, menores y mercancías peligrosas: 10 km/h menos.' },
  { id: 't3-14', tema: 3, visual: 'city', prompt: '¿Cuál es la velocidad máxima en una calle con dos o más carriles por sentido?', options: ['30 km/h', '50 km/h', '20 km/h'], answer: 1, why: 'En ciudad: 20 en plataforma única, 30 en un carril por sentido y 50 en dos o más.' },
  { id: 't4-6', tema: 4, visual: 'steering', value: '15 m', prompt: 'Marcha atrás como complemento de un estacionamiento: ¿cuánto puedes recorrer?', options: ['15 m', '50 m', '5 m'], answer: 0, why: 'Máximo 15 m y sin invadir una intersección.' },
  { id: 't4-7', tema: 4, visual: 'car', prompt: 'En ciudad con dos carriles del mismo sentido, ¿puedes adelantar por la derecha?', options: ['No, nunca', 'Sí, está permitido', 'Solo a ciclistas'], answer: 1, why: 'En poblado con dos carriles del mismo sentido se puede adelantar por la derecha.' },
  { id: 't4-8', tema: 4, visual: 'car', prompt: 'Al estacionar en subida, ¿qué haces?', options: ['Ruedas hacia el bordillo', '1ª marcha y ruedas hacia fuera', 'Punto muerto'], answer: 1, why: 'En subida: primera marcha y ruedas hacia fuera; en bajada: marcha atrás y hacia el bordillo.' },
  { id: 't4-9', tema: 4, visual: 'truck', value: '50 m', prompt: 'Circulas detrás de un camión de más de 3.500 kg que quieres adelantar. ¿Cuánto espacio dejas?', options: ['10 m', '50 m', '100 m'], answer: 1, why: 'Vehículos de más de 3.500 kg o conjuntos de más de 10 m: al menos 50 m.' },
  { id: 't4-10', tema: 4, visual: 'tunnel', value: '100 m', prompt: 'En un túnel, sin adelantar, la distancia de seguridad mínima es…', options: ['100 m o 4 segundos', '20 m', '50 m'], answer: 0, why: 'En túnel: 100 m o 4 s; más de 3.500 kg, 150 m o 6 s.' },
  { id: 't4-11', tema: 4, visual: 'cone', prompt: '¿Dónde está prohibido estacionar?', options: ['Delante de un vado', 'En un parking', 'En una plaza libre'], answer: 0, why: 'Prohibido estacionar: vado, doble fila, aceras, carga y descarga y zonas reguladas sin autorización.' },
  { id: 't4-12', tema: 4, visual: 'steering', prompt: '¿Puedes cambiar de sentido haciendo marcha atrás?', options: ['Sí, con cuidado', 'No, nunca', 'Solo en ciudad'], answer: 1, why: 'El cambio de sentido debe completarse sin usar la marcha atrás.' },
  { id: 't4-13', tema: 4, visual: 'eye', value: 'RSM', prompt: '¿Qué orden sigue la regla de seguridad RSM?', options: ['Retrovisor, Señalizar, Maniobra', 'Rodar, Salir, Mirar', 'Revisar, Seguir, Marchar'], answer: 0, why: 'RSM: mira los espejos, señaliza con el intermitente y haz la maniobra si es seguro.' },
  { id: 't4-14', tema: 4, visual: 'roundabout', prompt: 'En una rotonda, ¿cuándo sales?', options: ['Por el carril exterior', 'Desde el interior, sea como sea', 'Dando marcha atrás'], answer: 0, why: 'Sal normalmente desde el carril exterior; si no puedes, da otra vuelta.' },
  { id: 't5-6', tema: 5, visual: 'road', prompt: 'Dos coches se encuentran en un estrechamiento sin señales y no está claro quién entró primero.', options: ['Pasa el más rápido', 'Pasa el de mayor dificultad de maniobra', 'Pasa el más ligero'], answer: 1, why: 'Sin señales ni orden claro: pasa el de mayor dificultad (especiales, conjuntos, camiones...).' },
  { id: 't5-7', tema: 5, visual: 'road', value: '7%', prompt: 'En un estrechamiento con una pendiente del 7% o más, ¿quién pasa?', options: ['El que baja', 'El que sube, salvo que haya un apartadero antes', 'El más grande'], answer: 1, why: 'En pendiente del 7% o más tiene prioridad el que sube.' },
  { id: 't5-8', tema: 5, visual: 'cone', prompt: 'En una zona de obras, las marcas viales temporales son…', options: ['Blancas', 'Amarillas', 'Azules'], answer: 1, why: 'Las marcas de obras son amarillas; obedece también al personal autorizado.' },
  { id: 't5-9', tema: 5, visual: 'siren', prompt: 'En una retención en autovía se acerca una ambulancia. ¿Qué haces?', options: ['El carril izquierdo se aparta a la izquierda y el resto a la derecha', 'Todos a la izquierda', 'Todos al arcén derecho'], answer: 0, why: 'Corredor de emergencia: el carril izquierdo a la izquierda y los demás a la derecha.' },
  { id: 't5-10', tema: 5, visual: 'triangle', prompt: 'Tu coche queda parado en un paso a nivel. ¿Qué haces primero?', options: ['Quedarte dentro', 'Sacar a todos a un lugar seguro, avisar y llamar al 112', 'Intentar moverlo'], answer: 1, why: 'Saca a los ocupantes, avisa del peligro y llama al 112.' },
  { id: 't5-11', tema: 5, visual: 'road', prompt: 'Llegas a un cruce sin señales desde una vía sin pavimentar. ¿Quién tiene prioridad?', options: ['Tú', 'El que viene por la vía pavimentada', 'El más rápido'], answer: 1, why: 'La vía pavimentada tiene prioridad sobre la que se incorpora desde una sin pavimentar.' },
  { id: 't5-12', tema: 5, visual: 'tunnel', prompt: 'En un túnel se declara un incendio con tu coche dentro. Lo dejas con…', options: ['Llaves puestas y puertas abiertas', 'Llaves llevadas y puertas cerradas', 'Ventanillas bajadas'], answer: 0, why: 'Aparca a la derecha, motor apagado, llaves puestas y puertas abiertas; sal al refugio.' },
  { id: 't5-13', tema: 5, visual: 'trafficLight', prompt: '¿Qué manda más en un cruce: un semáforo o una señal vertical?', options: ['La señal vertical', 'El semáforo', 'La marca vial'], answer: 1, why: 'Orden: agente, circunstancial, semáforo, señal vertical y marcas viales.' },
  { id: 't6-5', tema: 6, visual: 'cargo', value: '15%', prompt: 'En un turismo, una carga indivisible puede sobresalir por detrás…', options: ['El 15% de la longitud del coche', 'El 30%', 'No puede sobresalir'], answer: 0, why: 'Divisible: 10%. Indivisible: 15%, con panel V-20.' },
  { id: 't6-6', tema: 6, visual: 'triangle', value: 'V-20', prompt: 'Carga que sobresale por detrás: ¿qué se coloca de día?', options: ['Nada', 'Un panel V-20 de franjas rojas y blancas', 'La baliza V-16'], answer: 1, why: 'Panel V-20 de día; de noche, además luz roja.' },
  { id: 't6-7', tema: 6, visual: 'helmet', value: '12 años', prompt: '¿A partir de qué edad puede viajar un niño como pasajero en moto?', options: ['12 años', '7 años', '16 años'], answer: 0, why: 'Como norma general 12 años; desde los 7 con padre, madre o tutor.' },
  { id: 't6-8', tema: 6, visual: 'child', prompt: 'Pones una sillita a contramarcha en el asiento delantero. Debes…', options: ['Desactivar el airbag frontal', 'Taparlo con una manta', 'No hacer nada'], answer: 0, why: 'Sillita a contramarcha delante: airbag frontal desactivado.' },
  { id: 't6-9', tema: 6, visual: 'wheel', value: '50%', prompt: 'Remolque de una motocicleta: ¿qué masa máxima puede tener?', options: ['El 100% de la masa en vacío', 'El 50% de la masa en vacío', '750 kg'], answer: 1, why: 'No más del 50% de la masa en vacío, sin personas, de día y a −10% de velocidad.' },
  { id: 't6-10', tema: 6, visual: 'truck', value: '2,55 m', prompt: '¿Cuál es la anchura máxima de un vehículo rígido, incluida la carga?', options: ['2,55 m', '3,00 m', '2,00 m'], answer: 0, why: 'Máximos generales: 2,55 m de ancho, 4 m de alto y 12 m de largo.' },
  { id: 't6-11', tema: 6, visual: 'belt', prompt: '¿Quién puede quitarse el cinturón legalmente?', options: ['Nadie, nunca', 'Quien da marcha atrás o estaciona', 'Los pasajeros de atrás'], answer: 1, why: 'Exenciones: marcha atrás o estacionar, motivo médico acreditado y urgencias en poblado.' },
  { id: 't7-6', tema: 7, visual: 'highway', prompt: 'Vía interurbana mal iluminada y circulas a más de 40 km/h. ¿Qué luces llevas?', options: ['Posición + carretera', 'Solo posición', 'Luces de emergencia'], answer: 0, why: 'Mal iluminada y a más de 40 km/h: posición + carretera, salvo que deslumbres.' },
  { id: 't7-7', tema: 7, visual: 'helmet', prompt: '¿Cuándo es obligatoria la luz de cruce también de día?', options: ['En motos y en carriles RAS', 'Solo en túneles', 'Nunca'], answer: 0, why: 'Motos y carriles RAS llevan luz de cruce de día y de noche.' },
  { id: 't7-8', tema: 7, visual: 'fog', prompt: 'Luz antiniebla trasera roja: ¿cuándo se usa?', options: ['Con lluvia ligera', 'Con niebla espesa', 'De noche en ciudad'], answer: 1, why: 'Solo con niebla espesa, lluvia muy intensa o fuerte nevada; apágala al mejorar.' },
  { id: 't7-9', tema: 7, visual: 'truck', value: '2,10 m', prompt: 'La luz de gálibo es obligatoria si el vehículo supera…', options: ['1,80 m de ancho', '2,10 m de ancho', '2,55 m de ancho'], answer: 1, why: 'Gálibo obligatoria en vehículos de más de 2,10 m de anchura.' },
  { id: 't7-10', tema: 7, visual: 'eye', value: '50 m', prompt: 'Una vía está mal iluminada si no se distingue un coche oscuro a…', options: ['50 m', '200 m', '10 m'], answer: 0, why: 'Mal iluminada: no lees una matrícula a 10 m o no ves un coche oscuro a 50 m.' },
  { id: 't7-11', tema: 7, visual: 'city', prompt: 'Estacionas de noche en una calle urbana bien iluminada. ¿Luces de posición?', options: ['No hacen falta', 'Siempre encendidas', 'Luces de emergencia'], answer: 0, why: 'En vía urbana que no sea travesía, si hay luz suficiente no son obligatorias.' },
  { id: 't7-12', tema: 7, visual: 'car', prompt: 'La luz de emergencia (todos los intermitentes) es de color…', options: ['Rojo', 'Blanco', 'Amarillo auto'], answer: 2, why: 'Intermitentes y emergencia: amarillo auto. Freno: rojo. Marcha atrás: blanco.' },
  { id: 't7-13', tema: 7, visual: 'fog', prompt: '¿Cuándo se puede usar la luz antiniebla delantera?', options: ['Cuando baja mucho la visibilidad por niebla, lluvia fuerte, nieve o polvo', 'Siempre de noche', 'Con lluvia ligera'], answer: 0, why: 'Antiniebla delantera: visibilidad muy reducida; con lluvia ligera no.' },
  { id: 't8-7', tema: 8, visual: 'trafficLight', prompt: 'Semáforo en rojo con una flecha verde iluminada. ¿Puedes seguir?', options: ['Sí, en la dirección de la flecha, cediendo el paso', 'No, nunca', 'Solo si no hay nadie'], answer: 0, why: 'La flecha verde permite ir en esa dirección sea cual sea la luz, con precaución.' },
  { id: 't8-8', tema: 8, visual: 'cone', prompt: '¿Qué significa un aspa roja sobre un carril?', options: ['Carril cerrado: no entres', 'Peligro', 'STOP'], answer: 0, why: 'Aspa roja: prohíbe ocupar el carril; abandónalo en cuanto puedas.' },
  { id: 't8-9', tema: 8, visual: 'cone', value: 'R-308', prompt: 'Señal R-308: ¿qué prohíbe?', options: ['Parar y estacionar', 'Estacionar, pero deja parar', 'Girar a la izquierda'], answer: 1, why: 'R-308: estacionamiento prohibido. R-307: prohibido parar y estacionar.' },
  { id: 't8-10', tema: 8, visual: 'city', value: 'S-28', prompt: '¿Qué indica la señal S-28?', options: ['Zona escolar', 'Zona de estancia y juego: 10 km/h', 'Zona de peaje'], answer: 1, why: 'S-28: los peatones tienen prioridad y el límite es 10 km/h.' },
  { id: 't8-11', tema: 8, visual: 'cone', prompt: '¿De qué color son las señales de obras?', options: ['Fondo amarillo', 'Fondo azul', 'Fondo verde'], answer: 0, why: 'Obras: fondo amarillo. Modificaciones temporales: naranja.' },
  { id: 't8-12', tema: 8, visual: 'trafficLight', prompt: 'Dos luces rojas intermitentes en un paso a nivel significan…', options: ['Precaución: puedes pasar', 'Prohibido pasar', 'Solo se pasa de día'], answer: 1, why: 'Dos luces rojas alternativas: prohibido pasar; espera hasta que esté permitido.' },
  { id: 't8-13', tema: 8, visual: 'road', value: 'R-418', prompt: '¿Qué indica la señal R-418?', options: ['Telepeaje obligatorio', 'Fin de prohibiciones', 'Túnel'], answer: 0, why: 'R-418: el carril indicado solo puede usarse con telepeaje operativo.' },
  { id: 't8-14', tema: 8, visual: 'car', value: 'R-300', prompt: '¿Qué prohíbe la señal R-300?', options: ['Estacionar', 'Circular sin mantener una separación mínima con el de delante', 'Adelantar'], answer: 1, why: 'R-300: separación mínima con el vehículo precedente, salvo para adelantar.' },
  { id: 't9-6', tema: 9, visual: 'key', value: '4', prompt: 'Un curso de recuperación parcial de 10 horas permite recuperar…', options: ['Hasta 4 puntos', 'Hasta 8 puntos', 'Los 12 puntos'], answer: 0, why: 'Curso de 10 horas: hasta 4 puntos. Para recuperar todo: curso de 20 h + prueba.' },
  { id: 't9-7', tema: 9, visual: 'key', value: '8', prompt: 'Después de perder todos los puntos y recuperar el permiso, el saldo inicial es…', options: ['12 puntos', '8 puntos', '6 puntos'], answer: 1, why: 'Noveles y quienes recuperan el permiso tras perder todos los puntos empiezan con 8.' },
  { id: 't9-8', tema: 9, visual: 'wheel', value: '4 años', prompt: '¿Cuándo pasa la primera ITV una motocicleta?', options: ['A los 4 años', 'A los 2 años', 'Cada año'], answer: 0, why: 'Motos, triciclos y cuadriciclos: 4 años y después cada 2.' },
  { id: 't9-9', tema: 9, visual: 'car', prompt: 'Una ITV con resultado negativo significa que el coche…', options: ['Puede circular', 'Solo puede ir al taller y volver', 'Debe ir por grúa a reparar y volver a inspección'], answer: 2, why: 'Negativa: debe trasladarse por medios ajenos al vehículo.' },
  { id: 't9-10', tema: 9, visual: 'cargo', prompt: '¿Qué documento NO es obligatorio llevar en el coche?', options: ['Permiso de circulación', 'La póliza del seguro', 'La tarjeta ITV'], answer: 1, why: 'Basta con permiso de conducir, permiso de circulación y tarjeta ITV.' },
  { id: 't9-11', tema: 9, visual: 'road', value: '15 días', prompt: 'Te mudas a otro domicilio. ¿Cuánto tienes para avisar a la DGT?', options: ['15 días', '30 días', '1 año'], answer: 0, why: 'El cambio de domicilio se notifica a la DGT en 15 días.' },
  { id: 't9-12', tema: 9, visual: 'car', value: 'L', prompt: 'La señal L de conductor novel se lleva durante…', options: ['El primer año', 'Los 2 primeros años', '3 años'], answer: 0, why: 'La L se lleva el primer año. La tasa de alcohol reducida dura 2 años.' },
  { id: 't9-13', tema: 9, visual: 'helmet', value: 'A1', prompt: 'Permiso A1: ¿qué motos y a qué edad?', options: ['125 cc a los 16 años', '125 cc a los 18 años', '250 cc a los 16 años'], answer: 0, why: 'A1: 16 años, hasta 125 cc, 11 kW y 0,1 kW/kg.' },
  { id: 't10-6', tema: 10, visual: 'beer', value: '0,60 mg/l', prompt: '¿Cuál es la tasa penal de alcohol en aire espirado?', options: ['0,60 mg/l', '0,25 mg/l', '1,2 mg/l'], answer: 0, why: 'Tasa penal: 0,6 mg/l en aire o 1,2 g/l en sangre.' },
  { id: 't10-7', tema: 10, visual: 'phone', value: '6', prompt: 'Usar el móvil sujetándolo con la mano al conducir resta…', options: ['3 puntos', '6 puntos', '4 puntos'], answer: 1, why: 'Sujetar el móvil con la mano conlleva la pérdida de 6 puntos.' },
  { id: 't10-8', tema: 10, visual: 'clock', value: '10 min', prompt: 'Segunda prueba de alcoholemia: ¿cuánto se espera como mínimo?', options: ['10 minutos', '5 minutos', '30 minutos'], answer: 0, why: 'La segunda prueba de aire espirado se hace con un intervalo mínimo de 10 minutos.' },
  { id: 't10-9', tema: 10, visual: 'beer', value: '0,0', prompt: 'Un conductor de 17 años. ¿Qué tasa de alcohol puede tener?', options: ['0,15 mg/l', '0,0', '0,25 mg/l'], answer: 1, why: 'Los menores de 18 años deben tener una tasa de 0,0 en sangre y en aire.' },
  { id: 't10-10', tema: 10, visual: 'sleep', prompt: '¿Qué elimina el alcohol del cuerpo más rápido?', options: ['El café', 'Dormir', 'Nada: solo el paso del tiempo'], answer: 2, why: 'El café, las duchas frías y dormir no eliminan el alcohol.' },
  { id: 't10-11', tema: 10, visual: 'pill', prompt: 'Un medicamento lleva el pictograma de advertencia sobre la conducción. ¿Qué significa?', options: ['Prohíbe conducir siempre', 'Avisa: consulta el prospecto', 'No significa nada'], answer: 1, why: 'El pictograma indica que debe consultarse el prospecto; no es una prohibición automática.' },
  { id: 't10-12', tema: 10, visual: 'sleep', prompt: 'Empiezas a sentir somnolencia de madrugada. ¿Qué haces?', options: ['Paro en un lugar seguro y descanso', 'Subo la música', 'Sigo y abro la ventanilla'], answer: 0, why: 'Ventilar o tomar café no sustituye al descanso: para en un sitio seguro.' },
  { id: 't11-6', tema: 11, visual: 'clock', value: '2 s', prompt: 'En buenas condiciones, ¿cuántos segundos de distancia de seguridad?', options: ['1 segundo', '2 segundos', '5 segundos'], answer: 1, why: 'Al menos 2 s en buenas condiciones; unos 3 s o más en vías interurbanas.' },
  { id: 't11-7', tema: 11, visual: 'bike', value: '5 m', prompt: 'En ciudad, detrás de un ciclista que va por tu carril, debes dejar…', options: ['5 m', '1 m', '10 m'], answer: 0, why: 'En vías urbanas, al menos 5 m detrás de una bici o VMP del mismo carril.' },
  { id: 't11-8', tema: 11, visual: 'bike', prompt: '¿Cuándo es obligatorio el casco para un ciclista?', options: ['Solo recomendado siempre', 'En vías interurbanas y menores de 16 años en todas las vías', 'Solo en carreras'], answer: 1, why: 'Casco: obligatorio en interurbana a cualquier edad y para menores de 16 en todas las vías.' },
  { id: 't11-9', tema: 11, visual: 'seat', prompt: 'Una buena postura al volante: piernas y brazos…', options: ['Ligeramente flexionados', 'Totalmente estirados', 'Muy doblados'], answer: 0, why: 'Asiento y respaldo: se alcanzan pedales y volante con piernas y brazos ligeramente flexionados.' },
  { id: 't11-10', tema: 11, visual: 'steering', prompt: 'Con el pedal del embrague pisado…', options: ['El motor está desembragado: no mueve las ruedas', 'El coche acelera más', 'El freno de mano se activa'], answer: 0, why: 'Pedal pisado = desembragado: se corta la transmisión del motor a las ruedas.' },
  { id: 't11-11', tema: 11, visual: 'helmet', prompt: '¿Qué protección es obligatoria en moto en vías interurbanas?', options: ['Solo casco', 'Casco, guantes y calzado cerrado', 'Chaleco y rodilleras'], answer: 1, why: 'Casco abrochado y calzado cerrado en todas las vías; guantes en interurbanas.' },
  { id: 't12-6', tema: 12, visual: 'eye', prompt: 'Los retrovisores exteriores son convexos: los coches de detrás se ven…', options: ['Más lejos de lo que están', 'Más cerca de lo que están', 'Igual'], answer: 0, why: 'Los convexos hacen que los vehículos parezcan más pequeños y alejados.' },
  { id: 't12-7', tema: 12, visual: 'snow', prompt: 'La nieve dificulta la circulación en una autovía. ¿Puedes adelantar?', options: ['Sí', 'No, está prohibido', 'Solo a camiones'], answer: 1, why: 'Con nieve en autopista o autovía: prohibido adelantar y carriles de la derecha.' },
  { id: 't12-8', tema: 12, visual: 'snow', value: '3PMSF', prompt: 'Para cumplir una restricción invernal con neumáticos, debes llevar…', options: ['M+S en todos los ejes', '3PMSF en todos los ejes', '3PMSF solo delante'], answer: 1, why: 'Hasta 3.500 kg: neumáticos 3PMSF certificados en todos los ejes. M+S no basta.' },
  { id: 't12-9', tema: 12, visual: 'snow', prompt: 'Las cadenas se colocan como mínimo en…', options: ['Las cuatro ruedas', 'Las ruedas motrices', 'Las ruedas traseras'], answer: 1, why: 'Cadenas, como mínimo, en las ruedas motrices y siguiendo las instrucciones.' },
  { id: 't12-10', tema: 12, visual: 'truck', prompt: '¿Cuándo es más peligroso el viento lateral?', options: ['Al salir de zonas protegidas o rebasar vehículos grandes', 'En ciudad a poca velocidad', 'Nunca'], answer: 0, why: 'Las rachas afectan sobre todo al rebasar vehículos voluminosos o salir de zonas protegidas.' },
  { id: 't12-11', tema: 12, visual: 'eye', prompt: 'Un retrovisor interior panorámico…', options: ['Sustituye al obligatorio', 'No sustituye al retrovisor homologado obligatorio', 'Es obligatorio'], answer: 1, why: 'El panorámico no sustituye a los retrovisores homologados obligatorios.' },
  { id: 't12-12', tema: 12, visual: 'fog', prompt: 'Con niebla densa, ¿por dónde te guías?', options: ['Por las marcas viales', 'Por los faros del coche de delante, pegado a él', 'Por la línea central, a oscuras'], answer: 0, why: 'Sigue las marcas viales sin acercarte demasiado al vehículo precedente.' },
  { id: 't13-6', tema: 13, visual: 'brake', prompt: 'Un freno de tambor utiliza…', options: ['Pastillas', 'Zapatas', 'Líquido de frenos'], answer: 1, why: 'Disco: pastillas. Tambor: zapatas. El disco disipa mejor el calor y el agua.' },
  { id: 't13-7', tema: 13, visual: 'steering', prompt: 'Derrapa el eje trasero. ¿Qué haces?', options: ['Girar suave hacia el lado al que se va la parte trasera', 'Frenar a fondo', 'Girar al lado contrario'], answer: 0, why: 'Mira hacia donde quieres ir y gira suave hacia el lado al que se desplaza la parte trasera.' },
  { id: 't13-8', tema: 13, visual: 'wheel', prompt: 'Un neumático con poca presión se desgasta más por…', options: ['El centro', 'Los hombros', 'Nada'], answer: 1, why: 'Presión baja: desgaste por los hombros, más calor y más consumo.' },
  { id: 't13-9', tema: 13, visual: 'brake', prompt: 'Frenada de emergencia con ABS. ¿Qué haces?', options: ['Bombear el pedal', 'Pisar firme y sin bombear, aunque vibre', 'No frenar'], answer: 1, why: 'Con ABS: frena con firmeza y de forma continua, sin bombear.' },
  { id: 't13-10', tema: 13, visual: 'road', prompt: 'Un descenso muy largo. ¿Cómo bajas?', options: ['En punto muerto', 'Con marcha corta y freno motor', 'Con el freno pisado todo el rato'], answer: 1, why: 'Marcha corta y freno motor; nunca en punto muerto.' },
  { id: 't13-11', tema: 13, visual: 'wheel', value: '1,0 mm', prompt: 'Dibujo mínimo del neumático en vehículos pesados.', options: ['1,6 mm', '1,0 mm', '2 mm'], answer: 1, why: '1,6 mm en turismos, ligeros y remolques hasta 3.500 kg; 1,0 mm en pesados.' },
  { id: 't13-12', tema: 13, visual: 'wheel', value: '80 km/h', prompt: 'Velocidad máxima orientativa con una rueda de repuesto de uso temporal.', options: ['50 km/h', '80 km/h', '120 km/h'], answer: 1, why: 'Respeta el límite marcado en la rueda, habitualmente 80 km/h.' },
  { id: 't13-13', tema: 13, visual: 'brake', prompt: 'El pedal del freno está blando y esponjoso. Puede ser por…', options: ['Aire en el circuito hidráulico', 'Poco aceite en el motor', 'Exceso de aire en los neumáticos'], answer: 0, why: 'Pedal blando o esponjoso: aire u otro fallo hidráulico; revísalo cuanto antes.' },
  { id: 't14-6', tema: 14, visual: 'seat', prompt: '¿Qué es la seguridad pasiva?', options: ['La que evita el accidente', 'La que reduce las consecuencias del accidente', 'La que aumenta la velocidad'], answer: 1, why: 'Pasiva: cinturón, airbag, reposacabezas, sillita y casco.' },
  { id: 't14-7', tema: 14, visual: 'clock', prompt: 'La distancia de detención es…', options: ['Solo la de frenado', 'Distancia de reacción + distancia de frenado', 'La distancia de seguridad'], answer: 1, why: 'Detención = lo que recorres mientras reaccionas + lo que recorres frenando.' },
  { id: 't14-8', tema: 14, visual: 'belt', prompt: '¿Qué es el efecto submarino?', options: ['El cuerpo se desliza por debajo de la banda abdominal', 'El coche patina sobre agua', 'El airbag no salta'], answer: 0, why: 'Un cinturón mal puesto deja que el cuerpo se deslice por debajo: efecto submarino.' },
  { id: 't14-9', tema: 14, visual: 'oil', value: '1.500–2.000', prompt: 'Un diésel con cambio manual: ¿sobre qué vueltas conviene subir de marcha?', options: ['1.500–2.000 rpm', '3.000–3.500 rpm', '4.000 rpm'], answer: 0, why: 'Diésel: sobre 1.500–2.000 rpm. Gasolina: sobre 2.000–2.500 rpm.' },
  { id: 't14-10', tema: 14, visual: 'vest', prompt: '¿Cuándo te pones el chaleco reflectante de alta visibilidad?', options: ['Siempre dentro del coche', 'Al salir y ocupar la calzada o arcén de una vía interurbana', 'Solo si hay niebla'], answer: 1, why: 'Se usa al salir del vehículo y ocupar la calzada o el arcén de una vía interurbana.' },
  { id: 't14-11', tema: 14, visual: 'brake', prompt: '¿Cuál de estos NO es un elemento de seguridad activa?', options: ['ABS', 'ESP', 'El airbag'], answer: 2, why: 'El airbag reduce daños: es seguridad pasiva.' },
  { id: 't14-12', tema: 14, visual: 'child', prompt: '¿Cuándo puede ir un niño delante con sillita?', options: ['Solo si el coche no tiene asientos atrás, están todos ocupados o no caben las sillitas', 'Siempre que le guste', 'Nunca'], answer: 0, why: 'Delante solo en las 3 excepciones legales; a contramarcha, airbag desactivado.' },
  { id: 't15-6', tema: 15, visual: 'speed', value: 'ISA', prompt: '¿Qué hace el asistente inteligente de velocidad (ISA)?', options: ['Avisa del límite de velocidad para ayudarte a respetarlo', 'Aparca solo', 'Frena siempre'], answer: 0, why: 'ISA informa o avisa del límite; no reconoce siempre todos los límites.' },
  { id: 't15-7', tema: 15, visual: 'car', prompt: 'La alerta de tráfico cruzado trasero sirve al…', options: ['Salir marcha atrás de una plaza de aparcamiento', 'Entrar en un túnel', 'Adelantar en autovía'], answer: 0, why: 'Avisa del tráfico que se acerca al salir marcha atrás de una plaza.' },
  { id: 't15-8', tema: 15, visual: 'battery', value: 'EDR', prompt: '¿Qué es el EDR?', options: ['Un registrador de datos del accidente', 'Un sistema que conduce solo', 'Un control de crucero'], answer: 0, why: 'El EDR registra determinados datos del accidente; no es conducción autónoma.' },
  { id: 't15-9', tema: 15, visual: 'radar', prompt: '¿Cuál NO es obligatorio en turismos nuevos?', options: ['AEB', 'ACC', 'ISA'], answer: 1, why: 'ACC, asistente de aparcamiento y TSR independiente no son obligatorios.' },
  { id: 't15-10', tema: 15, visual: 'rain', prompt: 'Con lluvia intensa o suciedad, los ADAS…', options: ['Funcionan igual', 'Pueden funcionar peor', 'Se estropean para siempre'], answer: 1, why: 'Pueden fallar con lluvia, nieve, niebla, deslumbramiento, suciedad o sensores mal alineados.' },
  { id: 't15-11', tema: 15, visual: 'steering', value: 'ELKS', prompt: '¿Qué hace el ELKS (mantenimiento de carril de emergencia)?', options: ['Interviene ante una salida peligrosa del carril', 'Enciende las luces', 'Frena al aparcar'], answer: 0, why: 'ELKS interviene ante salidas involuntarias peligrosas; el coche no es autónomo.' },
  { id: 't15-12', tema: 15, visual: 'sleep', value: 'DDAW', prompt: '¿Qué detecta el DDAW?', options: ['Somnolencia y pérdida de atención', 'Señales', 'Vehículos en el ángulo muerto'], answer: 0, why: 'DDAW: somnolencia y pérdida de atención. ADDW: distracción del conductor.' },
  { id: 't16-6', tema: 16, visual: 'firstAid', value: '20 min', prompt: '¿Cuánto tiempo se enfría una quemadura con agua corriente fresca?', options: ['2 minutos', '20 minutos', 'No se enfría'], answer: 1, why: 'Enfría la quemadura térmica 20 minutos con agua fresca, sin hielo ni cremas.' },
  { id: 't16-7', tema: 16, visual: 'heart', prompt: '¿A qué ritmo se hacen las compresiones en la RCP?', options: ['50–70 por minuto', '100–120 por minuto', '150–200 por minuto'], answer: 1, why: 'RCP en adultos: 100–120 compresiones por minuto y 5–6 cm de profundidad.' },
  { id: 't16-8', tema: 16, visual: 'firstAid', value: '10–15 min', prompt: 'Hemorragia nasal sin complicaciones: ¿qué haces?', options: ['Inclinar hacia delante y presionar la parte blanda 10–15 min', 'Inclinar la cabeza hacia atrás', 'Taponar con papel'], answer: 0, why: 'Hacia delante y presión continua en la parte blanda de la nariz durante 10–15 minutos.' },
  { id: 't16-9', tema: 16, visual: 'pill', prompt: '¿Le das agua a un herido?', options: ['Sí', 'No, nunca se da comida ni bebida', 'Solo si está consciente'], answer: 1, why: 'No des comida ni bebida a un herido, tampoco si tiene quemaduras.' },
  { id: 't16-10', tema: 16, visual: 'siren', prompt: 'Un herido grave y la ambulancia tarda. ¿Lo llevas en tu coche?', options: ['Sí, cuanto antes', 'No: espera a la ambulancia y sigue las instrucciones del 112', 'Solo si va consciente'], answer: 1, why: 'El retraso de la ambulancia no justifica trasladar a un herido grave en un coche particular.' },
  { id: 't16-11', tema: 16, visual: 'heart', prompt: 'Profundidad de las compresiones torácicas en adultos.', options: ['2–3 cm', '5–6 cm', '8–10 cm'], answer: 1, why: 'Comprime el centro del pecho 5–6 cm, dejando que el tórax se expanda.' },
  { id: 't16-12', tema: 16, visual: 'firstAid', prompt: '¿Qué haces con un objeto clavado en una herida?', options: ['Sacarlo rápido', 'No sacarlo y presionar alrededor', 'Moverlo para que salga'], answer: 1, why: 'No extraigas el objeto: presiona alrededor y cubre la herida.' },
  { id: 't17-6', tema: 17, visual: 'oil', prompt: 'Humo azulado por el escape: ¿qué puede indicar?', options: ['Que el motor quema aceite', 'Exceso de combustible', 'Que el motor está frío'], answer: 0, why: 'Azulado: quema aceite. Blanco persistente: avería. Negro: exceso de combustible o falta de aire.' },
  { id: 't17-7', tema: 17, visual: 'oil', prompt: 'Humo negro por el escape: ¿qué puede indicar?', options: ['Exceso de combustible o falta de aire', 'Agua en el depósito', 'Aceite nuevo'], answer: 0, why: 'Humo negro: exceso de combustible o fallo de alimentación de aire, inyección o emisiones.' },
  { id: 't17-8', tema: 17, visual: 'battery', prompt: '¿Cuándo se abre el tapón del refrigerante?', options: ['Con el motor caliente', 'Con el motor frío', 'Siempre que falte líquido'], answer: 1, why: 'Nunca abras el tapón del circuito de refrigeración si está caliente y a presión.' },
  { id: 't17-9', tema: 17, visual: 'wheel', prompt: 'Amortiguadores desgastados: ¿qué provocan?', options: ['Más agarre', 'Rebotes, cabeceos y faros que deslumbran', 'Menos consumo'], answer: 1, why: 'Amortiguadores gastados: rebotes, menos adherencia, frenada inestable y faros que oscilan.' },
  { id: 't17-10', tema: 17, visual: 'triangle', prompt: 'Equipamiento obligatorio de un turismo en España.', options: ['V-16 conectada, chaleco reflectante y rueda de repuesto o kit homologado', 'Extintor y botiquín obligatorios', 'Dos triángulos y una linterna'], answer: 0, why: 'Repuesto o kit homologado con herramientas, baliza V-16 conectada y chaleco reflectante.' },
  { id: 't17-11', tema: 17, visual: 'battery', prompt: '¿Qué hace el alternador?', options: ['Da energía y recarga la batería con el motor en marcha', 'Enfría el motor', 'Filtra el aire'], answer: 0, why: 'El alternador suministra energía y carga la batería mientras el motor funciona.' },
  { id: 't17-12', tema: 17, visual: 'car', prompt: 'En un coche híbrido o eléctrico ves cables naranjas. ¿Qué haces?', options: ['No tocarlos y dejar la reparación a personal cualificado', 'Tocarlos con guantes', 'Cortarlos'], answer: 0, why: 'No toques componentes de alta tensión ni cables naranjas dañados.' },
  { id: 't17-13', tema: 17, visual: 'steering', prompt: 'El embrague patina al acelerar. ¿Qué significa?', options: ['La potencia del motor no llega bien a las ruedas', 'Que hay que cambiar las luces', 'Que falta refrigerante'], answer: 0, why: 'Un embrague que patina impide que la potencia llegue eficazmente a las ruedas.' },
  { id: 't1-12', tema: 1, visual: 'truck', prompt: '¿Qué remolque puede llevar un turismo con el permiso B?', options: ['Hasta 750 kg, o más si la suma de los dos MMA no pasa de 3.500 kg', 'Cualquiera, sin límite', 'Solo hasta 500 kg'], answer: 0, why: 'B: remolque de hasta 750 kg, o más si el conjunto no supera 3.500 kg.' },
  { id: 't2-14', tema: 2, visual: 'bike', prompt: '¿Quién puede usar la parte derecha de la calzada en descensos largos con curvas?', options: ['Los ciclistas', 'Los camiones', 'Los turismos'], answer: 0, why: 'Los ciclistas pueden usar la parte derecha que necesiten en descensos largos con curvas.' },
  { id: 't4-15', tema: 4, visual: 'roundabout', prompt: 'En una glorieta, ¿puedes adelantar a una moto?', options: ['No, nunca', 'Sí, está permitido', 'Solo si va muy lenta'], answer: 1, why: 'En glorieta se permite adelantar a un vehículo de dos ruedas.' },
  { id: 't4-16', tema: 4, visual: 'car', prompt: 'Para avisar al coche de delante de que vas a adelantar, puedes usar…', options: ['Destellos breves o, fuera de poblado, también la bocina', 'Ráfagas largas de luces largas', 'Solo el claxon en ciudad'], answer: 0, why: 'Destellos breves sin deslumbrar; fuera de poblado también la bocina cuando está permitido.' },
  { id: 't4-17', tema: 4, visual: 'roundabout', prompt: 'Contesta rápido sobre parar en una vía de doble sentido: se hace…', options: ['En el lado derecho', 'En el lado izquierdo', 'Da igual'], answer: 0, why: 'Doble sentido: lado derecho. Sentido único: cualquiera de los dos lados.' },
  { id: 't5-14', tema: 5, visual: 'siren', prompt: 'Un vehículo prioritario en servicio urgente puede superar un límite de velocidad…', options: ['Nunca', 'Sí, bajo su responsabilidad y comprobando la seguridad', 'Solo si lo dice un agente'], answer: 1, why: 'Pueden apartarse de ciertas normas bajo su responsabilidad, siempre con seguridad.' },
  { id: 't6-12', tema: 6, visual: 'belt', prompt: 'Un repartidor en su furgoneta. ¿Está exento de llevar cinturón?', options: ['Sí, por su trabajo', 'No: desde octubre de 2026 ya no hay esa exención', 'Solo en ciudad'], answer: 1, why: 'Ya no hay exención para taxistas, repartidores ni profesores de autoescuela.' },
  { id: 't7-14', tema: 7, visual: 'car', prompt: '¿Es obligatoria la luz interior en un turismo particular?', options: ['Sí, siempre', 'No', 'Solo de noche'], answer: 1, why: 'La luz interior no es obligatoria en turismos particulares.' },
  { id: 't8-15', tema: 8, visual: 'truck', value: 'S-19', prompt: '¿Qué indica la señal S-19?', options: ['Parada de autobuses', 'Área de descanso', 'Zona de peaje'], answer: 0, why: 'S-19: lugar reservado para la parada de autobuses.' },
  { id: 't9-14', tema: 9, visual: 'cargo', prompt: 'Un remolque de 1.000 kg necesita…', options: ['Solo la ITV', 'Permiso de circulación, matrícula, ITV y seguro propios', 'Nada propio'], answer: 1, why: 'Remolque de más de 750 kg: permiso de circulación, matrícula, seguro e ITV propios.' },
  { id: 't10-13', tema: 10, visual: 'car', prompt: '¿Está prohibido fumar mientras conduces?', options: ['Sí, siempre', 'No hay prohibición general, pero no debe distraerte ni hacerte perder el control', 'Solo en carretera'], answer: 1, why: 'Fumar no está prohibido, pero perjudica la atención: evita fumar al volante.' },
  { id: 't12-13', tema: 12, visual: 'brake', prompt: 'Con lluvia, ¿qué pasa con los frenos?', options: ['Se mojan y hay que ir con cuidado', 'Frenan más', 'No les afecta'], answer: 0, why: 'Con lluvia los frenos se mojan; modera la velocidad y evita salpicar.' },
  { id: 't14-13', tema: 14, visual: 'speed', prompt: 'A mucha velocidad, ¿sube el consumo en proporción directa?', options: ['Sí', 'No: el aire opone mucha más resistencia', 'Baja el consumo'], answer: 1, why: 'A velocidades altas la resistencia del aire exige mucha más energía.' },
  { id: 't17-14', tema: 17, visual: 'danger', prompt: 'El motor se sobrecalienta. ¿Qué haces?', options: ['Seguir hasta casa', 'Detenerte con seguridad y seguir el manual', 'Abrir el tapón del refrigerante'], answer: 1, why: 'Detente con seguridad y sigue el manual; nunca abras el tapón caliente.' },
]

/** Baraja una lista (copia) con Fisher-Yates. */
function shuffle<T>(list: T[]): T[] {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Construye una ruta de 10 preguntas (o de todas las del tema elegido). */
export function buildRoute(tema: number | 'all', total = 10): Question[] {
  if (tema !== 'all') return shuffle(questions.filter((q) => q.tema === tema))
  const groups = new Map<number, Question[]>()
  for (const q of questions) {
    const g = groups.get(q.tema)
    if (g) g.push(q)
    else groups.set(q.tema, [q])
  }
  const picked: Question[] = []
  for (const g of shuffle([...groups.values()])) picked.push(shuffle(g)[0])
  if (picked.length < total) {
    const chosen = new Set(picked)
    for (const q of shuffle(questions)) {
      if (picked.length >= total) break
      if (!chosen.has(q)) {
        picked.push(q)
        chosen.add(q)
      }
    }
  }
  return shuffle(picked).slice(0, total)
}

/** Total de preguntas de un tema. */
export function countQuestions(tema: number) {
  return questions.filter((q) => q.tema === tema).length
}

/* ------------------------------------------------------------------ */
/*  Textos de las páginas                                              */
/* ------------------------------------------------------------------ */

export const home = {
  eyebrow: 'Teórico del permiso B',
  start: 'Jugar',
  temas: 'Ver los 17 temas',
  bestLabel: 'Tu mejor ruta',
  heroNote: '10 preguntas · dibujos grandes · explicación en una línea',
  features: [
    { visual: 'stop' as VisualKey, title: 'Mira y aprende', body: 'Cada pregunta lleva su señal o su escena. Entiendes la norma de un vistazo.' },
    { visual: 'car' as VisualKey, title: 'Todo sobre el coche', body: 'Velocidades, luces, neumáticos, frenos, ADAS y primeros auxilios.' },
    { visual: 'key' as VisualKey, title: 'Chuletas exprés', body: 'Tablas de números y señales para repasar en dos minutos.' },
  ],
  temasTitle: 'Los 17 temas del permiso B',
  temasBody: 'Desde tipos de vehículos hasta primeros auxilios. Cada tema, en fichas cortas con dibujo.',
  temasCta: 'Ver todos los temas',
  chuletasTitle: 'Chuletas visuales',
  chuletasBody: 'Un vistazo y lo recuerdas: velocidades, alcohol, señales y medidas.',
  chuletasCta: 'Abrir las chuletas',
  finalTitle: '¿Listo para la ruta?',
  finalBody: '10 preguntas, dibujos grandes y explicación en una línea. Sin registros ni anuncios.',
  finalCta: 'Empezar ruta',
  finalSecondary: 'Cómo jugar',
}

export const play = {
  title: 'Ruta B',
  intro: '10 preguntas con dibujo. El coche avanza con cada acierto.',
  chooseTema: 'Elegir ruta',
  allTemas: 'Todos los temas',
  start: 'Empezar ruta',
  startTema: (title: string) => `Practicar ${title}`,
  readyTitle: '¿Salimos?',
  readyBody: 'Elige un tema o juega con todos.',
  progressLabel: (n: number, total: number) => `Pregunta ${n} de ${total}`,
  temaTag: (n: number) => `Tema ${n}`,
  correct: '¡Bien!',
  wrong: 'Casi…',
  next: 'Siguiente',
  finish: 'Ver resultado',
  overTitle: '¡Ruta completada!',
  overPerfect: '¡Pleno! Te sabes el permiso B.',
  overGood: (n: number, total: number) => `${n} de ${total}. Muy bien.`,
  overMid: (n: number, total: number) => `${n} de ${total}. Buen camino.`,
  overLow: (n: number, total: number) => `${n} de ${total}. Repasa y vuelve.`,
  newBest: '¡Nuevo mejor resultado!',
  reviewTitle: 'Para repasar',
  reviewEmpty: 'No has fallado nada. ¡Enhorabuena!',
  again: 'Otra ruta',
  best: 'Mejor ruta',
  bestNone: 'Aún sin marca',
  bestOf: (best: number) => `${best}/10`,
  history: 'Últimas rutas',
  historyEmpty: 'Aún no has hecho ninguna ruta.',
  historyTema: (tema: number | 'all') => (tema === 'all' ? 'Todos los temas' : `Tema ${tema}`),
  clear: 'Borrar progreso',
  clearTitle: '¿Borrar tu progreso?',
  clearBody: 'Se borran tu mejor marca, tus rutas y tus aciertos por tema de este navegador.',
  keep: 'Conservar',
  controlsTitle: 'Teclas',
  controlsKeys: 'Pulsa 1, 2 o 3 para responder. Enter para seguir.',
  topicProgress: 'Progreso por tema',
  noProgress: 'Aún no hay aciertos. Empieza una ruta.',
  reviewLinks: 'Repasar',
}

export const temasChuleta = {
  title: 'Chuletas visuales',
  intro: 'Todo lo que más cae, en fichas para mirar en cinco segundos.',
  dotLabel: 'Color del semáforo',
}

export type SheetRow = { section?: string; visual?: VisualKey; value?: string; sub?: string; dot?: 'red' | 'amber' | 'green'; text?: string }
export type Sheet = { id: string; title: string; visual: VisualKey; rows: SheetRow[] }

export const chuletas: Sheet[] = [
  {
    id: 'velocidades',
    title: 'Velocidades',
    visual: 'speed',
    rows: [
      { section: 'Autopista y autovía fuera de poblado' },
      { value: '120', sub: 'km/h', text: 'Turismos, motos y autocaravanas de hasta 3.500 kg' },
      { value: '100', sub: 'km/h', text: 'Autobuses y mixtos' },
      { value: '90', sub: 'km/h', text: 'Camiones, furgones grandes y conjuntos' },
      { value: '80', sub: 'km/h', text: 'Autobuses con viajeros de pie o sin cinturones' },
      { value: '60', sub: 'km/h', text: 'Mínimo para turismos y motos' },
      { section: 'Carretera convencional' },
      { value: '90', sub: 'km/h', text: 'Turismos, motos, autobuses y mixtos' },
      { value: '80', sub: 'km/h', text: 'Camiones, furgones grandes y conjuntos' },
      { value: '100', sub: 'km/h', text: 'Solo con separación física y si la señal lo indica' },
      { value: '30', sub: 'km/h', text: 'Vías sin pavimentar' },
      { section: 'En ciudad' },
      { value: '50', sub: 'km/h', text: 'Dos o más carriles por sentido' },
      { value: '30', sub: 'km/h', text: 'Un carril por sentido' },
      { value: '20', sub: 'km/h', text: 'Plataforma única: acera y calzada al mismo nivel' },
      { value: '10', sub: 'km/h', text: 'Zona de estancia y juego (S-28)' },
      { value: '80', sub: 'km/h', text: 'Autopista y autovía dentro de poblado' },
      { value: '50', sub: 'km/h', text: 'Travesía' },
      { section: 'Otros vehículos' },
      { value: '45', sub: 'km/h', text: 'Ciclomotores' },
      { value: '70', sub: 'km/h', text: 'Tres ruedas y cuadriciclos' },
      { value: '40', sub: 'km/h', text: 'Vehículos especiales (algunos, 70)' },
      { value: '−10', sub: 'km/h', text: 'Transporte escolar y mercancías peligrosas' },
      { section: 'Al adelantar o rebasar' },
      { value: '−20', sub: 'km/h', text: 'Ciclistas, peatones y VMP fuera de poblado, con 1,5 m' },
      { value: '−20', sub: 'km/h', text: 'Vehículo inmovilizado que ocupa tu carril, con 1,5 m' },
    ],
  },
  {
    id: 'semaforos',
    title: 'Semáforos',
    visual: 'trafficLight',
    rows: [
      { dot: 'red', text: 'Rojo: para antes de la línea' },
      { dot: 'amber', text: 'Ámbar fijo: para, salvo que ya no puedas con seguridad' },
      { dot: 'amber', text: 'Ámbar intermitente: precaución, cede el paso' },
      { dot: 'green', text: 'Verde: pasa. Si el cruce está ocupado, no entres' },
      { visual: 'rightOnly', text: 'Rojo con flecha verde: solo giras hacia la flecha' },
    ],
  },
  {
    id: 'prioridad',
    title: 'Prioridad',
    visual: 'yield',
    rows: [
      { visual: 'stop', text: 'STOP: parar siempre y ceder' },
      { visual: 'yield', text: 'Ceda el paso: triángulo invertido' },
      { visual: 'roundabout', text: 'Rotonda: cede quien entra' },
      { visual: 'priority', text: 'Rombo amarillo: tienes prioridad' },
      { visual: 'siren', text: 'Emergencia: apártate a la derecha' },
      { visual: 'road', text: 'Cruce sin señales: cede a la derecha' },
    ],
  },
  {
    id: 'alcohol',
    title: 'Alcohol',
    visual: 'beer',
    rows: [
      { value: '0,5', sub: 'g/l', text: 'General en sangre' },
      { value: '0,25', sub: 'mg/l', text: 'General en aire espirado' },
      { value: '0,3', sub: 'g/l', text: 'Novatos y profesionales en sangre' },
      { value: '0,15', sub: 'mg/l', text: 'Novatos y profesionales en aire' },
      { value: '1,2', sub: 'g/l', text: 'Tasa penal en sangre' },
      { value: '0,6', sub: 'mg/l', text: 'Tasa penal en aire' },
    ],
  },
  {
    id: 'luces',
    title: 'Luces',
    visual: 'lights',
    rows: [
      { value: '40', sub: 'm', text: 'Cortas (cruce)' },
      { value: '100', sub: 'm', text: 'Largas (carretera)' },
      { visual: 'fog', text: 'Niebla: cortas y antiniebla delantera' },
      { visual: 'fog', text: 'Antiniebla trasera: solo con niebla densa' },
      { visual: 'tunnel', text: 'Túnel: cortas siempre' },
      { visual: 'car', text: 'Freno roja · Marcha atrás blanca · Intermitente naranja' },
    ],
  },
  {
    id: 'medidas',
    title: 'Medidas y distancias',
    visual: 'wheel',
    rows: [
      { value: '2', sub: 's', text: 'Distancia de seguridad con el de delante' },
      { value: '1,5', sub: 'm', text: 'Distancia lateral al adelantar a un ciclista' },
      { value: '1,6', sub: 'mm', text: 'Dibujo mínimo del neumático' },
      { value: '3.500', sub: 'kg', text: 'Peso máximo de un turismo con permiso B' },
      { value: '750', sub: 'kg', text: 'Remolque que puedes llevar con el B sin más requisitos' },
      { value: '135', sub: 'cm', text: 'Estatura límite para usar silla infantil' },
    ],
  },
  {
    id: 'auxilios',
    title: 'Primeros auxilios',
    visual: 'firstAid',
    rows: [
      { value: 'PAS', text: 'Proteger, Avisar, Socorrer' },
      { value: '112', text: 'Teléfono de emergencias' },
      { visual: 'heart', value: '30:2', text: 'RCP: 30 compresiones y 2 ventilaciones' },
      { visual: 'helmet', text: 'No muevas al herido ni le quites el casco' },
      { visual: 'triangle', text: 'Triángulo y chaleco para señalizar' },
    ],
  },
  {
    id: 'senales',
    title: 'Formas de las señales',
    visual: 'danger',
    rows: [
      { visual: 'danger', text: 'Triángulo: peligro' },
      { visual: 'noEntry', text: 'Círculo rojo: prohibición' },
      { visual: 'rightOnly', text: 'Círculo azul: obligación' },
      { visual: 'stop', text: 'Octógono rojo: STOP' },
      { visual: 'yield', text: 'Triángulo invertido: ceda el paso' },
      { visual: 'priority', text: 'Rombo amarillo: prioridad' },
      { visual: 'city', text: 'Cuadrado: información' },
      { visual: 'noEntry', text: 'R-308: no estacionar · R-307: no parar ni estacionar' },
    ],
  },
  {
    id: 'carnet',
    title: 'Carnet y puntos',
    visual: 'key',
    rows: [
      { value: '18', sub: 'años', text: 'Edad mínima del permiso B' },
      { value: '12', text: 'Puntos al sacar el carnet; 8 para noveles y tras perderlo todo' },
      { value: '10', sub: 'años', text: 'Validez hasta los 65; después cada 5 años' },
      { value: '2', sub: 'años', text: 'Tasa de alcohol reducida y antigüedad para moto de 125 cc: 3 años' },
      { value: 'L', text: 'Señal de novel: primer año' },
      { value: '4', text: 'Puntos que recupera un curso de 10 horas' },
      { value: '20', sub: 'horas', text: 'Curso + espera (6 meses) + prueba para recuperar todo' },
    ],
  },
  {
    id: 'documentos',
    title: 'Documentos e ITV',
    visual: 'road',
    rows: [
      { value: '3', text: 'Papeles obligatorios: permiso, permiso de circulación y tarjeta ITV' },
      { value: '4', sub: 'años', text: 'Primera ITV de turismo; luego cada 2 hasta los 10 y cada año después' },
      { value: '4 / 2', text: 'ITV de motos y cuadriciclos: a los 4 años y luego cada 2' },
      { value: '2 / 6 / 10', text: 'ITV de mercancías hasta 3.500 kg: 2 años, cada 2 hasta 6, cada año hasta 10, cada 6 meses después' },
      { value: '3 / 2', text: 'ITV de ciclomotores: a los 3 años y luego cada 2' },
      { visual: 'firstAid', text: 'Seguro obligatorio: cubre daños a terceros, no al conductor responsable' },
      { value: '15 / 10 / 30', text: 'Días para: cambio de domicilio / avisar venta / cambio de titularidad' },
    ],
  },
  {
    id: 'carga',
    title: 'Carga y remolques',
    visual: 'cargo',
    rows: [
      { value: '750', sub: 'kg', text: 'Remolque ligero: basta el permiso B' },
      { value: '3.500', sub: 'kg', text: 'Conjunto máximo con B si el remolque pasa de 750 kg; B96 llega a 4.250 kg' },
      { value: '10%', text: 'Turismo: sobresale por detrás la carga divisible' },
      { value: '15%', text: 'Turismo: sobresale por detrás la carga indivisible' },
      { visual: 'triangle', text: 'Panel V-20 rojo y blanco de día; luz roja de noche' },
      { value: '50 m', text: 'Hueco que deja un vehículo de más de 3.500 kg o conjunto de más de 10 m' },
      { value: '1,5 m', text: 'Separación lateral al rebasar a un vehículo inmovilizado o a un ciclista' },
      { value: '−20', sub: 'km/h', text: 'Velocidad por debajo del límite al rebasar usuarios vulnerables fuera de poblado' },
    ],
  },
  {
    id: 'equipo',
    title: 'Equipo y mantenimiento',
    visual: 'battery',
    rows: [
      { visual: 'triangle', text: 'Baliza V-16 conectada: obligatoria desde 2026; no llama al 112' },
      { visual: 'vest', text: 'Chaleco reflectante: uno por ocupante, al salir a la calzada o arcén' },
      { visual: 'wheel', value: '1,6', sub: 'mm', text: 'Dibujo mínimo; 1,0 mm en pesados. Presión en frío una vez al mes' },
      { visual: 'snow', value: '3PMSF', text: 'Invierno: en todos los ejes; M+S solo no basta' },
      { visual: 'oil', text: 'Testigo rojo de aceite: para el motor. Refrigerante: tapón solo en frío' },
      { visual: 'fog', text: 'Humo azul: aceite · negro: combustible · blanco persistente: avería' },
      { visual: 'brake', text: 'Disco: pastillas · tambor: zapatas · ABS: pisa firme, no bombees' },
    ],
  },
]

export const tutorial = {
  title: 'Cómo se juega',
  intro: 'Cuatro cosas y a conducir.',
  steps: [
    {
      title: 'Elige tu ruta',
      body: 'Juega con todos los temas o practica uno solo. Cada ruta mezcla preguntas para que no te aburras.',
      tip: 'Todos los temas = 10 preguntas.',
      scene: 'route',
    },
    {
      title: 'Mira el dibujo',
      body: 'Cada pregunta lleva su señal o su escena. Mírala primero: muchas respuestas se ven sin leer.',
      tip: 'STOP = para siempre.',
      scene: 'visual',
    },
    {
      title: 'Responde con un toque',
      body: 'Toca la respuesta correcta o pulsa 1, 2 o 3. Si fallas, te lo explico en una línea.',
      tip: 'Enter para pasar a la siguiente.',
      scene: 'answer',
    },
    {
      title: 'Suma aciertos',
      body: 'El coche avanza por cada acierto. Tu mejor ruta y tu progreso por tema se guardan en este navegador.',
      tip: 'Sin cuenta y sin anuncios.',
      scene: 'progress',
    },
  ],
  next: 'Siguiente',
  back: 'Atrás',
  finish: 'Jugar ahora',
  stepLabel: (i: number, n: number) => `Paso ${i} de ${n}`,
  blocksTitle: 'Lo que hay dentro',
  blocks: [
    { visual: 'road' as VisualKey, title: '17 temas', body: 'Todo el temario del permiso B: vías, normas, señales, coche y seguridad.' },
    { visual: 'stop' as VisualKey, title: `${questions.length} preguntas`, body: 'Con dibujo grande, tres opciones y una explicación corta.' },
    { visual: 'key' as VisualKey, title: `${chuletas.length} chuletas`, body: 'Resúmenes visuales de velocidades, alcohol, señales y medidas.' },
  ],
}

export const notFound = {
  title: 'Te has salido de la vía',
  body: 'Esta página no existe. Vuelve a la carretera principal.',
  home: 'Volver al inicio',
  play: 'Jugar en su lugar',
}
