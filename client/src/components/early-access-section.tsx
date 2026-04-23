// import { useState, useEffect } from "react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Textarea } from "@/components/ui/textarea";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useMutation } from "@tanstack/react-query";
// import { apiRequest } from "@/lib/queryClient";
// import { useToast } from "@/hooks/use-toast";
// import { Handshake, Loader2, Check } from "lucide-react";
// import { motion } from "framer-motion";
// import { insertInvestorInterestSchema } from "@shared/schema";
// import type { InsertInvestorInterest } from "@shared/schema";

// export default function EarlyAccessSection() {
//   const { toast } = useToast();

//   // Investor Form
//   const investorForm = useForm<InsertInvestorInterest>({
//     resolver: zodResolver(insertInvestorInterestSchema),
//     defaultValues: {
//       name: "",
//       email: "",
//       interestType: "",
//       message: "",
//     },
//   });

//   // Listen for preselect events from footer navigation
//   useEffect(() => {
//     const handlePreselectInterest = (event: CustomEvent) => {
//       const preselect = event.detail;
      
//       if (preselect === 'investor') {
//         investorForm.setValue('interestType', 'investor');
//       } else if (preselect === 'contact') {
//         investorForm.setValue('interestType', 'general-inquiries');
//       }
//     };

//     window.addEventListener('preselectInterest', handlePreselectInterest as EventListener);
    
//     return () => {
//       window.removeEventListener('preselectInterest', handlePreselectInterest as EventListener);
//     };
//   }, [investorForm]);

//   // Investor Mutation
//   const investorMutation = useMutation({
//     mutationFn: async (data: InsertInvestorInterest) => {
//       return await apiRequest("POST", "/api/investor-interest", data);
//     },
//     onSuccess: () => {
//       toast({
//         title: "Success!",
//         description: "Thank you for your interest. We'll be in touch soon.",
//       });
//       investorForm.reset();
//     },
//     onError: (error: any) => {
//       toast({
//         title: "Error",
//         description: error.message || "Failed to submit. Please try again.",
//         variant: "destructive",
//       });
//     },
//   });

//   const onInvestorSubmit = (data: InsertInvestorInterest) => {
//     investorMutation.mutate(data);
//   };

//   return (
//     <section id="early-access" className="full-width-bg section-spacing" style={{ background: '#f5f4f2' }}>
//       <div className="container">
//         <div className="flex justify-center">
//           <div className="w-full max-w-2xl">
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8 }}
//               viewport={{ once: true }}
//             >
//               <Card className="shadow-lg border-0" style={{ background: '#3a3835' }}>
//                 <CardContent className="p-4 md:p-6 lg:p-8">
//                   <div className="text-center mb-6 md:mb-8 lg:mb-12">
//                     <h3 className="text-white mb-4 md:mb-6 text-lg md:text-xl font-light leading-tight">
//                       Join The Health Intelligence Ecosystem
//                     </h3>
//                     <p className="text-white text-xs leading-relaxed mb-4 md:mb-6">
//                       For clinics, labs, wellness brands, fitness experts & corporate wellness programs seeking cutting-edge health intelligence.
//                     </p>
//                   </div>
                  
//                   <form onSubmit={investorForm.handleSubmit(onInvestorSubmit)} className="space-y-6">
//                     <div className="space-y-2">
//                       <Label htmlFor="investorName" className="text-slate-300">
//                         Full Name / Organization <span className="text-white">*</span>
//                       </Label>
//                       <Input
//                         id="investorName"
//                         placeholder="Your name or organization"
//                         {...investorForm.register("name")}
//                         className="h-12 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 text-sm"
//                       />
//                       {investorForm.formState.errors.name && (
//                         <p className="text-sm text-red-400">
//                           {investorForm.formState.errors.name.message}
//                         </p>
//                       )}
//                     </div>
                    
