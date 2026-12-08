export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  image: string;
  imageAlt: string;
  content: string;
  metaTitle: string;
  metaDescription: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'carga-admisible-puntales-queretaro-tabla-por-altura',
    title: 'Carga de un puntal metálico por altura: tabla técnica de los modelos DFAC en Querétaro',
    description: 'Tabla de carga por altura de los 4 puntales DFAC disponibles en Querétaro (1.80–3.00, 2.20–4.00, B40 y B50), con datos de ficha técnica UNE-EN 1065, explicación del pandeo con la fórmula de Euler y ejemplos de cálculo para vivienda en Juriquilla y naves en El Marqués.',
    date: '2026-12-08',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.06 PM.jpeg',
    imageAlt: 'Puntales metálicos DFAC a distintas alturas bajo cimbra de losa en obra de Querétaro',
    metaTitle: 'Carga de un puntal por altura – Tabla técnica Querétaro',
    metaDescription: 'Cuánto aguanta un puntal metálico a cada altura: tabla de ficha técnica de los modelos DFAC en Querétaro, pandeo explicado y ejemplos de cálculo para El Bajío.',
    content: `
      <p class="mb-4 text-lg bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
        <strong>En corto:</strong> un puntal metálico <strong>no tiene una sola capacidad</strong>: aguanta mucho más recogido que extendido. El puntal DFAC de 1.80–3.00 m pasa de <strong>2,639 kg a 1.80 m</strong> a solo <strong>1,020 kg a 3.00 m</strong>; el B50 baja de <strong>2,518 kg a 2.80 m</strong> a <strong>612 kg a 5.00 m</strong>. La causa es el <strong>pandeo</strong>. Para calcular tu obra en Querétaro usa siempre la carga de la ficha técnica <em>a tu altura real de trabajo</em>, nunca la “carga máxima” del catálogo.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Qué significa la carga de un puntal?</h2>
      <p class="mb-4">
        La ficha técnica de cada puntal indica, para cada altura de extensión, la carga vertical centrada que el puntal soporta conforme a la norma europea <strong>UNE-EN 1065</strong>. Cuando un proveedor anuncia “puntal de 3,000 kg”, casi siempre se refiere a la <strong>altura mínima</strong>, que es la condición más favorable. En una obra real del Bajío —una casa en Juriquilla con entrepiso de 2.70 m o una nave en El Marqués con 4.50 m libres— el puntal trabaja extendido y su capacidad es bastante menor.
      </p>
      <p class="mb-4">
        Por eso en DFAC Querétaro entregamos cada modelo con su <strong>tabla de carga por altura</strong>, la misma que resumimos aquí.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Tabla técnica: carga por altura de los puntales DFAC en Querétaro</h2>
      <p class="mb-4">Valores de ficha técnica (redondeados al kilo) de los cuatro modelos que manejamos en nuestra bodega de Santiago de Querétaro:</p>
      <div class="overflow-x-auto my-6">
        <table class="w-full border border-slate-200 rounded-lg text-sm">
          <thead class="bg-slate-100">
            <tr>
              <th class="p-3 text-left">Altura de trabajo</th>
              <th class="p-3 text-left">Puntal 1.80–3.00 m<br><span class="font-normal text-xs">tubo 56/48 mm · S235 JR</span></th>
              <th class="p-3 text-left">Puntal 2.20–4.00 m<br><span class="font-normal text-xs">tubo 60/56 mm · S235 JR</span></th>
              <th class="p-3 text-left">B40 de placa 2.31–4.00 m<br><span class="font-normal text-xs">tubo 76/60 mm · S235 JR</span></th>
              <th class="p-3 text-left">B50 2.80–5.00 m<br><span class="font-normal text-xs">tubo 80/70 mm · S355 JR</span></th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">1.80 m</td><td class="p-3">2,639 kg</td><td class="p-3">—</td><td class="p-3">—</td><td class="p-3">—</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">2.00 m</td><td class="p-3">2,294 kg</td><td class="p-3">—</td><td class="p-3">—</td><td class="p-3">—</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">2.30 m</td><td class="p-3">1,735 kg</td><td class="p-3">2,313 kg</td><td class="p-3">3,059 kg</td><td class="p-3">—</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">2.50 m</td><td class="p-3">1,468 kg</td><td class="p-3">1,958 kg</td><td class="p-3">2,610 kg</td><td class="p-3">—</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">2.70 m</td><td class="p-3">1,259 kg</td><td class="p-3">1,678 kg</td><td class="p-3">2,238 kg</td><td class="p-3">—</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">2.80 m</td><td class="p-3">1,171 kg</td><td class="p-3">1,561 kg</td><td class="p-3">2,081 kg</td><td class="p-3">2,518 kg</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">3.00 m</td><td class="p-3">1,020 kg</td><td class="p-3">1,359 kg</td><td class="p-3">1,813 kg</td><td class="p-3">2,183 kg</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">3.50 m</td><td class="p-3">—</td><td class="p-3">999 kg</td><td class="p-3">1,332 kg</td><td class="p-3">1,588 kg</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">4.00 m</td><td class="p-3">—</td><td class="p-3">765 kg</td><td class="p-3">1,020 kg</td><td class="p-3">1,207 kg</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">4.50 m</td><td class="p-3">—</td><td class="p-3">—</td><td class="p-3">—</td><td class="p-3">949 kg</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">5.00 m</td><td class="p-3">—</td><td class="p-3">—</td><td class="p-3">—</td><td class="p-3">612 kg</td></tr>
          </tbody>
        </table>
        <p class="text-xs text-slate-500 mt-2">“—” = altura fuera del rango del modelo. Datos de ficha técnica conforme a UNE-EN 1065 para carga centrada, puntal vertical y con plato base apoyado en firme. Si tu altura cae entre dos filas, usa la fila de <strong>mayor</strong> altura. Pídenos la ficha completa con valores cada 10 cm.</p>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">Pandeo y fórmula de Euler: por qué la carga cae con la altura</h2>
      <p class="mb-4">
        Un puntal es una <strong>columna esbelta a compresión</strong>. Cuando se extiende, no falla porque el acero se aplaste sino porque se flexiona lateralmente de golpe: eso es el <strong>pandeo</strong>. La carga a la que ocurre la describe la fórmula de Euler:
      </p>
      <p class="mb-4 text-center font-mono bg-slate-100 p-4 rounded-lg">P<sub>cr</sub> = π² · E · I / (K · L)²</p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>E</strong>: módulo de elasticidad del acero (≈ 2.1 × 10⁶ kg/cm²), igual en todos los modelos.</li>
        <li><strong>I</strong>: momento de inercia del tubo. Aumenta mucho con el diámetro: por eso el B40 (tubo de 76 mm) aguanta más que el puntal ligero de 56 mm a la misma altura.</li>
        <li><strong>K</strong>: factor de longitud efectiva; para un puntal apoyado en base y cabezal se toma K ≈ 1.</li>
        <li><strong>L</strong>: longitud libre, es decir, la altura de trabajo.</li>
      </ul>
      <p class="mb-4">
        Lo decisivo es que <strong>L está al cuadrado</strong>. Las fichas de los puntales DFAC lo confirman: el B40 pasa de 2.30 a 4.00 m (1.74 veces más largo) y su carga cae de 3,059 a 1,020 kg, prácticamente un tercio, justo lo que predice Euler (1 / 1.74² ≈ 0.33). En el B50 la caída final es incluso mayor que la teórica —de 949 kg a 4.50 m a 612 kg a 5.00 m— porque en la última extensión el traslape entre tubo exterior e interior es mínimo y la pieza pierde rigidez.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Dos ejemplos de cálculo en El Bajío</h2>
      <p class="mb-4"><strong>Ejemplo 1 — Casa en Juriquilla:</strong> losa maciza de 12 cm y entrepiso de 2.70 m.</p>
      <ol class="list-decimal pl-6 mb-4 space-y-2">
        <li>Carga de diseño: (0.12 × 2,400 + 150) × 1.5 = <strong>657 kg/m²</strong>.</li>
        <li>Puntal 1.80–3.00 m a 2.70 m = <strong>1,259 kg</strong>.</li>
        <li>Área máxima por puntal: 1,259 ÷ 657 ≈ <strong>1.9 m²</strong> (retícula teórica de 1.38 × 1.38 m).</li>
      </ol>
      <p class="mb-4">
        En campo recomendamos quedarse en <strong>1 puntal por m²</strong> para losas de 12 cm, como indica nuestra <a href="/blog/cuantos-puntales-por-m2-de-losa-queretaro" class="text-blue-600 underline">guía de puntales por m² en Querétaro</a>: la diferencia cubre voladizos, bordes, trabes y descargas irregulares de concreto.
      </p>
      <p class="mb-4"><strong>Ejemplo 2 — Nave en El Marqués:</strong> losa de 20 cm sobre entrepiso de 4.50 m.</p>
      <ol class="list-decimal pl-6 mb-4 space-y-2">
        <li>Carga de diseño: (0.20 × 2,400 + 150) × 1.5 = <strong>945 kg/m²</strong>.</li>
        <li>Único modelo que llega a 4.50 m: B50, con <strong>949 kg</strong> a esa altura.</li>
        <li>Área máxima por puntal: 949 ÷ 945 ≈ <strong>1.0 m²</strong>, es decir, una retícula cerrada de 1.0 × 1.0 m.</li>
      </ol>
      <p class="mb-4">
        El mismo B50 a 3.00 m soportaría 2,183 kg y permitiría más del doble de separación. Cuando la altura libre es grande, conviene evaluar con nuestro equipo alternativas como torres de carga o apoyos intermedios antes de llenar la nave de puntales.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Factores de obra que reducen la capacidad</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Terreno recién nivelado:</strong> en fraccionamientos nuevos de Corregidora, El Pueblito o Zibatá el relleno se asienta; sin durmiente de madera o firme, el puntal se hunde y sobrecarga a sus vecinos.</li>
        <li><strong>Falta de verticalidad:</strong> 1–2° de inclinación introducen flexión y reducen la carga real.</li>
        <li><strong>Pin improvisado:</strong> sustituir el pin de acero de 14 mm por varilla corrugada compromete toda la tabla.</li>
        <li><strong>Tubo golpeado u oxidado:</strong> una abolladura reduce el momento de inercia del tubo y, con él, la carga de pandeo.</li>
        <li><strong>Carga excéntrica:</strong> un cabezal mal centrado bajo la madrina transmite momentos que el puntal no está diseñado para soportar.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Preguntas frecuentes</h2>
      <div class="space-y-4">
        <div><p class="font-bold">¿Cuánto peso aguanta un puntal metálico?</p><p>Depende del modelo y la altura. Con los modelos DFAC en Querétaro va de <strong>3,059 kg</strong> (B40 a 2.30 m) a <strong>612 kg</strong> (B50 totalmente extendido a 5.00 m). Consulta la tabla a tu altura real.</p></div>
        <div><p class="font-bold">¿Qué puntal conviene para una losa de casa en Querétaro?</p><p>Para entrepisos de 2.40 a 2.80 m, el puntal de 1.80–3.00 m es el más eficiente. Si el entrepiso supera 2.80 m, el de 2.20–4.00 m o el B40 mantienen mejor la capacidad.</p></div>
        <div><p class="font-bold">¿Qué hago si mi altura está entre dos valores de la tabla?</p><p>Toma el valor de la altura inmediata superior. Por ejemplo, a 2.65 m usa la fila de 2.70 m. Así quedas del lado seguro.</p></div>
        <div><p class="font-bold">¿Por qué el B50 aguanta menos que el B40 a 3.00 m?</p><p>No es así: a 3.00 m el B50 soporta 2,183 kg frente a 1,813 kg del B40. El B40 sólo es superior en alturas bajas (2.30–2.70 m), donde el B50 ni siquiera alcanza a cerrar.</p></div>
        <div><p class="font-bold">¿Me dan la ficha técnica para mi memoria de cálculo?</p><p>Sí. Enviamos la ficha de cada modelo con su tabla de carga cada 10 cm junto con la cotización, útil para el perito o la supervisión de obra.</p></div>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">Entrega en Querétaro y El Bajío</h2>
      <p class="mb-4">
        Despachamos desde nuestra bodega en Santiago de Querétaro a la zona metropolitana —Juriquilla, El Refugio, Centro Sur, Zibatá—, El Marqués, Corregidora, Huimilpan y San Juan del Río, y a Celaya, Irapuato, Salamanca y León en Guanajuato. Entrega en <strong>menos de 24 horas</strong> en la zona metropolitana de Querétaro y en <strong>48 horas hábiles</strong> en el resto de El Bajío; manejamos venta y renta.
      </p>

      <div class="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-8">
        <p class="font-bold text-lg mb-2">¿No sabes qué puntal aguanta tu losa?</p>
        <p class="mb-4">Equipo técnico DFAC Querétaro — más de 12 años asesorando obras en Querétaro y El Bajío. Mándanos espesor de losa y altura de entrepiso y te decimos el modelo y la cantidad exacta sin costo.</p>
        <a href="https://wa.me/524421550415?text=Hola,%20quiero%20calcular%20puntales%20para%20mi%20obra%20en%20Quer%C3%A9taro." target="_blank" rel="noopener noreferrer" class="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">Calcular mi apuntalamiento por WhatsApp</a>
      </div>
    `,
  },
  {
    slug: 'cuantos-puntales-por-m2-de-losa-queretaro',
    title: '¿Cuántos puntales necesito por m² de losa? Guía de cálculo para obras en Querétaro',
    description: 'Aprende a calcular cuántos puntales necesitas por m² de losa según espesor y altura. Fórmula, tablas y ejemplos para obras en Querétaro, El Marqués, Corregidora y El Bajío.',
    date: '2026-12-03',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.02 PM.jpeg',
    imageAlt: 'Puntales metálicos DFAC instalados bajo cimbra de losa en obra de Querétaro',
    metaTitle: 'Cuántos puntales por m² de losa – Cálculo para Querétaro',
    metaDescription: 'Fórmula para calcular puntales por m² de losa según espesor y altura. Tablas y ejemplos para obras en Querétaro y El Bajío. Cálculo gratis con DFAC.',
    content: `
      <p class="mb-4 text-lg bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
        <strong>En corto:</strong> como regla rápida se coloca <strong>1 puntal cada 0.9 a 1.2 m²</strong> en losas residenciales de 10–12 cm. La fórmula exacta es <code>N = (peso total de la losa × factor de seguridad) / carga admisible del puntal</code>, con un <strong>factor de seguridad de 1.5</strong> y tomando la carga admisible a la <em>altura real</em> de trabajo del puntal.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Por qué calcular bien los puntales en tu obra de Querétaro?</h2>
      <p class="mb-4">
        En El Bajío conviven dos tipos de obra muy distintos: la vivienda y los desarrollos residenciales de Querétaro capital, Corregidora y Juriquilla, y las naves industriales de El Marqués, Colón y los parques industriales de la región. Una losa de casa de 10 cm y una losa industrial de 20 cm no se apuntalan igual. Calcular de menos pone en riesgo la losa; calcular de más encarece la obra con equipo que no aporta seguridad.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Fórmula paso a paso</h2>
      <ol class="list-decimal pl-6 mb-4 space-y-2">
        <li>Calcula el <strong>peso propio de la losa por m²</strong>: espesor (m) × 2,400 kg/m³ de concreto armado.</li>
        <li>Suma la <strong>carga viva de obra</strong>: 150 kg/m² (personal, carretillas, cimbra y concreto fresco en descarga).</li>
        <li>Multiplica por el <strong>área de la losa</strong> en m².</li>
        <li>Aplica un <strong>factor de seguridad de 1.5</strong>.</li>
        <li>Divide entre la <strong>carga admisible del puntal a la altura real</strong> de tu entrepiso.</li>
        <li>Ajusta el resultado a una <strong>malla regular</strong> para facilitar el montaje.</li>
      </ol>

      <h2 class="text-2xl font-bold mt-8 mb-4">Carga por m² según espesor de losa</h2>
      <div class="overflow-x-auto my-6">
        <table class="w-full border border-slate-200 rounded-lg text-sm">
          <thead class="bg-slate-100">
            <tr>
              <th class="p-3 text-left">Espesor</th>
              <th class="p-3 text-left">Peso propio</th>
              <th class="p-3 text-left">+ Carga viva</th>
              <th class="p-3 text-left">× F.S. 1.5</th>
              <th class="p-3 text-left">Obra típica en El Bajío</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">10 cm</td><td class="p-3">240 kg/m²</td><td class="p-3">390 kg/m²</td><td class="p-3">585 kg/m²</td><td class="p-3">Vivienda, ampliaciones</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">12 cm</td><td class="p-3">288 kg/m²</td><td class="p-3">438 kg/m²</td><td class="p-3">657 kg/m²</td><td class="p-3">Residencial medio</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">15 cm</td><td class="p-3">360 kg/m²</td><td class="p-3">510 kg/m²</td><td class="p-3">765 kg/m²</td><td class="p-3">Comercial, edificios de 3–5 niveles</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">20 cm</td><td class="p-3">480 kg/m²</td><td class="p-3">630 kg/m²</td><td class="p-3">945 kg/m²</td><td class="p-3">Naves industriales, estacionamientos</td></tr>
          </tbody>
        </table>
      </div>

      <h2 class="text-2xl font-bold mt-8 mb-4">Modelos DFAC disponibles en Querétaro</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Puntal 1.80 – 3.00 m:</strong> hasta 2,639 kg a altura mínima. El más usado en losas de vivienda.</li>
        <li><strong>Puntal 2.20 – 4.00 m:</strong> hasta 2,313 kg a altura mínima. Entrepisos altos y locales comerciales.</li>
        <li><strong>Puntal B40 de placa 2.31 – 4.00 m:</strong> hasta 3,059 kg a altura mínima. Cargas pesadas.</li>
        <li><strong>Puntal B50 2.80 – 5.00 m:</strong> hasta 2,518 kg a altura mínima. Naves y obras de gran altura.</li>
      </ul>
      <p class="mb-4">
        Importante: la capacidad del puntal <strong>disminuye conforme se extiende</strong>, por pandeo. Para el cálculo usa siempre la carga a la altura real de trabajo que indica la ficha técnica del modelo, nunca la carga a altura mínima.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Reglas rápidas para campo</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Losa de 10 cm:</strong> 1 puntal cada 1.20 m² aprox.</li>
        <li><strong>Losa de 12 cm:</strong> 1 puntal cada 1.00 m² aprox.</li>
        <li><strong>Losa de 15 cm:</strong> 1 puntal cada 0.80 m² aprox.</li>
        <li><strong>Losa de 20 cm o más:</strong> 1 puntal cada 0.60 m² aprox.</li>
        <li><strong>Voladizos y bordes:</strong> densifica en los últimos 1.20 m del volado.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Errores comunes</h2>
      <ol class="list-decimal pl-6 mb-4 space-y-2">
        <li>Usar la carga máxima del catálogo en lugar de la carga a la altura real.</li>
        <li>Olvidar la carga viva de obra (personal, equipo y concreto fresco).</li>
        <li>No considerar el reapuntalamiento de niveles inferiores.</li>
        <li>Distribuir los puntales de forma irregular, lo que concentra cargas.</li>
        <li>Apoyar sobre suelo blando sin durmientes o base firme, algo frecuente en terrenos recién nivelados de nuevos fraccionamientos.</li>
      </ol>

      <h2 class="text-2xl font-bold mt-8 mb-4">Cálculo sin costo para tu obra en El Bajío</h2>
      <p class="mb-4">
        Envíanos por WhatsApp las medidas de la losa, el espesor y la altura de entrepiso y nuestro equipo en Querétaro te indica la cantidad y el modelo recomendado, junto con tu cotización. Entregamos desde nuestra bodega en Prolongación Bernardo Quintana, Santiago de Querétaro, a la zona metropolitana, El Marqués, Corregidora, San Juan del Río y el resto de El Bajío.
      </p>
    `,
  },
  {
    slug: 'puntales-para-construccion-en-celaya',
    title: 'Puntales para Construcción en Celaya, Guanajuato: Venta y Entrega desde Querétaro',
    description: 'Puntales metálicos telescópicos para obras en Celaya, Guanajuato. Modelos certificados UNE-EN 1065, asesoría técnica y entrega desde nuestra bodega en Querétaro.',
    date: '2026-11-26',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.03 PM.jpeg',
    imageAlt: 'Puntales telescópicos DFAC listos para envío a obras en Celaya, Guanajuato',
    metaTitle: 'Puntales para Construcción en Celaya, Gto. – DFAC',
    metaDescription: 'Venta de puntales telescópicos para obras en Celaya, Guanajuato. Certificados UNE-EN 1065, asesoría y entrega desde Querétaro. Cotiza con DFAC.',
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4">Puntales para las obras de Celaya</h2>
      <p class="mb-4">
        Celaya es uno de los centros logísticos e industriales más importantes de Guanajuato. Su ubicación sobre el corredor Querétaro–León, la actividad de sus parques industriales y el crecimiento de fraccionamientos residenciales generan una demanda constante de equipo para cimbra. Los puntales telescópicos son indispensables en cualquier colado de losa, desde una ampliación de vivienda hasta una nave industrial.
      </p>
      <p class="mb-4">
        En DFAC atendemos a constructoras, contratistas y maestros de obra de Celaya desde nuestra bodega en Santiago de Querétaro, a poco más de una hora por carretera, con inventario permanente de todos nuestros modelos.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Modelos disponibles</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Puntal 1.80 – 3.00 m:</strong> hasta 2,639 kg a altura mínima. Ideal para losas de casa habitación en fraccionamientos de Celaya.</li>
        <li><strong>Puntal 2.20 – 4.00 m:</strong> hasta 2,313 kg a altura mínima. Para entrepisos más altos, locales y bodegas.</li>
        <li><strong>Puntal B40 de placa 2.31 – 4.00 m:</strong> hasta 3,059 kg a altura mínima. Para obras con cargas pesadas.</li>
        <li><strong>Puntal B50 2.80 – 5.00 m:</strong> hasta 2,518 kg a altura mínima. Para naves industriales y obras de gran altura.</li>
      </ul>
      <p class="mb-4">
        Todos los modelos están fabricados bajo norma europea, certificados UNE-EN 1065, con ajuste de altura cada 10 cm mediante pin de acero reforzado de 14 mm y pintura electrostática certificada ASTM D2247-87.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Qué tipo de obras apuntalamos en Celaya?</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Vivienda y fraccionamientos:</strong> losas de entrepiso y azotea en desarrollos residenciales.</li>
        <li><strong>Naves industriales y bodegas:</strong> losas y estructuras de mayor altura en zonas industriales y logísticas.</li>
        <li><strong>Comercio y servicios:</strong> plazas, locales y edificios de oficinas.</li>
        <li><strong>Obra pública:</strong> puentes, pasos vehiculares y estructuras de concreto.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Entrega en Celaya</h2>
      <p class="mb-4">
        Enviamos tu pedido desde Querétaro a Celaya y municipios cercanos como Apaseo el Grande, Apaseo el Alto, Villagrán y Cortazar. La entrega en El Bajío se concreta en 48 horas hábiles. Te confirmamos fecha y condiciones de flete al momento de cotizar, según el volumen de tu pedido.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Asesoría para tu cálculo</h2>
      <p class="mb-4">
        Si no sabes cuántos puntales necesitas, envíanos las medidas de tu losa, el espesor y la altura de entrepiso. Nuestro equipo te recomienda modelo y cantidad sin costo. También puedes complementar tu pedido con accesorios para cimbra: cuñas, moños, separadores, barra roscada y vigas, todo en un solo envío.
      </p>
      <p class="mb-4">
        Cotiza tus puntales para Celaya con DFAC Querétaro y recibe tu material listo para colar.
      </p>
    `,
  },
  {
    slug: 'puntales-para-construccion-en-leon-guanajuato',
    title: 'Puntales Metálicos en León, Guanajuato: Guía para Constructoras y Contratistas',
    description: 'Puntales metálicos telescópicos para obras en León, Guanajuato. Cómo elegir modelo, recomendaciones de seguridad y entrega desde Querétaro en 48 horas hábiles.',
    date: '2026-11-19',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.04 PM.jpeg',
    imageAlt: 'Puntales metálicos DFAC para obras de construcción en León, Guanajuato',
    metaTitle: 'Puntales Metálicos en León, Guanajuato – DFAC',
    metaDescription: 'Puntales telescópicos para obras en León, Gto. Modelos certificados, guía para elegir y entrega desde Querétaro en 48 h hábiles. Cotiza con DFAC.',
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4">León: una ciudad que no deja de construir</h2>
      <p class="mb-4">
        León es la ciudad más poblada de Guanajuato y uno de los motores de El Bajío. Su crecimiento hacia nuevas zonas habitacionales, los desarrollos verticales, las plazas comerciales y la actividad industrial vinculada al corredor del Bajío mantienen una demanda constante de equipo de cimbra. Para constructoras y contratistas, contar con puntales confiables y disponibles es clave para cumplir los tiempos de colado.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Cómo elegir el puntal correcto para tu obra en León</h2>
      <ol class="list-decimal pl-6 mb-4 space-y-2">
        <li><strong>Mide la altura libre</strong> entre el piso y el fondo de la losa. El rango del puntal debe cubrirla con holgura.</li>
        <li><strong>Considera el espesor de la losa:</strong> a mayor espesor, mayor carga por m² y más puntales por área.</li>
        <li><strong>Revisa la capacidad a la altura real:</strong> la resistencia del puntal disminuye conforme se extiende.</li>
        <li><strong>Piensa en la rotación:</strong> si tu empresa cuela de forma continua, un equipo certificado y con pintura de alta durabilidad reduce reposiciones.</li>
      </ol>

      <h2 class="text-2xl font-bold mt-8 mb-4">Modelos DFAC</h2>
      <div class="overflow-x-auto my-6">
        <table class="w-full border border-slate-200 rounded-lg text-sm">
          <thead class="bg-slate-100">
            <tr>
              <th class="p-3 text-left">Modelo</th>
              <th class="p-3 text-left">Rango de altura</th>
              <th class="p-3 text-left">Carga a altura mínima</th>
              <th class="p-3 text-left">Uso típico</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">Puntal estándar</td><td class="p-3">1.80 – 3.00 m</td><td class="p-3">2,639 kg</td><td class="p-3">Vivienda</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">Puntal estándar</td><td class="p-3">2.20 – 4.00 m</td><td class="p-3">2,313 kg</td><td class="p-3">Comercial, entrepisos altos</td></tr>
            <tr class="border-t border-slate-200"><td class="p-3 font-medium">B40 de placa</td><td class="p-3">2.31 – 4.00 m</td><td class="p-3">3,059 kg</td><td class="p-3">Cargas pesadas</td></tr>
            <tr class="border-t border-slate-200 bg-slate-50"><td class="p-3 font-medium">B50</td><td class="p-3">2.80 – 5.00 m</td><td class="p-3">2,518 kg</td><td class="p-3">Naves, gran altura</td></tr>
          </tbody>
        </table>
      </div>
      <p class="mb-4">
        Todos certificados UNE-EN 1065, con ajuste de altura cada 10 cm y pin de acero reforzado de 14 mm.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Recomendaciones de seguridad en obra</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Apoya cada puntal sobre superficie firme y nivelada; usa durmientes en terreno natural.</li>
        <li>Coloca los puntales en malla regular, sin huecos ni concentraciones.</li>
        <li>Verifica que el pin quede completamente insertado antes de cargar.</li>
        <li>No retires puntales antes de que el concreto alcance la resistencia indicada por el responsable de obra.</li>
        <li>Revisa el equipo antes de cada uso: puntales doblados o con rosca dañada deben retirarse.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Entrega en León desde Querétaro</h2>
      <p class="mb-4">
        Desde nuestra bodega en Santiago de Querétaro enviamos a León y a la zona metropolitana (Silao, San Francisco del Rincón, Purísima del Rincón). La entrega en El Bajío se concreta en 48 horas hábiles; te confirmamos fecha y flete al cotizar.
      </p>
      <p class="mb-4">
        Envíanos los datos de tu losa y te ayudamos a calcular cantidad y modelo sin costo.
      </p>
    `,
  },
  {
    slug: 'puntales-para-construccion-irapuato-salamanca',
    title: 'Puntales para Construcción en Irapuato y Salamanca: Equipo Certificado para tu Obra',
    description: 'Puntales telescópicos certificados para obras en Irapuato y Salamanca, Guanajuato. Modelos, accesorios para cimbra y entrega desde Querétaro.',
    date: '2026-11-12',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.05 PM.jpeg',
    imageAlt: 'Equipo de puntales DFAC para obras en Irapuato y Salamanca, Guanajuato',
    metaTitle: 'Puntales en Irapuato y Salamanca, Gto. – DFAC',
    metaDescription: 'Puntales telescópicos certificados UNE-EN 1065 para obras en Irapuato y Salamanca. Accesorios para cimbra y entrega desde Querétaro. Cotiza ya.',
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4">Construcción en el corazón industrial de Guanajuato</h2>
      <p class="mb-4">
        Irapuato y Salamanca forman parte del corredor industrial de El Bajío. Parques industriales, proveedores de la industria automotriz, infraestructura energética y nuevos desarrollos habitacionales hacen de esta zona un punto de alta actividad constructiva. En todas estas obras, el apuntalamiento de losas y estructuras de concreto exige equipo confiable.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Puntales certificados para cada tipo de obra</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Vivienda (Irapuato y Salamanca):</strong> el puntal de 1.80 – 3.00 m, con hasta 2,639 kg a altura mínima, cubre la mayoría de losas de casa habitación.</li>
        <li><strong>Comercio y oficinas:</strong> el puntal de 2.20 – 4.00 m, con hasta 2,313 kg a altura mínima, para entrepisos más altos.</li>
        <li><strong>Industria y cargas pesadas:</strong> el puntal B40 de placa (2.31 – 4.00 m, hasta 3,059 kg) y el B50 (2.80 – 5.00 m, hasta 2,518 kg) para naves y estructuras de gran altura.</li>
      </ul>
      <p class="mb-4">
        Fabricados bajo norma europea y certificados UNE-EN 1065, con regulación de altura cada 10 cm y pintura electrostática certificada ASTM D2247-87 para mayor vida útil a la intemperie.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Completa tu sistema de cimbra</h2>
      <p class="mb-4">
        Además de puntales, en DFAC Querétaro surtimos los accesorios que tu obra necesita para cimbrar en un solo pedido:
      </p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Cuñas metálicas y moños para cimbra de muros y trabes.</li>
        <li>Barra roscada, cono y tuerca mariposa para sistemas de cimbra de muros.</li>
        <li>Vigas para cimbra y separadores.</li>
        <li>Bases y crucetas para puntales.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Entrega en Irapuato y Salamanca</h2>
      <p class="mb-4">
        Enviamos desde nuestra bodega en Prolongación Bernardo Quintana, Santiago de Querétaro. La entrega en El Bajío se concreta en 48 horas hábiles; al cotizar te confirmamos fecha y condiciones de flete según tu pedido. También atendemos Abasolo, Pueblo Nuevo, Valle de Santiago y Villagrán.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Cuántos puntales necesitas?</h2>
      <p class="mb-4">
        Como referencia, una losa residencial de 10–12 cm requiere aproximadamente un puntal por cada 1.0 a 1.2 m². Para un cálculo exacto, envíanos medidas, espesor y altura de entrepiso por WhatsApp y te respondemos con la cantidad, el modelo recomendado y tu cotización sin costo.
      </p>
    `,
  },
  {
    slug: 'puntales-telescopicos-en-queretaro',
    title: 'Puntales Telescópicos en Querétaro: Cómo Elegir el Modelo Ideal para tu Obra',
    description: 'Conoce los diferentes modelos de puntales telescópicos disponibles en Querétaro y aprende a elegir el adecuado según las necesidades de tu proyecto de construcción en El Bajío.',
    date: '2026-08-05',
    image: '/images/Galeria/puntales-almacen-1.jpeg',
    imageAlt: 'Puntales telescópicos DFAC almacenados y listos para distribución en Querétaro',
    metaTitle: 'Puntales Telescópicos en Querétaro – Guía para Elegir el Modelo Ideal',
    metaDescription: 'Guía completa para elegir puntales telescópicos en Querétaro. Modelos de 1.80 a 5.00 m, certificados UNE-EN 1065, con entrega inmediata en El Bajío.',
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4">¿Por qué elegir el puntal correcto importa en Querétaro?</h2>
      <p class="mb-4">
        La ciudad de Santiago de Querétaro y toda la región de El Bajío viven un auge constructivo sin precedentes. Naves industriales, desarrollos residenciales y obras de infraestructura demandan materiales de cimbrado que cumplan con estándares de seguridad y eficiencia. Los puntales telescópicos son la columna vertebral de cualquier sistema de cimbra, y seleccionar el modelo correcto puede marcar la diferencia entre una obra ágil y una llena de contratiempos.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Modelos disponibles en DFAC Querétaro</h2>
      <p class="mb-4">
        En nuestra sucursal de Querétaro manejamos cuatro modelos principales de puntales telescópicos, todos fabricados bajo norma europea en Italia y certificados UNE-EN 1065:
      </p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Puntal 1.80 – 3.00 m:</strong> Ideal para losas de entrepiso en vivienda y oficinas. Resistencia de hasta 2,639 kg a altura mínima. Es el modelo más utilizado en la zona metropolitana de Querétaro para construcción residencial.</li>
        <li><strong>Puntal 2.20 – 4.00 m:</strong> Versátil para entrepisos de mayor altura y naves comerciales. Soporta hasta 2,313 kg y es muy demandado en los parques industriales del estado de Querétaro.</li>
        <li><strong>Puntal B50 2.80 – 5.00 m:</strong> Para proyectos de gran altura como puentes, naves industriales y centros comerciales. Con capacidad de hasta 2,518 kg a altura mínima.</li>
        <li><strong>Puntal B40 de Placa 2.31 – 4.00 m:</strong> Diseñado para cargas pesadas, soporta hasta 3,059 kg. Perfecto para obras que requieren máxima resistencia en la zona industrial de Querétaro.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">¿Cómo elegir el modelo adecuado?</h2>
      <p class="mb-4">
        Para seleccionar el puntal correcto en tu obra de Querétaro o El Bajío, considera estos factores clave:
      </p>
      <ol class="list-decimal pl-6 mb-4 space-y-2">
        <li><strong>Altura de la losa:</strong> Mide la distancia libre entre piso y fondo de losa. Elige un puntal cuyo rango de extensión cubra esa medida.</li>
        <li><strong>Carga esperada:</strong> Consulta la tabla de resistencias. A mayor extensión del puntal, menor es su capacidad de carga. Un ingeniero estructural puede definir la carga por metro cuadrado que necesitas.</li>
        <li><strong>Frecuencia de uso:</strong> Si tu empresa opera constantemente en Querétaro, invertir en puntales de mayor durabilidad con pintura electrostática certificada ASTM D2247-87 reduce costos a largo plazo.</li>
        <li><strong>Regulación de altura:</strong> Todos nuestros modelos cuentan con ajuste cada 10 cm mediante pin de acero reforzado de 14 mm, lo que agiliza enormemente el montaje.</li>
      </ol>

      <h2 class="text-2xl font-bold mt-8 mb-4">Entrega rápida en todo Querétaro</h2>
      <p class="mb-4">
        Desde nuestra bodega en Santiago de Querétaro, en Prolongación Bernardo Quintana, ofrecemos entrega en menos de 24 horas en toda la zona metropolitana y puntos estratégicos del estado de Querétaro. Además, contamos con flete sin costo en la zona metropolitana para pedidos de mayoreo.
      </p>
      <p class="mb-4">
        Si necesitas asesoría personalizada para elegir el puntal ideal para tu proyecto en Querétaro, El Bajío o cualquier punto del estado, nuestro equipo está listo para ayudarte.
      </p>
    `,
  },
  {
    slug: 'venta-de-puntales-en-santiago-de-queretaro',
    title: 'Venta de Puntales para Construcción en Santiago de Querétaro',
    description: 'Encuentra puntales telescópicos de venta directa en Santiago de Querétaro con disponibilidad inmediata, precios de mayoreo y entrega sin costo en la zona metropolitana.',
    date: '2026-07-28',
    image: '/images/Galeria/puntales-almacen-2.jpeg',
    imageAlt: 'Almacén de puntales metálicos DFAC en Querétaro listos para venta',
    metaTitle: 'Venta de Puntales en Santiago de Querétaro – Disponibilidad Inmediata',
    metaDescription: 'Venta de puntales telescópicos en Santiago de Querétaro. Stock permanente, precios de mayoreo, entrega en menos de 24 horas. DFAC Querétaro.',
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4">Tu proveedor de puntales en Querétaro</h2>
      <p class="mb-4">
        En DFAC Querétaro somos distribuidores directos de puntales telescópicos para la industria de la construcción. Nuestra bodega, ubicada en Prolongación Bernardo Quintana 2481, Bodega 15, en la colonia Felipe Carrillo Puerto de Santiago de Querétaro, mantiene stock permanente para atender la creciente demanda del sector constructivo en el estado.
      </p>
      <p class="mb-4">
        La región de El Bajío se ha consolidado como uno de los polos de desarrollo más dinámicos de México. Parques industriales, complejos habitacionales y proyectos de infraestructura pública requieren un suministro confiable de materiales para cimbra, y en DFAC entendemos esa necesidad.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Disponibilidad y stock en Querétaro</h2>
      <p class="mb-4">
        Una de las principales ventajas de contar con presencia local en Santiago de Querétaro es la disponibilidad inmediata. Nuestro almacén cuenta con inventario de todos los modelos de puntales:
      </p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Puntal Telescópico 1.80 – 3.00 m</li>
        <li>Puntal Telescópico 2.20 – 4.00 m</li>
        <li>Puntal B50 2.80 – 5.00 m</li>
        <li>Puntal B40 de Placa 2.31 – 4.00 m</li>
      </ul>
      <p class="mb-4">
        Esto significa que no tienes que esperar semanas para recibir tu material desde otra ciudad. Con DFAC en Querétaro, tu pedido puede estar en obra en menos de 24 horas.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Precios competitivos y condiciones de venta</h2>
      <p class="mb-4">
        Ofrecemos precios de mayoreo para constructoras, residentes de obra y distribuidores del estado de Querétaro. Nuestras condiciones incluyen:
      </p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Flete sin costo:</strong> En Querétaro y su zona metropolitana para pedidos de mayoreo.</li>
        <li><strong>Cotización inmediata:</strong> Respuesta en minutos por WhatsApp o llamada telefónica.</li>
        <li><strong>Asesoría técnica:</strong> Nuestro equipo te ayuda a calcular la cantidad exacta de puntales que necesitas, evitando compras innecesarias.</li>
        <li><strong>Facturación:</strong> Emitimos facturas para personas físicas y morales.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Cobertura de entrega en el estado</h2>
      <p class="mb-4">
        Desde nuestra base en Santiago de Querétaro atendemos todo el estado: El Marqués, Corregidora, San Juan del Río, Tequisquiapan, Ezequiel Montes y más. También realizamos envíos a estados vecinos como Guanajuato, San Luis Potosí e Hidalgo, cubriendo toda la región de El Bajío.
      </p>
      <p class="mb-4">
        Solicita tu cotización hoy mismo y descubre por qué las principales constructoras de Querétaro confían en DFAC como su proveedor de puntales y accesorios para cimbra.
      </p>
    `,
  },
  {
    slug: 'normas-de-seguridad-puntales-obras-queretaro',
    title: 'Normas de Seguridad para el Uso de Puntales en Obras de Querétaro',
    description: 'Conoce las normas de seguridad y certificaciones que deben cumplir los puntales telescópicos en obras de Querétaro, incluyendo la norma UNE-EN 1065.',
    date: '2026-07-15',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.00 PM.jpeg',
    imageAlt: 'Puntales telescópicos certificados instalados correctamente en obra de Querétaro',
    metaTitle: 'Normas de Seguridad para Puntales en Obras de Querétaro',
    metaDescription: 'Normas de seguridad UNE-EN 1065 para puntales telescópicos en construcción. Certificaciones, inspección y buenas prácticas para obras en Querétaro.',
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4">La seguridad como prioridad en la construcción queretana</h2>
      <p class="mb-4">
        El estado de Querétaro experimenta un crecimiento acelerado en su sector constructivo. Con este auge, garantizar la seguridad en las obras se vuelve una responsabilidad ineludible. Los puntales telescópicos son elementos estructurales temporales que soportan cargas importantes durante el proceso de cimbrado, y su uso incorrecto puede tener consecuencias graves.
      </p>
      <p class="mb-4">
        En DFAC Querétaro promovemos el uso de puntales que cumplan con las normas internacionales más estrictas, porque la seguridad de los trabajadores y la integridad de la estructura no son negociables.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Norma UNE-EN 1065: el estándar de referencia</h2>
      <p class="mb-4">
        La norma europea UNE-EN 1065 establece los requisitos de diseño, fabricación y ensayo para puntales telescópicos de acero utilizados en obras de construcción. Los puntales DFAC disponibles en Querétaro cumplen con esta norma, lo que garantiza:
      </p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Capacidad de carga verificada:</strong> Cada modelo cuenta con tablas de resistencia certificadas por fábrica, con un factor de seguridad de 1.7 respecto al valor de ruptura.</li>
        <li><strong>Acero de calidad:</strong> Fabricados con acero tipo S235JR, que asegura resistencia y ductilidad adecuadas para cargas de cimbrado.</li>
        <li><strong>Soldadura certificada:</strong> Proceso de soldadura con registro de cualificación ISO 15613:2005 (certificado No. P16W.0122), bajo regulación UNI EN 729-2:1996.</li>
        <li><strong>Protección anticorrosiva:</strong> Pintura electrostática probada en cámara de humedad bajo norma ASTM D2247-87.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Buenas prácticas de instalación</h2>
      <p class="mb-4">
        Más allá de usar puntales certificados, las obras en Querétaro deben seguir prácticas de instalación seguras:
      </p>
      <ol class="list-decimal pl-6 mb-4 space-y-2">
        <li><strong>Inspección visual antes de cada uso:</strong> Verificar que el tubo interior y exterior no presenten deformaciones, grietas o corrosión excesiva.</li>
        <li><strong>Verificar el pin de seguridad:</strong> El pasador de acero de 14 mm debe estar correctamente insertado en el orificio de ajuste. Nunca usar alambre o improvisaciones como sustituto.</li>
        <li><strong>Base firme y nivelada:</strong> La placa base de 120 x 120 mm debe apoyarse sobre una superficie estable. En terrenos blandos, usar tablones de reparto de carga.</li>
        <li><strong>No exceder la carga máxima:</strong> Consultar siempre la tabla de resistencias por altura. A mayor extensión, menor capacidad de carga.</li>
        <li><strong>Arriostramiento adecuado:</strong> En alturas superiores a 3.50 m, utilizar arriostramientos horizontales y diagonales para evitar pandeo.</li>
        <li><strong>Desmontaje ordenado:</strong> Retirar los puntales de manera progresiva, nunca todos simultáneamente, respetando los tiempos de fraguado del concreto.</li>
      </ol>

      <h2 class="text-2xl font-bold mt-8 mb-4">Responsabilidad en el sector queretano</h2>
      <p class="mb-4">
        Las autoridades municipales de Santiago de Querétaro y del estado de Querétaro cada vez son más rigurosas con la supervisión de obras. Utilizar puntales certificados no solo protege vidas, sino que también evita sanciones, paros de obra y responsabilidades legales.
      </p>
      <p class="mb-4">
        En DFAC Querétaro te asesoramos para que tu sistema de cimbra cumpla con todas las normas aplicables. Contáctanos para recibir orientación técnica sin compromiso.
      </p>
    `,
  },
  {
    slug: 'accesorios-para-cimbra-en-queretaro',
    title: 'Accesorios para Cimbra Disponibles en Querétaro: Cuñas, Silletas y Más',
    description: 'Descubre los accesorios complementarios para cimbra disponibles en Querétaro: cuñas, silletas, desmoldante, juntas y tirantes. Soluciones completas para tu obra.',
    date: '2026-07-01',
    image: '/images/Galeria/WhatsApp Image 2025-08-27 at 1.27.01 PM.jpeg',
    imageAlt: 'Accesorios para cimbra DFAC disponibles en Querétaro',
    metaTitle: 'Accesorios para Cimbra en Querétaro – Cuñas, Silletas y Más',
    metaDescription: 'Accesorios para cimbra en Querétaro: cuñas, silletas, desmoldante, juntas ortogonales, tirantes y viga H-20. Disponibilidad inmediata. DFAC Querétaro.',
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4">Más que puntales: soluciones completas para cimbra en Querétaro</h2>
      <p class="mb-4">
        Un sistema de cimbrado eficiente no se compone solo de puntales. En DFAC Querétaro ofrecemos una línea completa de accesorios para cimbra que permiten a las constructoras del estado de Querétaro y la región de El Bajío armar sistemas de soporte seguros, rápidos y económicos.
      </p>
      <p class="mb-4">
        Todos nuestros accesorios están disponibles con entrega inmediata desde nuestra bodega en Santiago de Querétaro, para que tu obra no se detenga por falta de material.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Catálogo de accesorios disponibles</h2>

      <h3 class="text-xl font-semibold mt-6 mb-3">Juntas para andamio</h3>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Junta Ortogonal de 4 Tornillos:</strong> Fabricada en chapa prensada, asegura uniones firmes y estables a 90 grados. Fundamental para la seguridad estructural de andamios en cualquier obra de Querétaro.</li>
        <li><strong>Junta Giratoria de 2 Tornillos:</strong> Permite uniones en ángulos variables, ideal para estructuras complejas y configuraciones no convencionales que se presentan frecuentemente en las obras del centro histórico de Querétaro.</li>
      </ul>

      <h3 class="text-xl font-semibold mt-6 mb-3">Tirantes y moños para cimbra</h3>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Tirante tipo moño con rondana de neopreno:</strong> Elaborado con acero de alto carbón de 5.8 mm de diámetro, con capacidad de carga de 1,350 kg y resistencia máxima de 2,200 kg. El sello de neopreno evita filtraciones durante el colado.</li>
        <li><strong>Tirante tipo moño de 10 cm:</strong> Mismas especificaciones de resistencia, en presentación de atado para obras que requieren volumen.</li>
      </ul>

      <h3 class="text-xl font-semibold mt-6 mb-3">Banda de PVC para juntas de construcción</h3>
      <p class="mb-4">
        La banda de PVC negra ojillada es un sello retenedor de agua con bulbo central y laterales estriados, fabricada a base de cloruro de polivinilo. Indispensable en cisternas, muros de contención y cualquier estructura que requiera impermeabilidad en las obras de Querétaro.
      </p>

      <h3 class="text-xl font-semibold mt-6 mb-3">Viga H-20 para cimbra</h3>
      <p class="mb-4">
        Fabricada con madera de alta calidad y diseño robusto, la viga H-20 complementa el sistema de puntales para crear plataformas de cimbrado estables. Cuenta con tapón protector que aumenta su durabilidad, un detalle que las constructoras de Querétaro valoran especialmente en proyectos de larga duración.
      </p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Ventajas de comprar todos tus accesorios en un solo lugar</h2>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Logística simplificada:</strong> Un solo proveedor, una sola entrega, una sola factura. Desde Santiago de Querétaro cubrimos todo el estado.</li>
        <li><strong>Compatibilidad garantizada:</strong> Todos nuestros accesorios están diseñados para trabajar en conjunto con los puntales DFAC.</li>
        <li><strong>Asesoría integral:</strong> Nuestro equipo en Querétaro te ayuda a armar el paquete completo de materiales para tu sistema de cimbra.</li>
        <li><strong>Precios de paquete:</strong> Al adquirir puntales y accesorios en conjunto, accedes a mejores condiciones comerciales.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4">Disponibilidad en Querétaro y El Bajío</h2>
      <p class="mb-4">
        Todos los accesorios mencionados están disponibles de manera inmediata en nuestra bodega de Santiago de Querétaro. Realizamos entregas en toda la zona metropolitana, municipios del estado y la región de El Bajío. Solicita tu cotización completa y recibe todo lo que necesitas en un solo envío.
      </p>
    `,
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}
