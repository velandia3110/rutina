import { useState } from "react";

const days = [
  {
    day: "Lunes",
    focus: "Glúteos + Piernas",
    color: "#E8A598",
    emoji: "🍑",
    warmup: "5 min caminata en cinta a ritmo suave",
    exercises: [
      { name: "Sentadilla con peso corporal", sets: "3", reps: "12–15", rest: "60 seg", tip: "Pies al ancho de hombros, espalda recta, baja como si te sentaras en una silla." },
      { name: "Puente de glúteo en suelo", sets: "3", reps: "15", rest: "60 seg", tip: "Acostada boca arriba, pies apoyados. Sube la cadera apretando los glúteos arriba." },
      { name: "Zancada estática (estocada)", sets: "3", reps: "10 c/pierna", rest: "60 seg", tip: "Da un paso adelante y baja la rodilla trasera sin tocar el suelo." },
      { name: "Abducción de cadera con banda o sin", sets: "3", reps: "15 c/lado", rest: "45 seg", tip: "Acostada de lado, levanta la pierna de arriba sin rotar la cadera." },
      { name: "Peso muerto rumano con mancuernas livianas", sets: "3", reps: "12", rest: "60 seg", tip: "Espalda recta, baja las mancuernas por la pierna sintiendo el estiramiento en el femoral." },
    ],
    cooldown: "5 min de estiramiento de cuádriceps, femorales y glúteos",
  },
  {
    day: "Martes",
    focus: "Cardio + Core",
    color: "#A8C8E0",
    emoji: "💧",
    warmup: "5 min caminata ligera o trote suave",
    exercises: [
      { name: "Trote en cinta o elíptica", sets: "1", reps: "20 min intensidad baja-media", rest: "—", tip: "Mantén una conversación: si no puedes hablar, reduce la velocidad." },
      { name: "Plancha frontal", sets: "3", reps: "20–30 seg", rest: "45 seg", tip: "Cuerpo en línea recta de cabeza a talones. No dejes caer las caderas." },
      { name: "Crunch abdominal", sets: "3", reps: "15", rest: "45 seg", tip: "Manos detrás de la cabeza, sin jalar el cuello. Contrae el abdomen al subir." },
      { name: "Bicicleta abdominal", sets: "3", reps: "12 c/lado", rest: "45 seg", tip: "Movimiento lento y controlado, lleva codo hacia rodilla opuesta." },
      { name: "Elevación de piernas acostada", sets: "3", reps: "12", rest: "45 seg", tip: "Espalda pegada al suelo, baja las piernas lentamente sin que toquen el piso." },
    ],
    cooldown: "Respiración profunda + estiramiento de columna y cadera",
  },
  {
    day: "Miércoles",
    focus: "Glúteos + Femoral (Fuerza)",
    color: "#C4A8E0",
    emoji: "💪",
    warmup: "5 min activación con bandas o sentadillas suaves",
    exercises: [
      { name: "Sentadilla sumo con mancuerna", sets: "3", reps: "12", rest: "60 seg", tip: "Pies más abiertos que los hombros, puntas hacia afuera. Mancuerna colgando al centro." },
      { name: "Hip thrust con banca", sets: "3", reps: "12–15", rest: "60 seg", tip: "Espalda sobre la banca, barra o mancuerna sobre caderas. Sube la cadera al máximo." },
      { name: "Extensión de cadera en máquina o cuadrupedia", sets: "3", reps: "15 c/pierna", rest: "45 seg", tip: "En cuadrupedia (4 apoyos), lleva la pierna hacia atrás y arriba sin doblar la cintura." },
      { name: "Sentadilla búlgara", sets: "3", reps: "8 c/pierna", rest: "75 seg", tip: "Pie trasero elevado en banca. Baja con control y sube empujando con el talón del pie delantero." },
      { name: "Curl femoral en máquina", sets: "3", reps: "12", rest: "60 seg", tip: "Movimiento lento al bajar el peso. Siente el trabajo atrás del muslo." },
    ],
    cooldown: "Estiramiento de femorales, glúteos y cadera abierta",
  },
  {
    day: "Jueves",
    focus: "Tren Superior + Postura",
    color: "#A8E0B8",
    emoji: "✨",
    warmup: "5 min rotación de hombros y movilidad de espalda",
    exercises: [
      { name: "Remo con mancuerna una mano", sets: "3", reps: "12 c/lado", rest: "60 seg", tip: "Apóyate en la banca, codo cerca del cuerpo al subir la mancuerna." },
      { name: "Press de hombros con mancuernas", sets: "3", reps: "12", rest: "60 seg", tip: "Sentada o de pie, empuja las mancuernas hacia arriba sin arquear la espalda." },
      { name: "Apertura de pecho (Fly) con mancuernas", sets: "3", reps: "12", rest: "60 seg", tip: "Acostada en banca plana, abre los brazos con codos ligeramente doblados." },
      { name: "Curl de bíceps con mancuernas", sets: "3", reps: "12", rest: "45 seg", tip: "Codos pegados al cuerpo, sube la mancuerna girando la muñeca." },
      { name: "Extensión de tríceps en polea alta", sets: "3", reps: "12", rest: "45 seg", tip: "Codos fijos a los lados de la cabeza, extiende completamente el brazo hacia abajo." },
    ],
    cooldown: "Estiramiento de pecho, espalda alta y cuello",
  },
  {
    day: "Viernes",
    focus: "Glúteos + Piernas (Volumen)",
    color: "#E0C8A8",
    emoji: "🔥",
    warmup: "5 min activación glútea: puentes y clam shells",
    exercises: [
      { name: "Sentadilla con barra (barra sola o liviana)", sets: "4", reps: "10", rest: "75 seg", tip: "La semana 1 usa solo la barra para aprender la técnica antes de agregar peso." },
      { name: "Peso muerto con piernas rígidas (RDL)", sets: "3", reps: "12", rest: "60 seg", tip: "Mantén espalda neutral, empuja las caderas hacia atrás al bajar." },
      { name: "Prensa de piernas (máquina)", sets: "3", reps: "15", rest: "60 seg", tip: "Pies en la parte alta de la plataforma activa más glúteos; pies abajo activa cuádriceps." },
      { name: "Kickback de glúteo en máquina o cable", sets: "3", reps: "15 c/pierna", rest: "45 seg", tip: "Contrae el glúteo al máximo arriba. No uses impulso de la espalda." },
      { name: "Sentadilla isométrica en pared", sets: "3", reps: "30 seg", rest: "45 seg", tip: "Espalda pegada a la pared, rodillas a 90°. Quema glúteos y cuádriceps." },
    ],
    cooldown: "5 min estiramiento completo de piernas y espalda baja",
  },
  {
    day: "Sábado",
    focus: "Cardio Activo + Movilidad",
    color: "#E0A8C8",
    emoji: "🌸",
    warmup: "Caminar 5 min y respiración consciente",
    exercises: [
      { name: "Caminata inclinada en cinta (incline walk)", sets: "1", reps: "20–25 min", rest: "—", tip: "Inclinación al 8–12%, velocidad cómoda. Activa glúteos sin impacto." },
      { name: "Saltos de tijera (jumping jacks)", sets: "3", reps: "30 seg", rest: "30 seg", tip: "Si sientes molestia en rodillas, hazlos sin salto (paso al lado)." },
      { name: "Step touch lateral", sets: "3", reps: "45 seg", rest: "30 seg", tip: "Paso lateral con toque de talón. Mueve los brazos para elevar el ritmo cardíaco." },
      { name: "Estiramiento de yoga: postura del bebé (child's pose)", sets: "2", reps: "45 seg", rest: "—", tip: "Rodillas abiertas, frente al suelo. Respira profundo y suelta la tensión." },
      { name: "Estiramiento de cadera: paloma o figura 4", sets: "2", reps: "30 seg c/lado", rest: "—", tip: "Acostada, cruza un tobillo sobre la rodilla contraria y lleva las piernas al pecho." },
    ],
    cooldown: "Rodar con foam roller en glúteos y muslos (si hay disponible)",
  },
];

