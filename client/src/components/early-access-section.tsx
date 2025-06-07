import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Loader2, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { insertEarlyAccessSignupSchema, type InsertEarlyAccessSignup } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

export default function EarlyAccessSection() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const earlyAccessForm = useForm<InsertEarlyAccessSignup>({
    resolver: zodResolver(insertEarlyAccessSignupSchema),
    defaultValues: {
      email: "",
      userType: "individual",
      newsletter: false,
    },
  });

  const earlyAccessMutation = useMutation({
    mutationFn: async (data: InsertEarlyAccessSignup) => {
      const response = await apiRequest("/api/early-access-signups", {
        method: "POST",
        body: JSON.stringify(data),
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/early-access-signups"] });
      toast({
        title: "Success!",
        description: "You've been added to our early access list.",
      });
      earlyAccessForm.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onEarlyAccessSubmit = (data: InsertEarlyAccessSignup) => {
    earlyAccessMutation.mutate(data);
  };

  return (
    <section id="early-access" className="section" style={{ backgroundColor: '#1a1a1a' }}>
      <div className="container">
        <div className="text-center" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 style={{ 
              color: '#ffffff',
              marginBottom: 'var(--space-lg)'
            }}>
              Start your wellness journey
            </h2>
            <p style={{ 
              fontSize: '18px',
              lineHeight: '1.6',
              color: '#a3a3a3',
              marginBottom: 'var(--space-3xl)'
            }}>
              Join early access for personalized health plans that adapt to your lifestyle
            </p>
            
            <form onSubmit={earlyAccessForm.handleSubmit(onEarlyAccessSubmit)} style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 'var(--space-lg)',
              maxWidth: '400px',
              margin: '0 auto'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
                <Input
                  id="earlyAccessEmail"
                  type="email"
                  placeholder="Enter your email"
                  {...earlyAccessForm.register("email")}
                  style={{
                    padding: '16px',
                    fontSize: '16px',
                    borderRadius: 'var(--radius)',
                    border: '1px solid #404040',
                    backgroundColor: '#262626',
                    color: '#ffffff'
                  }}
                />
                {earlyAccessForm.formState.errors.email && (
                  <p style={{ fontSize: '14px', color: '#ef4444' }}>
                    {earlyAccessForm.formState.errors.email.message}
                  </p>
                )}
              </div>
              
              <button
                type="submit"
                disabled={earlyAccessMutation.isPending}
                className="btn btn-secondary"
                style={{ width: '100%' }}
              >
                {earlyAccessMutation.isPending ? (
                  <>
                    <Loader2 style={{ marginRight: '8px', width: '16px', height: '16px' }} className="animate-spin" />
                    Joining...
                  </>
                ) : earlyAccessMutation.isSuccess ? (
                  <>
                    <Check style={{ marginRight: '8px', width: '16px', height: '16px' }} />
                    Success!
                  </>
                ) : (
                  "Get Early Access"
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}