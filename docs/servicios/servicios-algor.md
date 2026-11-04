# Catálogo de servicios de Algor

**Documento:** Oferta de servicios comunicada a visitantes del sitio web
**Empresa:** algor — Ingeniería de software · México
**Sitio analizado:** https://algor.mx
**Fecha de análisis:** 28 de octubre de 2026
**Última actualización:** 4 de noviembre de 2026
**Fuentes:** páginas `/`, `/servicios`, `/salesflow` y `/casos-de-uso`, contrastadas con el código fuente del sitio (`client/src`)

---

## 1. Resumen ejecutivo

Algor se presenta como un **socio tecnológico de extremo a extremo**: cubre desde la infraestructura física y el hardware hasta el software a la medida, los agentes de inteligencia artificial, el soporte continuo y la consultoría para dirección.

Su propuesta central es: **"Infraestructura, Software y Soporte como un solo ecosistema"**, sin delegar la responsabilidad a terceros. El mensaje recurrente es que desarrollan herramientas para los **procesos que el sistema administrativo (ERP) no cubre**, conectadas a lo que la empresa ya usa y entregadas en **semanas**, no meses.

La oferta se organiza en **cinco pilares de servicio** y **un producto empaquetado**:

| # | Servicio / producto | Naturaleza | Cliente objetivo |
|---|---|---|---|
| 1 | Software a la medida | Proyecto de desarrollo | Empresas con procesos propios o administrativos mal cubiertos |
| 2 | Inteligencia artificial aplicada | Proyecto / implementación | Empresas con atención, ventas, compras o inventarios intensivos en información |
| 3 | Consultoría C-Level | Asesoría estratégica | Dirección, dueños y comités / juntas directivas |
| 4 | **SalesFlow** | Producto SaaS / licencia mensual | Comercios, distribuidores y manufactureras que venden por WhatsApp |

---

## 2. Mapa de la oferta

```
ALGOR
│
├── 1. SOFTWARE A LA MEDIDA
│   ├── Desarrollo web
│   ├── Aplicaciones móviles
│   ├── Arquitecturas cloud escalables
│   ├── Herramientas para procesos propios de la empresa
│   ├── Herramientas satélite para procesos administrativos
│   ├── Integración con ERP / sistema administrativo
│   └── Integración con correo, WhatsApp, lectores de código e impresoras
│
├── 2. INTELIGENCIA ARTIFICIAL APLICADA
│   ├── Agentes entrenados con información de la empresa (RAG)
│   ├── Atención a clientes
│   ├── Búsqueda de productos en lenguaje natural
│   ├── Cotizaciones automáticas
│   ├── Compras e inventarios (sugerencias de reabastecimiento)
│   └── Integración a sistemas, canales y escalamiento a humanos
|
├── 3. CONSULTORÍA C-LEVEL
│   ├── Auditorías de arquitectura
│   ├── Estrategia tecnológica a largo plazo
│   └── CTO as a Service (CaaS)
│
└── 4. SALESFLOW (producto)
    ├── Agente de IA para WhatsApp
    ├── Bandeja de ventas para el vendedor
    ├── El Susurro (coordinación interna invisible al cliente)
    ├── Supervisión, SLA y métricas
    ├── Plataforma white-label / PWA
    └── Planes: Ágil · Operación Pro · Industrial
```

---

## 3. Servicios en detalle

### 3.1 Software a la medida

**Descripción oficial (página Servicios):**
> Desarrollo web, aplicaciones móviles y arquitecturas cloud escalables diseñadas para resolver tus cuellos de botella operativos.

**Qué incluye**

- Desarrollo de **aplicaciones web** y **aplicaciones móviles**.
- Diseño de **arquitecturas cloud escalables**.
- Construcción de herramientas para **procesos que solo existen en la empresa**: controles, autorizaciones, registros y acuerdos con clientes que no vienen en ningún sistema comercial.
- **Herramientas satélite** que se conectan al sistema administrativo existente para cubrir lo que el ERP no puede hacer.
- Intervención en **procesos administrativos de siempre** cuando el sistema actual se queda corto.
- Integración con: sistema administrativo / ERP, correo, WhatsApp, lectores de código, impresoras de etiquetas y otras fuentes de datos.
- Entrega de la mayoría de las herramientas **en semanas**.

**Procesos que el sitio declara haber resuelto**

| Área | Solución descrita |
|---|---|
| Recursos humanos | Permisos de entrada y salida para personal técnico que atiende garantías en sitio |
| Ventas | Localizador de productos por sus características físicas, una funcionalidad que un sistema administrativo tradicional no tiene; muestra existencias, precio, último costo y último proveedor en un clic |
| Tecnología | Control de activos de TI con responsables, ubicación e historial de cada equipo |
| Almacén | Recepción de mercancía con lector de códigos y actualización inmediata de existencias |
| Inventarios | Suite para inventarios cíclicos y generales: conteo con terminales Zebra y plataforma web para mermas y ajustes, con el balance en tiempo real |
| Compras | Órdenes de compra generadas directamente desde la factura XML del proveedor |
| Ventas | Cotizaciones con precios y existencias al momento, desde el celular del vendedor |
| Dirección | Tableros de indicadores actualizados durante el día, no al cierre de mes |

