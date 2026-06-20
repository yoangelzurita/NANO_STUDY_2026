// ======================== TRADUCCIONES ========================
const translations = {
    es: {
        'nav.inicio': 'Inicio',
        'nav.modulos': 'Módulos',
        'nav.examenes': 'Exámenes',
        'nav.herramientas': 'Herramientas',
        'nav.guia': 'Guía',
        'nav.glosario': 'Glosario',
        'header.tag': 'Curso completo · 12 módulos',
        'footer.text': 'Nano Study · Aprendizaje interactivo · Basado en guías oficiales de nanotecnología',
        'inicio.title': 'Bienvenido a Nano Study',
        'inicio.subtitle': 'Domina la nanotecnología desde los fundamentos hasta la caracterización avanzada. Explora 12 módulos con contenido extenso, pon a prueba tu conocimiento con 50 preguntas, usa herramientas interactivas y escucha el contenido con el botón de audio.',
        'progreso': 'Progreso global',
        'exam.respondidas': 'Respondidas',
        'exam.correctas': 'correctas'
    },
    en: {
        'nav.inicio': 'Home',
        'nav.modulos': 'Modules',
        'nav.examenes': 'Exams',
        'nav.herramientas': 'Tools',
        'nav.guia': 'Guide',
        'nav.glosario': 'Glossary',
        'header.tag': 'Complete course · 12 modules',
        'footer.text': 'Nano Study · Interactive learning · Based on official nanotechnology guides',
        'inicio.title': 'Welcome to Nano Study',
        'inicio.subtitle': 'Master nanotechnology from fundamentals to advanced characterization. Explore 12 extensive modules, test your knowledge with 50 questions, use interactive tools, and listen to content with the audio button.',
        'progreso': 'Global progress',
        'exam.respondidas': 'Answered',
        'exam.correctas': 'correct'
    }
};

