import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { DataShape } from "@/lib/columns";

interface FormDialogProps {
  trigger: React.ReactNode;
  title: string;
  description: string;
  initialData?: DataShape;
  onSubmit: (data: DataShape) => void;
  fields: string[]; // e.g., ['name', 'email', 'role']
}

const FormDialog = ({
  trigger,
  title,
  description,
  initialData,
  onSubmit,
  fields,
}: FormDialogProps) => {
  // Dynamically create a Zod schema from the fields
  const formSchema = z.object(
    fields.reduce((acc, field) => {
      acc[field] = z.string().min(1, { message: `${field} is required` });
      return acc;
    }, {} as Record<string, z.ZodString>)
  );

  const form = useForm<DataShape>({
    resolver: zodResolver(formSchema),
    defaultValues:
      initialData ||
      fields.reduce((acc, field) => ({ ...acc, [field]: "" }), {}),
  });

  const handleFormSubmit = (data: DataShape) => {
    onSubmit(data);
    // In a real app, you would handle API calls here.
    // For this UI-only version, we just call the callback.
    console.log("Form submitted (UI only):", data);
    // No dialog close here, it will be handled by the parent or by the DialogClose button
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <form
          onSubmit={form.handleSubmit(handleFormSubmit)}
          className="space-y-4"
        >
          {fields.map((field) => (
            <div key={field} className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor={field} className="text-right capitalize">
                {field}
              </Label>
              <div className="col-span-3">
                <Input id={field} {...form.register(field)} />
                {form.formState.errors[field] && (
                  <p className="text-red-500 text-sm mt-1">
                    {typeof form.formState.errors[field]?.message === "string"
                      ? form.formState.errors[field]?.message
                      : null}
                  </p>
                )}
              </div>
            </div>
          ))}
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default FormDialog;