**Capacidades específicas mostradas en la página de inicio**

- **Recepción con pistola láser y códigos de barras:** etiquetas 1D/QR, visor de existencias multibodega sincronizado, alertas de mercancía dañada o sobrante.
- **Generador de órdenes de compra desde XML del SAT:** extracción de conceptos, detección de códigos del SAT, cotejo de precios contra lista autorizada y exportación al sistema administrativo.
- **Cotizadores web en línea:** catálogo con fotos y fichas técnicas, búsqueda instantánea, precios y existencias por sucursal, PDF formal y envío por WhatsApp.
- **Dashboards ejecutivos en tiempo real:** acceso móvil, cartera de crédito, resultados de inventarios cíclicos.
- **Monitores de venta en vivo, stock multialmacén, códigos de barras/logística y recepción en bodega con escáner.**

**Servicios evidenciados en la página de casos**

| Caso | Servicio implícito | Tecnologías mencionadas |
|---|---|---|
| Integración Aspel → ecosistema moderno sin downtime | Integración de sistemas legacy y sincronización en tiempo real | Python, SQL Server, Apache Kafka, Node.js, CDC |
| Reducción del 40 % en costos AWS | Optimización de infraestructura cloud, contenedores y CI/CD | AWS EC2, ECS, Terraform, Docker |
| Migración a PostgreSQL con 0 downtime | Migración de bases de datos de alto tráfico | Migración paralela, CDC |

---

### 3.2 Inteligencia artificial aplicada

**Descripción oficial:**
> Agentes entrenados con la información de tu empresa para atención a clientes, cotizaciones, búsqueda de productos y decisiones de compra, integrados a tus procesos y sistemas.

**Qué incluye**

- **Agentes de IA entrenados con el conocimiento de la empresa:** catálogos, políticas, manuales e historial de ventas.
- Agentes que **no responden con información de internet**, sino con la documentación y reglas del negocio.
- Integración al **sistema administrativo, WhatsApp u otro canal** que la empresa ya utilice.
- Consulta de existencias, generación de documentos y **registro de todas las acciones** realizadas por el agente.
- **Escalamiento a una persona** del equipo cuando el caso lo requiere, entregando todo el contexto recopilado.
- Implementación bajo las reglas, el tono de voz y las políticas definidas por la empresa.

**Procesos donde el sitio declara agentes en operación**

| Proceso | Capacidad del agente |
|---|---|
| Atención a clientes | Responde con la documentación de la empresa, no con información genérica de internet |
| Búsqueda de productos | Encuentra la pieza correcta a partir de una descripción en lenguaje natural, aunque el cliente no conozca la clave o el nombre exacto |
| Cotizaciones | Arma la cotización completa con precios y existencias reales, y entrega el PDF en la misma conversación |
| Compras e inventarios | Sugiere reabastecimiento a partir del comportamiento real de ventas y existencias |

**Ejemplo de uso comunicado:** un cliente describe un sello hidráulico por medidas y posición; el agente identifica la familia, encuentra la referencia en catálogo, cotiza con IVA, recupera los datos fiscales y envía la cotización formal en PDF, además de notificar al asesor.

---

### 3.3 Consultoría C-Level

**Descripción oficial:**
> Auditorías de arquitectura, estrategia tecnológica a largo plazo y servicios de CTO as a Service (CaaS) para tu junta directiva.

**Qué incluye**

- **Auditorías de arquitectura** de software e infraestructura.
- **Estrategia tecnológica a largo plazo**.
- **CTO as a Service (CaaS):** acompañamiento tecnológico para la junta directiva / dirección.
- **Diagnóstico inicial sin costo:** llamada de 30 minutos donde se revisa el proceso, se propone solución, tiempo e inversión aproximada.
- Evaluación de arquitectura actual y propuesta de solución escalable (oferta de la página de casos).
- **Dirección tecnológica por horas (CTO como servicio):** el sitio documenta como caso la fundación del área de TI de una pyme (mesa de soporte, licencias, activos y políticas básicas).

---

### 3.4 SalesFlow (producto de ventas por WhatsApp con IA)

**Descripción oficial:**
> Un centro de ventas por WhatsApp con inteligencia artificial, listo para operar.

SalesFlow es la aplicación empaquetada de las capacidades de software + IA de Algor, enfocada en el proceso de ventas. Atiende, encuentra el producto, cotiza y transfiere la conversación al asesor cuando toca cerrar.

#### 3.4.1 Agente de IA

- Atiende **24/7** y lleva **varias conversaciones simultáneas**.
- Busca en el catálogo a partir de **lenguaje natural**.
- **Arma y modifica el carrito** en tiempo real.
- **Cotiza al momento**, calculando totales e impuestos.
- **Lee la Constancia de Situación Fiscal (CSF)** y extrae los datos de facturación; valida la dirección de envío.
- **Entrega el pedido listo para cobrar** al vendedor, con carrito y resumen.

#### 3.4.2 Bandeja del vendedor