//                     <div className="space-y-2">
//                       <Label htmlFor="investorEmail" className="text-slate-300">
//                         Contact Email <span className="text-white">*</span>
//                       </Label>
//                       <Input
//                         id="investorEmail"
//                         type="email"
//                         placeholder="contact@example.com"
//                         {...investorForm.register("email")}
//                         className="h-12 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 text-sm"
//                       />
//                       {investorForm.formState.errors.email && (
//                         <p className="text-sm text-red-400">
//                           {investorForm.formState.errors.email.message}
//                         </p>
//                       )}
//                     </div>
                    
//                     <div className="space-y-2">
//                       <Label htmlFor="interestType" className="text-slate-300">
//                         I'm interested as a... <span className="text-white">*</span>
//                       </Label>
//                       <Select 
//                         value={investorForm.watch("interestType")} 
//                         onValueChange={(value) => investorForm.setValue("interestType", value)}
//                       >
//                         <SelectTrigger className="h-12 bg-slate-700 border-slate-600 text-white text-sm">
//                           <SelectValue placeholder="Select your interest" />
//                         </SelectTrigger>
//                         <SelectContent style={{ fontSize: '10px', lineHeight: '1.1' }}>
//                           <SelectItem value="individual-user" style={{ fontSize: '10px', lineHeight: '1.1' }}>Individual User</SelectItem>
//                           <SelectItem value="clinic" style={{ fontSize: '10px', lineHeight: '1.1' }}>Clinic / Medical Practice</SelectItem>
//                           <SelectItem value="lab" style={{ fontSize: '10px', lineHeight: '1.1' }}>Laboratory / Testing Center</SelectItem>
//                           <SelectItem value="wellness-brand" style={{ fontSize: '10px', lineHeight: '1.1' }}>Wellness Brand</SelectItem>
//                           <SelectItem value="fitness-expert" style={{ fontSize: '10px', lineHeight: '1.1' }}>Fitness Expert / Trainer</SelectItem>
//                           <SelectItem value="corporate-wellness" style={{ fontSize: '10px', lineHeight: '1.1' }}>Corporate Wellness Program</SelectItem>
//                           <SelectItem value="investor" style={{ fontSize: '10px', lineHeight: '1.1' }}>Investor</SelectItem>
//                           <SelectItem value="partner" style={{ fontSize: '10px', lineHeight: '1.1' }}>Strategic Partner</SelectItem>
//                           <SelectItem value="general-inquiries" style={{ fontSize: '10px', lineHeight: '1.1' }}>General inquiries</SelectItem>
//                         </SelectContent>
//                       </Select>
//                       {investorForm.formState.errors.interestType && (
//                         <p className="text-sm text-red-400">
//                           {investorForm.formState.errors.interestType.message}
//                         </p>
//                       )}
//                     </div>
                    
//                     <div className="space-y-2">
//                       <Label htmlFor="message" className="text-slate-300">
//                         Message
//                       </Label>
//                       <Textarea
//                         id="message"
//                         rows={3}
//                         placeholder="Tell us about your interests..."
//                         {...investorForm.register("message")}
//                         className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 text-sm"
//                       />
//                       {investorForm.formState.errors.message && (
//                         <p className="text-sm text-red-400">
//                           {investorForm.formState.errors.message.message}
//                         </p>
//                       )}
//                     </div>
                    
//                     <Button
//                       type="submit"
//                       disabled={investorMutation.isPending}
//                       className="w-full bg-white text-slate-900 h-12 transition-colors"
//                       onMouseEnter={(e) => {
//                         if (!investorMutation.isPending) {
//                           e.currentTarget.style.backgroundColor = '#89735f';
//                           e.currentTarget.style.color = '#ffffff';
//                         }
//                       }}
//                       onMouseLeave={(e) => {
//                         if (!investorMutation.isPending) {
//                           e.currentTarget.style.backgroundColor = '#ffffff';
//                           e.currentTarget.style.color = '#1e293b';
//                         }
//                       }}
//                     >
//                       {investorMutation.isPending ? (
//                         <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                       ) : investorMutation.isSuccess ? (
//                         <Check className="mr-2 h-4 w-4" />
//                       ) : (
//                         <Handshake className="mr-2 h-4 w-4" />
//                       )}
//                       {investorMutation.isPending ? "Submitting..." : 
//                        investorMutation.isSuccess ? "Success!" : "Join Ecosystem"}
//                     </Button>
//                   </form>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Check } from "lucide-react";
import { motion } from "framer-motion";
import { insertInvestorInterestSchema } from "@shared/schema";
import type { InsertInvestorInterest } from "@shared/schema";

