'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowUpRight, BookOpen, Flame, Zap, BrainCircuit } from "lucide-react";

const StatCard = ({ title, value, icon: Icon, description, color }) => (
  <Card className="flex flex-col shadow-sm hover:shadow-md transition-shadow">
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className={`h-5 w-5 ${color}`} />
    </CardHeader>
    <CardContent className="flex-grow">
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

const SubjectProgress = ({ subject, progress, color }) => (
  <div className="flex items-center gap-4">
    <div className="p-3 rounded-lg" style={{ backgroundColor: `${color}20` }}>
      <BookOpen className="w-6 h-6" style={{ color: color }} />
    </div>
    <div className="flex-1">
      <div className="flex justify-between items-center mb-1">
        <p className="font-medium text-sm">{subject}</p>
        <p className="text-sm font-medium" style={{ color }}>{progress}%</p>
      </div>
      <Progress value={progress} className="h-2" style={{'--custom-color': color} as React.CSSProperties} indicatorClassName="bg-[var(--custom-color)]" />
    </div>
  </div>
);

const Heatmap = () => {
    const weeks = 20;
    const days = 7;
    const data = Array.from({ length: weeks * days }, () => Math.floor(Math.random() * 5));

    const getColor = (value) => {
      const greenShades = ['#ebedf0', '#A5D6A7', '#81C784', '#4CAF50', '#388E3C'];
      return greenShades[value] || greenShades[0];
    };
  
    return (
      <div className="grid grid-rows-7 grid-flow-col gap-1">
        {data.map((value, index) => (
          <div key={index} className="w-full aspect-square rounded-sm" style={{ backgroundColor: getColor(value) }} />
        ))}
      </div>
    );
};

const MindMap = () => (
    <div className="flex flex-col items-center justify-center p-4 rounded-lg min-h-[300px] w-full">
        <div className="relative flex flex-col items-center font-medium">
            <div className="bg-[#E3F2FD] text-[#1E88E5] rounded-lg p-3 px-4 text-sm shadow-md z-10">Quantum Physics</div>

            <div className="absolute top-full left-1/2 w-0.5 h-12 bg-border -translate-x-1/2"></div>
            <div className="absolute top-[calc(100%+3rem)] left-1/2 w-80 h-0.5 bg-border -translate-x-1/2"></div>
            
            <div className="absolute top-[calc(100%+3rem)] left-0 w-0.5 h-8 bg-border"></div>
            <div className="absolute top-[calc(100%+3rem)] left-1/2 w-0.5 h-8 bg-border -translate-x-1/2"></div>
            <div className="absolute top-[calc(100%+3rem)] right-0 w-0.5 h-8 bg-border"></div>

            <div className="mt-28 grid grid-cols-3 gap-x-10 text-center text-xs w-full">
                <div className="bg-[#E8F5E9] text-[#4CAF50] rounded-lg p-2 shadow">Superposition</div>
                <div className="bg-[#E8F5E9] text-[#4CAF50] rounded-lg p-2 shadow">Entanglement</div>
                <div className="bg-[#E8F5E9] text-[#4CAF50] rounded-lg p-2 shadow">Wave-particle duality</div>
            </div>
        </div>
    </div>
);

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back!</h1>
          <p className="text-muted-foreground">Let's make today a productive study day.</p>
        </div>
        <Button>
          Start New Session <ArrowUpRight className="ml-2 h-4 w-4" />
        </Button>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Active Courses" value="4" icon={BookOpen} description="+2 this month" color="text-[#64B5F6]" />
        <StatCard title="Study Streak" value="12 days" icon={Flame} description="You're on fire!" color="text-orange-500" />
        <StatCard title="Quizzes Passed" value="85%" icon={Zap} description="Average Score" color="text-[#A5D6A7]" />
        <StatCard title="AI Tutor Chats" value="23" icon={BrainCircuit} description="+5 today" color="text-purple-500" />
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Subject Progress</CardTitle>
            <CardDescription>Your mastery level across different subjects.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <SubjectProgress subject="Quantum Mechanics" progress={75} color="#64B5F6" />
            <SubjectProgress subject="General Relativity" progress={60} color="#A5D6A7" />
            <SubjectProgress subject="Organic Chemistry" progress={45} color="#FFB74D" />
            <SubjectProgress subject="Data Structures" progress={90} color="#BA68C8" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Knowledge Heatmap</CardTitle>
            <CardDescription>Activity over the last 20 weeks.</CardDescription>
          </CardHeader>
          <CardContent>
            <Heatmap />
            <div className="flex justify-end items-center gap-2 mt-2 text-xs text-muted-foreground">
              <span>Less</span>
              <div className="w-3 h-3 rounded-sm bg-gray-200"></div>
              <div className="w-3 h-3 rounded-sm bg-green-200"></div>
              <div className="w-3 h-3 rounded-sm bg-green-400"></div>
              <div className="w-3 h-3 rounded-sm bg-green-600"></div>
              <div className="w-3 h-3 rounded-sm bg-green-800"></div>
              <span>More</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Custom Mind Map: Quantum Physics</CardTitle>
          <CardDescription>Visualizing key concepts and their connections.</CardDescription>
        </CardHeader>
        <CardContent>
          <MindMap />
        </CardContent>
      </Card>
    </div>
  )
}
