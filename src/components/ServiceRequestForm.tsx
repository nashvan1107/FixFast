"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  brands,
  models,
  problemCategories,
  type Model,
} from "@/lib/mobile-data";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Paperclip } from "lucide-react";
import { useAuth, useFirestore } from "@/firebase";
import { addDocumentNonBlocking, initiateAnonymousSignIn } from "@/firebase";
import { collection } from "firebase/firestore";
import { useEffect } from "react";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const serviceRequestSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  phoneNumber: z.string().min(10, "Please enter a valid phone number."),
  place: z.string().min(2, "Place must be at least 2 characters."),
  brand: z.string({ required_error: "Please select a brand." }),
  model: z.string({ required_error: "Please select a model." }),
  problems: z.array(z.string()).min(1, "Please select at least one problem."),
  description: z.string().optional(),
  images: z
    .custom<FileList>()
    .refine((files) => files.length <= 5, "You can upload a maximum of 5 images.")
    .refine(
      (files) =>
        !files || Array.from(files).every((file) => file.size <= MAX_FILE_SIZE),
      `Each file size should be less than 5MB.`
    )
    .refine(
      (files) =>
        !files || Array.from(files).every((file) =>
          ALLOWED_IMAGE_TYPES.includes(file.type)
        ),
      "Only .jpg, .png, and .webp formats are supported."
    )
    .optional(),
});

type ServiceRequestFormValues = z.infer<typeof serviceRequestSchema>;

export function ServiceRequestForm() {
  const [availableModels, setAvailableModels] = useState<Model[]>([]);
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();

  useEffect(() => {
    initiateAnonymousSignIn(auth);
  }, [auth]);

  const form = useForm<ServiceRequestFormValues>({
    resolver: zodResolver(serviceRequestSchema),
    defaultValues: {
      name: "",
      phoneNumber: "",
      place: "",
      problems: [],
      description: "",
    },
  });

  const { formState, watch } = form;
  const imageFiles = watch("images");

  function handleBrandChange(brandId: string) {
    const brandModels = models.filter((model) => model.brandId === brandId);
    setAvailableModels(brandModels);
    form.setValue("model", ""); // Reset model when brand changes
  }

  async function onSubmit(data: ServiceRequestFormValues) {
    if (!auth.currentUser) {
      toast({
        variant: "destructive",
        title: "Authentication Error",
        description: "Could not submit request. Please try again.",
      });
      return;
    }

    const problemDescriptions = data.problems.map(problemId => {
      for (const category of problemCategories) {
        const problem = category.problems.find(p => p.id === problemId);
        if (problem) return problem.label;
      }
      return problemId;
    });
    
    const newRequest = {
      ...data,
      userId: auth.currentUser.uid,
      requestDate: new Date().toISOString(),
      status: 'pending',
      imageUrls: [],
      problemDescription: problemDescriptions.join(', '),
    };

    delete newRequest.images; 
    delete newRequest.problems;

    const repairRequestsRef = collection(firestore, 'users', auth.currentUser.uid, 'repairRequests');
    await addDocumentNonBlocking(repairRequestsRef, newRequest);
    
    toast({
      title: "Request Submitted!",
      description: "We've received your repair request and will get back to you shortly.",
    });
    form.reset();
    setAvailableModels([]);
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-center font-headline text-2xl">
          Submit a Repair Request
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. 123-456-7890" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="place"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Place</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. New York, USA" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </div>
            
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="brand"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Brand</FormLabel>
                    <Select
                      onValueChange={(value) => {
                        field.onChange(value);
                        handleBrandChange(value);
                      }}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a brand" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {brands.map((brand) => (
                          <SelectItem key={brand.id} value={brand.id}>
                            {brand.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="model"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Model</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      disabled={availableModels.length === 0}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a model" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {availableModels.map((model) => (
                          <SelectItem key={model.id} value={model.id}>
                            {model.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="problems"
              render={() => (
                <FormItem>
                  <div>
                    <FormLabel className="text-base">
                      What's the problem?
                    </FormLabel>
                    <FormDescription>
                      Select all issues that apply.
                    </FormDescription>
                  </div>
                  <Accordion
                    type="multiple"
                    className="w-full"
                    defaultValue={problemCategories.map(c => c.id)}
                  >
                    {problemCategories.map((category) => (
                      <AccordionItem
                        key={category.id}
                        value={category.id}
                      >
                        <AccordionTrigger className="font-semibold hover:no-underline">
                          <div className="flex items-center gap-2">
                            <category.icon className="h-5 w-5 text-accent" />
                            {category.name}
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                          {category.problems.map((item) => (
                            <FormField
                              key={item.id}
                              control={form.control}
                              name="problems"
                              render={({ field }) => {
                                return (
                                  <FormItem
                                    key={item.id}
                                    className="flex flex-row items-center space-x-3 space-y-0"
                                  >
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(item.id)}
                                        onCheckedChange={(checked) => {
                                          return checked
                                            ? field.onChange([
                                                ...(field.value || []),
                                                item.id,
                                              ])
                                            : field.onChange(
                                                field.value?.filter(
                                                  (value) => value !== item.id
                                                )
                                              );
                                        }}
                                      />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                      {item.label}
                                    </FormLabel>
                                  </FormItem>
                                );
                              }}
                            />
                          ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                  <FormMessage className="pt-2" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Additional Details</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us more about the issue..."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Provide any extra information that might help us.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="images"
              render={({ field: { onChange, value, ...fieldProps } }) => (
                <FormItem>
                  <FormLabel>Upload Photos (Optional)</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        type="file"
                        multiple
                        accept="image/png, image/jpeg, image/webp"
                        className="hidden"
                        id="file-upload"
                        onChange={(e) => onChange(e.target.files)}
                      />
                      <label htmlFor="file-upload" className="w-full">
                        <div
                          className="w-full cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
                        >
                          <Paperclip className="h-4 w-4" />
                          Choose files to upload
                        </div>
                      </label>
                    </div>
                  </FormControl>
                  {imageFiles && imageFiles.length > 0 && (
                     <FormDescription>
                       {imageFiles.length} file(s) selected.
                     </FormDescription>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={formState.isSubmitting}>
              {formState.isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Request"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
