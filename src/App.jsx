import { useState, useEffect } from 'react'
import questions from './data/questions'
import activities from './data/activities'
import { motion, AnimatePresence } from "framer-motion"

function App() {
  const [currentPage, setCurrentPage] = useState(() => parseInt(localStorage.getItem('currentPage')) || 0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [mode, setMode] = useState("home")


  const [correctCount, setCorrectCount] = useState(0)
  const [incorrectCount, setIncorrectCount] = useState(0)
  const [failedThisQuestion, setFailedThisQuestion] = useState(false)

  const data = mode === "activities" ? activities : questions
  const currentQuestion = data[currentPage]

  useEffect(() => {
    localStorage.setItem('currentPage', currentPage)
  }, [currentPage])

  useEffect(() => {
    setSelectedAnswer(null)
    setFailedThisQuestion(false)
  }, [currentPage])

  const playSound = (src) => {
    try {
      const audio = new Audio(src)
      audio.play().catch(() => {})
    } catch (e) {
      console.log(e)
    }
  }

  
const handleAnswer = (index) => {
  if (mode !== "activities") return

  const selected = currentQuestion.alternatives[index]
  setSelectedAnswer(index)

  
  if (!selected.correct && !failedThisQuestion) {
    setIncorrectCount(prev => prev + 1)
    setFailedThisQuestion(true)
    return
  }

  
  if (!selected.correct && failedThisQuestion) {
    return
  }

  
  if (selected.correct && failedThisQuestion) {
    setTimeout(() => {
      const nextPage = currentPage + 1

      if (nextPage >= activities.length) {
        setMode("results")
      } else {
        setCurrentPage(nextPage)
      }
    }, 500)
    return
  }

  if (selected.correct && !failedThisQuestion) {
    setCorrectCount(prev => prev + 1)

    setTimeout(() => {
      const nextPage = currentPage + 1

      if (nextPage >= activities.length) {
        setMode("results")
      } else {
        setCurrentPage(nextPage)
      }
    }, 500)
  }
}

  const goHome = () => {
    setMode("home")
    setCurrentPage(0)
  }

  if (mode === "home") {
    return (
      <div style={{
        minHeight: "100vh",
        background: "#ffffff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: "20px",
        fontFamily: "'Segoe UI'",
      }}>
        <h1>Mi Audiolibro</h1>

        <button onClick={() => { setMode("audiobook"); setCurrentPage(0) }}>
          📘 Audiolibro
        </button>

        <button onClick={() => setMode("instructions")}>
          🧠 Actividades
        </button>
      </div>
    )
  }

  if (mode === "menu") {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: "20px",
        fontFamily: "'Segoe UI'"
      }}>
        <h2>Fin del audiolibro</h2>

        <button onClick={() => setMode("instructions")}>
          Actividades
        </button>
      </div>
    )
  }

  if (mode === "instructions") {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: "20px",
        padding: "30px",
        textAlign: "center",
        fontFamily: "'Segoe UI'"
      }}>
        <h2>Instrucciones</h2>

        <p>
          Escucha el audio o lee la pregunta y selecciona la alternativa correcta.
          La alternativa correcta se resaltará en color verde, si te equivocas, intenta nuevamente hasta acertar.
        </p>

        <button onClick={() => {
          setMode("activities")
          setCurrentPage(0)
          setCorrectCount(0)
          setIncorrectCount(0)
        }}>
          Comenzar
        </button>

        <button onClick={goHome}>
          ⬅ Volver
        </button>
      </div>
    )
  }

  if (mode === "results") {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: "20px",
        fontFamily: "'Segoe UI'"
      }}>
        <h2>Resultado final</h2>

        <p>✔ Correctas: {correctCount}</p>
        <p>❌ Incorrectas: {incorrectCount}</p>

        <button onClick={() => {
          setMode("activities")
          setCurrentPage(0)
          setCorrectCount(0)
          setIncorrectCount(0)
        }}>
          Reintentar
        </button>

        <button onClick={goHome}>
          🏠 Home
        </button>
      </div>
    )
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        background: "#ffffff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}

          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -80, opacity: 0 }}
          transition={{ duration: 0.25 }}

          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(e, info) => {
            if (info.offset.x < -100) {
              const next = currentPage + 1
              if (next < data.length) setCurrentPage(next)
            }

            if (info.offset.x > 100) {
              const prev = currentPage - 1
              if (prev >= 0) setCurrentPage(prev)
            }
          }}

          style={{
            width: "100%",
            maxWidth: "600px",
            background: "#ffffff",
            borderRadius: "24px",
            padding: "32px",
            boxShadow: "0 12px 40px rgba(0,0,0,0.1)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >

          <div style={{
            width: "100%",
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: "10px",
            fontSize: "14px",
            color: "#666"
          }}>
            {currentPage + 1} / {data.length}
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            marginBottom: "8px",
          }}>
            <h2 style={{
              fontSize: "24px",
              fontWeight: "600",
              color: "#333",
              margin: 0,
              textAlign: "center",
            }}>
              {currentQuestion.text}
            </h2>

            <button onClick={() => playSound(currentQuestion.audioQuestion)}>
              🔊
            </button>
          </div>

          <p style={{
            fontSize: "14px",
            color: "#888",
            marginBottom: "20px",
            textAlign: "center",
          }}>
            {currentQuestion.translation}
          </p>

          <img
            src={currentQuestion.image}
            alt="question"
            style={{
              width: "100%",
              maxWidth: "400px",
              aspectRatio: "16/9",
              objectFit: "contain",
              background: "#fff",
              borderRadius: "16px",
              marginBottom: "24px",
            }}
          />

          <div style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}>
            {currentQuestion.alternatives.map((alt, index) => {
              let style = {
                padding: "16px 20px",
                borderRadius: "16px",
                background: "#f8f9fa",
                border: "2px solid #e9ecef",
                fontSize: "18px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                color: "#000",
                cursor: mode === "activities" ? "pointer" : "default"
              }

              if (mode === "activities" && selectedAnswer === index) {
                style.background = alt.correct ? "#d4edda" : "#f8d7da"
                style.borderColor = alt.correct ? "#c3e6cb" : "#f5c6cb"
              }

              return (
                <button
                  key={index}
                  onClick={() => {
                    if (mode === "activities") handleAnswer(index)
                  }}
                  style={style}
                >
                  <div style={{ textAlign: "left" }}>
                    <div>{alt.text}</div>
                    <div style={{ fontSize: "13px", color: "#888" }}>
                      {alt.translation}
                    </div>
                  </div>

                  {mode !== "activities" && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        playSound(alt.audio)
                      }}
                    >
                      🔊
                    </button>
                  )}
                </button>
              )
            })}
          </div>

          <div style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            marginTop: "20px",
          }}>
            <button onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}>
              ⬅ Prev
            </button>

            <button onClick={goHome}>
              🏠 Home
            </button>

            <button onClick={() => {
              const next = currentPage + 1

              if (mode === "audiobook" && next >= questions.length) {
                setMode("menu")
              } else {
                setCurrentPage(Math.min(data.length - 1, next))
              }
            }}>
              Next ➡
            </button>
          </div>

        </motion.div>
      </AnimatePresence>

    </div>
  )
}

export default App