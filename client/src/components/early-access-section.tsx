import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Rocket, Handshake, Loader2, Check } from "lucide-react";
import { motion } from "framer-motion";
import { insertEarlyAccessSignupSchema, insertInvestorInterestSchema } from "@shared/schema";
import type { InsertEarlyAccessSignup, InsertInvestorInterest } from "@shared/schema";

export default function EarlyAccessSection() {
  const { toast } = useToast();

  // Early Access Form
  const earlyAccessForm = useForm<InsertEarlyAccessSignup>({
    resolver: zodResolver(insertEarlyAccessSignupSchema),
    defaultValues: {
      email: "",
      userType: "",
      newsletter: false,
    },
  });

  // Investor Form
  const investorForm = useForm<InsertInvestorInterest>({
    resolver: zodResolver(insertInvestorInterestSchema),
    defaultValues: {
      name: "",
      email: "",
      investmentRange: "",
      message: "",
    },
  });

  // Early Access Mutation
  const earlyAccessMutation = useMutation({
    mutationFn: async (data: InsertEarlyAccessSignup) => {
      return await apiRequest("POST", "/api/early-access", data);
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "You've successfully joined our early access list.",
      });
      earlyAccessForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to join early access. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Investor Mutation
  const investorMutation = useMutation({
    mutationFn: async (data: InsertInvestorInterest) => {
      return await apiRequest("POST", "/api/investor-interest", data);
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Your investor interest has been submitted successfully.",
      });
      investorForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit investor interest. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onEarlyAccessSubmit = (data: InsertEarlyAccessSignup) => {
    earlyAccessMutation.mutate(data);
  };

  const onInvestorSubmit = (data: InsertInvestorInterest) => {
    investorMutation.mutate(data);
  };

  return (
    <section id="early-access" className="section section-dark full-width">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
          {/* Early Adopter Signup */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 lg:order-1"
          >
            <Card className="bg-white shadow-lg border-0 h-full">
              <CardContent className="p-4 md:p-6 lg:p-8 h-full flex flex-col">
                <div className="text-center mb-6 md:mb-8 lg:mb-12">
                  <h3 style={{ 
                    fontFamily: 'var(--font-primary)',
                    fontWeight: 'var(--weight-thin)',
                    fontSize: 'clamp(24px, 4vw, 32px)',
                    lineHeight: '1.3',
                    color: '#ffffff',
                    marginBottom: 'var(--space-lg)'
                  }}>
                    Ready to Transform Your Wellness?
                  </h3>
                  <p style={{ 
                    fontFamily: 'var(--font-primary)',
                    fontWeight: 'var(--weight-thin)',
                    fontSize: 'clamp(16px, 2.5vw, 18px)',
                    lineHeight: '1.8',
                    letterSpacing: '0.01em',
                    color: '#ffffff'
                  }}>
                    Join early access for personalized health plans that automatically adapt to your life
                  </p>
                </div>
                
                <form onSubmit={earlyAccessForm.handleSubmit(onEarlyAccessSubmit)} className="flex flex-col gap-4 md:gap-6 flex-1">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="earlyAccessEmail" className="text-black text-sm md:text-base">Email Address</Label>
                    <Input
                      id="earlyAccessEmail"
                      type="email"
                      placeholder="your.email@example.com"
                      {...earlyAccessForm.register("email")}
                      className="h-10 md:h-12 text-sm md:text-base"
                    />
                    {earlyAccessForm.formState.errors.email && (
                      <p className="text-xs md:text-sm text-red-600">
                        {earlyAccessForm.formState.errors.email.message}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="userType">I'm interested as a...</Label>
                    <Select 
                      value={earlyAccessForm.watch("userType")} 
                      onValueChange={(value) => earlyAccessForm.setValue("userType", value)}
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select your interest" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="individual">Individual User</SelectItem>
                        <SelectItem value="healthcare">Healthcare Professional</SelectItem>
                        <SelectItem value="researcher">Researcher</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {earlyAccessForm.formState.errors.userType && (
                      <p className="text-sm text-red-600">
                        {earlyAccessForm.formState.errors.userType.message}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="newsletter"
                      checked={earlyAccessForm.watch("newsletter") || false}
                      onCheckedChange={(checked) => 
                        earlyAccessForm.setValue("newsletter", Boolean(checked))
                      }
                    />
                    <Label htmlFor="newsletter" className="text-sm leading-5">
                      I agree to receive updates about Ziqsy and health optimization content
                    </Label>
                  </div>
                  
                  <Button
                    type="submit"
                    disabled={earlyAccessMutation.isPending}
                    className="w-full bg-primary text-white hover:bg-[#7e5b48] h-12"
                  >
                    {earlyAccessMutation.isPending ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : earlyAccessMutation.isSuccess ? (
                      <Check className="mr-2 h-4 w-4" />
                    ) : (
                      <Rocket className="mr-2 h-4 w-4" />
                    )}
                    {earlyAccessMutation.isPending ? "Joining..." : 
                     earlyAccessMutation.isSuccess ? "Success!" : "Join Early Access"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
          
          {/* Investor Interest */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="order-2 lg:order-2"
          >
            <Card className="shadow-lg border-0 h-full" style={{ background: 'linear-gradient(135deg, #3a3835 0%, #2c2a27 100%)' }}>
              <CardContent className="p-4 md:p-6 lg:p-8 h-full flex flex-col">
                <div className="text-center mb-6 md:mb-8 lg:mb-12">
                  <h3 className="text-white mb-4 md:mb-6 text-lg md:text-xl font-semibold leading-tight">
                    Investor Interest
                  </h3>
                  <p className="text-white text-sm md:text-base leading-relaxed">
                    Partner with us to revolutionize global health management
                  </p>
                </div>
                
                <form onSubmit={investorForm.handleSubmit(onInvestorSubmit)} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="investorName" className="text-slate-300">
                      Full Name / Organization
                    </Label>
                    <Input
                      id="investorName"
                      placeholder="Your name or organization"
                      {...investorForm.register("name")}
                      className="h-12 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                    />
                    {investorForm.formState.errors.name && (
                      <p className="text-sm text-red-400">
                        {investorForm.formState.errors.name.message}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="investorEmail" className="text-slate-300">
                      Contact Email
                    </Label>
                    <Input
                      id="investorEmail"
                      type="email"
                      placeholder="contact@example.com"
                      {...investorForm.register("email")}
                      className="h-12 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                    />
                    {investorForm.formState.errors.email && (
                      <p className="text-sm text-red-400">
                        {investorForm.formState.errors.email.message}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="investmentRange" className="text-slate-300">
                      Investment Range
                    </Label>
                    <Select 
                      value={investorForm.watch("investmentRange")} 
                      onValueChange={(value) => investorForm.setValue("investmentRange", value)}
                    >
                      <SelectTrigger className="h-12 bg-slate-700 border-slate-600 text-white">
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="50k-250k">$50K - $250K</SelectItem>
                        <SelectItem value="250k-1m">$250K - $1M</SelectItem>
                        <SelectItem value="1m-5m">$1M - $5M</SelectItem>
                        <SelectItem value="5m+">$5M+</SelectItem>
                      </SelectContent>
                    </Select>
                    {investorForm.formState.errors.investmentRange && (
                      <p className="text-sm text-red-400">
                        {investorForm.formState.errors.investmentRange.message}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-slate-300">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      rows={3}
                      placeholder="Tell us about your investment interests..."
                      {...investorForm.register("message")}
                      className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 resize-none"
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    disabled={investorMutation.isPending}
                    className="w-full bg-secondary text-white hover:bg-[#7e5b48] h-12"
                  >
                    {investorMutation.isPending ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : investorMutation.isSuccess ? (
                      <Check className="mr-2 h-4 w-4" />
                    ) : (
                      <Handshake className="mr-2 h-4 w-4" />
                    )}
                    {investorMutation.isPending ? "Sending..." : 
                     investorMutation.isSuccess ? "Sent!" : "Express Interest"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