- Catálogo dentro del chat, con búsqueda por códigos incompletos o coincidencias parciales.
- Tarjetas de producto interactivas que el cliente agrega con un botón.
- **Cotización en PDF a un clic**, con logo, colores y datos bancarios de la empresa, enviada al WhatsApp del cliente.
- Respuestas rápidas para políticas, instrucciones de pago y mensajes frecuentes.
- **Copiloto de IA privado** para consultar fichas técnicas u objeciones sin que el cliente lo vea.

#### 3.4.3 El Susurro (función estrella)

- El coordinador puede **entrar a la misma conversación** mediante notas internas.
- Permite autorizar descuentos, compartir fichas técnicas o dar instrucciones **sin salir del chat**.
- Todo queda registrado junto con la conversación.
- **El cliente nunca ve las notas internas.**

#### 3.4.4 Supervisión y gerencia

- **Monitoreo en tiempo real** de conversaciones, responsables y estado de cada venta.
- **Métricas del embudo de IA:** chats absorbidos, transferidos y abandonados antes del relevo.
- **SLA automáticos y reasignación** de chats fríos o sin respuesta.
- **Productividad por vendedor:** tiempo de respuesta, tiempo en fila, tasa de cierre y descarte.

#### 3.4.5 Plataforma

- **Marca propia:** logo y paleta aplicados a cotizaciones PDF y correos.
- **Reglas de IA definidas por el cliente:** tono de voz, devoluciones, garantías.
- **Datos en la nube de la empresa:** historial, clientes y facturación permanecen aunque un asesor se vaya.
- **Aplicación web progresiva (PWA):** funciona como app nativa en celular y computadora.
- **Espacio aislado por empresa:** identidad, reglas y datos separados.

#### 3.4.6 Planes y precios publicados

| Plan | Perfil | Precio | Incluye |
|---|---|---|---|
| **Ágil** | Comercios locales o equipos que arrancan | Desde **$850 MXN/mes** | 1–3 asesores; agente con catálogo de hasta 500 productos; búsqueda y carritos en WhatsApp; sugerencias de productos; soporte estándar por WhatsApp y correo |
| **Operación Pro** | Distribuidores y equipos de venta activos | Desde **$1,850 MXN/mes** | 4–10 asesores; IA con jerga técnica; El Susurro; supervisión en vivo y SLA; catálogo ampliado y edición de carritos; capacitación y acompañamiento |
| **Industrial** | Catálogos masivos, manufactura y operación crítica | **Cotización a la medida** | Asesores y sucursales sin límite; integración con ERP (Aspel, SAP o bases propias); IA entrenada con manuales técnicos; servidor dedicado o nube privada; SLA contractual y soporte 24/7 |

**Nota comercial:** los precios son "desde" y de referencia según volumen; no se publican contratos forzosos.

---

## 4. Modelos de contratación observados

| Modelo | Servicio asociado | Característica |
|---|---|---|
| Proyecto a la medida | Software a la medida, IA aplicada, hardware y redes | Alcance por proceso, entregado en semanas |
| Iguala mensual | Soporte y mantenimiento | Mesa de ayuda, monitoreo, parches y atención de incidentes |
| Retainer / asesoría | Consultoría C-Level y CTO as a Service | Acompañamiento estratégico continuo para dirección |
| Licencia SaaS | SalesFlow | Planes mensuales Ágil y Operación Pro; Industrial a la medida |
| Diagnóstico gratuito | Todos | Llamada de 30 minutos con propuesta, tiempo e inversión aproximada |

---

## 5. Perfil de cliente al que se dirige

El contenido del sitio apunta a tres perfiles:

1. **Gerente de TI / líder técnico:** busca resolver integraciones, deuda técnica, infraestructura y procesos que el ERP no cubre. Le interesan arquitectura, integraciones, SLA y casos técnicos.
2. **Dueño o dirección general:** busca control, visibilidad y crecimiento sin contratar un área de tecnología completa. Le interesan resultados, dashboards, CTO as a Service y retorno.
3. **Equipo comercial / coordinación de ventas:** busca vender más por WhatsApp con control, trazabilidad y automatización. Es el perfil de SalesFlow.

---

## 6. Canales y llamada a la acción

- **Agendar llamada / demo:** `/contacto/agendar` (30 minutos, videollamada, sin compromiso).
- **Correo:** contacto@algor.mx
- **Teléfono publicado:** +52 (55) 1234 5678
- **Ubicación:** Monterrey, México (según aviso de privacidad); el sitio se identifica como "Ingeniería de software · México".
- **CTAs recurrentes:** "Platicar sobre mi proceso", "Agendar una llamada", "Agendar una demo", "Conocer SalesFlow", "Ver casos".

---

## 7. Conclusión

Algor comunica una oferta tecnológica integral y poco común en el mercado mexicano: **infraestructura + software a la medida + IA aplicada + soporte + consultoría estratégica**, con un producto vertical (SalesFlow) que empaqueta la parte de IA y ventas.

Sus servicios se pueden resumir en una frase tomada del propio sitio:

> **"Infraestructura, Software y Soporte como un solo ecosistema."**
