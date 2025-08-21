import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, PlusCircle } from "lucide-react";
import Link from 'next/link';
import { studyMaterials } from "@/lib/data";

export default function MaterialsPage() {
    const materials = Object.values(studyMaterials);

    return (
        <div className="flex flex-col gap-8">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">My Materials</h1>
                    <p className="text-muted-foreground">All your uploaded study materials in one place.</p>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Upload New
                </Button>
            </header>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {materials.map(material => (
                    <Link href={`/materials/${material.id}`} key={material.id} className="block">
                        <Card className="hover:shadow-lg transition-shadow h-full">
                            <CardHeader>
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-primary/10 rounded-lg">
                                        <FileText className="text-primary h-6 w-6" />
                                    </div>
                                    <div>
                                        <CardTitle>{material.title}</CardTitle>
                                        <CardDescription>
                                            {material.type} - Uploaded on {material.date}
                                        </CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">Click to view summary, quiz, and flashcards.</p>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
