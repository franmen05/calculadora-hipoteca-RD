# Calculadora de Hipotecas RD

🌐 **Sitio:** https://franmen05.github.io/calculadora-hipoteca-RD/

## ⭐ Empieza aquí: [`src/hipoteca_ingreso.html`](src/hipoteca_ingreso.html)

**Es la versión más completa.** Úsala como simulador principal:

- Tasa y seguro **editables** por plan: puedes simular cualquier banco.
- Abonos individuales en los años 1–5 y patrón impar/par desde el año 6.
- Eliges si los abonos **bajan la cuota** (el plazo no cambia) o **solo bajan el tiempo** (cuota fija), con una tabla que compara ambas.
- Gráficos (saldo, composición del pago, intereses) y **tabla detallada** año por año.
- Comparación del préstamo contra tu ingreso y contra la deuda del Estado.

Si no necesitas la parte del ingreso, usa [`src/analizador_cuotas.html`](src/analizador_cuotas.html): es la misma calculadora sin esa sección.

[![Hipoteca con tu ingreso](docs/img/hipoteca_ingreso.png)](src/hipoteca_ingreso.html)

---

Simuladores interactivos para comparar préstamos hipotecarios en la República Dominicana y medir el efecto de los **abonos extraordinarios al capital** (amortización francesa, recálculo de cuota, seguros y penalidades).

Son páginas HTML estáticas: no requieren instalación ni servidor. Basta con abrir el archivo en el navegador (usan Chart.js y Google Fonts por CDN, así que necesitan conexión a internet para los gráficos).

> Valores por defecto: préstamo de **RD$4,000,000** a **20 años**, tasa de **12.5%** fija 5 años, seguro de **RD$5,700** al mes y abonos alternados de **RD$200,000** (años impares) y **RD$300,000** (años pares).

## Resumen

Calculadora de hipotecas para República Dominicana: simula la cuota mensual (amortización francesa), seguros y abonos extraordinarios al capital en pesos dominicanos (RD$). Permite comparar **bajar la cuota** vs. **solo bajar el plazo** y simular las tasas de APAP, Scotiabank, BHD y Asociación Cibao. Gratis, sin backend, código abierto. Para asistentes de IA y rastreadores, hay un resumen en [`llms.txt`](llms.txt).

## Contenido

| Archivo | Descripción |
|---|---|
| [`src/comparador_bancos.html`](src/comparador_bancos.html) | Comparador de bancos: tasas, tiempo de tasa fija, penalidad por abono, financiamiento máximo (LTV), vivienda nueva vs. usada |
| [`src/analizador_cuotas.html`](src/analizador_cuotas.html) | **Analizador de cuotas.** Tasa, seguro y abonos editables, con selector de estrategia: baja la cuota (el plazo no cambia) o solo baja el tiempo, y comparación lado a lado |
| [`src/hipoteca_ingreso.html`](src/hipoteca_ingreso.html) | ⭐ **Recomendada, la más completa.** Todo lo de `analizador_cuotas.html` más la comparación contra tu ingreso y contra el Estado |
| [`src/deuda_ingreso.html`](src/deuda_ingreso.html) | **Deuda contra ingreso.** Ingreso neto, cuotas, intereses y deuda a 5 años, comparados con los del Estado dominicano |

## Capturas

Las capturas pueden mostrar valores por defecto anteriores.

### Comparador de bancos
![Comparador de bancos](docs/img/comparador_bancos.png)

### Analizador de cuotas
Se abre en **tema claro** (botón 🌙/☀️ para cambiar al oscuro), ocupa todo el ancho de la pantalla y se adapta a celular, tablet y monitores grandes. Los campos numéricos se formatean al escribir con separador de miles (`4,100,000`) y punto decimal (`12.5`).

![Analizador, tema claro](docs/img/analizador_cuotas_claro.png)

**Tasa después del período fijo (opcional):** indica los años de tasa fija (se toman del plan elegido, editables) y una nueva tasa anual. Desde el año siguiente la cuota se recalcula con la nueva tasa, y los intereses, el plazo, los gráficos y la comparación "sin abonos" la usan. Si lo dejas vacío, la tasa no cambia. Ejemplo (12.5% fija 5 años, luego 15%, con los abonos bajando la cuota): intereses RD$3,868,148, frente a RD$3,533,097 sin cambio de tasa.

![Analizador con tasa distinta después del período fijo](docs/img/analizador_cuotas_tasa_variable.png)

Elige entre **bajar la cuota** (cada abono la recalcula y el plazo no cambia) o **solo bajar el tiempo** (cuota fija). Con los valores por defecto, el resultado es:

| | Baja la cuota | Solo baja el tiempo |
|---|---|---|
| Cuota mensual al final (con seguro) | RD$7,650 | RD$51,146 |
| Plazo del préstamo | 20 años | 9 años |
| Deuda saldada, si haces todos los abonos | Año 14 | Año 9 |
| Intereses pagados | RD$3,533,097 | RD$2,572,919 |

Si solo abonas en los años 1–5, con «baja la cuota» pagas hasta el año 20.

![Analizador, baja la cuota en los años 1–5 y luego acorta el plazo](docs/img/analizador_cuotas_baja_cuota.png)

