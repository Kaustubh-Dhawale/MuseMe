"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Heart, HeartCrack, X } from "lucide-react";
import { findLesson } from "@/lib/curriculum";
import { INSTRUMENTS } from "@/lib/instruments";
import { useProgress } from "@/components/providers/ProgressProvider";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
import MultipleChoice from "@/components/lesson/MultipleChoice";
import TapMatch, { isTapCorrect, type TapSelection } from "@/components/lesson/TapMatch";
import SuccessModal from "@/components/lesson/SuccessModal";

type Status = "idle" | "correct" | "wrong";

export default function LessonClient() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { progress, loseHeart, refillHearts, completeLesson } = useProgress();

  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [tapSelection, setTapSelection] = useState<TapSelection | null>(null);
  const [finished, setFinished] = useState(false);
  const [outOfHearts, setOutOfHearts] = useState(false);

  const found = findLesson(id);
  if (!found) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-xl font-black">Hmm, that lesson doesn&apos;t exist 🤔</p>
        <Link href="/">
          <Button variant="primary">Back to path</Button>
        </Link>
      </main>
    );
  }

  const { lesson, instrument } = found;
  const theme = INSTRUMENTS[instrument];
  const exercise = lesson.exercises[index];
  const total = lesson.exercises.length;

  const hasAnswer =
    exercise.type === "multiple-choice" ? selectedOption !== null : tapSelection !== null;

  function check() {
    const correct =
      exercise.type === "multiple-choice"
        ? selectedOption === exercise.correctId
        : isTapCorrect(exercise, tapSelection);

    if (correct) {
      setStatus("correct");
    } else {
      setStatus("wrong");
      loseHeart();
    }
  }

  function advance() {
    if (status === "wrong" && progress.hearts <= 0) {
      setOutOfHearts(true);
      return;
    }

    if (status === "correct") {
      if (index + 1 >= total) {
        completeLesson(lesson.id, lesson.xp);
        setFinished(true);
        return;
      }
      setIndex(index + 1);
    }
    // wrong answer with hearts left → retry the same exercise
    setStatus("idle");
    setSelectedOption(null);
    setTapSelection(null);
  }

  const progressValue = (index + (status === "correct" ? 1 : 0)) / total;

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Lesson header: quit, progress, hearts */}
      <header className="mx-auto flex w-full max-w-md items-center gap-3 px-4 py-4">
        <Link href="/" aria-label="Quit lesson" className="text-muted hover:text-ink">
          <X size={26} strokeWidth={3} />
        </Link>
        <ProgressBar value={progressValue} colorClass={theme.bg} className="flex-1" />
        <span className="flex items-center gap-1 font-extrabold text-heart">
          <Heart size={20} fill="currentColor" strokeWidth={0} />
          {progress.hearts}
        </span>
      </header>

      <main className="mx-auto w-full max-w-md flex-1 px-4 pb-40 pt-2">
        <motion.div
          key={`${exercise.id}-${status === "idle" ? "try" : "checked"}`}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
        >
          {exercise.type === "multiple-choice" ? (
            <MultipleChoice
              exercise={exercise}
              selectedId={selectedOption}
              onSelect={setSelectedOption}
              status={status}
            />
          ) : (
            <TapMatch
              exercise={exercise}
              selection={tapSelection}
              onSelect={setTapSelection}
              status={status}
            />
          )}
        </motion.div>
      </main>

      {/* Check / feedback footer */}
      <footer
        className={`fixed inset-x-0 bottom-0 border-t-2 ${
          status === "correct"
            ? "border-guitar bg-guitar-soft"
            : status === "wrong"
              ? "border-heart bg-violin-soft"
              : "border-line bg-white"
        }`}
      >
        <div className="mx-auto flex max-w-md flex-col gap-3 px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {status !== "idle" && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`text-lg font-black ${
                status === "correct" ? "text-guitar-dark" : "text-violin-dark"
              }`}
            >
              {status === "correct" ? "Nice! That's right 🎵" : "Not quite — try again!"}
            </motion.p>
          )}
          {status === "idle" ? (
            <Button
              variant={hasAnswer ? instrument : "locked"}
              fullWidth
              disabled={!hasAnswer}
              onClick={check}
            >
              Check
            </Button>
          ) : (
            <Button
              variant={status === "correct" ? "guitar" : "danger"}
              fullWidth
              onClick={advance}
            >
              {status === "correct" ? "Continue" : "Got it"}
            </Button>
          )}
        </div>
      </footer>

      {finished && (
        <SuccessModal
          xp={lesson.xp}
          streak={progress.streak}
          onContinue={() => router.push("/")}
        />
      )}

      {outOfHearts && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-white/95 px-6 text-center"
          role="dialog"
          aria-label="Out of hearts"
        >
          <HeartCrack size={64} className="text-heart" />
          <h1 className="text-2xl font-black">You&apos;re out of hearts!</h1>
          <p className="max-w-xs font-semibold text-muted">
            Take a breather — your hearts are refilled so you can keep practicing.
          </p>
          <Button
            variant="danger"
            fullWidth
            className="max-w-xs"
            onClick={() => {
              refillHearts();
              router.push("/");
            }}
          >
            Refill &amp; go back
          </Button>
        </motion.div>
      )}
    </div>
  );
}