// ======================== CONTENIDO DE MÓDULOS (12 módulos completos) ========================
const moduleData = {
    es: [
        {
            id: 'mod1',
            title: 'Módulo 1: Fundamentos esenciales',
            badge: 'Unidades, átomos, enlaces',
            icon: 'atom',
            sections: [
                {
                    title: 'Unidades y medidas en la nanoescala',
                    content: `<p>La nanotecnología estudia estructuras cuyas dimensiones son extremadamente pequeñas. Estas magnitudes se encuentran muy por debajo de la escala perceptible por los sentidos humanos, acostumbrados a trabajar con metros, centímetros o milímetros. Por ello, es necesario emplear un sistema de unidades adecuado que permita describir con precisión dichas dimensiones.</p>
                    <ul>
                        <li><strong>Nanómetro (nm):</strong> 1 nm = 10⁻⁹ m. Es la unidad fundamental en nanotecnología. Un cabello humano mide aproximadamente 60,000 nm de diámetro.</li>
                        <li><strong>Micrómetro (μm):</strong> 1 μm = 10⁻⁶ m. También llamado "mica". Una bacteria típica mide entre 1 y 10 micrómetros.</li>
                        <li><strong>Notación científica:</strong> Herramienta esencial para expresar números extremadamente pequeños. Ejemplo: el radio de un átomo de hidrógeno es 5.3×10⁻¹¹ m.</li>
                        <li><strong>Escala nano:</strong> 1-100 nm. En esta región, los materiales exhiben propiedades únicas. Virus (10-100 nm), ADN (2 nm de ancho).</li>
                    </ul>
                    <h4>Clasificación de materiales</h4>
                    <ul>
                        <li><strong>Metales:</strong> Materiales inorgánicos con enlace metálico. Los electrones de valencia están deslocalizados formando una "nube electrónica". Esto explica su alta conductividad eléctrica y térmica, maleabilidad y brillo. Ejemplos: Cobre (Cu), Aluminio (Al), Hierro (Fe).</li>
                        <li><strong>Cerámicos:</strong> Materiales inorgánicos con enlaces iónicos y covalentes. Son duros, frágiles, aislantes y tienen altos puntos de fusión. Ejemplos: Óxido de aluminio (Al₂O₃), vidrio (silicatos).</li>
                        <li><strong>Polímeros:</strong> Materiales orgánicos compuestos por largas cadenas moleculares (monómeros repetidos). Son ligeros, flexibles y generalmente aislantes. Ejemplos: Polietileno, ADN, proteínas, celulosa.</li>
                        <li><strong>Materiales compuestos (composites):</strong> Combinación de dos o más materiales distintos que mantienen su identidad. Matriz (fase continua) + refuerzo (fase dispersa). Ejemplos: Hormigón armado, fibra de vidrio.</li>
                    </ul>
                    <h4>Átomos, moléculas y compuestos</h4>
                    <ul>
                        <li><strong>Átomo:</strong> Unidad más pequeña que conserva las propiedades de un elemento. Núcleo (protones + neutrones) + nube electrónica. El diámetro del átomo es ~1 Å (10⁻¹⁰ m), mientras que el núcleo es 100,000 veces más pequeño.</li>
                        <li><strong>Enlace iónico:</strong> Transferencia de electrones de un metal a un no metal. Formación de iones (catión y anión) que se atraen electrostáticamente. Ejemplo: NaCl (sal común).</li>
                        <li><strong>Enlace covalente:</strong> Compartición de pares de electrones entre átomos no metálicos. Fuerte y direccional. Ejemplos: H₂O, CO₂, y materiales como el diamante y el grafeno.</li>
                        <li><strong>Enlace metálico:</strong> Atracción entre iones metálicos positivos y una nube de electrones deslocalizados. Explica la conductividad y maleabilidad de los metales.</li>
                    </ul>
                    <h4>Geometría molecular (TRPECV)</h4>
                    <ul>
                        <li><strong>Lineal:</strong> 180°. Ejemplo: CO₂ (0=C=O).</li>
                        <li><strong>Angular:</strong> 104.5°. Ejemplo: H₂O (dos pares enlazantes y dos no enlazantes).</li>
                        <li><strong>Tetraédrica:</strong> 109.5°. Ejemplo: CH₄ (cuatro pares enlazantes).</li>
                    </ul>
                    <h4>Interacciones moleculares (fuerzas intermoleculares)</h4>
                    <ul>
                        <li><strong>Enlaces de hidrógeno:</strong> Interacción específica entre un átomo de H unido a O, N o F, y un par de electrones libres de otro átomo electronegativo. Explican las propiedades del agua (alta tensión superficial, punto de ebullición) y la estabilidad del ADN.</li>
                        <li><strong>Fuerzas de Van der Waals:</strong> Interacciones débiles presentes entre todas las moléculas. Originadas por fluctuaciones temporales de la nube electrónica (dipolos instantáneos). Importantes en la adhesión de geckos y en el apilamiento de grafeno.</li>
                        <li><strong>Interacciones hidrofóbicas:</strong> No son fuerzas de atracción directa, sino un efecto termodinámico. Las moléculas apolares tienden a agruparse para minimizar el contacto con el agua. Esencial para la formación de membranas celulares y el plegamiento de proteínas.</li>
                    </ul>
                    <h4>Propiedades eléctricas y magnéticas</h4>
                    <ul>
                        <li><strong>Conductores (metales):</strong> Bandas de valencia y conducción superpuestas. Electrones libres para conducir.</li>
                        <li><strong>Aislantes (cerámicos, polímeros):</strong> Band gap grande (> 3 eV). No conducen electricidad.</li>
                        <li><strong>Semiconductores (Si, Ge):</strong> Band gap pequeño (~1 eV). Su conductividad puede ser modulada por temperatura, luz o dopaje. En nanoescala, el confinamiento cuántico aumenta el band gap.</li>
                        <li><strong>Magnetismo:</strong> Diamagnetismo (repulsión débil, presente en todos los materiales). Paramagnetismo (atracción débil, electrones desapareados). Ferromagnetismo (atracción intensa, Fe, Ni, Co). Superparamagnetismo (nanoescala, NPs < 20 nm que no retienen magnetización sin campo externo).</li>
                    </ul>`
                }
            ]
        },
        {
            id: 'mod2',
            title: 'Módulo 2: Introducción a la nanotecnología',
            badge: 'Escala nano, historia',
            icon: 'rocket',
            sections: [
                {
                    title: '¿Qué es la nanotecnología?',
                    content: `<p>La nanotecnología es el campo de la ciencia y la ingeniería dedicado al estudio, diseño y manipulación de la materia a escala atómica y molecular. En este contexto, se habla de escala nanoscópica cuando las dimensiones de un objeto se encuentran aproximadamente entre 1 y 100 nanómetros (nm).</p>
                    <p>En este régimen de tamaños, los materiales pueden presentar propiedades físicas, químicas y ópticas radicalmente diferentes a las que poseen en su forma macroscópica. Fenómenos como el confinamiento cuántico, el aumento de la relación superficie–volumen y la reorganización de los electrones pueden modificar profundamente el comportamiento de un material.</p>
                    <h4>Historia y pioneros</h4>
                    <ul>
                        <li><strong>Richard Feynman (1959):</strong> En su conferencia "There's Plenty of Room at the Bottom" (Hay mucho espacio al fondo), planteó la idea de manipular la materia átomo por átomo, anticipando la posibilidad de construir dispositivos extremadamente pequeños.</li>
                        <li><strong>Humberto Fernández-Morán (1924-1999):</strong> Científico venezolano, pionero en nanociencia. Inventó el bisturí de diamante, que permite realizar cortes a nivel molecular. También introdujo la criomicroscopía electrónica, enfriando muestras con helio líquido para preservar estructuras biológicas al observarlas con el microscopio electrónico. Su trabajo sentó las bases para la nanomedicina moderna.</li>
                    </ul>
                    <h4>Clasificación dimensional de nanomateriales</h4>
                    <ul>
                        <li><strong>0D (Cero-dimensional):</strong> Las tres dimensiones están confinadas en la nanoescala. Ejemplos: nanopartículas, puntos cuánticos (quantum dots).</li>
                        <li><strong>1D (Uni-dimensional):</strong> Dos dimensiones en la nanoescala, una libre. Ejemplos: nanotubos de carbono, nanovarillas, nanofibras.</li>
                        <li><strong>2D (Bi-dimensional):</strong> Una dimensión en la nanoescala, dos extendidas. Ejemplos: grafeno, nanorecubrimientos.</li>
                        <li><strong>3D (Tri-dimensional):</strong> Al menos una de sus unidades constituyentes es < 100 nm, pero la estructura global es macroscópica. Ejemplos: nanocompuestos, materiales porosos.</li>
                    </ul>`
                }
            ]
        },
        {
            id: 'mod3',
            title: 'Módulo 3: Enfoque Top-Down',
            badge: 'Molienda, litografía',
            icon: 'arrow-up',
            sections: [
                {
                    title: 'Principio del enfoque Top-Down',
                    content: `<p>El enfoque Top-Down se basa en la reducción progresiva de materiales de tamaño macroscópico o microscópico hasta alcanzar dimensiones nanométricas. Para comprender esta idea, puede imaginarse el trabajo de un escultor que crea una estatua detallada a partir de un gran bloque de mármol. Primero retira grandes fragmentos del material y luego utiliza herramientas cada vez más finas para definir los detalles. En la nanotecnología ocurre algo similar: se toma un material en su estado masivo (bulk) y se fragmenta de manera controlada mediante procesos físicos o mecánicos hasta alcanzar dimensiones extremadamente pequeñas.</p>
                    <h4>Molienda mecánica</h4>
                    <ul>
                        <li><strong>Mecanismo:</strong> Se introducen bolas de alta dureza en un recipiente junto con el material en estado bulk. Cuando el sistema gira o vibra, las bolas impactan repetidamente el material, fragmentándolo mediante impacto y presión.</li>
                        <li><strong>Control del proceso:</strong> El tamaño final de las partículas depende principalmente de la velocidad de rotación y del tiempo de molienda. A mayor tiempo y velocidad, partículas más pequeñas.</li>
                        <li><strong>Problemas característicos:</strong> Soldadura fría (el calor por fricción puede soldar partículas en lugar de fragmentarlas), contaminación por el desgaste de las bolas, distribución de tamaño no uniforme y morfologías no homogéneas.</li>
                    </ul>
                    <h4>Ventajas y limitaciones del enfoque Top-Down</h4>
                    <ul>
                        <li><strong>Ventajas:</strong> Es escalable (permite producir grandes cantidades), compatible con procesos industriales ya existentes, y es relativamente económico.</li>
                        <li><strong>Limitaciones:</strong> Puede introducir defectos estructurales, tensiones internas o impurezas que no estaban presentes originalmente en el material. También puede resultar en una distribución de tamaños no uniforme.</li>
                    </ul>`
                }
            ]
        },
        {
            id: 'mod4',
            title: 'Módulo 4: Enfoque Bottom-Up',
            badge: 'Sol-Gel, reducción, hidrotermal',
            icon: 'arrow-down',
            sections: [
                {
                    title: 'Principio del enfoque Bottom-Up',
                    content: `<p>El enfoque Bottom-Up consiste en la construcción de nanomateriales a partir de sus componentes más básicos, como átomos, iones o moléculas individuales. Si el enfoque Top-Down se asemeja al trabajo de un escultor que talla un bloque de piedra, el enfoque Bottom-Up puede compararse con construir una pared ladrillo por ladrillo o ensamblar una estructura compleja utilizando piezas individuales de un juego de construcción. En lugar de fragmentar un material grande, este método organiza la materia desde sus unidades fundamentales, generalmente mediante reacciones químicas controladas o procesos de autoensamblaje.</p>
                    <h4>Etapas de la síntesis Bottom-Up en fase líquida</h4>
                    <ol>
                        <li><strong>Sobresaturación:</strong> Se prepara una solución en la que la concentración del precursor supera su límite de solubilidad. Esto suele lograrse ajustando la temperatura o aumentando la concentración química de los reactivos.</li>
                        <li><strong>Nucleación:</strong> Es el momento en el que se forman los primeros núcleos sólidos (semillas) a partir de los átomos o moléculas presentes en la solución. La nucleación puede ser homogénea (espontánea en toda la solución) o heterogénea (sobre superficies preexistentes o impurezas).</li>
                        <li><strong>Crecimiento:</strong> Una vez formados los núcleos iniciales, los átomos restantes comienzan a depositarse sobre estas semillas, aumentando progresivamente su tamaño hasta alcanzar dimensiones nanométricas estables.</li>
                        <li><strong>Maduración de Ostwald (Ostwald Ripening):</strong> Es un proceso de inestabilidad termodinámica donde las partículas pequeñas se disuelven y las partículas más grandes crecen, ya que las partículas grandes son termodinámicamente más estables. Esto puede afectar la distribución de tamaño deseada si la solución se deja sin perturbar por mucho tiempo.</li>
                    </ol>
                    <h4>Métodos específicos de síntesis Bottom-Up</h4>
                    <ul>
                        <li><strong>Precipitación química:</strong> Proceso donde una solución precursora se convierte en un sólido mediante la insolubilización o sobresaturación. Se utiliza para sintetizar nanopartículas metálicas y óxidos cerámicos.</li>
                        <li><strong>Método Sol-Gel:</strong> Convierte una solución homogénea (sol, un coloide con partículas de 1-100 nm) en una red polimérica tridimensional (gel) a través de reacciones de hidrólisis y condensación. El secado convencional (por evaporación) produce xerogel (denso y contraído), mientras que el secado supercrítico (en autoclave) produce aerogel (altamente poroso y de baja densidad).</li>
                        <li><strong>Síntesis por reducción química:</strong> Implica la reducción de cationes metálicos (precursor) a átomos neutros por un agente reductor. Requiere un precursor metálico (sal metálica), un agente reductor (por ejemplo, borohidruro de sodio, extractos de plantas) y un agente estabilizador (polímero) para prevenir la agregación.</li>
                        <li><strong>Síntesis verde:</strong> Utiliza agentes reductores naturales, como extractos de plantas (que contienen flavonoides, terpenoides) en lugar de químicos tóxicos. Es sostenible, de bajo costo y ecológica. Ejemplos: extractos de té, hojas de moringa, cáscaras de frutas.</li>
                        <li><strong>Síntesis hidrotermal:</strong> Involucra reacciones heterogéneas en un solvente acuoso a alta presión y temperatura (autoclave). Se utiliza para sintetizar óxidos metálicos, hidróxidos y otras estructuras nanométricas con morfologías controladas (nanovarillas, nanotubos).</li>
                    </ul>`
                }
            ]
        },
        {
            id: 'mod5',
            title: 'Módulo 5: Nanotubos de carbono y grafeno',
            badge: 'Estructuras de carbono',
            icon: 'hexagon',
            sections: [
                {
                    title: 'Nanotubos de carbono (CNTs)',
                    content: `<p>Los nanotubos de carbono (CNTs) son estructuras cilíndricas huecas formadas por el enrollamiento de hojas de grafeno, con átomos de carbono en hibridación sp². Esta geometría les confiere propiedades mecánicas, eléctricas y térmicas excepcionales.</p>
                    <ul>
                        <li><strong>Clasificación por número de paredes:</strong> SWCNT (Single-Walled, una pared), DWCNT (Double-Walled, dos paredes), MWCNT (Multi-Walled, múltiples paredes).</li>
                        <li><strong>Quiralidad:</strong> Describe cómo se enrolla la hoja de grafeno: zigzag, sillón (armchair) y quiral. La conductividad eléctrica depende de esta configuración: son conductores si la diferencia entre sus componentes quirales (m, n) es múltiplo de tres (m – n = 3k); de lo contrario, se comportan como semiconductores.</li>
                        <li><strong>Propiedades:</strong> Resistencia a la tracción hasta 100 veces mayor que la del acero, módulo elástico aproximado de 1 terapascal (TPa), conductividad eléctrica hasta 1000 veces superior a la del cobre.</li>
                    </ul>
                    <h4>Grafeno y sus derivados</h4>
                    <p>El grafeno es una lámina bidimensional (2D) de átomos de carbono dispuestos en un patrón hexagonal similar a un panal de abeja, con enlaces C-C de aproximadamente 0.142 nm de longitud. Su estructura plana y continua le confiere propiedades excepcionales de resistencia, flexibilidad y conductividad.</p>
                    <ul>
                        <li><strong>Propiedades:</strong> Módulo de Young cercano a 1 TPa, altamente transparente (absorbe apenas el 2.3% de la luz visible), excelente conductor eléctrico.</li>
                        <li><strong>Óxido de grafeno (GO):</strong> Se obtiene mediante la oxidación del grafito, incorporando grupos funcionales oxigenados. Esto genera hibridación sp³ en parte de la estructura, convirtiéndolo en un material no conductor y químicamente más reactivo.</li>
                        <li><strong>Óxido de grafeno reducido (rGO):</strong> Se produce al eliminar gran parte de los grupos oxigenados del GO, recuperando la hibridación sp² y restaurando su conductividad eléctrica.</li>
                    </ul>`
                }
            ]
        },
        {
            id: 'mod6',
            title: 'Módulo 6: Nanocompuestos poliméricos',
            badge: 'Polímeros + nanopartículas',
            icon: 'layer-group',
            sections: [
                {
                    title: 'Definición de nanocompuestos poliméricos',
                    content: `<p>El término compuesto en ciencia de los materiales se refiere a dos o más materiales que interactúan íntimamente. En compuestos orgánico–inorgánico, los nanocompuestos se refieren a sistemas donde la fase inorgánica tiene una morfología del orden de los nanómetros dispersa uniformemente en una matriz polimérica.</p>
                    <h4>Tipos de nanocompuestos polímero-arcilla</h4>
                    <ul>
                        <li><strong>Tactoides (compuesto convencional):</strong> Materiales donde no existe interacción interfacial o no hubo una adecuada distribución de los componentes. Se observa separación de fase con agregados de la fase inorgánica en zonas específicas de la matriz polimérica.</li>
                        <li><strong>Nanocompuestos intercalados:</strong> Se caracterizan por la inserción de la matriz polimérica dentro de la estructura en capas del silicato, obteniendo un material multicapas con alternación entre macromoléculas y capas de arcilla.</li>
                        <li><strong>Nanocompuestos exfoliados:</strong> Describen una separación individual de las láminas de arcilla en forma aleatoria u ordenada a lo largo de la matriz polimérica. Esta configuración genera la mayor fracción superficial de arcilla expuesta y el mayor impacto sobre las propiedades finales.</li>
                    </ul>
                    <h4>Métodos de síntesis</h4>
                    <ul>
                        <li><strong>Polimerización in situ:</strong> Las láminas de arcilla son hidratadas en presencia de una solución de monómero, seguido de la polimerización in situ de la fase orgánica, asistida por calor o radiación.</li>
                        <li><strong>Mezclado en fundido:</strong> El polímero y la arcilla se mezclan a una temperatura superior a la transición vítrea del polímero.</li>
                        <li><strong>Mezclado en solución:</strong> Se utiliza un solvente que disuelve el polímero e hincha las arcillas, aumentando la distancia interlaminar para permitir el ingreso de las cadenas poliméricas.</li>
                    </ul>
                    <h4>Hidrogeles y nanohidrogeles</h4>
                    <ul>
                        <li><strong>Hidrogeles:</strong> Redes poliméricas tridimensionales de origen natural o sintético, entrecruzadas de forma física o química. Se caracterizan por su capacidad de absorber y liberar grandes cantidades de agua debido a la presencia de grupos hidrofílicos.</li>
                        <li><strong>Nanohidrogeles:</strong> Hidrogeles nanocompuestos que incorporan nanopartículas (nanotubos de carbono, nanopartículas metálicas, nanoarcillas) en el interior de las redes poliméricas entrecruzadas.</li>
                    </ul>`
                }
            ]
        },
        {
            id: 'mod7',
            title: 'Módulo 7: Microscopía electrónica (SEM/TEM)',
            badge: 'Morfología y estructura',
            icon: 'microscope',
            sections: [
                {
                    title: 'Microscopía Electrónica de Barrido (SEM)',
                    content: `<p>La microscopía electrónica de barrido (SEM) es una de las técnicas más utilizadas para el análisis de superficies a micro y nanoescala. A diferencia de los microscopios ópticos tradicionales, el SEM no emplea luz visible, sino un haz de electrones altamente enfocado que interactúa con la superficie del material.</p>
                    <ul>
                        <li><strong>Electrones secundarios (SE):</strong> Son electrones de baja energía expulsados de los átomos superficiales del material. Son muy sensibles a la topografía, permitiendo obtener imágenes con gran nivel de detalle y apariencia tridimensional.</li>
                        <li><strong>Electrones retrodispersados (BSE):</strong> Son electrones del haz incidente que se dispersan tras interactuar con los núcleos atómicos de la muestra. La intensidad de esta señal depende del número atómico (Z) de los elementos presentes. Los elementos más pesados generan más BSE y aparecen más brillantes.</li>
                        <li><strong>Preparación de la muestra:</strong> La muestra debe ser conductora. Si no lo es (polímeros, cerámicos, muestras biológicas), se aplica un recubrimiento conductor extremadamente delgado de oro, platino o carbono mediante sputtering.</li>
                        <li><strong>Información que proporciona:</strong> Morfología superficial, distribución de nanopartículas, composición elemental (mediante EDS o EDX).</li>
                    </ul>
                    <h4>Microscopía Electrónica de Transmisión (TEM)</h4>
                    <p>El TEM nos permite ver el interior de la muestra y alcanzar una resolución asombrosa, llegando a visualizar incluso átomos individuales.</p>
                    <ul>
                        <li><strong>Principio:</strong> Un haz de electrones de alta energía incide sobre una muestra extremadamente delgada (generalmente menos de 100 nm de espesor). Los electrones que logran atravesar la muestra son enfocados por lentes electromagnéticas para formar una imagen.</li>
                        <li><strong>Modos de operación:</strong> Imagen de campo claro (electrones no desviados), imagen de campo oscuro (electrones dispersados en una dirección específica), SAED (difracción de electrones para determinar estructura cristalina).</li>
                        <li><strong>Preparación:</strong> Para nanopartículas, se deposita una gota de la suspensión muy diluida sobre una rejilla de cobre recubierta con una película ultrafina de carbono amorfo. Para muestras sólidas, se requiere adelgazarlas mediante pulido iónico.</li>
                        <li><strong>Información que proporciona:</strong> Estructura interna, tamaño preciso de nanopartículas, planos atómicos (HRTEM), defectos estructurales, cristalinidad.</li>
                    </ul>`
                }
            ]
        },
        {
            id: 'mod8',
            title: 'Módulo 8: XRD, DLS, Potencial Zeta, BET',
            badge: 'Estructura y superficie',
            icon: 'chart-bar',
            sections: [
                {
                    title: 'Difracción de Rayos X (XRD)',
                    content: `<p>La difracción de rayos X (XRD) es una técnica fundamental para el análisis estructural de materiales cristalinos. Se basa en la ley de Bragg: nλ = 2d·sinθ, donde n es el orden de difracción, λ es la longitud de onda, d es la distancia interplanar y θ es el ángulo de Bragg.</p>
                    <ul>
                        <li><strong>Ley de Bragg:</strong> Cuando un haz de rayos X monocromático incide sobre un cristal, los rayos dispersados por planos atómicos consecutivos interfieren constructivamente si la diferencia de camino (2d·sinθ) es un múltiplo entero de la longitud de onda (nλ).</li>
                        <li><strong>Ecuación de Scherrer:</strong> D = Kλ/(β·cosθ). Permite estimar el tamaño promedio de cristalita a partir del ensanchamiento de los picos de difracción. Picos más anchos indican cristales más pequeños.</li>
                        <li><strong>Información obtenida:</strong> Identificación de fases cristalinas, tamaño de cristalita, parámetros de red, deformaciones estructurales (strain), grado de cristalinidad.</li>
                    </ul>
                    <h4>Dispersión Dinámica de Luz (DLS)</h4>
                    <ul>
                        <li><strong>Principio:</strong> Se ilumina la suspensión con un láser y se mide la fluctuación en el tiempo de la intensidad de la luz dispersada por las partículas. Las partículas pequeñas se mueven rápidamente (movimiento browniano), causando fluctuaciones rápidas; las grandes se mueven más lentamente.</li>
                        <li><strong>Parámetros:</strong> Z-average (tamaño promedio ponderado por intensidad), índice de polidispersidad (PdI) que indica la anchura de la distribución de tamaños (PdI < 0.1: monodisperso, PdI > 0.4: polidisperso o con agregados).</li>
                        <li><strong>Limitación:</strong> El DLS mide el radio hidrodinámico (partícula + capa de solvatación), que es mayor que el radio real medido por TEM. Además, es sensible a la presencia de agregados.</li>
                    </ul>
                    <h4>Potencial Zeta</h4>
                    <ul>
                        <li><strong>Doble capa eléctrica:</strong> Cuando una nanopartícula está en un líquido, su superficie adquiere una carga (por ionización o adsorción de iones). Esta carga atrae iones de signo opuesto (contraiones), formando la capa de Stern (compacta) y la capa difusa.</li>
                        <li><strong>Potencial Zeta (ζ):</strong> Es el potencial eléctrico en el plano de deslizamiento (frontera entre iones que se mueven con la partícula y el resto del líquido).</li>
                        <li><strong>Interpretación:</strong> |ζ| > 30 mV → suspensión estable (fuerte repulsión electrostática). |ζ| < 15 mV → suspensión inestable (las fuerzas de Van der Waals dominan, agregación). El punto isoeléctrico es el pH donde ζ = 0, máxima agregación.</li>
                    </ul>
                    <h4>Área superficial BET</h4>
                    <ul>
                        <li><strong>Principio:</strong> Se basa en la fisisorción (adsorción física) de un gas inerte, normalmente nitrógeno (N₂), sobre la superficie de la muestra a la temperatura del nitrógeno líquido (77 K). Se mide la cantidad de gas adsorbido a diferentes presiones.</li>
                        <li><strong>Teoría BET:</strong> Extiende el modelo de adsorción en monocapa (Langmuir) a la adsorción en multicapas. Permite calcular el área superficial total de la muestra y, dividiendo por la masa, el área superficial específica (m²/g).</li>
                        <li><strong>Aplicaciones:</strong> Esencial para catalizadores, nanoadsorbentes, carbón activado, zeolitas, MOFs y nanomateriales de carbono (grafeno, CNTs).</li>
                    </ul>`
                }
            ]
        },
        {
            id: 'mod9',
            title: 'Módulo 9: Técnicas espectroscópicas',
            badge: 'UV-Vis, FTIR, Raman',
            icon: 'sun',
            sections: [
                {
                    title: 'Espectroscopía UV-Vis',
                    content: `<ul>
                        <li><strong>Principio:</strong> Se basa en hacer pasar luz ultravioleta (200-400 nm) y visible (400-800 nm) a través de una muestra en suspensión y medir la cantidad de luz absorbida a cada longitud de onda.</li>
                        <li><strong>SPR (Resonancia de Plasmón Superficial):</strong> En nanopartículas metálicas (Au, Ag), el pico de absorción SPR es característico. Su posición, intensidad y anchura revelan el tamaño, la forma y el grado de agregación de las nanopartículas. Por ejemplo, una partícula esférica de oro de ~20 nm tiene un pico alrededor de 520 nm (rojo).</li>
                        <li><strong>Confinamiento cuántico en puntos cuánticos:</strong> La posición del borde de absorción y del primer pico de excitón permite estimar el tamaño de los puntos cuánticos, ya que el band gap depende del tamaño.</li>
                    </ul>
                    <h4>Espectroscopía FTIR</h4>
                    <ul>
                        <li><strong>Principio:</strong> La espectroscopía infrarroja (IR) excita vibraciones de los enlaces químicos. Las moléculas absorben luz infrarroja a frecuencias específicas que corresponden a movimientos de estiramiento, flexión o torsión de sus enlaces.</li>
                        <li><strong>Información:</strong> Identificación de grupos funcionales en la superficie (O-H, C=O, N-H). Esencial para confirmar la funcionalización de nanomateriales.</li>
                        <li><strong>Aplicación:</strong> Caracterización de óxido de grafeno (GO), estudio de interacciones superficiales, identificación de impurezas orgánicas.</li>
                    </ul>
                    <h4>Espectroscopía Raman</h4>
                    <ul>
                        <li><strong>Principio:</strong> Se basa en la dispersión inelástica de la luz (efecto Raman). Un láser de alta intensidad ilumina la muestra; una pequeña fracción de la luz intercambia energía con las vibraciones de la muestra y se dispersa con una energía ligeramente diferente.</li>
                        <li><strong>Bandas en materiales carbonáceos:</strong> Banda G (~1580 cm⁻¹): carbono sp² (grafeno perfecto). Banda D (~1350 cm⁻¹): defectos, desorden, carbono sp³.</li>
                        <li><strong>Relación D/G (ID/IG):</strong> Mide la calidad del material. Relación baja → pocos defectos (grafeno de alta calidad). Relación alta → material más defectuoso u oxidado (GO).</li>
                    </ul>`
                }
            ]
        },
        {
            id: 'mod10',
            title: 'Módulo 10: Técnicas electroquímicas',
            badge: 'CV, DPV, SWV, EIS',
            icon: 'bolt',
            sections: [
                {
                    title: 'Voltamperometría Cíclica (CV)',
                    content: `<ul>
                        <li><strong>Principio:</strong> Se aplica un barrido de potencial al electrodo de trabajo, variándolo de forma lineal desde un potencial inicial (V₁) hasta un potencial final (V₂) y luego de regreso a V₁. Se mide la corriente resultante (voltamperograma cíclico).</li>
                        <li><strong>Información:</strong> Presencia de especies electroactivas, potenciales redox, reversibilidad del proceso (separación entre picos de oxidación y reducción), área electroactiva del electrodo.</li>
                        <li><strong>Nanomateriales:</strong> Producen corrientes mucho mayores que un electrodo macroscópico debido a su alta superficie específica. Esto permite una mayor sensibilidad en sensores.</li>
                    </ul>
                    <h4>Técnicas de pulso (DPV, SWV)</h4>
                    <ul>
                        <li><strong>Principio:</strong> Se aplican pulsos de potencial superpuestos a un barrido de potencial. Miden la corriente diferencial con alta sensibilidad.</li>
                        <li><strong>Ventaja:</strong> Mucho más sensibles que la CV convencional, permitiendo detectar concentraciones extremadamente bajas de analitos (hasta partes por billón).</li>
                        <li><strong>Aplicación:</strong> Nanosensores electroquímicos para detección de metales pesados (plomo, mercurio), biomoléculas (glucosa, dopamina), fármacos y contaminantes.</li>
                    </ul>
                    <h4>Espectroscopía de Impedancia Electroquímica (EIS)</h4>
                    <ul>
                        <li><strong>Principio:</strong> Se aplica una pequeña perturbación de corriente alterna (voltaje sinusoidal) de frecuencia variable al electrodo y se mide la respuesta en corriente. La impedancia se calcula a diferentes frecuencias.</li>
                        <li><strong>Parámetros clave:</strong> Resistencia de transferencia de carga (Rct) → indica lo fácil que es la transferencia de electrones. Un valor bajo de Rct significa buena actividad electroquímica.</li>
                        <li><strong>Aplicaciones:</strong> Estudio de modificación superficial, caracterización de conductividad de películas delgadas, desarrollo de biosensores (la unión de biomoléculas cambia la impedancia).</li>
                    </ul>`
                }
            ]
        },
        {
            id: 'mod11',
            title: 'Módulo 11: Propiedades únicas de nanomateriales',
            badge: 'Superficie, cuántico, óptico',
            icon: 'star',
            sections: [
                {
                    title: 'Efectos de superficie',
                    content: `<ul>
                        <li><strong>Relación superficie/volumen:</strong> Al reducir el tamaño de un material a la escala nanométrica, la fracción de átomos en la superficie aumenta drásticamente. Un cubo de 1 cm de lado fragmentado en nanopartículas de 1.2 nm de lado alcanza un área superficial total de aproximadamente 5033 m², comparable al tamaño de un campo de fútbol.</li>
                        <li><strong>Reactividad química:</strong> Los átomos superficiales tienen enlaces insaturados (menos coordinados), lo que los hace más reactivos. Esto incrementa la reactividad global del nanomaterial.</li>
                        <li><strong>Adsorción:</strong> La enorme superficie disponible favorece la adsorción de moléculas, contaminantes o fármacos, lo que resulta clave para aplicaciones en sensores, catalizadores y sistemas de liberación controlada.</li>
                    </ul>
                    <h4>Confinamiento cuántico</h4>
                    <ul>
                        <li><strong>Principio:</strong> A escala nanométrica (especialmente < 10-20 nm en semiconductores), los materiales dejan de seguir las leyes de la física clásica y entran en el reino de la física cuántica. Los niveles de energía se vuelven discretos y cuantificados.</li>
                        <li><strong>Band gap:</strong> Al reducir el tamaño de un semiconductor nanométrico, el band gap (diferencia de energía entre la banda de valencia y la banda de conducción) aumenta. Esto se debe al confinamiento del electrón en un espacio reducido.</li>
                        <li><strong>Puntos cuánticos:</strong> Nanopartículas semiconductoras cuyo band gap depende del tamaño. Un punto cuántico de CdSe de 2 nm emite luz azul, mientras que uno de 5 nm emite luz roja. Este efecto es la base de las pantallas QLED y de aplicaciones en bioimagen.</li>
                    </ul>
                    <h4>Propiedades ópticas</h4>
                    <ul>
                        <li><strong>SPR (Resonancia de Plasmón Superficial):</strong> En nanopartículas metálicas (Au, Ag), la luz incidente provoca una oscilación colectiva de los electrones de la superficie (plasmón). Este fenómeno produce colores intensos y sintonizables. Ejemplo: nanopartículas de oro de 20 nm son rojas.</li>
                        <li><strong>Fotoluminiscencia:</strong> Proceso general de absorción de luz y posterior emisión. Incluye fluorescencia (emisión casi inmediata, como en puntos cuánticos) y fosforescencia (emisión retardada).</li>
                    </ul>
                    <h4>Propiedades magnéticas en nanoescala</h4>
                    <ul>
                        <li><strong>Superparamagnetismo:</strong> Cuando una nanopartícula ferromagnética (ej: Fe₃O₄) se hace más pequeña que el tamaño típico de un dominio magnético único (generalmente < 20 nm), toda la partícula se comporta como un único momento magnético gigante (superespín). La energía térmica hace que su orientación fluctúe aleatoriamente, por lo que la nanopartícula no conserva magnetización sin campo externo.</li>
                        <li><strong>Aplicaciones en nanomedicina:</strong> Las nanopartículas magnéticas pueden ser guiadas por imanes externos para liberar fármacos en sitios específicos (drug delivery) o generar calor local (hipertermia magnética) para destruir células cancerosas.</li>
                    </ul>
                    <h4>Propiedades mecánicas y térmicas</h4>
                    <ul>
                        <li><strong>Relación Hall-Petch:</strong> La resistencia y dureza de materiales nanocristalinos aumentan al disminuir el tamaño de grano, ya que los límites de grano actúan como barreras que impiden el movimiento de dislocaciones.</li>
                        <li><strong>Punto de fusión:</strong> En nanopartículas, el punto de fusión disminuye debido a la gran proporción de átomos superficiales (con menor energía de enlace). Por ejemplo, las nanopartículas de oro pueden fundir a temperaturas significativamente más bajas que el oro a granel.</li>
                        <li><strong>Conductividad térmica:</strong> El grafeno exhibe una conductividad térmica excepcionalmente alta debido al transporte balístico de fonones (vibraciones de la red) a través de su estructura perfecta.</li>
                    </ul>`
                }
            ]
        },
        {
            id: 'mod12',
            title: 'Módulo 12: Aplicaciones y contexto venezolano',
            badge: 'Nanomedicina, energía, ambiente',
            icon: 'globe-americas',
            sections: [
                {
                    title: 'Aplicaciones en nanomedicina',
                    content: `<ul>
                        <li><strong>Liberación controlada de fármacos (Drug Delivery):</strong> Sistemas diseñados para transportar y liberar medicamentos de forma controlada y dirigida a tejidos o células específicas, reduciendo efectos secundarios. Ejemplo: nanopartículas magnéticas guiadas por imanes externos.</li>
                        <li><strong>Hipertermia magnética:</strong> Nanopartículas magnéticas (como Fe₃O₄) generan calor local cuando se someten a un campo magnético alterno. Este calor puede dañar células cancerosas o activar la liberación controlada del medicamento.</li>
                        <li><strong>Biosensores:</strong> Dispositivos capaces de detectar enfermedades o toxinas en etapas tempranas, utilizando nanomateriales para amplificar la señal.</li>
                        <li><strong>Ingeniería de tejidos:</strong> Desarrollo de andamios y biomateriales para la regeneración de órganos, prótesis o implantes, utilizando nanohidrogeles y nanocompuestos biocompatibles.</li>
                    </ul>
                    <h4>Aplicaciones en energía y medio ambiente</h4>
                    <ul>
                        <li><strong>Baterías y supercapacitores:</strong> Nanomateriales como grafeno, nanotubos de carbono y óxidos metálicos permiten fabricar electrodos con alta capacidad de almacenamiento y carga rápida.</li>
                        <li><strong>Remediación de aguas:</strong> Nanopartículas para adsorber metales pesados y contaminantes. El área superficial BET alta es fundamental para nanoadsorbentes como carbón activado, zeolitas y MOFs.</li>
                        <li><strong>Empaques inteligentes:</strong> Incorporación de nanopartículas de plata con propiedades antimicrobianas y antioxidantes que inhiben el crecimiento de hongos y bacterias, prolongando la vida útil de los alimentos.</li>
                        <li><strong>Celdas solares de tercera generación:</strong> Mejora en la eficiencia mediante puntos cuánticos y perovskitas.</li>
                    </ul>
                    <h4>Contexto venezolano en nanotecnología</h4>
                    <ul>
                        <li><strong>Humberto Fernández-Morán (1924-1999):</strong> Pionero venezolano en nanociencia. Inventó el bisturí de diamante, que permite realizar cortes ultrafinos a nivel molecular y atómico. También desarrolló la criomicroscopía electrónica, utilizando helio líquido para preservar muestras biológicas durante la observación con el microscopio electrónico. Su trabajo sentó las bases tecnológicas para la nanomedicina moderna.</li>
                        <li><strong>Recursos naturales para síntesis verde:</strong> Venezuela posee una rica biodiversidad con plantas autóctonas que pueden utilizarse como agentes reductores en síntesis verde de nanopartículas. Ejemplos: té de moringa, hojas de mango, cáscaras de frutas tropicales.</li>
                        <li><strong>Proyectos nanotecnológicos potenciales en Venezuela:</strong> Desarrollo de nanosensores para la detección de metales pesados en ríos (contaminación minera), nanocompuestos para materiales de construcción (aprovechando recursos locales), nanofármacos para enfermedades tropicales (malaria, dengue, Chagas) y sistemas de purificación de agua a bajo costo.</li>
                    </ul>`
                }
            ]
        }
    ],
    en: [
        // Versión en inglés (estructura idéntica, textos traducidos)
        // Por brevedad, aquí solo se incluye un ejemplo. En la práctica se debe completar con todas las traducciones.
        {
            id: 'mod1',
            title: 'Module 1: Essential fundamentals',
            badge: 'Units, atoms, bonds',
            icon: 'atom',
            sections: [
                {
                    title: 'Units and measurements at the nanoscale',
                    content: `<p>Nanotechnology studies structures whose dimensions are extremely small. These magnitudes are far below the scale perceptible to human senses, accustomed to working with meters, centimeters or millimeters. Therefore, it is necessary to use a suitable system of units to describe these dimensions precisely.</p>
                    <ul>
                        <li><strong>Nanometer (nm):</strong> 1 nm = 10⁻⁹ m. It is the fundamental unit in nanotechnology. A human hair is approximately 60,000 nm in diameter.</li>
                        <li><strong>Micrometer (μm):</strong> 1 μm = 10⁻⁶ m. A typical bacterium measures between 1 and 10 micrometers.</li>
                        <li><strong>Scientific notation:</strong> Essential tool for expressing extremely small numbers. Example: the radius of a hydrogen atom is 5.3×10⁻¹¹ m.</li>
                        <li><strong>Nano scale:</strong> 1-100 nm. In this region, materials exhibit unique properties. Viruses (10-100 nm), DNA (2 nm wide).</li>
                    </ul>
                    <h4>Classification of materials</h4>
                    <ul>
                        <li><strong>Metals:</strong> Inorganic materials with metallic bonding. Valence electrons are delocalized forming an "electron cloud". This explains their high electrical and thermal conductivity, malleability and luster. Examples: Copper (Cu), Aluminum (Al), Iron (Fe).</li>
                        <li><strong>Ceramics:</strong> Inorganic materials with ionic and covalent bonds. They are hard, brittle, insulating and have high melting points. Examples: Aluminum oxide (Al₂O₃), glass (silicates).</li>
                        <li><strong>Polymers:</strong> Organic materials composed of long molecular chains (repeating monomers). They are lightweight, flexible and generally insulating. Examples: Polyethylene, DNA, proteins, cellulose.</li>
                        <li><strong>Composite materials:</strong> Combination of two or more different materials that retain their identity. Matrix (continuous phase) + reinforcement (dispersed phase). Examples: Reinforced concrete, fiberglass.</li>
                    </ul>
                    <h4>Atoms, molecules and compounds</h4>
                    <ul>
                        <li><strong>Atom:</strong> Smallest unit that retains the properties of an element. Nucleus (protons + neutrons) + electron cloud. The atom diameter is ~1 Å (10⁻¹⁰ m), while the nucleus is 100,000 times smaller.</li>
                        <li><strong>Ionic bond:</strong> Transfer of electrons from a metal to a non-metal. Formation of ions (cation and anion) that attract electrostatically. Example: NaCl (common salt).</li>
                        <li><strong>Covalent bond:</strong> Sharing of electron pairs between non-metal atoms. Strong and directional. Examples: H₂O, CO₂, and materials like diamond and graphene.</li>
                        <li><strong>Metallic bond:</strong> Attraction between positive metal ions and a cloud of delocalized electrons. Explains the conductivity and malleability of metals.</li>
                    </ul>
                    <h4>Molecular geometry (VSEPR)</h4>
                    <ul>
                        <li><strong>Linear:</strong> 180°. Example: CO₂ (0=C=O).</li>
                        <li><strong>Angular:</strong> 104.5°. Example: H₂O (two bonding and two non-bonding pairs).</li>
                        <li><strong>Tetrahedral:</strong> 109.5°. Example: CH₄ (four bonding pairs).</li>
                    </ul>
                    <h4>Intermolecular forces</h4>
                    <ul>
                        <li><strong>Hydrogen bonds:</strong> Specific interaction between an H atom bonded to O, N or F, and a lone pair on another electronegative atom. Explain the properties of water (high surface tension, boiling point) and DNA stability.</li>
                        <li><strong>Van der Waals forces:</strong> Weak interactions present between all molecules. Originated by temporary fluctuations in the electron cloud (instantaneous dipoles). Important in gecko adhesion and graphene stacking.</li>
                        <li><strong>Hydrophobic interactions:</strong> Not direct attractive forces, but a thermodynamic effect. Apolar molecules tend to cluster to minimize contact with water. Essential for cell membrane formation and protein folding.</li>
                    </ul>
                    <h4>Electrical and magnetic properties</h4>
                    <ul>
                        <li><strong>Conductors (metals):</strong> Overlapping valence and conduction bands. Free electrons to conduct.</li>
                        <li><strong>Insulators (ceramics, polymers):</strong> Large band gap (> 3 eV). Do not conduct electricity.</li>
                        <li><strong>Semiconductors (Si, Ge):</strong> Small band gap (~1 eV). Their conductivity can be modulated by temperature, light or doping. At nanoscale, quantum confinement increases the band gap.</li>
                        <li><strong>Magnetism:</strong> Diamagnetism (weak repulsion, present in all materials). Paramagnetism (weak attraction, unpaired electrons). Ferromagnetism (strong attraction, Fe, Ni, Co). Superparamagnetism (nanoscale, NPs < 20 nm that do not retain magnetization without external field).</li>
                    </ul>`
                }
            ]
        }
        // Los demás módulos en inglés se pueden añadir siguiendo la misma estructura.
    ]
};

