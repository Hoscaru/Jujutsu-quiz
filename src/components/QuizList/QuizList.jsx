import React, { useState, useEffect } from 'react'
import './QuizList.css'
import { QuizDetail } from './QuizDetail';

export const quizLibrary = [
    {
        id: 1,
        titulo: "Hechicero Principiante",
        dificultad: "Fácil",
        preguntas: [
            {
                id: 101,
                enunciado: "¿Quién es el protagonista de Jujutsu Kaisen?",
                opciones: ["Megumi Fushiguro", "Yuji Itadori", "Satoru Gojo"],
                respuestaCorrecta: 1
            },
            {
                id: 102,
                enunciado: "¿Qué objeto maldito se traga Yuji Itadori al principio de la serie?",
                opciones: ["Un dedo de Sukuna", "Un ojo de demonio", "Un talismán antiguo"],
                respuestaCorrecta: 0
            },
            {
                id: 103,
                enunciado: "¿Cómo se llama el colegio al que asisten los protagonistas?",
                opciones: ["Academia Ninja", "Colegio Técnico de Magia Metropolitana de Tokio", "Instituto de Ocultismo"],
                respuestaCorrecta: 1
            },
            {
                id: 104,
                enunciado: "¿Quién es considerado el hechicero más fuerte de la era actual?",
                opciones: ["Kento Nanami", "Suguru Geto", "Satoru Gojo"],
                respuestaCorrecta: 2
            },
            {
                id: 105,
                enunciado: "¿Cuál es el nombre del Rey de las Maldiciones?",
                opciones: ["Mahito", "Ryomen Sukuna", "Jogo"],
                respuestaCorrecta: 1
            }
        ]
    },
    {
        id: 2,
        titulo: "Hechicero Grado 1",
        dificultad: "Intermedio",
        preguntas: [
            {
                id: 201,
                enunciado: "¿Cuál es la técnica maldita de Megumi Fushiguro?",
                opciones: ["Técnica de Sombras de las Diez Especies", "Ritmo Oscuro", "Manipulación de Sangre"],
                respuestaCorrecta: 0
            },
            {
                id: 202,
                enunciado: "¿Cómo se llama la expansión de dominio de Satoru Gojo?",
                opciones: ["Santuario Malévolo", "Vacío Inconmensurable", "Ataúd de la Montaña de Hierro"],
                respuestaCorrecta: 1
            },
            {
                id: 203,
                enunciado: "¿Qué tipo de armas utiliza principalmente Maki Zenin?",
                opciones: ["Una katana ordinaria", "Herramientas malditas", "Pistolas impregnadas"],
                respuestaCorrecta: 1
            },
            {
                id: 204,
                enunciado: "¿Quién fue el mejor amigo de Satoru Gojo en su época de estudiante?",
                opciones: ["Kento Nanami", "Masamichi Yaga", "Suguru Geto"],
                respuestaCorrecta: 2
            },
            {
                id: 205,
                enunciado: "¿Cuál es el poder de Toge Inumaki?",
                opciones: ["Discurso Maldito", "Control de Plantas", "Clonación"],
                respuestaCorrecta: 0
            }
        ]
    },
    {
        id: 3,
        titulo: "Grado Especial",
        dificultad: "Avanzado",
        preguntas: [
            {
                id: 301,
                enunciado: "¿Cómo se llama el general divino (shikigami) más letal que de Megumi Fushiguro?",
                opciones: ["Nue", "Espada Divergente Mahoraga", "Gran Serpiente"],
                respuestaCorrecta: 1
            },
            {
                id: 302,
                enunciado: "¿Cuál es la verdadera identidad del hechicero que posee el cuerpo de Suguru Geto?",
                opciones: ["Tengen", "Kenjaku", "Uraume"],
                respuestaCorrecta: 1
            },
            {
                id: 303,
                enunciado: "¿Cuál es el efecto principal del Destello Oscuro (Black Flash)?",
                opciones: ["Aumenta el poder del impacto a la potencia de 2.5", "Paraliza al oponente temporalmente", "Cura heridas de inmediato"],
                respuestaCorrecta: 0
            },
            {
                id: 304,
                enunciado: "¿De cuál de los tres grandes clanes no provienen Megumi ni Gojo?",
                opciones: ["Clan Kamo", "Clan Zenin", "Clan Inumaki"],
                respuestaCorrecta: 0
            },
            {
                id: 305,
                enunciado: "¿Cuál es el nombre de la expansión de dominio de Ryomen Sukuna?",
                opciones: ["Santuario Malévolo", "Jardín de las Sombras Quiméricas", "Resplandor de la Muerte Inminente"],
                respuestaCorrecta: 0
            }
        ]
    }
];

export const QuizList = () => {

    const handleButtonPress = (quiz) => {
        setQuizSelected(quiz);
    };
    const [time, setTime] = useState(0);
    const [timeOut,setTimeout] = useState(10)
    const [quizSelected, setQuizSelected] = useState(null);
    
    useEffect(() => {
        if (time >= timeOut) return;
        const timer = setInterval(() => {
            setTime(prevTime => prevTime + 1)
        }, 1000);
        return () => clearInterval(timer);
    }, [time, timeOut]);
    

    if (quizSelected) {
        return (
            <QuizDetail
                quiz={quizSelected}
                onVolver={() => setQuizSelected(null)}
            />
        )
    }

    return (
        <div className='quiz-container'>
            <h1 className='quiz-title'>Quizzes</h1>
            <h2 style={{ textAlign: "center", color: "var(--accent-color)" }}>Contador: {time}</h2>
            <div className='quiz-grid'>
                {
                    quizLibrary.map(quiz => (
                        <div key={quiz.id} className='quiz-card'>
                            <div className={`badge ${quiz.dificultad.toLowerCase()}`}>
                                {quiz.dificultad}
                            </div>
                            <h3>{quiz.titulo}</h3>
                            <p>Preguntas:</p>
                            {quiz.preguntas.map(preguntas => (
                                <div key={preguntas.id} className='quiz-card'>
                                    <p>{preguntas.enunciado}</p>
                                </div>
                            ))}
                            <button
                                className='btn-play'
                                onClick={() => handleButtonPress(quiz)}
                            >
                                Entrar
                            </button>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}