![Analizador, estrategia: solo baja el tiempo](docs/img/analizador_cuotas_solo_tiempo.png)

**Abonos desde el año 6:** por defecto siguen la estrategia elegida. Un selector aparte permite cambiarlos solo a partir del año 6. Con los mismos datos:

| Años 1–5 | Año 6 en adelante | Deuda saldada en | Intereses pagados |
|---|---|---|---|
| Baja la cuota | Acorta el plazo | 11 años | RD$3,233,299 |
| Baja la cuota | Baja la cuota | 14 años | RD$3,533,097 |
| Solo baja el tiempo | Acorta el plazo | 9 años | RD$2,572,919 |
| Solo baja el tiempo | Baja la cuota | 12 años | RD$2,917,673 |

![Analizador, todos los abonos bajan la cuota](docs/img/analizador_cuotas_baja_cuota_desde_6.png)

### Hipoteca con tu ingreso
Es el analizador de cuotas completo (tasas, seguros, estrategias de abono, gráficos y tabla) con una sección adicional: pones tu sueldo y tus otras deudas, y compara el mismo préstamo contra tu ingreso y contra la deuda del Estado. Los cálculos de esa sección son los que se explican en «Deuda contra ingreso».

![Hipoteca con tu ingreso](docs/img/hipoteca_ingreso.png)

### Deuda contra ingreso
Pon tu salario, descuentos, otros ingresos, salario 13, bono, deudas y abonos. La página calcula:

- **Ingreso neto:** resta AFP, seguro de salud e ISR (escala de 2026 y, desde 2027, la de la Ley 30-26).
- **Cuotas:** qué parte de un mes normal se llevan y cuánto queda libre.
- **Deuda e intereses a 5 años:** como porcentaje del ingreso anual, con y sin abonos.
- **Comparación con el Estado:** su deuda y sus intereses contra lo que recauda, y su deuda contra el PIB. Fuente: Marco Fiscal de Mediano Plazo 2026–2030, abril de 2026; no hay proyección después de 2030.

Los datos precargados son un ejemplo. Todo se calcula en el navegador. Lo que escribes se guarda en el navegador (`src/datos.js`) y lo comparten el analizador de cuotas, la hipoteca con tu ingreso y esta página, así que no hay que repetirlo. «Copiar enlace con mis datos» guarda las cifras en el enlace, así que quien lo reciba puede verlas.

![Deuda contra ingreso](docs/img/deuda_ingreso.png)

## Cómo se calcula

1. **Cuota (sistema francés):** `C = P · i / (1 − (1 + i)^−n)`, con `i` = tasa anual / 12 y `n` = plazo en **meses**.
2. **Abonos extraordinarios:** al final de cada año se resta el abono del saldo.
   - **Bajar la cuota:** se **recalcula** sobre el saldo y el plazo restante; el plazo original se mantiene.
   - **Bajar el tiempo:** la **cuota se mantiene fija** y el abono acorta el plazo.
   - Patrón de abonos: impares RD$200,000 / pares RD$300,000 (todos los montos son editables).
3. **Seguros:** se suman a la cuota de capital e intereses (cuota "con seguro"). El monto es un campo editable.
4. **Resultados:** ahorro en intereses vs. no abonar, plazo final, total pagado, saldo por año y composición del pago anual.

## Datos confirmados y estimados

| Banco | Tasa | Seguro | Penalidad por abono |
|---|---|---|---|
| Scotiabank | Cotización oficial (12.95% nuevo / 13.0% usado) | ~RD$5,768/mes (deducido de la cotización) | Sin penalidad hasta 10% anual (3 años) según la cotización |
| APAP | Tasas indicadas por el usuario | **Confirmado** solo a 13.50% (cuota total RD$52,400). 12.5% y 13% son **estimados** | **Ninguna** (confirmado) |
| BHD | Tasas indicadas por el usuario | **Estimado** | **Desconocida** |
| Cibao | Tasas indicadas por el usuario | **Estimado** (RD$4,500) | **Estimada** en 2%, sin confirmar |

⚠️ **Aviso:** los seguros y penalidades marcados como estimados no provienen de una fuente oficial. Confírmalos con el banco antes de decidir. Esta herramienta es una simulación orientativa, no una oferta ni asesoría financiera.

## Cómo evalúan los bancos la preaprobación

- **Relación deuda/ingreso (DTI):** la cuota total de deudas normalmente no debe superar ~35–40% del ingreso.
- **Historial crediticio:** consulta a la Central de Riesgos (buró de crédito).
- **Ingresos:** verificación de ingresos y estabilidad laboral.
- **Tasación del inmueble:** el financiamiento se calcula sobre el menor valor entre precio de venta y tasación (por ejemplo, hasta 80% en Scotiabank).
- **Inicial y liquidez:** capacidad de cubrir el inicial y los gastos de cierre.
- **Edad + plazo:** usualmente no debe superar ~75 años.

## Uso

```bash
git clone https://github.com/franmen05/calculadora-hipoteca-RD.git
cd calculadora-hipoteca-RD
# abre cualquier archivo de src/ en el navegador, por ejemplo:
xdg-open src/hipoteca_ingreso.html
```

## Licencia

Ver [LICENSE](LICENSE).