export default function EarlyAccessSection() {
  const { toast } = useToast();

  const investorForm = useForm<InsertInvestorInterest>({
    resolver: zodResolver(insertInvestorInterestSchema),
    defaultValues: {
      name: "",
      email: "",
      interestType: "",
      message: "",
    },
  });

  /* === Footer preselect listener === */
  useEffect(() => {
    const handler = (e: CustomEvent) => {
      investorForm.setValue(
        "interestType",
        e.detail === "investor" ? "investor" : "general-inquiries"
      );
    };
    window.addEventListener("preselectInterest", handler as EventListener);
    return () =>
      window.removeEventListener("preselectInterest", handler as EventListener);
  }, [investorForm]);

  const mutation = useMutation({
    mutationFn: (data: InsertInvestorInterest) =>
      apiRequest("POST", "/api/investor-interest", data),
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "We'll be in touch shortly.",
      });
      investorForm.reset();
    },
    onError: () =>
      toast({
        title: "Error",
        description: "Submission failed. Please try again.",
        variant: "destructive",
      }),
  });

  return (
    <section
      id="early-access"
      className="bg-[#f5f4f2] py-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-2 bg-white  overflow-hidden shadow-xl"
        >
          {/* LEFT VISUAL */}
          <div className="relative hidden lg:block">
            <img
              src="/ai-human.jpg"   // ← replace with your image
              alt="Health Intelligence"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* RIGHT FORM */}
          <div className="p-8 md:p-12">
            <h2 className="text-2xl font-light text-gray-900 mb-4 leading-snug">
              Join The Health Intelligence Ecosystem
            </h2>

            <p className="text-sm text-gray-500 mb-8 max-w-md">
              For clinics, labs, wellness brands, fitness experts & corporate
              wellness programs seeking cutting-edge health intelligence.
            </p>

            <form
              onSubmit={investorForm.handleSubmit((d) => mutation.mutate(d))}
              className="space-y-6"
            >
              {/* Name */}
              <div>
                <Label className="text-xs text-gray-600">
                  FULL NAME / ORGANIZATION
                </Label>
                <Input
                  {...investorForm.register("name")}
                  placeholder="Enter your name/organization"
                  className="mt-2 h-11"
                />
              </div>

              {/* Interest */}
              <div>
                <Label className="text-xs text-gray-600">
                  I'M INTERESTED AS A...
                </Label>
                <Select
                  value={investorForm.watch("interestType")}
                  onValueChange={(v) =>
                    investorForm.setValue("interestType", v)
                  }
                >
                  <SelectTrigger className="mt-2 h-11">
                    <SelectValue placeholder="Select your interest" />
                  </SelectTrigger>
                  <SelectContent>
                    {[
                      "Individual User",
                      "Clinic",
                      "Laboratory",
                      "Wellness Brand",
                      "Fitness Expert",
                      "Corporate Wellness",
                      "Investor",
                      "Partner",
                      "General inquiries",
                    ].map((v) => (
                      <SelectItem
                        key={v}
                        value={v.toLowerCase().replace(/\s/g, "-")}
                      >
                        {v}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Email */}
              <div>
                <Label className="text-xs text-gray-600">EMAIL</Label>
                <Input
                  type="email"
                  {...investorForm.register("email")}
                  placeholder="Email"
                  className="mt-2 h-11"
                />
              </div>

              {/* Message */}
              <div>
                <Label className="text-xs text-gray-600">MESSAGE</Label>
                <Textarea
                  {...investorForm.register("message")}
                  placeholder="I'd love to learn more about your services"
                  rows={4}
                  className="mt-2"
                />
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={mutation.isPending}
                className="bg-[#2f4b6f] text-white px-6 h-11 rounded-md flex items-center gap-2"
              >
                {mutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : mutation.isSuccess ? (
                  <Check className="h-4 w-4" />
                ) : null}
                Submit →
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
