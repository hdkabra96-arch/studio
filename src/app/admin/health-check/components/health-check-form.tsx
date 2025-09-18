"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { analyzeDonorEligibility, type AnalyzeDonorEligibilityOutput } from "@/ai/flows/analyze-donor-eligibility";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Sparkles, ThumbsDown, ThumbsUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  healthDetails: z.string().min(50, "Please provide at least 50 characters of health details."),
});

export function HealthCheckForm() {
  const [result, setResult] = useState<AnalyzeDonorEligibilityOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      healthDetails: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const eligibilityResult = await analyzeDonorEligibility(values);
      setResult(eligibilityResult);
    } catch (error) {
      console.error("Error analyzing eligibility:", error);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "An unexpected error occurred. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="healthDetails"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Donor Health Details</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., '45-year-old male, non-smoker. History of hypertension, managed with medication. No major surgeries. Blood type A+. Generally healthy...'"
                    className="min-h-48"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
                <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Analyze Eligibility
                </>
            )}
          </Button>
        </form>
      </Form>

      {result && (
        <Card className="bg-secondary/50">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-4">
              Analysis Result
              <Badge variant={result.isEligible ? "default" : "destructive"} className="bg-green-600 text-white data-[state=destructive]:bg-red-600">
                {result.isEligible ? (
                  <ThumbsUp className="-ml-1 mr-2 h-4 w-4" />
                ) : (
                  <ThumbsDown className="-ml-1 mr-2 h-4 w-4" />
                )}
                {result.isEligible ? "Likely Eligible" : "Potential Issues Found"}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
                <h3 className="font-semibold text-muted-foreground">Flagged Issues & Explanation</h3>
                <p className="text-sm text-foreground/80 whitespace-pre-wrap">{result.flaggedIssues || "No significant issues were flagged based on the provided details."}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