// ======================== GLOSARIO ========================
const glosarioData = {
    es: {
        'Nanómetro': 'Unidad de longitud equivalente a 10⁻⁹ metros. Es la escala donde operan los nanomateriales (1-100 nm). Un cabello humano mide aproximadamente 60,000 nm de diámetro.',
        'Top-Down': 'Enfoque de fabricación que reduce materiales macroscópicos hasta la nanoescala. Ejemplo: molienda mecánica. Analogía: un escultor tallando un bloque de mármol.',
        'Bottom-Up': 'Enfoque que construye nanomateriales a partir de átomos o moléculas. Ejemplo: Sol-Gel, reducción química, síntesis verde. Analogía: construir una pared ladrillo por ladrillo.',
        'Nucleación': 'Etapa de la síntesis Bottom-Up donde se forman los primeros núcleos sólidos (semillas) a partir de átomos en solución. Puede ser homogénea (en toda la solución) o heterogénea (sobre superficies preexistentes).',
        'Maduración de Ostwald': 'Proceso de inestabilidad termodinámica donde las partículas pequeñas se disuelven y las grandes crecen, ya que las partículas grandes son termodinámicamente más estables. Esto puede afectar la distribución de tamaño deseada.',
        'Sol-Gel': 'Método Bottom-Up que transforma un sol (coloide con partículas de 1-100 nm) en un gel tridimensional mediante reacciones de hidrólisis y condensación. El secado produce xerogel o aerogel.',
        'Aerogel': 'Gel seco obtenido por secado supercrítico (en autoclave a alta presión). Es altamente poroso, ultraligero y de baja densidad. Se le llama "humo sólido" o "nube congelada".',
        'Xerogel': 'Gel seco obtenido por secado convencional (evaporación del líquido). Es denso y contraído en comparación con el aerogel, ya que la evaporación causa el colapso de la estructura porosa.',
        'SEM': 'Microscopía Electrónica de Barrido. Analiza la superficie y morfología de materiales usando electrones secundarios (topografía) y retrodispersados (contraste por número atómico). Requiere muestras conductoras o recubrimiento.',
        'TEM': 'Microscopía Electrónica de Transmisión. Visualiza la estructura interna de materiales ultrafinos (< 100 nm), alcanzando resolución atómica. Permite ver planos cristalinos, defectos y estructuras 2D como grafeno.',
        'XRD': 'Difracción de Rayos X. Técnica que identifica fases cristalinas y calcula el tamaño de cristalita mediante la ley de Bragg (nλ = 2d·sinθ) y la ecuación de Scherrer (D = Kλ/(β·cosθ)).',
        'DLS': 'Dispersión Dinámica de Luz. Mide el tamaño hidrodinámico de nanopartículas en suspensión, basándose en el movimiento browniano y las fluctuaciones de la luz dispersada. Proporciona el Z-average y el índice de polidispersidad (PdI).',
        'Potencial Zeta': 'Mide la carga superficial de nanopartículas en suspensión. |ζ| > 30 mV indica suspensión estable (repulsión electrostática). |ζ| < 15 mV indica inestabilidad y agregación. El punto isoeléctrico es donde ζ = 0.',
        'SPR': 'Resonancia de Plasmón Superficial. Fenómeno óptico en nanopartículas metálicas (Au, Ag) donde los electrones de superficie oscilan colectivamente al ser excitados por luz. Produce colores intensos dependientes del tamaño y forma.',
        'Raman': 'Espectroscopía basada en la dispersión inelástica de la luz (efecto Raman). Caracteriza materiales carbonáceos mediante las bandas G (sp², grafeno) y D (defectos, sp³). La relación ID/IG indica la calidad estructural.',
        'FTIR': 'Espectroscopía Infrarroja por Transformada de Fourier. Identifica grupos funcionales en la superficie de nanomateriales mediante la absorción de luz infrarroja por vibraciones moleculares (estiramientos, flexiones).',
        'CV': 'Voltamperometría Cíclica. Técnica electroquímica que barre el potencial de un electrodo de forma cíclica y mide la corriente. Proporciona información sobre procesos redox, reversibilidad y área electroactiva.',
        'EIS': 'Espectroscopía de Impedancia Electroquímica. Técnica que aplica una pequeña perturbación de corriente alterna a diferentes frecuencias. Mide la resistencia de transferencia de carga (Rct) y las propiedades de la interfaz electrodo-solución.',
        'Grafeno': 'Lámina bidimensional (2D) de átomos de carbono con hibridación sp², dispuestos en un patrón hexagonal (panal de abeja). Posee resistencia mecánica excepcional, alta conductividad eléctrica y térmica, y es transparente.',
        'Nanotubo de carbono': 'Estructura cilíndrica hueca formada por el enrollamiento de hojas de grafeno. Pueden ser de pared simple (SWCNT) o múltiple (MWCNT). Su quiralidad determina si son conductores o semiconductores.',
        'Superparamagnetismo': 'Comportamiento magnético de nanopartículas ferromagnéticas (< 20 nm) que actúan como un único dominio magnético (superespín). No conservan magnetización sin campo externo debido a las fluctuaciones térmicas.',
        'Síntesis verde': 'Método de síntesis Bottom-Up que utiliza extractos de plantas (flavonoides, terpenoides) como agentes reductores para convertir cationes metálicos en átomos neutros. Es sostenible, económico y ecológico.',
        'Confinamiento cuántico': 'Fenómeno en semiconductores nanométricos donde el band gap aumenta al reducir el tamaño de la partícula por debajo del radio de Bohr del excitón. Los puntos cuánticos emiten luz de color dependiente del tamaño.',
        'BET': 'Método de Brunauer-Emmett-Teller para determinar el área superficial específica de materiales mediante la fisisorción de nitrógeno (N₂) a 77 K. El área se expresa en m²/g y es fundamental para catalizadores y adsorbentes.',
        'AFM': 'Microscopía de Fuerza Atómica. Técnica que "palpa" la superficie de una muestra con una punta ultrafina para obtener un mapa topográfico tridimensional con resolución atómica. Modos: contacto, tapping y no contacto.',
        'Molienda mecánica': 'Método Top-Down que fragmenta materiales mediante impacto de bolas de alta dureza. Puede producir soldadura fría y contaminación por desgaste de las bolas.',
        'Hidrotermal': 'Método de síntesis Bottom-Up que utiliza alta presión y temperatura en un autoclave para producir nanovarillas, nanotubos y óxidos metálicos.',
        'Precipitación química': 'Método Bottom-Up donde una solución precursora se convierte en un sólido (precipitado) mediante sobresaturación o insolubilización.',
        'EDS': 'Espectroscopía de Energía Dispersiva de Rayos X. Técnica acoplada a SEM para análisis elemental de la muestra.',
        'SAED': 'Difracción de Electrones de Área Seleccionada. Modo del TEM que permite obtener patrones de difracción de regiones específicas para determinar estructura cristalina.'
    },
    en: {
        'Nanometer': 'Unit of length equal to 10⁻⁹ meters. It is the scale where nanomaterials operate (1-100 nm). A human hair is approximately 60,000 nm in diameter.',
        'Top-Down': 'Manufacturing approach that reduces macroscopic materials to the nanoscale. Example: mechanical milling. Analogy: a sculptor carving a block of marble.',
        'Bottom-Up': 'Approach that builds nanomaterials from atoms or molecules. Example: Sol-Gel, chemical reduction, green synthesis. Analogy: building a wall brick by brick.',
        'Nucleation': 'Stage of Bottom-Up synthesis where the first solid nuclei (seeds) are formed from atoms in solution. It can be homogeneous (throughout the solution) or heterogeneous (on pre-existing surfaces).',
        'Ostwald Ripening': 'Thermodynamic instability process where small particles dissolve and large particles grow, since large particles are thermodynamically more stable. This can affect the desired size distribution.',
        'Sol-Gel': 'Bottom-Up method that transforms a sol (colloid with 1-100 nm particles) into a three-dimensional gel through hydrolysis and condensation reactions. Drying produces xerogel or aerogel.',
        'Aerogel': 'Dry gel obtained by supercritical drying (in an autoclave at high pressure). It is highly porous, ultra-light and low density. It is called "solid smoke" or "frozen cloud".',
        'Xerogel': 'Dry gel obtained by conventional drying (evaporation of the liquid). It is dense and collapsed compared to aerogel, as evaporation causes the collapse of the porous structure.',
        'SEM': 'Scanning Electron Microscopy. Analyzes the surface and morphology of materials using secondary electrons (topography) and backscattered electrons (contrast by atomic number). Requires conductive samples or coating.',
        'TEM': 'Transmission Electron Microscopy. Visualizes the internal structure of ultrafine materials (< 100 nm), achieving atomic resolution. Allows viewing crystal planes, defects and 2D structures such as graphene.',
        'XRD': 'X-Ray Diffraction. Technique that identifies crystalline phases and calculates crystallite size using Bragg\'s law (nλ = 2d·sinθ) and the Scherrer equation (D = Kλ/(β·cosθ)).',
        'DLS': 'Dynamic Light Scattering. Measures the hydrodynamic size of nanoparticles in suspension, based on Brownian motion and fluctuations of scattered light. Provides the Z-average and polydispersity index (PdI).',
        'Zeta Potential': 'Measures the surface charge of nanoparticles in suspension. |ζ| > 30 mV indicates stable suspension (electrostatic repulsion). |ζ| < 15 mV indicates instability and aggregation. The isoelectric point is where ζ = 0.',
        'SPR': 'Surface Plasmon Resonance. Optical phenomenon in metallic nanoparticles (Au, Ag) where surface electrons oscillate collectively when excited by light. Produces intense colors dependent on size and shape.',
        'Raman': 'Spectroscopy based on inelastic scattering of light (Raman effect). Characterizes carbonaceous materials through G bands (sp², graphene) and D bands (defects, sp³). The ID/IG ratio indicates structural quality.',
        'FTIR': 'Fourier Transform Infrared Spectroscopy. Identifies functional groups on the surface of nanomaterials through absorption of infrared light by molecular vibrations (stretching, bending).',
        'CV': 'Cyclic Voltammetry. Electrochemical technique that sweeps the potential of an electrode cyclically and measures the current. Provides information on redox processes, reversibility and electroactive area.',
        'EIS': 'Electrochemical Impedance Spectroscopy. Technique that applies a small alternating current perturbation at different frequencies. Measures the charge transfer resistance (Rct) and properties of the electrode-solution interface.',
        'Graphene': 'Two-dimensional (2D) sheet of carbon atoms with sp² hybridization, arranged in a hexagonal pattern (honeycomb). Has exceptional mechanical strength, high electrical and thermal conductivity, and is transparent.',
        'Carbon nanotube': 'Hollow cylindrical structure formed by rolling graphene sheets. Can be single-walled (SWCNT) or multi-walled (MWCNT). Their chirality determines whether they are conductors or semiconductors.',
        'Superparamagnetism': 'Magnetic behavior of ferromagnetic nanoparticles (< 20 nm) that act as a single magnetic domain (super-spin). They do not retain magnetization without an external field due to thermal fluctuations.',
        'Green synthesis': 'Bottom-Up synthesis method that uses plant extracts (flavonoids, terpenoids) as reducing agents to convert metal cations into neutral atoms. It is sustainable, economical and ecological.',
        'Quantum confinement': 'Phenomenon in nanoscale semiconductors where the band gap increases as the particle size decreases below the Bohr radius of the exciton. Quantum dots emit light of color depending on size.',
        'BET': 'Brunauer-Emmett-Teller method to determine the specific surface area of materials by physisorption of nitrogen (N₂) at 77 K. The area is expressed in m²/g and is essential for catalysts and adsorbents.',
        'AFM': 'Atomic Force Microscopy. Technique that "touches" the surface of a sample with an ultrafine tip to obtain a three-dimensional topographical map with atomic resolution. Modes: contact, tapping and non-contact.',
        'Mechanical milling': 'Top-Down method that fragments materials by impact of high hardness balls. Can produce cold welding and contamination from ball wear.',
        'Hydrothermal': 'Bottom-Up synthesis method that uses high pressure and temperature in an autoclave to produce nanorods, nanotubes and metal oxides.',
        'Chemical precipitation': 'Bottom-Up method where a precursor solution is converted into a solid (precipitate) by supersaturation or insolubilization.',
        'EDS': 'Energy Dispersive X-ray Spectroscopy. Technique coupled to SEM for elemental analysis of the sample.',
        'SAED': 'Selected Area Electron Diffraction. TEM mode that allows obtaining diffraction patterns from specific regions to determine crystal structure.'
    }
};

