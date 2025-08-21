'use client';

import { useState, useEffect, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { summarizeDocument, SummarizeDocumentOutput } from '@/ai/flows/summarize-document';
import { generateQuiz, GenerateQuizOutput } from '@/ai/flows/generate-quiz';
import { ArrowLeft, ArrowRight, Loader2, Shuffle, ThumbsDown, ThumbsUp } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { studyMaterials, StudyMaterial } from '@/lib/data';
import Link from 'next/link';

type Quiz = {
  question: string;
  options: string[];
  answer: string;
};

const SummaryView = ({ documentContent }: { documentContent: string }) => {
  const [summary, setSummary] = useState<SummarizeDocumentOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    summarizeDocument({ documentContent })
      .then(setSummary)
      .finally(() => setLoading(false));
  }, [documentContent]);

  if (loading) {
    return <div className="flex items-center gap-2"><Loader2 className="animate-spin h-5 w-5" /> Generating summary...</div>;
  }

  return <p className="whitespace-pre-wrap leading-relaxed">{summary?.summary}</p>;
};

const QuizView = ({ documentContent }: { documentContent: string }) => {
  const [quiz, setQuiz] = useState<Quiz[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    generateQuiz({ documentContent })
      .then((res: GenerateQuizOutput) => {
        try {
          const parsedQuiz = JSON.parse(res.quiz);
          setQuiz(parsedQuiz);
        } catch (e) {
          console.error("Failed to parse quiz JSON:", e);
          toast({ title: "Error", description: "Failed to load quiz.", variant: 'destructive' });
        }
      })
      .finally(() => setLoading(false));
  }, [documentContent, toast]);

  const handleCheckAnswer = () => {
    if (!selectedAnswer) return;
    if (selectedAnswer === quiz[currentQuestionIndex].answer) {
      setScore(s => s + 1);
    }
    setShowResult(true);
  };

  const handleNextQuestion = () => {
    setShowResult(false);
    setSelectedAnswer(null);
    setCurrentQuestionIndex(i => i + 1);
  };
  
  const handleRestart = () => {
    setShowResult(false);
    setSelectedAnswer(null);
    setCurrentQuestionIndex(0);
    setScore(0);
  }

  if (loading) return <div className="flex items-center gap-2"><Loader2 className="animate-spin h-5 w-5" /> Generating quiz...</div>;
  if (!quiz || quiz.length === 0) return <p>Could not generate a quiz for this material.</p>;

  if (currentQuestionIndex >= quiz.length) {
    return (
        <div className="text-center">
            <h2 className="text-2xl font-bold">Quiz Complete!</h2>
            <p className="mt-2 text-lg">Your score: {score} / {quiz.length}</p>
            <Button onClick={handleRestart} className="mt-4">Try Again</Button>
        </div>
    );
  }

  const currentQuestion = quiz[currentQuestionIndex];
  const isCorrect = selectedAnswer === currentQuestion.answer;

  return (
    <div>
      <p className="text-sm text-muted-foreground mb-2">Question {currentQuestionIndex + 1} of {quiz.length}</p>
      <h3 className="text-lg font-semibold mb-4">{currentQuestion.question}</h3>
      <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer} disabled={showResult}>
        {currentQuestion.options.map((option, i) => (
          <div key={i} className={cn("flex items-center space-x-2 p-3 rounded-lg border transition-colors", 
            showResult && option === currentQuestion.answer && "bg-green-100 border-green-300",
            showResult && option !== currentQuestion.answer && option === selectedAnswer && "bg-red-100 border-red-300"
          )}>
            <RadioGroupItem value={option} id={`q${currentQuestionIndex}-o${i}`} />
            <Label htmlFor={`q${currentQuestionIndex}-o${i}`} className="flex-1 cursor-pointer">{option}</Label>
          </div>
        ))}
      </RadioGroup>

      {showResult && (
        <div className={cn("mt-4 p-3 rounded-lg flex items-center gap-2", isCorrect ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800")}>
          {isCorrect ? <ThumbsUp className="h-5 w-5"/> : <ThumbsDown className="h-5 w-5"/>}
          <p>{isCorrect ? "Correct!" : `Correct answer: ${currentQuestion.answer}`}</p>
        </div>
      )}

      <div className="mt-6">
        {showResult ? (
          <Button onClick={handleNextQuestion}>
            {currentQuestionIndex === quiz.length - 1 ? "Finish Quiz" : "Next Question"} <ArrowRight className="ml-2 h-4 w-4"/>
          </Button>
        ) : (
          <Button onClick={handleCheckAnswer} disabled={!selectedAnswer}>Check Answer</Button>
        )}
      </div>
    </div>
  );
};

