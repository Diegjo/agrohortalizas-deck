/* Agrohortalizas El Milagro — Landing page proposal deck
   Original design — editorial agricultural brand system */

const TYPE_SCALE = { display: 120, title: 72, subtitle: 44, body: 30, small: 24, micro: 20 };
const SPACING = { paddingTop: 100, paddingBottom: 96, paddingX: 110, titleGap: 48, itemGap: 28 };

const C = {
  cream: '#F4EFE3',
  paper: '#FAF6EC',
  ink: '#1C2218',
  forest: '#2E3F29',
  moss: '#4D5F3B',
  leaf: '#7A8A3E',
  earth: '#8B5A2B',
  tomato: '#B9412A',
  stone: '#A6A093',
  line: 'rgba(28,34,24,0.18)',
};

/* ---------- building blocks ---------- */

const SlideFrame = ({ bg = C.paper, fg = C.ink, children, style = {} }) => (
  <div style={{
    background: bg, color: fg, width: '100%', height: '100%',
    fontFamily: '"Inter", system-ui, sans-serif',
    position: 'relative', overflow: 'hidden', ...style,
  }}>{children}</div>
);

const Serif = ({ children, style = {} }) => (
  <span style={{ fontFamily: '"DM Serif Display", "Source Serif Pro", Georgia, serif', fontWeight: 400, ...style }}>{children}</span>
);

const Mono = ({ children, style = {} }) => (
  <span style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace', ...style }}>{children}</span>
);

const SlideChrome = ({ label, num, total, fg = C.ink }) => (
  <>
    <div style={{
      position: 'absolute', top: 44, left: SPACING.paddingX,
      display: 'flex', alignItems: 'center', gap: 14,
      fontSize: TYPE_SCALE.micro, letterSpacing: '0.18em', textTransform: 'uppercase',
      color: fg, opacity: 0.7,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
    }}>
      <span style={{ width: 8, height: 8, background: C.leaf, borderRadius: 2 }} />
      Agrohortalizas El Milagro · Propuesta Landing
    </div>
    <div style={{
      position: 'absolute', top: 44, right: SPACING.paddingX,
      fontSize: TYPE_SCALE.micro, letterSpacing: '0.14em',
      color: fg, opacity: 0.55,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
    }}>{String(num).padStart(2, '0')} / {String(total).padStart(2, '0')} — {label}</div>
  </>
);

// Image box — real photo (Unsplash, agricultural) with mono label overlay
const ImgBox = ({ label, height = '100%', width = '100%', tone = 'dark', note, src }) => {
  const dark = tone === 'dark';
  const fallbackBg = dark ? '#2E3F29' : '#E6DFCB';
  const stripe = dark ? 'rgba(255,255,255,0.05)' : 'rgba(28,34,24,0.06)';
  return (
    <div style={{
      width, height, background: fallbackBg,
      backgroundImage: src
        ? `url("${src}")`
        : `repeating-linear-gradient(135deg, transparent 0 14px, ${stripe} 14px 15px)`,
      backgroundSize: 'cover', backgroundPosition: 'center',
      position: 'relative',
    }}>
      {!src && (
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          fontFamily: '"JetBrains Mono", ui-monospace, monospace',
          color: dark ? 'rgba(244,239,227,0.85)' : 'rgba(28,34,24,0.6)',
          fontSize: 15, letterSpacing: '0.14em', textTransform: 'uppercase', textAlign: 'center', padding: 16,
        }}>
          <div>{label}</div>
          {note && <div style={{ fontSize: 11, marginTop: 6, opacity: 0.7, letterSpacing: '0.08em', textTransform: 'none' }}>{note}</div>}
        </div>
      )}
    </div>
  );
};

// Agricultural stock imagery — Unsplash (free license). Replace with brand photos.
const IMG = {
  fieldWide: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80',
  fieldMorning: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=80',
  harvest: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=1600&q=80',
  greenhouse: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1600&q=80',
  drip: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=1200&q=80',
  solar: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80',
  crates: 'https://images.unsplash.com/photo-1530982011887-3cc11cc85693?w=1200&q=80',
  workers: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1600&q=80',
  rows: 'https://images.unsplash.com/photo-1464454709131-ffd692591ee5?w=1600&q=80',
  // Historia timeline — matched to each milestone
  history1945: 'https://images.unsplash.com/photo-1704138031187-d56c8ed2e5bb?w=800&q=80',
  history1978: 'https://images.unsplash.com/photo-1682805107310-db541167f072?w=800&q=80',
  history2007: 'https://images.unsplash.com/photo-1768656089428-111196e0b1ab?w=800&q=80',
  history2013: 'https://images.unsplash.com/photo-1737943052554-2894fb46f3ad?w=800&q=80',
  history2026: 'https://images.unsplash.com/photo-1719020688858-f812336cf7aa?w=800&q=80',
};

// Per-product imagery — verified Unsplash CDN URLs (free license)
const PROD_IMG = {
  'Ajo': 'https://images.unsplash.com/photo-1628998092164-4365d9ed0d29?w=800&q=80',
  'Lechuga Romana': 'https://images.unsplash.com/photo-1759063376831-5be614726082?w=800&q=80',
  'Lechuga Orejona': 'https://images.unsplash.com/photo-1642346839761-7c0300ea019e?w=800&q=80',
  'Lechuga Sangría': 'https://images.unsplash.com/photo-1643262199591-e706972451fd?w=800&q=80',
  'Lechuga Italiana': 'https://images.unsplash.com/photo-1640958904159-51ae08bd3412?w=800&q=80',
  'Corazones de Lechuga': 'https://images.unsplash.com/photo-1450893979860-22a2c0a0518f?w=800&q=80',
  'Coliflor': 'https://images.unsplash.com/photo-1559394508-6adbbe6188d4?w=800&q=80',
  'Coliflor China': 'https://images.unsplash.com/photo-1756364050818-8139187db11b?w=800&q=80',
  'Alcachofa': 'https://images.unsplash.com/photo-1745284051601-7a913bc6eefe?w=800&q=80',
  'Apio': 'https://images.unsplash.com/photo-1737042686583-c84d3f5d356e?w=800&q=80',
  'Corazones de Apio': 'https://images.unsplash.com/photo-1633653745758-7ef9d5b95f0f?w=800&q=80',
  'Maíz forrajero': 'https://images.unsplash.com/photo-1723645013435-c3c8948faf59?w=800&q=80',
};