// ======================== EXÁMENES (50 preguntas) ========================
const examData = {
    es: [
        // --- 25 de selección simple ---
        { tipo: 'simple', pregunta: 'El enfoque Top-Down en la fabricación de nanomateriales se basa en…', opciones: ['Construir estructuras átomo por átomo.', 'Reducir progresivamente materiales macroscópicos.', 'Ensamblar nanopartículas a partir de iones.', 'Depositar capas atómicas sobre una superficie.'], correcta: 1 },
        { tipo: 'simple', pregunta: '¿Cuál es un problema característico de la molienda mecánica?', opciones: ['Nucleación heterogénea.', 'Maduración de Ostwald.', 'Soldadura fría.', 'Hidrólisis prematura.'], correcta: 2 },
        { tipo: 'simple', pregunta: 'En la síntesis Bottom-Up, la etapa donde se forman los primeros núcleos sólidos se llama…', opciones: ['Maduración de Ostwald.', 'Sobresaturación.', 'Nucleación.', 'Crecimiento cristalino.'], correcta: 2 },
        { tipo: 'simple', pregunta: 'La maduración de Ostwald consiste en…', opciones: ['Formación de múltiples núcleos simultáneos.', 'Partículas pequeñas se disuelven, grandes crecen.', 'Aumento brusco de temperatura.', 'Precipitación del precursor.'], correcta: 1 },
        { tipo: 'simple', pregunta: '¿Qué diferencia fundamental existe entre un xerogel y un aerogel?', opciones: ['El xerogel es poroso y ultraligero.', 'El xerogel se obtiene por secado convencional; el aerogel por secado supercrítico.', 'El xerogel tiene mayor área BET.', 'El aerogel se obtiene a temperatura ambiente.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'Un potencial zeta de ~45 mV en una suspensión de nanopartículas indica…', opciones: ['Suspensión inestable.', 'Suspensión estable.', 'Punto isoeléctrico.', 'Alta agregación.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'La técnica DLS se basa en…', opciones: ['Difracción de rayos X.', 'Movimiento browniano y fluctuaciones de luz.', 'Corriente eléctrica generada por absorción de luz.', 'Adsorción de nitrógeno.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'En espectroscopía Raman, la banda D indica…', opciones: ['Carbono sp² perfecto.', 'Defectos estructurales.', 'Alta conductividad.', 'Alta cristalinidad.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'En CV, un pico de corriente positiva indica…', opciones: ['Reducción (ganancia de electrones).', 'Oxidación (pérdida de electrones).', 'Alta impedancia.', 'Reacción irreversible.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'En la síntesis verde, los flavonoides y terpenoides funcionan como…', opciones: ['Precursores metálicos.', 'Agentes reductores.', 'Catalizadores.', 'Capas conductoras.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'El grafeno es un material…', opciones: ['0D.', '1D.', '2D.', '3D.'], correcta: 2 },
        { tipo: 'simple', pregunta: 'Los nanotubos de carbono pueden ser…', opciones: ['Conductores o semiconductores.', 'Solo conductores.', 'Solo aislantes.', 'Solo magnéticos.'], correcta: 0 },
        { tipo: 'simple', pregunta: 'El SEM requiere que la muestra sea…', opciones: ['Gruesa y transparente.', 'Conductora o recubierta con metal.', 'Líquida.', 'Biológica fresca.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'El TEM requiere una muestra…', opciones: ['Gruesa (> 1 μm).', 'Ultrafina (< 100 nm).', 'Recubierta con oro.', 'Líquida.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'La ley de Bragg relaciona…', opciones: ['d, λ y θ.', 'Tamaño y forma.', 'Carga y potencial.', 'Corriente y voltaje.'], correcta: 0 },
        { tipo: 'simple', pregunta: 'La ecuación de Scherrer calcula…', opciones: ['Tamaño hidrodinámico.', 'Tamaño de cristalita.', 'Potencial zeta.', 'Área BET.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'El área superficial BET se mide con…', opciones: ['Luz visible.', 'Adsorción de N₂ a 77 K.', 'Difracción de electrones.', 'Espectroscopía Raman.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'El superparamagnetismo ocurre en NPs de…', opciones: ['Oro.', 'Hierro < 20 nm.', 'Plata.', 'Silicio.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'La síntesis hidrotermal usa…', opciones: ['Alta presión y temperatura.', 'Extractos de plantas.', 'Molienda mecánica.', 'Vaporización.'], correcta: 0 },
        { tipo: 'simple', pregunta: 'Los nanocompuestos exfoliados tienen…', opciones: ['Láminas de arcilla separadas.', 'Agregados de arcilla.', 'Polímeros sin arcilla.', 'Solo nanopartículas metálicas.'], correcta: 0 },
        { tipo: 'simple', pregunta: 'La espectroscopía FTIR identifica…', opciones: ['Tamaño de partícula.', 'Grupos funcionales.', 'Estructura cristalina.', 'Carga superficial.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'La EIS mide…', opciones: ['Potenciales redox.', 'Resistencia de transferencia de carga.', 'Tamaño de partícula.', 'Área superficial.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'El confinamiento cuántico ocurre en…', opciones: ['Metales.', 'Semiconductores nanométricos.', 'Polímeros.', 'Cerámicos.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'El SPR se observa en…', opciones: ['Grafeno.', 'Nanopartículas metálicas.', 'Nanotubos.', 'Polímeros.'], correcta: 1 },
        { tipo: 'simple', pregunta: 'Humberto Fernández-Morán fue pionero en…', opciones: ['Síntesis verde.', 'Bisturí de diamante y criomicroscopía.', 'Nanotubos de carbono.', 'Puntos cuánticos.'], correcta: 1 },
        // --- 12 de Verdadero/Falso ---
        { tipo: 'vf', pregunta: 'La nucleación heterogénea requiere menor energía de activación que la homogénea.', correcta: true },
        { tipo: 'vf', pregunta: 'El grafeno es un material aislante.', correcta: false },
        { tipo: 'vf', pregunta: 'El área BET se mide con adsorción de nitrógeno a 77 K.', correcta: true },
        { tipo: 'vf', pregunta: 'Los nanotubos de carbono son más resistentes que el acero.', correcta: true },
        { tipo: 'vf', pregunta: 'El potencial zeta mide el tamaño de las nanopartículas.', correcta: false },
        { tipo: 'vf', pregunta: 'La banda D en Raman indica alta cristalinidad.', correcta: false },
        { tipo: 'vf', pregunta: 'El superparamagnetismo es exclusivo de la nanoescala.', correcta: true },
        { tipo: 'vf', pregunta: 'La síntesis verde es más costosa que la química convencional.', correcta: false },
        { tipo: 'vf', pregunta: 'El TEM puede visualizar átomos individuales.', correcta: true },
        { tipo: 'vf', pregunta: 'La soldadura fría es un problema de la molienda mecánica.', correcta: true },
        { tipo: 'vf', pregunta: 'El xerogel se obtiene por secado supercrítico.', correcta: false },
        { tipo: 'vf', pregunta: 'El confinamiento cuántico aumenta el band gap al reducir el tamaño.', correcta: true },
        // --- 13 de Completación ---
        { tipo: 'completar', pregunta: 'La ecuación de ________ se usa para calcular el tamaño de cristalita por XRD.', correcta: ['Scherrer', 'scherrer'] },
        { tipo: 'completar', pregunta: 'El fenómeno donde partículas pequeñas se disuelven y grandes crecen es la ________ de Ostwald.', correcta: ['maduración', 'maduracion'] },
        { tipo: 'completar', pregunta: 'La técnica que mide carga superficial es el potencial ________.', correcta: ['zeta', 'Zeta'] },
        { tipo: 'completar', pregunta: 'El ________ es un gel seco por secado convencional, denso y contraído.', correcta: ['xerogel', 'Xerogel'] },
        { tipo: 'completar', pregunta: 'El ________ es un gel seco por secado supercrítico, ultraligero y poroso.', correcta: ['aerogel', 'Aerogel'] },
        { tipo: 'completar', pregunta: 'La ________ de superficie es la oscilación colectiva de electrones en NPs metálicas.', correcta: ['plasmón', 'plasmon'] },
        { tipo: 'completar', pregunta: 'La ley de ________ relaciona nλ = 2d·sinθ.', correcta: ['Bragg', 'bragg'] },
        { tipo: 'completar', pregunta: 'La microscopía de ________ atómica (AFM) "palpa" la superficie con una punta.', correcta: ['fuerza', 'Fuerza'] },
        { tipo: 'completar', pregunta: 'La espectroscopía ________ identifica grupos funcionales por vibraciones moleculares.', correcta: ['FTIR', 'ftir'] },
        { tipo: 'completar', pregunta: 'La ________ cíclica (CV) estudia procesos redox y reversibilidad.', correcta: ['voltamperometría', 'voltamperometria'] },
        { tipo: 'completar', pregunta: 'La resistencia de ________ de carga (Rct) se mide por EIS.', correcta: ['transferencia', 'Transferencia'] },
        { tipo: 'completar', pregunta: 'El ________ es una lámina 2D de carbono sp² con estructura de panal.', correcta: ['grafeno', 'Grafeno'] },
        { tipo: 'completar', pregunta: 'Humberto Fernández-Morán inventó el ________ de diamante.', correcta: ['bisturí', 'bisturi'] }
    ],
    en: [
        // Versión en inglés (similar a la española pero traducida)
        // Por brevedad, se omite aquí pero se puede completar fácilmente.
    ]
};

// ======================== ESTADO GLOBAL ========================
let currentLang = 'es';
let currentTheme = 'light';
let currentPanel = 'panel-inicio';
let respuestasUsuario = [];
let respuestasCompletar = [];

// ======================== FUNCIONES PRINCIPALES ========================
function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.getElementById('langLabel').textContent = lang.toUpperCase();
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    renderAllPanels();
}

function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    currentTheme = newTheme;
    document.getElementById('themeToggle').innerHTML = `<i class="fas ${newTheme === 'dark' ? 'fa-sun' : 'fa-moon'}"></i>`;
    localStorage.setItem('theme', newTheme);
}

function cambiarPanel(id) {
    currentPanel = id;
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const panel = document.getElementById(id);
    if (panel) panel.classList.add('active');
    document.querySelector(`.nav-btn[data-panel="${id}"]`)?.classList.add('active');
    if (id === 'panel-inicio') renderInicio();
    else if (id === 'panel-modulos') renderModulos();
    else if (id === 'panel-examen') renderExamen();
    else if (id === 'panel-herramientas') renderHerramientas();
    else if (id === 'panel-guia') renderGuia();
    else if (id === 'panel-glosario') renderGlosario();
}

function renderAllPanels() {
    renderInicio();
    renderModulos();
    renderExamen();
    renderHerramientas();
    renderGuia();
    renderGlosario();
}

// ======================== RENDERIZADO DE PANELES ========================
function renderInicio() {
    const panel = document.getElementById('panel-inicio');
    const t = translations[currentLang];
    panel.innerHTML = `
        <div class="flex-between" style="margin-bottom:1.5rem;">
            <h2 style="font-weight:800;font-size:2rem;color:var(--text-primary);"><i class="fas fa-leaf" style="color:var(--accent-light);"></i> ${t['inicio.title']}</h2>
            <span class="badge-green"><i class="far fa-clock"></i> 12 módulos · 50 preguntas</span>
        </div>
        <div class="hero-icons">
            <span class="icon-item"><i class="fas fa-microscope"></i> Caracterización</span>
            <span class="icon-item"><i class="fas fa-flask"></i> Síntesis</span>
            <span class="icon-item"><i class="fas fa-cubes"></i> Nanomateriales</span>
            <span class="icon-item"><i class="fas fa-atom"></i> Cuántico</span>
            <span class="icon-item"><i class="fas fa-bolt"></i> Electroquímica</span>
        </div>
        <p style="margin-bottom:1.5rem;color:var(--text-secondary);max-width:850px;font-size:1.1rem;">${t['inicio.subtitle']}</p>
        <div class="grafico-container">
            <div style="display:flex;justify-content:center;gap:2rem;flex-wrap:wrap;">
                <div><span style="font-size:2.5rem;font-weight:800;color:var(--accent);">12</span><br>Módulos</div>
                <div><span style="font-size:2.5rem;font-weight:800;color:var(--accent);">50</span><br>Preguntas</div>
                <div><span style="font-size:2.5rem;font-weight:800;color:var(--accent);">25+</span><br>Conceptos</div>
                <div><span style="font-size:2.5rem;font-weight:800;color:var(--accent);">6</span><br>Técnicas</div>
            </div>
        </div>
        <div class="grid-3">
            <div class="card"><div class="card-title"><i class="fas fa-arrow-right"></i> Top-Down & Bottom-Up</div><p>Los dos enfoques fundamentales: reducción de materiales macroscópicos vs. construcción átomo por átomo.</p></div>
            <div class="card"><div class="card-title"><i class="fas fa-microscope"></i> Caracterización avanzada</div><p>SEM, TEM, XRD, DLS, Potencial Zeta, UV-Vis, Raman, FTIR, CV, EIS… cada técnica revela una propiedad.</p></div>
            <div class="card"><div class="card-title"><i class="fas fa-cubes"></i> Nanomateriales 0D, 1D, 2D, 3D</div><p>Grafeno, nanotubos, nanopartículas metálicas, puntos cuánticos, nanocompuestos poliméricos.</p></div>
        </div>
        <div style="background:var(--bg-card);border-radius:var(--radius);padding:1.5rem 2rem;border:1px solid var(--border-color);margin-top:1.5rem;">
            <div class="flex-between">
                <span><i class="fas fa-chart-line" style="color:var(--accent-light);"></i> <strong>${t['progreso']}</strong></span>
                <span style="font-weight:700;" id="progresoTexto">0%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" id="progresoFill" style="width:0%;"></div></div>
            <p style="font-size:0.9rem;color:var(--text-muted);">Completa exámenes para avanzar. 50 preguntas disponibles.</p>
        </div>
    `;
}

function renderModulos() {
    const panel = document.getElementById('panel-modulos');
    const mods = moduleData[currentLang] || moduleData.es;
    let html = `<h2 style="margin-bottom:1.5rem;"><i class="fas fa-book" style="color:var(--accent-light);"></i> ${currentLang === 'es' ? '12 Módulos de aprendizaje' : '12 Learning modules'}</h2>`;
    mods.forEach(mod => {
        html += `<div class="modulo-header"><h2><i class="fas fa-${mod.icon || 'book'}"></i> ${mod.title}</h2><span class="badge">${mod.badge}</span></div>`;
        html += `<div class="seccion-contenido">`;
        mod.sections.forEach(sec => {
            html += `<h3>${sec.title}</h3><div class="text-with-speaker"><div class="text-content">${sec.content}</div><button class="speaker-btn" onclick="speakText(this)" title="${currentLang === 'es' ? 'Escuchar' : 'Listen'}"><i class="fas fa-volume-up"></i></button></div>`;
        });
        html += `</div>`;
    });
    panel.innerHTML = html;
}

function renderExamen() {
    const panel = document.getElementById('panel-examen');
    const preguntas = examData[currentLang] || examData.es;
    if (respuestasUsuario.length !== preguntas.length) {
        respuestasUsuario = new Array(preguntas.length).fill(null);
        respuestasCompletar = new Array(preguntas.length).fill('');
    }
    let html = `
        <div class="flex-between" style="margin-bottom:1.5rem;">
            <h3><i class="fas fa-pencil-alt" style="color:var(--accent-light);"></i> ${currentLang === 'es' ? 'Examen completo · 50 preguntas' : 'Complete exam · 50 questions'}</h3>
            <button class="btn-soft" id="reiniciarExamen"><i class="fas fa-redo"></i> ${currentLang === 'es' ? 'Reiniciar' : 'Restart'}</button>
        </div>
        <p style="color:var(--text-secondary);margin-bottom:1rem;">${currentLang === 'es' ? 'Incluye selección simple, verdadero/falso y completación.' : 'Includes simple choice, true/false and completion.'}</p>
        <div id="contenedorPreguntas"></div>
        <div style="margin-top:1.5rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
            <span id="contadorCorrectas" style="background:var(--border-color);padding:0.5rem 1.5rem;border-radius:40px;font-weight:700;">0 / ${preguntas.length} ${translations[currentLang]['exam.correctas']}</span>
            <span id="contadorRespondidas" style="background:var(--border-color);padding:0.5rem 1.5rem;border-radius:40px;font-weight:600;">${translations[currentLang]['exam.respondidas']}: 0</span>
        </div>
    `;
    panel.innerHTML = html;
    renderPreguntas();
    document.getElementById('reiniciarExamen')?.addEventListener('click', function() {
        const p = examData[currentLang] || examData.es;
        respuestasUsuario = new Array(p.length).fill(null);
        respuestasCompletar = new Array(p.length).fill('');
        renderPreguntas();
        actualizarContador();
    });
}

function renderPreguntas() {
    const contenedor = document.getElementById('contenedorPreguntas');
    if (!contenedor) return;
    const preguntas = examData[currentLang] || examData.es;
    let html = '';
    preguntas.forEach((p, idx) => {
        html += `<div class="question-box" data-idx="${idx}">`;
        html += `<p><strong>${idx+1}. ${p.pregunta}</strong>`;
        if (p.tipo === 'vf') html += ` <span class="badge-green">${currentLang === 'es' ? 'V/F' : 'T/F'}</span>`;
        else if (p.tipo === 'completar') html += ` <span class="badge-green">${currentLang === 'es' ? 'Completar' : 'Fill'}</span>`;
        else html += ` <span class="badge-green">${currentLang === 'es' ? 'Selección' : 'Choice'}</span>`;
        html += `</p>`;

        if (p.tipo === 'simple') {
            html += `<div class="options">`;
            p.opciones.forEach((opc, optIdx) => {
                const checked = (respuestasUsuario[idx] === optIdx) ? 'checked' : '';
                html += `<label><input type="radio" name="q${idx}" value="${optIdx}" ${checked} data-idx="${idx}" data-opt="${optIdx}"> ${opc}</label>`;
            });
            html += `</div>`;
            if (respuestasUsuario[idx] !== null) {
                const esCorrecta = (respuestasUsuario[idx] === p.correcta);
                const texto = esCorrecta ? '✅ Correcto' : '❌ Incorrecto. Respuesta: ' + p.opciones[p.correcta];
                html += `<div class="feedback ${esCorrecta ? 'correct' : 'incorrect'}">${texto}</div>`;
            }
        } else if (p.tipo === 'vf') {
            html += `<div class="options">`;
            const opts = currentLang === 'es' ? ['Verdadero', 'Falso'] : ['True', 'False'];
            opts.forEach((opc, optIdx) => {
                const checked = (respuestasUsuario[idx] === optIdx) ? 'checked' : '';
                html += `<label><input type="radio" name="q${idx}" value="${optIdx}" ${checked} data-idx="${idx}" data-opt="${optIdx}"> ${opc}</label>`;
            });
            html += `</div>`;
            if (respuestasUsuario[idx] !== null) {
                const esCorrecta = (respuestasUsuario[idx] === (p.correcta ? 0 : 1));
                const texto = esCorrecta ? '✅ Correcto' : '❌ Incorrecto. Respuesta: ' + (p.correcta ? (currentLang === 'es' ? 'Verdadero' : 'True') : (currentLang === 'es' ? 'Falso' : 'False'));
                html += `<div class="feedback ${esCorrecta ? 'correct' : 'incorrect'}">${texto}</div>`;
            }
        } else if (p.tipo === 'completar') {
            const valor = respuestasCompletar[idx] || '';
            html += `<input type="text" class="input-text" id="completar_${idx}" value="${valor}" placeholder="${currentLang === 'es' ? 'Escribe tu respuesta...' : 'Type your answer...'}" style="max-width:100%;">`;
            if (respuestasUsuario[idx] !== null) {
                const esCorrecta = p.correcta.some(c => valor.toLowerCase().trim() === c.toLowerCase().trim());
                const texto = esCorrecta ? '✅ Correcto' : '❌ Incorrecto. Respuesta: ' + p.correcta[0];
                html += `<div class="feedback ${esCorrecta ? 'correct' : 'incorrect'}">${texto}</div>`;
            }
        }
        html += `</div>`;
    });
    contenedor.innerHTML = html;

    contenedor.querySelectorAll('.options input[type="radio"]').forEach(input => {
        input.addEventListener('change', function() {
            const idx = parseInt(this.dataset.idx);
            const opt = parseInt(this.dataset.opt);
            respuestasUsuario[idx] = opt;
            actualizarContador();
            renderPreguntas();
        });
    });

    contenedor.querySelectorAll('input[type="text"]').forEach(input => {
        input.addEventListener('input', function() {
            const idx = parseInt(this.id.replace('completar_', ''));
            respuestasCompletar[idx] = this.value;
            const preguntas = examData[currentLang] || examData.es;
            const p = preguntas[idx];
            if (p.tipo === 'completar') {
                const esCorrecta = p.correcta.some(c => this.value.toLowerCase().trim() === c.toLowerCase().trim());
                if (this.value.trim() !== '') {
                    respuestasUsuario[idx] = esCorrecta ? 1 : 0;
                } else {
                    respuestasUsuario[idx] = null;
                }
                actualizarContador();
                renderPreguntas();
            }
        });
    });

    actualizarContador();
}

function actualizarContador() {
    const preguntas = examData[currentLang] || examData.es;
    let correctas = 0;
    let respondidas = 0;
    preguntas.forEach((p, i) => {
        if (respuestasUsuario[i] !== null) respondidas++;
        if (p.tipo === 'simple' || p.tipo === 'vf') {
            if (respuestasUsuario[i] === p.correcta) correctas++;
        } else if (p.tipo === 'completar') {
            const val = respuestasCompletar[i] || '';
            if (p.correcta.some(c => val.toLowerCase().trim() === c.toLowerCase().trim())) correctas++;
        }
    });
    const correctasEl = document.getElementById('contadorCorrectas');
    const respondidasEl = document.getElementById('contadorRespondidas');
    if (correctasEl) correctasEl.textContent = `${correctas} / ${preguntas.length} ${translations[currentLang]['exam.correctas']}`;
    if (respondidasEl) respondidasEl.textContent = `${translations[currentLang]['exam.respondidas']}: ${respondidas}`;
    const total = preguntas.length;
    const porcentaje = total > 0 ? Math.round((respondidas / total) * 100) : 0;
    const fill = document.getElementById('progresoFill');
    const texto = document.getElementById('progresoTexto');
    if (fill) fill.style.width = porcentaje + '%';
    if (texto) texto.textContent = porcentaje + '%';
}

function renderHerramientas() {
    const panel = document.getElementById('panel-herramientas');
    panel.innerHTML = `
        <h3><i class="fas fa-tools" style="color:var(--accent-light);"></i> ${currentLang === 'es' ? 'Herramientas de estudio' : 'Study tools'}</h3>
        <div class="grid-2" style="margin-top:1rem;">
            <div class="card">
                <div class="card-title"><i class="fas fa-highlighter"></i> ${currentLang === 'es' ? 'Lector de conceptos' : 'Concept reader'}</div>
                <p style="font-size:0.95rem;">${currentLang === 'es' ? 'Pega un texto y obtén un resumen de palabras clave de nanotecnología.' : 'Paste text and get a summary of nanotechnology keywords.'}</p>
                <textarea id="textoEntrada" class="input-text" rows="4" placeholder="${currentLang === 'es' ? 'Ej: La maduración de Ostwald ocurre...' : 'E.g.: Ostwald ripening occurs...'}"></textarea>
                <button class="btn-primary" style="margin-top:1rem;" id="analizarTexto"><i class="fas fa-microscope"></i> ${currentLang === 'es' ? 'Analizar' : 'Analyze'}</button>
                <div id="resultadoAnalisis" class="tool-output" style="display:none;">
                    <strong>${currentLang === 'es' ? 'Conceptos detectados:' : 'Detected concepts:'}</strong>
                    <div id="listaConceptos" style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.5rem;"></div>
                </div>
            </div>
            <div class="card">
                <div class="card-title"><i class="fas fa-camera"></i> ${currentLang === 'es' ? 'Técnica al instante' : 'Instant technique'}</div>
                <p style="font-size:0.95rem;">${currentLang === 'es' ? 'Escribe una técnica (ej. SEM, XRD) y recibe su descripción.' : 'Type a technique (e.g., SEM, XRD) and get its description.'}</p>
                <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                    <input type="text" id="inputTecnica" class="input-text" style="flex:1;" placeholder="SEM, TEM, UV-Vis...">
                    <button class="btn-primary" id="buscarTecnica"><i class="fas fa-search"></i></button>
                </div>
                <div id="resultadoTecnica" class="tool-output" style="display:none;margin-top:1rem;">
                    <div id="descripcionTecnica"></div>
                </div>
            </div>
            <div class="card" style="grid-column:span 2;">
                <div class="card-title"><i class="fas fa-book"></i> ${currentLang === 'es' ? 'Glosario interactivo' : 'Interactive glossary'}</div>
                <p style="font-size:0.95rem;">${currentLang === 'es' ? 'Haz clic en un término para ver su definición.' : 'Click a term to see its definition.'}</p>
                <div id="glosarioChips" class="chip-group"></div>
                <div id="definicionGlosario" class="tool-output" style="display:none;margin-top:1rem;">
                    <strong id="terminoGlosario"></strong>
                    <p id="definicionGlosarioTexto"></p>
                    <button class="speaker-btn" onclick="speakTextFromGlosario()" style="margin-top:0.5rem;"><i class="fas fa-volume-up"></i> ${currentLang === 'es' ? 'Escuchar definición' : 'Listen definition'}</button>
                </div>
            </div>
        </div>
    `;
    cargarGlosarioChips();
    document.getElementById('analizarTexto')?.addEventListener('click', function() {
        const texto = document.getElementById('textoEntrada').value.trim();
        const resultadoDiv = document.getElementById('resultadoAnalisis');
        const lista = document.getElementById('listaConceptos');
        if (!texto) { resultadoDiv.style.display = 'none'; return; }
        const conceptosClave = Object.keys(glosarioData[currentLang] || glosarioData.es);
        const encontrados = [];
        const textoLower = texto.toLowerCase();
        conceptosClave.forEach(c => {
            if (textoLower.includes(c.toLowerCase())) encontrados.push(c);
        });
        if (encontrados.length === 0) {
            lista.innerHTML = `<span style="color:var(--text-muted);">${currentLang === 'es' ? 'No se detectaron conceptos específicos.' : 'No specific concepts detected.'}</span>`;
        } else {
            lista.innerHTML = encontrados.map(c => `<span class="chip">${c}</span>`).join('');
        }
        resultadoDiv.style.display = 'block';
    });

    document.getElementById('buscarTecnica')?.addEventListener('click', function() {
        const input = document.getElementById('inputTecnica').value.trim().toLowerCase();
        const resultadoDiv = document.getElementById('resultadoTecnica');
        const descripcionDiv = document.getElementById('descripcionTecnica');
        if (!input) { resultadoDiv.style.display = 'none'; return; }
        const tecnicasDict = {
            'sem': currentLang === 'es' ? 'Microscopía electrónica de barrido. Analiza superficie y morfología.' : 'Scanning Electron Microscopy. Analyzes surface and morphology.',
            'tem': currentLang === 'es' ? 'Microscopía electrónica de transmisión. Visualiza estructura interna y planos atómicos.' : 'Transmission Electron Microscopy. Visualizes internal structure and atomic planes.',
            'xrd': currentLang === 'es' ? 'Difracción de rayos X. Identifica fases cristalinas y tamaño de cristalita.' : 'X-Ray Diffraction. Identifies crystalline phases and crystallite size.',
            'dls': currentLang === 'es' ? 'Dispersión dinámica de luz. Mide tamaño hidrodinámico en suspensión.' : 'Dynamic Light Scattering. Measures hydrodynamic size in suspension.',
            'uv-vis': currentLang === 'es' ? 'Espectroscopía UV-Vis. Detecta SPR en metales, band gap en semiconductores.' : 'UV-Vis spectroscopy. Detects SPR in metals, band gap in semiconductors.',
            'ftir': currentLang === 'es' ? 'Espectroscopía infrarroja. Identifica grupos funcionales.' : 'Infrared spectroscopy. Identifies functional groups.',
            'raman': currentLang === 'es' ? 'Espectroscopía Raman. Caracteriza materiales carbonáceos (bandas D y G).' : 'Raman spectroscopy. Characterizes carbonaceous materials (D and G bands).',
            'cv': currentLang === 'es' ? 'Voltamperometría cíclica. Estudia procesos redox y reversibilidad.' : 'Cyclic voltammetry. Studies redox processes and reversibility.',
            'eis': currentLang === 'es' ? 'Espectroscopía de impedancia electroquímica. Mide Rct.' : 'Electrochemical impedance spectroscopy. Measures Rct.',
            'zeta': currentLang === 'es' ? 'Potencial zeta. Mide carga superficial.' : 'Zeta potential. Measures surface charge.',
            'bet': currentLang === 'es' ? 'Área superficial BET. Mide área específica por adsorción de N₂.' : 'BET surface area. Measures specific area by N₂ adsorption.',
            'afm': currentLang === 'es' ? 'Microscopía de fuerza atómica. "Palpa" la superficie con una punta.' : 'Atomic force microscopy. "Touches" the surface with a tip.'
        };
        let encontrado = false;
        for (const [clave, desc] of Object.entries(tecnicasDict)) {
            if (input.includes(clave) || clave.includes(input)) {
                descripcionDiv.innerHTML = `<strong>${clave.toUpperCase()}</strong>: ${desc}`;
                encontrado = true;
                break;
            }
        }
        if (!encontrado) {
            descripcionDiv.innerHTML = currentLang === 'es' ? 'Técnica no reconocida. Prueba con: SEM, TEM, XRD, DLS, UV-Vis, FTIR, Raman, CV, EIS, Zeta, BET, AFM.' : 'Technique not recognized. Try: SEM, TEM, XRD, DLS, UV-Vis, FTIR, Raman, CV, EIS, Zeta, BET, AFM.';
        }
        resultadoDiv.style.display = 'block';
    });
}

function cargarGlosarioChips() {
    const container = document.getElementById('glosarioChips');
    if (!container) return;
    const data = glosarioData[currentLang] || glosarioData.es;
    container.innerHTML = '';
    Object.keys(data).forEach(term => {
        const chip = document.createElement('span');
        chip.className = 'chip';
        chip.textContent = term;
        chip.addEventListener('click', function() {
            const def = data[term];
            document.getElementById('terminoGlosario').textContent = term;
            document.getElementById('definicionGlosarioTexto').textContent = def;
            document.getElementById('definicionGlosario').style.display = 'block';
        });
        container.appendChild(chip);
    });
}

function renderGuia() {
    const panel = document.getElementById('panel-guia');
    panel.innerHTML = `
        <h3><i class="fas fa-list-ul" style="color:var(--accent-light);"></i> ${currentLang === 'es' ? 'Guía rápida de conceptos clave' : 'Quick guide of key concepts'}</h3>
        <div class="grid-3" style="margin-top:1.2rem;">
            <div class="card"><div class="card-title"><i class="fas fa-arrow-up"></i> Top-Down</div><p>${currentLang === 'es' ? 'Reducción de material macroscópico. Molienda mecánica. Escalable, pero con defectos estructurales.' : 'Reduction of macroscopic material. Mechanical milling. Scalable, but with structural defects.'}</p></div>
            <div class="card"><div class="card-title"><i class="fas fa-arrow-down"></i> Bottom-Up</div><p>${currentLang === 'es' ? 'Construcción átomo por átomo. Sol-Gel, reducción química. Alta uniformidad y control.' : 'Atom-by-atom construction. Sol-Gel, chemical reduction. High uniformity and control.'}</p></div>
            <div class="card"><div class="card-title"><i class="fas fa-bolt"></i> ${currentLang === 'es' ? 'Maduración de Ostwald' : 'Ostwald ripening'}</div><p>${currentLang === 'es' ? 'Partículas pequeñas se disuelven, grandes crecen. Pérdida de monodispersidad.' : 'Small particles dissolve, large ones grow. Loss of monodispersity.'}</p></div>
            <div class="card"><div class="card-title"><i class="fas fa-chart-bar"></i> XRD & Scherrer</div><p>${currentLang === 'es' ? 'Difracción de rayos X. Identifica fases cristalinas y tamaño de cristalita.' : 'X-ray diffraction. Identifies crystalline phases and crystallite size.'}</p></div>
            <div class="card"><div class="card-title"><i class="fas fa-sync-alt"></i> ${currentLang === 'es' ? 'Potencial Zeta' : 'Zeta Potential'}</div><p>${currentLang === 'es' ? 'Mide carga superficial. |ζ| > 30 mV → estable.' : 'Measures surface charge. |ζ| > 30 mV → stable.'}</p></div>
            <div class="card"><div class="card-title"><i class="fas fa-microscope"></i> SEM vs TEM</div><p>${currentLang === 'es' ? 'SEM: superficie, topografía. TEM: interior, resolución atómica.' : 'SEM: surface, topography. TEM: interior, atomic resolution.'}</p></div>
            <div class="card"><div class="card-title"><i class="fas fa-sun"></i> SPR</div><p>${currentLang === 'es' ? 'Resonancia de Plasmón Superficial. Nanopartículas metálicas (Au, Ag).' : 'Surface Plasmon Resonance. Metallic nanoparticles (Au, Ag).'}</p></div>
            <div class="card"><div class="card-title"><i class="fas fa-atom"></i> ${currentLang === 'es' ? 'Confinamiento cuántico' : 'Quantum confinement'}</div><p>${currentLang === 'es' ? 'Band gap aumenta al reducir tamaño. Puntos cuánticos emiten color según tamaño.' : 'Band gap increases when reducing size. Quantum dots emit color depending on size.'}</p></div>
            <div class="card"><div class="card-title"><i class="fas fa-bolt"></i> ${currentLang === 'es' ? 'Técnicas electroquímicas' : 'Electrochemical techniques'}</div><p>${currentLang === 'es' ? 'CV, DPV, SWV, EIS. Sensores, baterías, supercapacitores.' : 'CV, DPV, SWV, EIS. Sensors, batteries, supercapacitors.'}</p></div>
            <div class="card"><div class="card-title"><i class="fas fa-hexagon"></i> Grafeno</div><p>${currentLang === 'es' ? 'Lámina 2D de carbono sp². Resistente, conductor, transparente.' : '2D sheet of sp² carbon. Resistant, conductive, transparent.'}</p></div>
            <div class="card"><div class="card-title"><i class="fas fa-thermometer-half"></i> ${currentLang === 'es' ? 'Superparamagnetismo' : 'Superparamagnetism'}</div><p>${currentLang === 'es' ? 'NPs ferromagnéticas < 20 nm. No retienen magnetización sin campo externo.' : 'Ferromagnetic NPs < 20 nm. Do not retain magnetization without external field.'}</p></div>
            <div class="card"><div class="card-title"><i class="fas fa-flask"></i> ${currentLang === 'es' ? 'Síntesis verde' : 'Green synthesis'}</div><p>${currentLang === 'es' ? 'Usa extractos de plantas como agentes reductores. Sostenible y económico.' : 'Uses plant extracts as reducing agents. Sustainable and economical.'}</p></div>
        </div>
    `;
}

function renderGlosario() {
    const panel = document.getElementById('panel-glosario');
    const data = glosarioData[currentLang] || glosarioData.es;
    let html = `<h3><i class="fas fa-book-open" style="color:var(--accent-light);"></i> ${currentLang === 'es' ? 'Glosario completo de nanotecnología' : 'Complete nanotechnology glossary'}</h3><div class="card" style="margin-top:1.5rem;">`;
    Object.entries(data).forEach(([term, def]) => {
        html += `
            <div class="glosario-item">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;">
                    <strong>${term}</strong>
                    <button class="speaker-btn" onclick="speakTextFromElement(this)" data-text="${term}. ${def}" style="font-size:0.9rem;"><i class="fas fa-volume-up"></i></button>
                </div>
                <p>${def}</p>
            </div>
        `;
    });
    html += `</div>`;
    panel.innerHTML = html;
}

// ======================== TEXTO A VOZ ========================
let currentUtterance = null;

window.speakText = function(btn) {
    const container = btn.closest('.text-with-speaker') || btn.closest('.seccion-contenido');
    let text = '';
    if (container) {
        const content = container.querySelector('.text-content') || container;
        text = content.textContent.trim();
    } else {
        const parent = btn.closest('div');
        if (parent) text = parent.textContent.trim();
    }
    if (!text) return;

    if (currentUtterance) {
        window.speechSynthesis.cancel();
        currentUtterance = null;
        document.querySelectorAll('.speaker-btn.playing').forEach(b => b.classList.remove('playing'));
        if (btn) btn.classList.remove('playing');
        return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = currentLang === 'es' ? 'es-ES' : 'en-US';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    const voices = window.speechSynthesis.getVoices();
    let neutralVoice = null;
    if (currentLang === 'es') {
        neutralVoice = voices.find(v => v.lang.startsWith('es') && (v.name.includes('Google') || v.name.includes('Microsoft') || v.name.includes('Samantha'))) || voices.find(v => v.lang.startsWith('es'));
    } else {
        neutralVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Microsoft') || v.name.includes('Samantha'))) || voices.find(v => v.lang.startsWith('en'));
    }
    if (neutralVoice) utterance.voice = neutralVoice;

    utterance.onstart = function() { btn.classList.add('playing'); };
    utterance.onend = function() { btn.classList.remove('playing'); currentUtterance = null; };
    utterance.onerror = function() { btn.classList.remove('playing'); currentUtterance = null; };
    currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
};

window.speakTextFromGlosario = function() {
    const term = document.getElementById('terminoGlosario').textContent;
    const def = document.getElementById('definicionGlosarioTexto').textContent;
    if (!def) return;
    const text = term + '. ' + def;
    if (currentUtterance) {
        window.speechSynthesis.cancel();
        currentUtterance = null;
        document.querySelectorAll('.speaker-btn.playing').forEach(b => b.classList.remove('playing'));
        return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = currentLang === 'es' ? 'es-ES' : 'en-US';
    utterance.rate = 0.85;
    const voices = window.speechSynthesis.getVoices();
    let neutralVoice = null;
    if (currentLang === 'es') {
        neutralVoice = voices.find(v => v.lang.startsWith('es') && (v.name.includes('Google') || v.name.includes('Microsoft'))) || voices.find(v => v.lang.startsWith('es'));
    } else {
        neutralVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Microsoft'))) || voices.find(v => v.lang.startsWith('en'));
    }
    if (neutralVoice) utterance.voice = neutralVoice;
    currentUtterance = utterance;
    utterance.onend = function() { currentUtterance = null; };
    window.speechSynthesis.speak(utterance);
};

window.speakTextFromElement = function(btn) {
    const text = btn.dataset.text;
    if (!text) return;
    if (currentUtterance) {
        window.speechSynthesis.cancel();
        currentUtterance = null;
        document.querySelectorAll('.speaker-btn.playing').forEach(b => b.classList.remove('playing'));
        return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = currentLang === 'es' ? 'es-ES' : 'en-US';
    utterance.rate = 0.85;
    const voices = window.speechSynthesis.getVoices();
    let neutralVoice = null;
    if (currentLang === 'es') {
        neutralVoice = voices.find(v => v.lang.startsWith('es') && (v.name.includes('Google') || v.name.includes('Microsoft'))) || voices.find(v => v.lang.startsWith('es'));
    } else {
        neutralVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Microsoft'))) || voices.find(v => v.lang.startsWith('en'));
    }
    if (neutralVoice) utterance.voice = neutralVoice;
    btn.classList.add('playing');
    utterance.onend = function() { btn.classList.remove('playing'); currentUtterance = null; };
    utterance.onerror = function() { btn.classList.remove('playing'); currentUtterance = null; };
    currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
};

// ======================== INICIALIZACIÓN ========================
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        currentTheme = savedTheme;
        document.getElementById('themeToggle').innerHTML = `<i class="fas ${savedTheme === 'dark' ? 'fa-sun' : 'fa-moon'}"></i>`;
    }

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.dataset.panel;
            if (id) cambiarPanel(id);
        });
    });

    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    document.getElementById('langToggle').addEventListener('click', function() {
        const newLang = currentLang === 'es' ? 'en' : 'es';
        applyLanguage(newLang);
        cargarGlosarioChips();
        renderHerramientas();
        renderGuia();
        renderGlosario();
        renderExamen();
    });

    applyLanguage('es');
    renderInicio();

    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(() => console.log('SW registrado'))
            .catch(err => console.warn('SW falló:', err));
    }

    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = function() {
        window.speechSynthesis.getVoices();
    };
});