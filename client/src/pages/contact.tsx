import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, MessageSquare, User, AtSign, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { insertContactMessageSchema } from '@shared/schema';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

const contactFormSchema = insertContactMessageSchema.extend({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'mdtohiduli063@gmail.com',
    href: 'mailto:mdtohiduli063@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'lahiri hat,baliadangi.thakurgaon',
    href: '#',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+880 1762 812062',
    href: 'tel:+880',
  },
];

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return apiRequest('POST', '/api/contact', data);
    },
    onSuccess: () => {
      form.reset();
      toast({
        title: 'Message Sent!',
        description: "Your transmission has been received. I'll respond soon!",
      });
    },
    onError: () => {
      toast({
        title: 'Transmission Failed',
        description: 'Please try again later.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="font-tech text-sm text-primary tracking-widest uppercase mb-4 block">
              Get in Touch
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold tracking-wide mb-6">
              Send a
              <span className="text-primary"> Transmission</span>
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready to start your project or have a question? 
              Send me a message and I'll respond at light speed.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="p-8 md:p-10 rounded-2xl glass glow-border relative overflow-hidden">
                {/* Animated border */}
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{
                    background: 'linear-gradient(90deg, transparent, hsl(265 85% 60% / 0.1), transparent)',
                    backgroundSize: '200% 100%',
                  }}
                  animate={{
                    backgroundPosition: ['200% 0%', '-200% 0%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                />

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="relative z-10 space-y-6">
                    {/* Name Field */}
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-body text-sm text-foreground flex items-center gap-2">
                            <User className="w-4 h-4 text-primary" />
                            Your Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter your name"
                              className="bg-muted/30 border-primary/20 focus:border-primary focus:ring-primary/20 font-body pl-4 h-12"
                              data-testid="input-name"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="font-body text-xs" />
                        </FormItem>
                      )}
                    />

                    {/* Email Field */}
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-body text-sm text-foreground flex items-center gap-2">
                            <AtSign className="w-4 h-4 text-primary" />
                            Email Address
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="your@email.com"
                              className="bg-muted/30 border-primary/20 focus:border-primary focus:ring-primary/20 font-body pl-4 h-12"
                              data-testid="input-email"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="font-body text-xs" />
                        </FormItem>
                      )}
                    />

                    {/* Message Field */}
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-body text-sm text-foreground flex items-center gap-2">
                            <MessageSquare className="w-4 h-4 text-primary" />
                            Your Message
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell me about your project..."
                              rows={5}
                              className="bg-muted/30 border-primary/20 focus:border-primary focus:ring-primary/20 font-body resize-none"
                              data-testid="input-message"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="font-body text-xs" />
                        </FormItem>
                      )}
                    />

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      size="lg"
                      disabled={mutation.isPending || mutation.isSuccess}
                      className="w-full font-body tracking-wide py-6 rounded-xl bg-primary hover:bg-primary/90 glow-box-subtle disabled:opacity-50 transition-all"
                      data-testid="button-send"
                    >
                      {mutation.isPending ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Transmitting...
                        </>
                      ) : mutation.isSuccess ? (
                        <>
                          <CheckCircle className="w-5 h-5 mr-2" />
                          Transmission Sent!
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Send Transmission
                        </>
                      )}
                    </Button>
                  </form>
                </Form>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-10 h-10 border-l-2 border-t-2 border-primary/40 rounded-tl-2xl" />
                <div className="absolute bottom-0 right-0 w-10 h-10 border-r-2 border-b-2 border-primary/40 rounded-br-2xl" />
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-8"
            >
              {/* Info Cards */}
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <motion.a
                      key={info.label}
                      href={info.href}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      whileHover={{ x: 10 }}
                      className="flex items-center gap-4 p-5 rounded-xl glass glow-border group cursor-pointer"
                      data-testid={`link-contact-${info.label.toLowerCase()}`}
                    >
                      <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <span className="font-tech text-xs text-muted-foreground tracking-wider uppercase block">
                          {info.label}
                        </span>
                        <span className="font-body text-foreground group-hover:text-primary transition-colors">
                          {info.value}
                        </span>
                      </div>
                    </motion.a>
                  );
                })}
              </div>

              {/* Decorative element */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                className="relative p-8 rounded-2xl glass glow-border overflow-hidden"
              >
                {/* Background decoration */}
                <div className="absolute inset-0">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl" />
                </div>

                <div className="relative z-10 text-center">
                  <motion.div
                    className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center"
                    animate={{ 
                      boxShadow: [
                        '0 0 20px hsl(265 85% 60% / 0.3)',
                        '0 0 40px hsl(265 85% 60% / 0.5)',
                        '0 0 20px hsl(265 85% 60% / 0.3)',
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Mail className="w-8 h-8 text-primary" />
                  </motion.div>
                  
                  <h3 className="font-display text-xl font-semibold tracking-wide mb-2">
                    Let's Connect
                  </h3>
                  <p className="font-body text-muted-foreground text-sm">
                    Whether you have a project in mind or just want to chat, 
                    I'm always open to new connections across the digital universe.
                  </p>
                </div>

                {/* Floating particles */}
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full bg-primary/40"
                    style={{
                      left: `${20 + i * 15}%`,
                      top: `${30 + (i % 3) * 20}%`,
                    }}
                    animate={{
                      y: [0, -10, 0],
                      opacity: [0.4, 0.8, 0.4],
                    }}
                    transition={{
                      duration: 3 + i,
                      repeat: Infinity,
                      delay: i * 0.5,
                    }}
                  />
                ))}
              </motion.div>

              {/* Response time indicator */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-primary/10 border border-primary/20"
              >
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                <span className="font-body text-sm text-foreground">
                  Typically responds within 24 hours
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