const FlashcardView = ({ documentContent }: { documentContent: string }) => {
  const [flashcards, setFlashcards] = useState<{ term: string; definition: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    summarizeDocument({ documentContent })
      .then(res => {
        const summary = res.summary || '';
        const parts = summary.split('\n').filter(p => p.trim() !== '');
        const generatedCards = [];
        for (let i = 0; i < parts.length; i += 2) {
          if (parts[i+1]) {
            generatedCards.push({ term: parts[i], definition: parts[i+1] });
          }
        }
        setFlashcards(generatedCards.length > 0 ? generatedCards : [{term: "Summary", definition: summary}]);
      })
      .finally(() => setLoading(false));
  }, [documentContent]);
  
  const handleShuffle = () => {
    setFlashcards(cards => [...cards].sort(() => Math.random() - 0.5));
    setCurrentCard(0);
    setIsFlipped(false);
  }

  if (loading) return <div className="flex items-center gap-2"><Loader2 className="animate-spin h-5 w-5" /> Generating flashcards...</div>;
  if (flashcards.length === 0) return <p>Could not generate flashcards for this material.</p>;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-full max-w-xl h-64 [perspective:1000px]">
        <div
          className="relative w-full h-full text-center transition-transform duration-700 [transform-style:preserve-3d]"
          style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div className="absolute w-full h-full p-4 flex items-center justify-center bg-card border rounded-lg shadow-md [backface-visibility:hidden]">
            <p className="text-xl font-semibold">{flashcards[currentCard].term}</p>
          </div>
          <div className="absolute w-full h-full p-4 flex items-center justify-center bg-card border rounded-lg shadow-md [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <p className="text-md">{flashcards[currentCard].definition}</p>
          </div>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">{currentCard + 1} / {flashcards.length}</p>
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => setCurrentCard(p => Math.max(0, p - 1))} disabled={currentCard === 0}>
          <ArrowLeft />
        </Button>
        <Button variant="outline" onClick={handleShuffle}><Shuffle className="mr-2 h-4 w-4" /> Shuffle</Button>
        <Button variant="outline" size="icon" onClick={() => setCurrentCard(p => Math.min(flashcards.length - 1, p + 1))} disabled={currentCard === flashcards.length - 1}>
          <ArrowRight />
        </Button>
      </div>
    </div>
  );
};

export default function MaterialDetailPage({ params }: { params: { id: string } }) {
  const [material, setMaterial] = useState<StudyMaterial | null>(null);

  useEffect(() => {
    if (params.id && studyMaterials[params.id]) {
      setMaterial(studyMaterials[params.id]);
    }
  }, [params.id]);

  if (!material) {
    return <div className="text-center">Material not found.</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link href="/materials" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 mb-2">
            <ArrowLeft className="h-4 w-4" /> Back to Materials
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">{material.title}</h1>
        <p className="text-muted-foreground">{material.type} - Uploaded on {material.date}</p>
      </div>
      <Tabs defaultValue="summary" className="w-full">
        <TabsList>
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="quiz">Quiz</TabsTrigger>
          <TabsTrigger value="flashcards">Flashcards</TabsTrigger>
        </TabsList>
        <TabsContent value="summary">
          <Card>
            <CardHeader><CardTitle>AI-Generated Summary</CardTitle></CardHeader>
            <CardContent><SummaryView documentContent={material.content} /></CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="quiz">
          <Card>
            <CardHeader><CardTitle>Test Your Knowledge</CardTitle></CardHeader>
            <CardContent><QuizView documentContent={material.content} /></CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="flashcards">
          <Card>
            <CardHeader><CardTitle>Review with Flashcards</CardTitle></CardHeader>
            <CardContent><FlashcardView documentContent={material.content} /></CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