/* ============================================================
   SLIDES
   ============================================================ */

// 01 — COVER
const Cover = ({ num, total }) => (
  <SlideFrame bg={C.forest} fg={C.cream}>
    {/* background image */}
    <div style={{ position: 'absolute', inset: 0 }}>
      <ImgBox src={IMG.fieldMorning} tone="dark" />
    </div>
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(46,63,41,0.55) 0%, rgba(28,34,24,0.78) 70%, rgba(28,34,24,0.95) 100%)' }} />
    <SlideChrome label="Cover" num={num} total={total} fg={C.cream} />
    <div style={{
      position: 'absolute', left: SPACING.paddingX, right: SPACING.paddingX,
      bottom: SPACING.paddingBottom,
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 14, marginBottom: 44,
        fontSize: TYPE_SCALE.small, letterSpacing: '0.2em', textTransform: 'uppercase',
        fontFamily: '"JetBrains Mono", ui-monospace, monospace', opacity: 0.85,
      }}>
        <span style={{ width: 36, height: 1, background: C.cream, opacity: 0.8 }} />
        Propuesta de rediseño · 2026
      </div>
      <div style={{ fontSize: TYPE_SCALE.display, lineHeight: 0.92, letterSpacing: '-0.02em', marginBottom: 36 }}>
        <Serif>Una nueva<br/>landing page para<br/><em style={{ color: '#D9C98B', fontStyle: 'italic' }}>El Milagro.</em></Serif>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: `1px solid rgba(244,239,227,0.25)`, paddingTop: 28 }}>
        <div style={{ fontSize: TYPE_SCALE.body, maxWidth: 760, lineHeight: 1.35, opacity: 0.9 }}>
          De un sitio informativo a una presencia digital a la altura de 80 años de historia agrícola.
        </div>
        <div style={{ fontSize: TYPE_SCALE.small, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.12em', opacity: 0.75, textAlign: 'right' }}>
          Preparado para<br/><span style={{ color: C.cream }}>Agrohortalizas El Milagro S.A. de C.V.</span>
        </div>
      </div>
    </div>
  </SlideFrame>
);

// 02 — THE BRIEF
const Brief = ({ num, total }) => (
  <SlideFrame>
    <SlideChrome label="El Proyecto" num={num} total={total} />
    <div style={{ paddingTop: SPACING.paddingTop + 40, paddingLeft: SPACING.paddingX, paddingRight: SPACING.paddingX, height: '100%', boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 100 }}>
      <div>
        <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.moss, marginBottom: 32 }}>01 · El Proyecto</div>
        <div style={{ fontSize: TYPE_SCALE.title, lineHeight: 1.04, letterSpacing: '-0.015em' }}>
          <Serif>Un sitio que cuente la historia de cuatro generaciones —</Serif>
          <Serif style={{ color: C.moss }}>no sólo un folleto digital.</Serif>
        </div>
      </div>
      <div style={{ alignSelf: 'end', paddingBottom: 40 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, borderTop: `1px solid ${C.line}`, paddingTop: 36 }}>
          <div>
            <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.16em', textTransform: 'uppercase', color: C.stone, marginBottom: 10 }}>Cliente</div>
            <div style={{ fontSize: TYPE_SCALE.body, lineHeight: 1.3 }}>Agrohortalizas<br/>El Milagro</div>
          </div>
          <div>
            <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.16em', textTransform: 'uppercase', color: C.stone, marginBottom: 10 }}>Alcance</div>
            <div style={{ fontSize: TYPE_SCALE.body, lineHeight: 1.3 }}>Rediseño<br/>landing page</div>
          </div>
          <div>
            <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.16em', textTransform: 'uppercase', color: C.stone, marginBottom: 10 }}>Plazo</div>
            <div style={{ fontSize: TYPE_SCALE.body, lineHeight: 1.3 }}>6 semanas</div>
          </div>
          <div>
            <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.16em', textTransform: 'uppercase', color: C.stone, marginBottom: 10 }}>Idiomas</div>
            <div style={{ fontSize: TYPE_SCALE.body, lineHeight: 1.3 }}>Español · Inglés</div>
          </div>
        </div>
      </div>
    </div>
  </SlideFrame>
);

