
"use client";

import { useState } from "react";
import Link from "next/link";

import Navbar from "../../../../components/Navbar/Navbar";
import Footer from "../../../../components/Footer/Footer";

import {
  QuestionsList,
  QuestionEditor,
} from "features/task-wizard/tests";

interface Answer {
  id: number;
  text: string;
  correct: boolean;
}

interface Question {
  id: number;
  title: string;
  answers: Answer[];
}

const createAnswers = (startId: number): Answer[] => [
  { id: startId, text: "", correct: false },
  { id: startId + 1, text: "", correct: true },
  { id: startId + 2, text: "", correct: false },
  { id: startId + 3, text: "", correct: true },
];

export default function TestsPage() {
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: 1,
      title: "",
      answers: createAnswers(1),
    },
    {
      id: 2,
      title: "",
      answers: createAnswers(5),
    },
    {
      id: 3,
      title: "",
      answers: createAnswers(9),
    },
  ]);

  const [activeQuestionId, setActiveQuestionId] = useState(1);
  const [nextQuestionId, setNextQuestionId] = useState(4);
  const [nextAnswerId, setNextAnswerId] = useState(13);

  const activeQuestion = questions.find(
    (question) => question.id === activeQuestionId
  );

  const addQuestion = () => {
    const newQuestion: Question = {
      id: nextQuestionId,
      title: "",
      answers: createAnswers(nextAnswerId),
    };

    setQuestions((current) => [...current, newQuestion]);
    setActiveQuestionId(newQuestion.id);
    setNextQuestionId((current) => current + 1);
    setNextAnswerId((current) => current + 4);
  };

  const deleteQuestion = (id: number) => {
    const updatedQuestions = questions.filter(
      (question) => question.id !== id
    );

    setQuestions(updatedQuestions);

    if (activeQuestionId === id && updatedQuestions.length > 0) {
      setActiveQuestionId(updatedQuestions[0].id);
    }
  };

  const updateQuestionTitle = (id: number, value: string) => {
    setQuestions((current) =>
      current.map((question) =>
        question.id === id ? { ...question, title: value } : question
      )
    );
  };

  const addAnswer = (questionId: number) => {
    setQuestions((current) =>
      current.map((question) =>
        question.id === questionId
          ? {
              ...question,
              answers: [
                ...question.answers,
                {
                  id: nextAnswerId,
                  text: "",
                  correct: false,
                },
              ],
            }
          : question
      )
    );

    setNextAnswerId((current) => current + 1);
  };

  const updateAnswerText = (
    questionId: number,
    answerId: number,
    value: string
  ) => {
    setQuestions((current) =>
      current.map((question) =>
        question.id === questionId
          ? {
              ...question,
              answers: question.answers.map((answer) =>
                answer.id === answerId
                  ? { ...answer, text: value }
                  : answer
              ),
            }
          : question
      )
    );
  };

  const toggleCorrectAnswer = (
    questionId: number,
    answerId: number
  ) => {
    setQuestions((current) =>
      current.map((question) =>
        question.id === questionId
          ? {
              ...question,
              answers: question.answers.map((answer) =>
                answer.id === answerId
                  ? { ...answer, correct: !answer.correct }
                  : answer
              ),
            }
          : question
      )
    );
  };

  const deleteAnswer = (questionId: number, answerId: number) => {
    setQuestions((current) =>
      current.map((question) =>
        question.id === questionId
          ? {
              ...question,
              answers: question.answers.filter(
                (answer) => answer.id !== answerId
              ),
            }
          : question
      )
    );
  };

  return (
    <main className="min-h-screen bg-[#fafafa]">
      <Navbar />

      <section className="mx-auto w-full max-w-[1175px] px-5 pb-[60px] pt-10">
        <h1 className="max-w-[530px] text-[30px] font-bold leading-[1.06] text-[#292929] md:text-[32px]">
          Jauger le niveau de vos futurs
          <br />
          collaborateurs pour faire le bon
          <br />
          choix !
        </h1>

        {/* Barre de progression */}
        <nav
          aria-label="Progression de création de tâche"
          className="mb-[42px] mt-[48px] flex flex-wrap items-center gap-7"
        >
          <Link
            href="/tasks/new"
            className="border-b-2 border-[#5bb66b] pb-2 text-[16px] font-semibold text-[#5bb66b]"
          >
            <span className="mr-2">☑</span>
            Tâches
          </Link>

          <Link
            href="/tasks/attachments"
            className="border-b-2 border-[#5bb66b] pb-2 text-[16px] font-semibold text-[#5bb66b]"
          >
            <span className="mr-2">☑</span>
            Pièces jointes
          </Link>

          <Link
            href="/tasks/skills"
            className="border-b-2 border-[#5bb66b] pb-2 text-[16px] font-semibold text-[#5bb66b]"
          >
            <span className="mr-2">☑</span>
            Compétences
          </Link>

          <Link
            href="/tasks/tests"
            aria-current="step"
            className="border-b-2 border-[#b9d9bd] pb-2 text-[16px] font-semibold text-[#b9d9bd]"
          >
            <span className="mr-2 inline-block h-[17px] w-[17px] rounded-[5px] bg-[#b9d9bd] align-middle" />
            Tests
          </Link>
        </nav>

        {/* Carte des questions */}
        <div className="rounded-[16px] bg-white px-5 py-8 md:px-[70px] md:py-[43px]">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[170px_minmax(0,680px)] md:gap-[68px]">
            {/* Liste des questions */}
            <div className="order-2 mt-0 md:order-1 md:mt-[53px]">
              <QuestionsList
                questions={questions}
                activeQuestionId={activeQuestionId}
                onSelect={setActiveQuestionId}
                onDelete={deleteQuestion}
              />
            </div>

            {/* Éditeur */}
            <div className="order-1 min-w-0 md:order-2">
              <div className="mb-[18px]">
                <button
                  type="button"
                  onClick={addQuestion}
                  className="flex h-[36px] items-center justify-center gap-2 rounded-[7px] border border-[#0798dc] px-[18px] text-[13px] font-medium text-[#0798dc] transition hover:bg-[#eef8fd]"
                >
                  <span className="text-[17px]">⊕</span>
                  Ajouter une Question
                </button>
              </div>

              {activeQuestion ? (
                <QuestionEditor
                  question={activeQuestion}
                  onTitleChange={updateQuestionTitle}
                  onAddAnswer={addAnswer}
                  onAnswerTextChange={updateAnswerText}
                  onToggleCorrect={toggleCorrectAnswer}
                  onDeleteAnswer={deleteAnswer}
                />
              ) : (
                <div className="flex min-h-[404px] items-center justify-center rounded-[16px] bg-[#fafafa] text-center text-sm text-[#777]">
                  Aucune question. Ajoutez une question pour commencer.
                </div>
              )}

              <div className="mt-[24px]">
                <Link
                  href="/tasks/success"
                  className="flex h-[42px] w-full max-w-[213px] items-center justify-center rounded-[7px] bg-[#0798dc] text-[14px] font-medium text-white transition hover:bg-[#0786c2]"
                >
                  Terminer
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