const tips = [
  { icon: "💧", text: "Toma al menos 2 litros de agua al día, más si transpiras mucho." },
  { icon: "🥗", text: "Come proteína en cada comida: pollo, huevo, legumbres, yogur griego." },
  { icon: "😴", text: "Duerme 7–9 horas. El músculo crece mientras descansas." },
  { icon: "📈", text: "Aumenta el peso gradualmente, solo cuando las últimas repeticiones ya no cuestan." },
  { icon: "🩹", text: "Si sientes dolor (no ardor muscular), para y descansa. El ardor es normal; el dolor agudo, no." },
];

export default function RutinaGym() {
  const [activeDay, setActiveDay] = useState(0);
  const [expandedEx, setExpandedEx] = useState(null);

  const current = days[activeDay];

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#FDF8F5", minHeight: "100vh", color: "#2D2D2D" }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #E8A598 0%, #C4A8E0 100%)",
        padding: "32px 24px 24px",
        textAlign: "center",
        color: "white"
      }}>
        <div style={{ fontSize: 12, letterSpacing: 3, textTransform: "uppercase", opacity: 0.85, marginBottom: 6 }}>Tu rutina personalizada</div>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, letterSpacing: -0.5 }}>Glúteos & Tono Corporal</h1>
        <p style={{ margin: "8px 0 0", opacity: 0.9, fontSize: 14 }}>Principiante · 6 días/semana · Domingo descanso</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 16 }}>
          {[{ val: "60 kg", label: "Peso" }, { val: "160 cm", label: "Altura" }, { val: "21 años", label: "Edad" }].map(s => (
            <div key={s.label} style={{ background: "rgba(255,255,255,0.22)", borderRadius: 10, padding: "8px 14px", textAlign: "center" }}>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{s.val}</div>
              <div style={{ fontSize: 11, opacity: 0.8 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Day Selector */}
      <div style={{ overflowX: "auto", padding: "16px 16px 0", display: "flex", gap: 8, scrollbarWidth: "none" }}>
        {days.map((d, i) => (
          <button
            key={d.day}
            onClick={() => { setActiveDay(i); setExpandedEx(null); }}
            style={{
              flexShrink: 0,
              padding: "8px 14px",
              borderRadius: 20,
              border: "none",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 600,
              background: activeDay === i ? d.color : "#F0EBE6",
              color: activeDay === i ? "white" : "#777",
              boxShadow: activeDay === i ? `0 3px 12px ${d.color}66` : "none",
              transition: "all 0.2s",
            }}
          >
            {d.emoji} {d.day}
          </button>
        ))}
      </div>

      {/* Day Card */}
      <div style={{ padding: "16px" }}>
        <div style={{ background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}>
          {/* Day header */}
          <div style={{
            background: `linear-gradient(135deg, ${current.color}33, ${current.color}11)`,
            borderLeft: `4px solid ${current.color}`,
            padding: "16px 20px"
          }}>
            <div style={{ fontSize: 22 }}>{current.emoji}</div>
            <div style={{ fontWeight: 800, fontSize: 18, marginTop: 4 }}>{current.day}</div>
            <div style={{ fontSize: 13, color: current.color, fontWeight: 600, marginTop: 2 }}>{current.focus}</div>
          </div>

          {/* Warmup */}
          <div style={{ padding: "12px 20px", borderBottom: "1px solid #F5F0EC", display: "flex", gap: 10, alignItems: "flex-start" }}>
            <span style={{ fontSize: 18 }}>🔥</span>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#999", textTransform: "uppercase", letterSpacing: 1 }}>Calentamiento</div>
              <div style={{ fontSize: 14, marginTop: 2, color: "#444" }}>{current.warmup}</div>
            </div>
          </div>

          {/* Exercises */}
          <div style={{ padding: "8px 12px" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#999", textTransform: "uppercase", letterSpacing: 1, padding: "8px 8px 4px" }}>Ejercicios</div>
            {current.exercises.map((ex, i) => (
              <div
                key={i}
                style={{
                  borderRadius: 12,
                  marginBottom: 6,
                  overflow: "hidden",
                  border: expandedEx === i ? `1.5px solid ${current.color}` : "1.5px solid transparent",
                  background: expandedEx === i ? `${current.color}0D` : "#FAFAFA",
                  transition: "all 0.2s"
                }}
              >
                <button
                  onClick={() => setExpandedEx(expandedEx === i ? null : i)}
                  style={{
                    width: "100%", background: "none", border: "none", cursor: "pointer",
                    padding: "12px 14px", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center"
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#2D2D2D" }}>{ex.name}</div>
                    <div style={{ fontSize: 12, color: "#888", marginTop: 3 }}>
                      {ex.sets} series · {ex.reps}
                      {ex.rest !== "—" && <span> · Descanso: {ex.rest}</span>}
                    </div>
                  </div>
                  <span style={{ color: current.color, fontSize: 18, marginLeft: 8 }}>{expandedEx === i ? "▲" : "▼"}</span>
                </button>
                {expandedEx === i && (
                  <div style={{ padding: "0 14px 14px" }}>
                    <div style={{
                      background: `${current.color}22`,
                      borderRadius: 8,
                      padding: "10px 12px",
                      fontSize: 13,
                      color: "#444",
                      lineHeight: 1.5
                    }}>
                      <span style={{ fontWeight: 700 }}>💡 Técnica: </span>{ex.tip}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Cooldown */}
          <div style={{ padding: "12px 20px 16px", borderTop: "1px solid #F5F0EC", display: "flex", gap: 10, alignItems: "flex-start" }}>
            <span style={{ fontSize: 18 }}>🧊</span>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#999", textTransform: "uppercase", letterSpacing: 1 }}>Vuelta a la calma</div>
              <div style={{ fontSize: 14, marginTop: 2, color: "#444" }}>{current.cooldown}</div>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#999", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Consejos clave</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {tips.map((t, i) => (
              <div key={i} style={{
                background: "white",
                borderRadius: 12,
                padding: "12px 14px",
                display: "flex",
                gap: 10,
                alignItems: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
              }}>
                <span style={{ fontSize: 20 }}>{t.icon}</span>
                <span style={{ fontSize: 13, color: "#444", lineHeight: 1.4 }}>{t.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Progress note */}
        <div style={{
          marginTop: 16,
          background: "linear-gradient(135deg, #E8A59822, #C4A8E022)",
          borderRadius: 16,
          padding: "16px",
          textAlign: "center"
        }}>
          <div style={{ fontSize: 22 }}>🌱</div>
          <div style={{ fontWeight: 700, fontSize: 15, marginTop: 6 }}>Semanas 1–2: Aprende la técnica</div>
          <div style={{ fontSize: 13, color: "#666", marginTop: 4, lineHeight: 1.5 }}>
            No te preocupes por el peso todavía. Enfócate en sentir qué músculo trabaja en cada ejercicio. Los resultados visibles llegan entre la semana 4 y 6.
          </div>
        </div>

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}