// 03 — DIAGNÓSTICO
const Diagnostico = ({ num, total }) => {
  const issues = [
    { t: 'Jerarquía confusa', d: 'Los títulos y subtítulos compiten por atención; el usuario no sabe qué es principal.' },
    { t: 'Densidad de texto', d: 'Párrafos largos en secciones críticas desplazan los mensajes clave del hero.' },
    { t: 'Producto invisible', d: 'Las hortalizas —lo que se vende— aparecen sin fotos dominantes ni fichas.' },
    { t: 'Identidad diluida', d: 'La marca "Señor Sabor" y los 80 años de historia no se destacan visualmente.' },
    { t: 'Sin llamadas claras', d: 'La acción de contacto compite con bloques decorativos y listados extensos.' },
    { t: 'Mobile no priorizado', d: 'Layouts pensados para escritorio pierden estructura en pantallas pequeñas.' },
  ];
  return (
    <SlideFrame>
      <SlideChrome label="Diagnóstico" num={num} total={total} />
      <div style={{ padding: `${SPACING.paddingTop + 40}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`, height: '100%', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 52 }}>
          <div style={{ fontSize: TYPE_SCALE.title, lineHeight: 1.02, letterSpacing: '-0.015em', maxWidth: 1100 }}>
            <Serif>Seis fricciones en el sitio actual.</Serif>
          </div>
          <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.moss }}>02 · Diagnóstico</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48, borderTop: `1px solid ${C.line}`, paddingTop: 40 }}>
          {issues.map((it, i) => (
            <div key={i}>
              <div style={{ fontSize: TYPE_SCALE.small, fontFamily: '"JetBrains Mono", ui-monospace, monospace', color: C.tomato, marginBottom: 14, letterSpacing: '0.1em' }}>{String(i+1).padStart(2,'0')}</div>
              <div style={{ fontSize: 36, lineHeight: 1.15, marginBottom: 14 }}><Serif>{it.t}</Serif></div>
              <div style={{ fontSize: TYPE_SCALE.small, lineHeight: 1.45, color: 'rgba(28,34,24,0.7)' }}>{it.d}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
};

// 04 — AUDIENCIAS
const Audiencias = ({ num, total }) => {
  const aud = [
    { tag: 'B2B · 55%', t: 'Compradores mayoristas', d: 'Cadenas de autoservicio, distribuidores, HoReCa que requieren fichas técnicas, volúmenes y certificaciones.' },
    { tag: 'B2B · 25%', t: 'Compradores internacionales', d: 'Brokers y retail de exportación que validan trazabilidad, Primus GFS y capacidad de empaque responsable.' },
    { tag: 'B2C · 15%', t: 'Consumidor final', d: 'Familias que buscan la marca Señor Sabor en tienda y quieren conocer el origen del producto.' },
    { tag: 'RRHH · 5%', t: 'Talento y comunidad', d: 'Candidatos, proveedores locales y aliados sociales que evalúan la cultura de la empresa.' },
  ];
  return (
    <SlideFrame>
      <SlideChrome label="Audiencias" num={num} total={total} />
      <div style={{ padding: `${SPACING.paddingTop + 40}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`, height: '100%', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 56 }}>
          <div style={{ fontSize: TYPE_SCALE.title, lineHeight: 1.02, letterSpacing: '-0.015em', maxWidth: 1300 }}>
            <Serif>Cuatro audiencias, una sola página.</Serif>
          </div>
          <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.moss }}>03 · Audiencias</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 }}>
          {aud.map((a, i) => (
            <div key={i} style={{ borderTop: `2px solid ${C.ink}`, paddingTop: 28, minHeight: 440, display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.12em', color: C.earth, marginBottom: 80 }}>{a.tag}</div>
              <div style={{ fontSize: 40, lineHeight: 1.08, marginBottom: 20 }}><Serif>{a.t}</Serif></div>
              <div style={{ fontSize: TYPE_SCALE.small, lineHeight: 1.45, color: 'rgba(28,34,24,0.72)' }}>{a.d}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
};

// 05 — PRINCIPIOS
const Principios = ({ num, total }) => {
  const ps = [
    { k: 'I', t: 'Producto al frente', d: 'La hortaliza —ajo, apio, lechuga, coliflor— es la heroína visual. Fotografía en macro, sobre superficies naturales.' },
    { k: 'II', t: 'Tierra y tiempo', d: 'Paleta cálida, tipografía editorial y ritmo pausado que transmiten 80 años de oficio familiar.' },
    { k: 'III', t: 'Evidencia, no adjetivos', d: 'Cifras concretas —300 ha, 350 colaboradores, 412 paneles solares— reemplazan el lenguaje genérico.' },
    { k: 'IV', t: 'Accesible y bilingüe', d: 'AA de contraste, navegación por teclado y conmutador ES/EN pensado para el comprador internacional.' },
  ];
  return (
    <SlideFrame bg={C.cream}>
      <SlideChrome label="Principios" num={num} total={total} />
      <div style={{ padding: `${SPACING.paddingTop + 40}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`, height: '100%', boxSizing: 'border-box' }}>
        <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.moss, marginBottom: 28 }}>04 · Principios de Diseño</div>
        <div style={{ fontSize: TYPE_SCALE.title, lineHeight: 1.02, letterSpacing: '-0.015em', marginBottom: 72, maxWidth: 1400 }}>
          <Serif>Cuatro principios guían cada decisión.</Serif>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 36 }}>
          {ps.map((p, i) => (
            <div key={i}>
              <div style={{ fontSize: 88, fontFamily: '"DM Serif Display", Georgia, serif', fontStyle: 'italic', color: C.leaf, lineHeight: 1, marginBottom: 24 }}>{p.k}</div>
              <div style={{ fontSize: 34, lineHeight: 1.12, marginBottom: 18 }}><Serif>{p.t}</Serif></div>
              <div style={{ fontSize: TYPE_SCALE.small, lineHeight: 1.45, color: 'rgba(28,34,24,0.72)' }}>{p.d}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
};

// 06 — SISTEMA VISUAL
const Sistema = ({ num, total }) => {
  const swatches = [
    { name: 'Bosque', hex: '#2E3F29', use: 'Fondo oscuro · hero' },
    { name: 'Musgo', hex: '#4D5F3B', use: 'Secundario · botones' },
    { name: 'Hoja', hex: '#7A8A3E', use: 'Acento · detalles' },
    { name: 'Crema', hex: '#F4EFE3', use: 'Base clara · lienzo' },
    { name: 'Tierra', hex: '#8B5A2B', use: 'Alerta cálida · CTA' },
    { name: 'Tinta', hex: '#1C2218', use: 'Texto principal' },
  ];
  return (
    <SlideFrame>
      <SlideChrome label="Sistema Visual" num={num} total={total} />
      <div style={{ padding: `${SPACING.paddingTop + 40}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`, height: '100%', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 48 }}>
          <div style={{ fontSize: TYPE_SCALE.title, lineHeight: 1.02, letterSpacing: '-0.015em' }}>
            <Serif>Paleta & tipografía.</Serif>
          </div>
          <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.moss }}>05 · Sistema Visual</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 60, alignItems: 'stretch' }}>
          {/* Palette */}
          <div>
            <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.16em', textTransform: 'uppercase', color: C.stone, marginBottom: 18 }}>Paleta</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
              {swatches.map((s, i) => (
                <div key={i}>
                  <div style={{ background: s.hex, height: 150, borderRadius: 2, marginBottom: 12, border: s.hex === '#F4EFE3' ? `1px solid ${C.line}` : 'none' }} />
                  <div style={{ fontSize: 22, marginBottom: 2 }}><Serif>{s.name}</Serif></div>
                  <div style={{ fontSize: 14, fontFamily: '"JetBrains Mono", ui-monospace, monospace', color: C.stone, letterSpacing: '0.08em' }}>{s.hex}</div>
                  <div style={{ fontSize: 14, color: 'rgba(28,34,24,0.6)', marginTop: 4 }}>{s.use}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Type */}
          <div>
            <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.16em', textTransform: 'uppercase', color: C.stone, marginBottom: 18 }}>Tipografía</div>
            <div style={{ borderTop: `1px solid ${C.line}`, paddingTop: 20, marginBottom: 24 }}>
              <div style={{ fontSize: 15, fontFamily: '"JetBrains Mono", ui-monospace, monospace', color: C.stone, letterSpacing: '0.1em', marginBottom: 10 }}>DISPLAY · DM SERIF DISPLAY</div>
              <div style={{ fontSize: 92, lineHeight: 0.95 }}><Serif>Ajo<em style={{ fontStyle: 'italic', color: C.moss }}> y apio</em></Serif></div>
            </div>
            <div style={{ borderTop: `1px solid ${C.line}`, paddingTop: 20, marginBottom: 24 }}>
              <div style={{ fontSize: 15, fontFamily: '"JetBrains Mono", ui-monospace, monospace', color: C.stone, letterSpacing: '0.1em', marginBottom: 10 }}>CUERPO · INTER</div>
              <div style={{ fontSize: 26, lineHeight: 1.35 }}>Cuatro generaciones cultivando la tierra de Corregidora con el mismo compromiso que en 1945.</div>
            </div>
            <div style={{ borderTop: `1px solid ${C.line}`, paddingTop: 20 }}>
              <div style={{ fontSize: 15, fontFamily: '"JetBrains Mono", ui-monospace, monospace', color: C.stone, letterSpacing: '0.1em', marginBottom: 10 }}>MONO · JETBRAINS MONO</div>
              <div style={{ fontSize: 22, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.04em' }}>PRIMUS-GFS · EST. 1945 · 300 HA</div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

// 07 — ARQUITECTURA
const Arquitectura = ({ num, total }) => {
  const secs = [
    { n: '01', t: 'Hero', d: 'Nombre + promesa + CTA primario. Video de campo al fondo.' },
    { n: '02', t: 'Historia', d: 'Línea de tiempo 1945 → 2026 con hitos de las 4 generaciones.' },
    { n: '03', t: 'Productos', d: 'Grid editorial de 10 hortalizas con fichas individuales.' },
    { n: '04', t: 'Señor Sabor', d: 'Módulo de marca patentada: empaque, presencia en anaquel.' },
    { n: '05', t: 'Sustentabilidad', d: 'Paneles, riego por goteo, reforestación. Cifras grandes.' },
    { n: '06', t: 'Certificaciones', d: 'Primus GFS, Responsible Forestry, trazabilidad de exportación.' },
    { n: '07', t: 'Responsabilidad Social', d: '17 aliados comunitarios organizados por categoría.' },
    { n: '08', t: 'Contacto', d: 'Formulario B2B + canal B2C + ubicación en Querétaro.' },
  ];
  return (
    <SlideFrame bg={C.cream}>
      <SlideChrome label="Arquitectura" num={num} total={total} />
      <div style={{ padding: `${SPACING.paddingTop + 40}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`, height: '100%', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 52 }}>
          <div style={{ fontSize: TYPE_SCALE.title, lineHeight: 1.02, letterSpacing: '-0.015em' }}>
            <Serif>Ocho secciones, en este orden.</Serif>
          </div>
          <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.moss }}>06 · Arquitectura</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 }}>
          {secs.map((s, i) => (
            <div key={i} style={{ borderTop: `1px solid ${C.ink}`, paddingTop: 22, paddingBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 14 }}>
                <div style={{ fontSize: 15, fontFamily: '"JetBrains Mono", ui-monospace, monospace', color: C.earth, letterSpacing: '0.08em' }}>{s.n}</div>
                <div style={{ fontSize: 34, lineHeight: 1.05 }}><Serif>{s.t}</Serif></div>
              </div>
              <div style={{ fontSize: TYPE_SCALE.small, lineHeight: 1.4, color: 'rgba(28,34,24,0.72)' }}>{s.d}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
};

// 08 — HERO MOCKUP
const Hero = ({ num, total }) => (
  <SlideFrame bg={C.ink}>
    <SlideChrome label="Hero" num={num} total={total} fg={C.cream} />
    <div style={{ padding: `${SPACING.paddingTop + 40}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`, height: '100%', boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '340px 1fr', gap: 60, color: C.cream }}>
      <div>
        <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.leaf, marginBottom: 28 }}>07 · Sección Hero</div>
        <div style={{ fontSize: 56, lineHeight: 1.04, marginBottom: 28, letterSpacing: '-0.01em' }}><Serif>Primera pantalla.</Serif></div>
        <div style={{ fontSize: TYPE_SCALE.small, lineHeight: 1.5, opacity: 0.75, marginBottom: 40 }}>
          Video silencioso de un campo al amanecer como fondo. Tipografía grande en serif, CTA primario a productos y secundario a contacto mayorista.
        </div>
        <div style={{ borderTop: `1px solid rgba(244,239,227,0.2)`, paddingTop: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontFamily: '"JetBrains Mono", ui-monospace, monospace', opacity: 0.65, letterSpacing: '0.08em', padding: '6px 0' }}><span>Anclaje</span><span>100vh</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontFamily: '"JetBrains Mono", ui-monospace, monospace', opacity: 0.65, letterSpacing: '0.08em', padding: '6px 0' }}><span>Fondo</span><span>Video loop</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontFamily: '"JetBrains Mono", ui-monospace, monospace', opacity: 0.65, letterSpacing: '0.08em', padding: '6px 0' }}><span>CTAs</span><span>Primario + sec.</span></div>
        </div>
      </div>
      {/* Mockup */}
      <div style={{ background: '#0F140C', borderRadius: 6, border: `1px solid rgba(244,239,227,0.12)`, overflow: 'hidden', position: 'relative' }}>
        {/* browser chrome */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 18px', borderBottom: `1px solid rgba(244,239,227,0.08)` }}>
          <span style={{ width: 10, height: 10, borderRadius: 5, background: '#3A4432' }} />
          <span style={{ width: 10, height: 10, borderRadius: 5, background: '#3A4432' }} />
          <span style={{ width: 10, height: 10, borderRadius: 5, background: '#3A4432' }} />
          <div style={{ marginLeft: 18, fontSize: 14, fontFamily: '"JetBrains Mono", ui-monospace, monospace', opacity: 0.5 }}>agrohortalizaselmilagro.com</div>
        </div>
        {/* site */}
        <div style={{ position: 'relative', height: 'calc(100% - 45px)' }}>
          <ImgBox src={IMG.fieldWide} tone="dark" />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(15,20,12,0.45) 0%, rgba(15,20,12,0.15) 35%, rgba(15,20,12,0.9) 100%)' }} />
          {/* nav */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '28px 44px', color: C.cream }}>
            <div style={{ fontSize: 20, letterSpacing: '0.06em' }}><Serif>El Milagro</Serif></div>
            <div style={{ display: 'flex', gap: 28, fontSize: 14, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.9 }}>
              <span>Historia</span><span>Productos</span><span>Sustentabilidad</span><span>Contacto</span><span style={{ opacity: 0.6 }}>ES / EN</span>
            </div>
          </div>
          {/* hero text */}
          <div style={{ position: 'absolute', left: 44, right: 44, bottom: 40, color: C.cream }}>
            <div style={{ fontSize: 16, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.8, marginBottom: 20 }}>Querétaro · Desde 1945</div>
            <div style={{ fontSize: 84, lineHeight: 0.95, marginBottom: 28, letterSpacing: '-0.02em' }}>
              <Serif>De nuestra tierra</Serif><br/><Serif style={{ fontStyle: 'italic', color: '#D9C98B' }}>a tu mesa.</Serif>
            </div>
            <div style={{ display: 'flex', gap: 16 }}>
              <div style={{ padding: '16px 28px', background: C.cream, color: C.ink, fontSize: 17, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Ver productos →</div>
              <div style={{ padding: '16px 28px', border: `1px solid rgba(244,239,227,0.4)`, fontSize: 17, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Contacto mayorista</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideFrame>
);

// 09 — HISTORIA
const Historia = ({ num, total }) => {
  const hits = [
    { y: '1945', t: 'Rancho Vanegas', d: 'Primera generación funda el negocio familiar en Corregidora.', img: IMG.history1945 },
    { y: '1978', t: 'Rancho El Milagro', d: 'Adquisición de 75 hectáreas. Se prepara la tierra desde cero.', img: IMG.history1978 },
    { y: '2007', t: 'Marca Señor Sabor', d: 'Se funda Agrohortalizas El Milagro y se registra la marca.', img: IMG.history2007 },
    { y: '2013', t: 'Primus GFS', d: 'Certificación internacional en inocuidad alimentaria.', img: IMG.history2013 },
    { y: '2026', t: '4ª generación · 300 ha', d: '350 colaboradores, abasto nacional e internacional.', img: IMG.history2026 },
  ];
  return (
    <SlideFrame>
      <SlideChrome label="Historia" num={num} total={total} />
      <div style={{ padding: `${SPACING.paddingTop + 40}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`, height: '100%', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 48 }}>
          <div style={{ fontSize: TYPE_SCALE.title, lineHeight: 1.02, letterSpacing: '-0.015em', maxWidth: 1400 }}>
            <Serif>Ochenta años en una línea de tiempo.</Serif>
          </div>
          <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.moss }}>08 · Historia</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 20 }}>
          {hits.map((h, i) => (
            <div key={i}>
              <div style={{ height: 220, background: `url("${h.img}") center/cover, #2E3F29`, position: 'relative', marginBottom: 20, filter: 'saturate(0.9)' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(28,34,24,0) 40%, rgba(28,34,24,0.7) 100%)' }} />
                <div style={{ position: 'absolute', bottom: 14, left: 16, fontSize: 15, fontFamily: '"JetBrains Mono", ui-monospace, monospace', color: C.cream, letterSpacing: '0.1em', opacity: 0.9 }}>{String(i+1).padStart(2,'0')}</div>
              </div>
              <div style={{ borderTop: `1px solid ${C.ink}`, paddingTop: 18 }}>
                <div style={{ width: 12, height: 12, background: i === 4 ? C.tomato : C.moss, borderRadius: 6, marginBottom: 18 }} />
                <div style={{ fontSize: 48, lineHeight: 1, marginBottom: 12, color: C.earth, fontFamily: '"DM Serif Display", serif' }}>{h.y}</div>
                <div style={{ fontSize: 28, lineHeight: 1.1, marginBottom: 10 }}><Serif>{h.t}</Serif></div>
                <div style={{ fontSize: TYPE_SCALE.small, lineHeight: 1.4, color: 'rgba(28,34,24,0.7)' }}>{h.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
};

// 10 — PRODUCTOS
const Productos = ({ num, total }) => {
  const prods = [
    'Ajo', 'Lechuga Romana', 'Lechuga Orejona', 'Lechuga Sangría',
    'Lechuga Italiana', 'Corazones de Lechuga', 'Coliflor', 'Coliflor China',
    'Alcachofa', 'Apio', 'Corazones de Apio', 'Maíz forrajero',
  ];
  return (
    <SlideFrame bg={C.paper}>
      <SlideChrome label="Productos" num={num} total={total} />
      <div style={{ padding: `${SPACING.paddingTop + 40}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`, height: '100%', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 42 }}>
          <div>
            <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.moss, marginBottom: 20 }}>09 · Productos</div>
            <div style={{ fontSize: TYPE_SCALE.title, lineHeight: 1.02, letterSpacing: '-0.015em' }}>
              <Serif>Doce fichas, un mismo ritmo.</Serif>
            </div>
          </div>
          <div style={{ fontSize: TYPE_SCALE.small, maxWidth: 480, lineHeight: 1.4, color: 'rgba(28,34,24,0.7)' }}>
            Cada producto con su foto macro, temporada, variedades y presentaciones de empaque. Filtros por categoría para compradores mayoristas.
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gridTemplateRows: 'repeat(2, 1fr)', gap: 16, height: 580 }}>
          {prods.map((p, i) => (
            <div key={i} style={{ position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', color: C.cream, background: '#2E3F29' }}>
              <div style={{ position: 'absolute', inset: 0, background: `url("${PROD_IMG[p]}") center/cover` }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(15,20,12,0.1) 0%, rgba(15,20,12,0.2) 55%, rgba(15,20,12,0.88) 100%)' }} />
              <div style={{ position: 'absolute', top: 14, left: 16, fontSize: 13, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.1em', color: 'rgba(244,239,227,0.8)' }}>{String(i+1).padStart(2,'0')}</div>
              <div style={{ position: 'relative', padding: 16, fontSize: 26, lineHeight: 1.05 }}><Serif>{p}</Serif></div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
};

// 11 — SUSTENTABILIDAD
const Sustentabilidad = ({ num, total }) => (
  <SlideFrame bg={C.forest} fg={C.cream}>
    <SlideChrome label="Sustentabilidad" num={num} total={total} fg={C.cream} />
    <div style={{ padding: `${SPACING.paddingTop + 40}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`, height: '100%', boxSizing: 'border-box' }}>
      <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.leaf, marginBottom: 28 }}>10 · Sustentabilidad</div>
      <div style={{ fontSize: TYPE_SCALE.title, lineHeight: 1.02, letterSpacing: '-0.015em', marginBottom: 80, maxWidth: 1500 }}>
        <Serif>La evidencia, en <em style={{ fontStyle: 'italic', color: '#D9C98B' }}>cifras grandes.</em></Serif>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 40, borderTop: `1px solid rgba(244,239,227,0.22)`, paddingTop: 42 }}>
        {[
          { big: '412', unit: 'paneles solares', d: '580 Wp c/u. Tarifa bidireccional y monitoreo que cubren el consumo eléctrico.',
            icon: (<svg viewBox="0 0 64 64" fill="none" stroke="#D9C98B" strokeWidth="1.6"><circle cx="32" cy="32" r="8"/><path d="M32 6v10M32 48v10M6 32h10M48 32h10M14 14l7 7M43 43l7 7M50 14l-7 7M21 43l-7 7"/></svg>) },
          { big: '95%', unit: 'eficiencia de riego', d: 'Riego por goteo con coeficiente de uniformidad superior al 90%.',
            icon: (<svg viewBox="0 0 64 64" fill="none" stroke="#D9C98B" strokeWidth="1.6"><path d="M32 8c-8 12-14 20-14 28a14 14 0 0 0 28 0c0-8-6-16-14-28z"/><path d="M26 38c0 3 2 6 6 6"/></svg>) },
          { big: '403', unit: 'árboles plantados', d: '305 jacarandas y 98 pirules: 10 jacarandas absorben CO₂ de 1,619 autos.',
            icon: (<svg viewBox="0 0 64 64" fill="none" stroke="#D9C98B" strokeWidth="1.6"><path d="M32 8c-7 4-10 10-10 16 0 6 4 10 10 10s10-4 10-10c0-6-3-12-10-16z"/><path d="M32 34v22M24 56h16"/></svg>) },
          { big: '100%', unit: 'empaque certificado', d: 'Responsible Forestry Certified — conservación de bosques y biodiversidad.',
            icon: (<svg viewBox="0 0 64 64" fill="none" stroke="#D9C98B" strokeWidth="1.6"><path d="M12 20l20-10 20 10v24l-20 10-20-10z"/><path d="M12 20l20 10 20-10M32 30v24"/></svg>) },
        ].map((m, i) => (
          <div key={i}>
            <div style={{ width: 56, height: 56, marginBottom: 20 }}>{m.icon}</div>
            <div style={{ fontSize: 128, lineHeight: 0.92, letterSpacing: '-0.03em', marginBottom: 12 }}><Serif>{m.big}</Serif></div>
            <div style={{ fontSize: TYPE_SCALE.small, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.12em', textTransform: 'uppercase', color: C.leaf, marginBottom: 18 }}>{m.unit}</div>
            <div style={{ fontSize: TYPE_SCALE.small, lineHeight: 1.45, opacity: 0.85 }}>{m.d}</div>
          </div>
        ))}
      </div>
    </div>
  </SlideFrame>
);

// 12 — RESPONSABILIDAD SOCIAL
const Responsabilidad = ({ num, total }) => {
  const groups = [
    { cat: 'Salud', list: ['Hospital Infantil Teletón de Oncología', 'Cruz Roja Mexicana', 'ISSSTE', 'Secretaría de Salud de Querétaro'] },
    { cat: 'Comunidades religiosas', list: ['Parroquia de la Inmaculada Concepción', 'Monasterio de la Santísima Trinidad', 'Convento de Santo Domingo', 'Templo del Carmen', 'Seminario Conciliar de Querétaro', 'Legionarios de Cristo'] },
    { cat: 'Asistencia social', list: ['Fundación Nutrición y Vida A.C.', 'Unión de Minusválidos', 'Grupo Reto Querétaro', 'Centro de Protección de Ancianos', 'Hogares Providencia', 'DIF Estatal · DIF Municipal'] },
  ];
  return (
    <SlideFrame>
      <SlideChrome label="Responsabilidad Social" num={num} total={total} />
      <div style={{ padding: `${SPACING.paddingTop + 40}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`, height: '100%', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 56 }}>
          <div style={{ fontSize: TYPE_SCALE.title, lineHeight: 1.02, letterSpacing: '-0.015em', maxWidth: 1400 }}>
            <Serif>17 aliados, tres frentes.</Serif>
          </div>
          <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.moss }}>11 · Compromiso social</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48 }}>
          {groups.map((g, i) => (
            <div key={i} style={{ borderTop: `2px solid ${C.earth}`, paddingTop: 24 }}>
              <div style={{ fontSize: 36, marginBottom: 26 }}><Serif>{g.cat}</Serif></div>
              <div>
                {g.list.map((item, j) => (
                  <div key={j} style={{ fontSize: TYPE_SCALE.small, padding: '14px 0', borderBottom: `1px solid ${C.line}`, lineHeight: 1.3 }}>{item}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
};

// 13 — CERTIFICACIONES
const Certificaciones = ({ num, total }) => (
  <SlideFrame bg={C.cream}>
    <SlideChrome label="Certificaciones" num={num} total={total} />
    <div style={{ padding: `${SPACING.paddingTop + 40}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`, height: '100%', boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 80, alignItems: 'center' }}>
      <div>
        <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.moss, marginBottom: 28 }}>12 · Certificaciones</div>
        <div style={{ fontSize: TYPE_SCALE.title, lineHeight: 1.02, letterSpacing: '-0.015em', marginBottom: 36 }}>
          <Serif>Certificados desde <em style={{ fontStyle: 'italic', color: C.moss }}>2013.</em></Serif>
        </div>
        <div style={{ fontSize: TYPE_SCALE.body, lineHeight: 1.4, maxWidth: 640, color: 'rgba(28,34,24,0.8)' }}>
          Primus GFS reconocido por la GFSI para rancho y cuadrillas de cosecha de apio, lechuga romana, orejona, italiana, coliflor y coliflor china.
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {[
          { tag: 'INOCUIDAD', t: 'Primus GFS', y: 'Desde 2013' },
          { tag: 'EMPAQUE', t: 'Responsible Forestry', y: 'Vigente' },
          { tag: 'DD.HH.', t: 'Código interno', y: 'Vigente' },
          { tag: 'RIEGO', t: 'Agua de pozo profundo', y: 'Monitoreado' },
        ].map((c, i) => (
          <div key={i} style={{ background: '#FFFFFF', border: `1px solid ${C.line}`, padding: 32, minHeight: 220, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 14, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.16em', color: C.earth }}>{c.tag}</div>
            <div>
              <div style={{ fontSize: 36, lineHeight: 1.05, marginBottom: 10 }}><Serif>{c.t}</Serif></div>
              <div style={{ fontSize: 16, fontFamily: '"JetBrains Mono", ui-monospace, monospace', color: C.stone, letterSpacing: '0.08em' }}>{c.y}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </SlideFrame>
);

// 14 — CONTACTO CTA
const Contacto = ({ num, total }) => (
  <SlideFrame bg={C.ink}>
    <SlideChrome label="Contacto" num={num} total={total} fg={C.cream} />
    <div style={{ padding: `${SPACING.paddingTop + 40}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`, height: '100%', boxSizing: 'border-box', color: C.cream, display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 80 }}>
      <div style={{ alignSelf: 'end' }}>
        <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.leaf, marginBottom: 28 }}>13 · Footer / CTA</div>
        <div style={{ fontSize: 128, lineHeight: 0.9, letterSpacing: '-0.02em', marginBottom: 36 }}>
          <Serif>Hablemos de<br/><em style={{ fontStyle: 'italic', color: '#D9C98B' }}>volumen,<br/>temporada<br/>y logística.</em></Serif>
        </div>
      </div>
      <div style={{ alignSelf: 'end', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ borderTop: `1px solid rgba(244,239,227,0.22)`, paddingTop: 20 }}>
          <div style={{ fontSize: 14, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.16em', color: C.leaf, marginBottom: 8 }}>COMPRAS MAYORISTAS</div>
          <div style={{ fontSize: 30, lineHeight: 1.25 }}>Formulario B2B con ficha técnica descargable</div>
        </div>
        <div style={{ borderTop: `1px solid rgba(244,239,227,0.22)`, paddingTop: 20 }}>
          <div style={{ fontSize: 14, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.16em', color: C.leaf, marginBottom: 8 }}>EXPORTACIÓN</div>
          <div style={{ fontSize: 30, lineHeight: 1.25 }}>Contacto directo bilingüe con el equipo comercial</div>
        </div>
        <div style={{ borderTop: `1px solid rgba(244,239,227,0.22)`, paddingTop: 20 }}>
          <div style={{ fontSize: 14, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.16em', color: C.leaf, marginBottom: 8 }}>UBICACIÓN</div>
          <div style={{ fontSize: 30, lineHeight: 1.25 }}>Rancho El Milagro · Corregidora, Querétaro</div>
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
          <div style={{ padding: '20px 32px', background: C.cream, color: C.ink, fontSize: 18, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Solicitar cotización →</div>
        </div>
      </div>
    </div>
  </SlideFrame>
);

// 15 — ROADMAP
const Roadmap = ({ num, total }) => {
  const phases = [
    { w: 'Sem 1', t: 'Descubrimiento', d: 'Entrevistas, levantamiento de fotos, auditoría de contenido existente.' },
    { w: 'Sem 2', t: 'Arquitectura', d: 'Mapa de secciones, wireframes de baja fidelidad, flujos B2B/B2C.' },
    { w: 'Sem 3–4', t: 'Diseño', d: 'Alta fidelidad de las 8 secciones, componentes, variantes mobile.' },
    { w: 'Sem 5', t: 'Contenido', d: 'Redacción editorial ES/EN, revisión de cifras y certificaciones.' },
    { w: 'Sem 6', t: 'Entrega', d: 'Prototipo navegable, guía de estilo y handoff a desarrollo.' },
  ];
  return (
    <SlideFrame>
      <SlideChrome label="Roadmap" num={num} total={total} />
      <div style={{ padding: `${SPACING.paddingTop + 40}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`, height: '100%', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 60 }}>
          <div style={{ fontSize: TYPE_SCALE.title, lineHeight: 1.02, letterSpacing: '-0.015em' }}>
            <Serif>Seis semanas, cinco fases.</Serif>
          </div>
          <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.moss }}>14 · Roadmap</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 24 }}>
          {phases.map((p, i) => (
            <div key={i} style={{ background: i === 2 ? C.forest : C.paper, color: i === 2 ? C.cream : C.ink, padding: 32, minHeight: 400, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: i === 2 ? 'none' : `1px solid ${C.line}` }}>
              <div>
                <div style={{ fontSize: 15, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.14em', color: i === 2 ? C.leaf : C.earth, marginBottom: 20 }}>{p.w}</div>
                <div style={{ fontSize: 38, lineHeight: 1.05, marginBottom: 18 }}><Serif>{p.t}</Serif></div>
                <div style={{ fontSize: TYPE_SCALE.small, lineHeight: 1.45, opacity: i === 2 ? 0.88 : 0.72 }}>{p.d}</div>
              </div>
              <div style={{ fontSize: 56, lineHeight: 1, opacity: 0.4, alignSelf: 'flex-end', fontFamily: '"DM Serif Display", serif' }}>{String(i+1).padStart(2,'0')}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
};

// 16 — SIGUIENTES PASOS
const Siguientes = ({ num, total }) => (
  <SlideFrame bg={C.cream}>
    <SlideChrome label="Siguientes Pasos" num={num} total={total} />
    <div style={{ padding: `${SPACING.paddingTop + 40}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`, height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <div style={{ fontSize: TYPE_SCALE.micro, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.2em', textTransform: 'uppercase', color: C.moss, marginBottom: 28 }}>15 · Siguientes pasos</div>
        <div style={{ fontSize: 96, lineHeight: 1, letterSpacing: '-0.02em', maxWidth: 1600 }}>
          <Serif>Aprobar el rumbo, cerrar el brief, arrancar la semana 1.</Serif>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40, borderTop: `2px solid ${C.ink}`, paddingTop: 32 }}>
        <div>
          <div style={{ fontSize: 15, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.14em', color: C.earth, marginBottom: 12 }}>DE USTEDES</div>
          <div style={{ fontSize: TYPE_SCALE.body, lineHeight: 1.35 }}>Feedback sobre esta propuesta y acceso a fotografías existentes de campo, producto y empaque.</div>
        </div>
        <div>
          <div style={{ fontSize: 15, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.14em', color: C.earth, marginBottom: 12 }}>DE NOSOTROS</div>
          <div style={{ fontSize: TYPE_SCALE.body, lineHeight: 1.35 }}>Cotización cerrada, contrato marco y kickoff con todo el equipo en sesión de 2 horas.</div>
        </div>
        <div>
          <div style={{ fontSize: 15, fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.14em', color: C.earth, marginBottom: 12 }}>COMPROMISO</div>
          <div style={{ fontSize: TYPE_SCALE.body, lineHeight: 1.35 }}>Primer wireframe navegable en 10 días hábiles desde la firma.</div>
        </div>
      </div>
    </div>
  </SlideFrame>
);

/* ---------- mount ---------- */

const SLIDES = [Cover, Brief, Diagnostico, Audiencias, Principios, Sistema, Arquitectura, Hero, Historia, Productos, Sustentabilidad, Responsabilidad, Certificaciones, Contacto, Roadmap, Siguientes];

const LABELS = ['Cover', 'Brief', 'Diagnóstico', 'Audiencias', 'Principios', 'Sistema', 'Arquitectura', 'Hero', 'Historia', 'Productos', 'Sustentabilidad', 'Responsabilidad', 'Certificaciones', 'Contacto', 'Roadmap', 'Siguientes Pasos'];

const Deck = () => {
  const total = SLIDES.length;
  return (
    <>
      {SLIDES.map((S, i) => (
        <section key={i} data-label={LABELS[i]}>
          <S num={i+1} total={total} />
        </section>
      ))}
    </>
  );
};

SLIDES.forEach((S, i) => {
  const host = document.getElementById('s' + (i + 1));
  if (!host) return;
  ReactDOM.createRoot(host).render(<S num={i + 1} total={SLIDES.length} />);
});
