'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { generatePersonalizedStudyPlan } from '@/ai/flows/personalized-study-plan';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function StudyPlanPage() {
    const [interests, setInterests] = useState('Quantum Physics, General Relativity');
    const [performanceData, setPerformanceData] = useState('Struggling with mathematical derivations in relativity.');
    const [studyPlan, setStudyPlan] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setStudyPlan('');

        try {
            const result = await generatePersonalizedStudyPlan({
                uploadedContentSummary: "User has uploaded notes on Quantum Mechanics and General Relativity.",
                subjectInterests: interests.split(',').map(s => s.trim()),
                performanceData,
            });
            setStudyPlan(result.studyPlan);
        } catch (error) {
            console.error(error);
            toast({
                title: 'Error generating study plan',
                description: 'An unexpected error occurred. Please try again.',
                variant: 'destructive'
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="grid md:grid-cols-2 gap-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Personalized Study Plan</h1>
                <p className="text-muted-foreground mt-1">Tell us about your goals to generate a custom plan.</p>
                
                <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="interests">Subjects of Interest (comma-separated)</Label>
                        <Input 
                            id="interests" 
                            value={interests} 
                            onChange={(e) => setInterests(e.target.value)}
                            placeholder="e.g., Biology, Algebra, History"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="performance">Weak/Strong Areas</Label>
                        <Textarea 
                            id="performance" 
                            value={performanceData} 
                            onChange={(e) => setPerformanceData(e.target.value)}
                            placeholder="e.g., Strong in concepts, weak in problem-solving."
                            rows={4}
                        />
                    </div>
                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</> : 'Generate Plan'}
                    </Button>
                </form>
            </div>
            
            <Card className="min-h-[300px]">
                <CardHeader>
                    <CardTitle>Your AI-Generated Plan</CardTitle>
                    <CardDescription>Follow this schedule for optimal learning.</CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading && (
                        <div className="flex justify-center items-center h-48">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    )}
                    {studyPlan ? (
                        <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
                            {studyPlan}
                        </div>
                    ) : (
                        !isLoading && <p className="text-muted-foreground text-center pt-16">Your study plan will appear here.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
