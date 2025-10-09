import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { teacherCalculationSchema, type TeacherCalculation } from "@shared/schema";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Calculator } from "lucide-react";

interface CalculatorFormProps {
  onCalculate: (data: TeacherCalculation) => void;
}

export default function CalculatorForm({ onCalculate }: CalculatorFormProps) {
  const form = useForm<TeacherCalculation>({
    resolver: zodResolver(teacherCalculationSchema),
    defaultValues: {
      teacherName: "",
      totalClasses: 0,
      firstYearClasses: 0,
      fifthYearClasses: 0,
      daStudents: 0,
    },
  });

  const handleSubmit = (data: TeacherCalculation) => {
    onCalculate(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="teacherName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome del Docente</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="Es. Prof. Mario Rossi"
                  data-testid="input-teacher-name"
                  className="min-h-12"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="totalClasses"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Numero Totale di Classi</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="number"
                  min="0"
                  placeholder="0"
                  data-testid="input-total-classes"
                  className="min-h-12"
                  onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                />
              </FormControl>
              <FormDescription>
                Numero complessivo di classi assegnate
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="firstYearClasses"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Classi Prime</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="number"
                  min="0"
                  placeholder="0"
                  data-testid="input-first-year-classes"
                  className="min-h-12"
                  onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                />
              </FormControl>
              <FormDescription>
                Numero di classi prime (moltiplicatore +1 ora)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="fifthYearClasses"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Classi Quinte</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="number"
                  min="0"
                  placeholder="0"
                  data-testid="input-fifth-year-classes"
                  className="min-h-12"
                  onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                />
              </FormControl>
              <FormDescription>
                Numero di classi quinte (moltiplicatore +1 ora)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="daStudents"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Numero Studenti DSA</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="number"
                  min="0"
                  placeholder="0"
                  data-testid="input-da-students"
                  className="min-h-12"
                  onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                />
              </FormControl>
              <FormDescription>
                Studenti con Disturbi Specifici dell'Apprendimento
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full min-h-12"
          data-testid="button-calculate"
        >
          <Calculator className="mr-2 h-5 w-5" />
          Calcola Ore di Impegno
        </Button>
      </form>
    </Form>
  );
}
