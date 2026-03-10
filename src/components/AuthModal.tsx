import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff, Loader2, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { nigerianStates } from '@/lib/states';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

const signInSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const registerSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(11, 'Enter a valid Nigerian phone number (11 digits)'),
  state: z.string().min(1, 'Please select your state'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine(d => d.password === d.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type SignInData = z.infer<typeof signInSchema>;
type RegisterData = z.infer<typeof registerSchema>;

export default function AuthModal() {
  const { authModalOpen, authModalTab, closeAuthModal, signIn, signUp, openAuthModal } = useAuth();
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [sendingReset, setSendingReset] = useState(false);

  const signInForm = useForm<SignInData>({ resolver: zodResolver(signInSchema) });
  const registerForm = useForm<RegisterData>({ resolver: zodResolver(registerSchema) });

  const onSignIn = async (data: SignInData) => {
    const { error } = await signIn(data.email, data.password);
    if (error) signInForm.setError('root', { message: error });
  };

  const onRegister = async (data: RegisterData) => {
    const { error } = await signUp({ email: data.email, password: data.password, fullName: data.fullName, phone: data.phone, state: data.state });
    if (error) registerForm.setError('root', { message: error });
  };

  const handleForgotPassword = async () => {
    if (!forgotEmail) { toast.error('Enter your email address'); return; }
    setSendingReset(true);
    const { error } = await supabase.auth.resetPasswordForEmail(forgotEmail, { redirectTo: `${window.location.origin}/reset-password` });
    setSendingReset(false);
    if (error) { toast.error(error.message); return; }
    toast.success('Password reset email sent — check your inbox!');
    setShowForgot(false); setForgotEmail('');
  };

  return (
    <Dialog open={authModalOpen} onOpenChange={o => !o && closeAuthModal()}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden border-0 shadow-2xl rounded-3xl">
        <DialogTitle className="sr-only">TradeHub Authentication</DialogTitle>
        <div className="bg-obsidian p-6 text-center">
          <div className="w-14 h-14 bg-gold rounded-2xl flex items-center justify-center mx-auto mb-3">
            <span className="text-obsidian font-bold text-2xl">T</span>
          </div>
          <h2 className="text-cream font-bold text-xl">TradeHub Nigeria</h2>
          <p className="text-warm-gray text-sm mt-1">Africa's Premier Marketplace</p>
        </div>

        {showForgot ? (
          <div className="p-6">
            <h3 className="font-bold text-obsidian text-lg mb-2">Reset Your Password</h3>
            <p className="text-warm-gray text-sm mb-4">Enter your email and we'll send you a reset link.</p>
            <Input type="email" placeholder="your@email.com" value={forgotEmail} onChange={e => setForgotEmail(e.target.value)} className="mb-3" />
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setShowForgot(false)}>← Back</Button>
              <Button className="flex-1 bg-obsidian text-gold hover:bg-obsidian/90" onClick={handleForgotPassword} disabled={sendingReset}>
                {sendingReset ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Send Reset Link'}
              </Button>
            </div>
          </div>
        ) : (
          <Tabs defaultValue={authModalTab} key={authModalTab} className="p-6">
            <TabsList className="w-full mb-5 bg-light-gray rounded-xl h-11">
              <TabsTrigger value="signin" className="flex-1 rounded-lg data-[state=active]:bg-obsidian data-[state=active]:text-gold">
                <LogIn className="w-4 h-4 mr-2" /> Sign In
              </TabsTrigger>
              <TabsTrigger value="register" className="flex-1 rounded-lg data-[state=active]:bg-obsidian data-[state=active]:text-gold">
                <UserPlus className="w-4 h-4 mr-2" /> Register
              </TabsTrigger>
            </TabsList>

            <TabsContent value="signin">
              <form onSubmit={signInForm.handleSubmit(onSignIn)} className="space-y-4">
                <div>
                  <Label htmlFor="si-email">Email Address</Label>
                  <Input id="si-email" type="email" placeholder="you@example.com" {...signInForm.register('email')} className="mt-1 h-11" />
                  {signInForm.formState.errors.email && <p className="text-red-500 text-xs mt-1">{signInForm.formState.errors.email.message}</p>}
                </div>
                <div>
                  <Label htmlFor="si-pwd">Password</Label>
                  <div className="relative mt-1">
                    <Input id="si-pwd" type={showPwd ? 'text' : 'password'} placeholder="••••••••" {...signInForm.register('password')} className="h-11 pr-10" />
                    <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-warm-gray hover:text-obsidian">
                      {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {signInForm.formState.errors.password && <p className="text-red-500 text-xs mt-1">{signInForm.formState.errors.password.message}</p>}
                </div>
                {signInForm.formState.errors.root && (
                  <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-xl">{signInForm.formState.errors.root.message}</div>
                )}
                <button type="button" onClick={() => setShowForgot(true)} className="text-sm text-gold hover:underline font-medium">Forgot Password?</button>
                <Button type="submit" className="w-full bg-obsidian text-gold hover:bg-obsidian/90 h-11 font-semibold" disabled={signInForm.formState.isSubmitting}>
                  {signInForm.formState.isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <LogIn className="w-4 h-4 mr-2" />}
                  Sign In to TradeHub
                </Button>
                <p className="text-center text-sm text-warm-gray">
                  No account?{' '}
                  <button type="button" onClick={() => openAuthModal('register')} className="text-gold hover:underline font-medium">Create one free →</button>
                </p>
              </form>
            </TabsContent>

            <TabsContent value="register">
              <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-3">
                <div>
                  <Label>Full Name</Label>
                  <Input placeholder="Chukwuemeka Adeyemi" {...registerForm.register('fullName')} className="mt-1 h-11" />
                  {registerForm.formState.errors.fullName && <p className="text-red-500 text-xs mt-1">{registerForm.formState.errors.fullName.message}</p>}
                </div>
                <div>
                  <Label>Email Address</Label>
                  <Input type="email" placeholder="you@example.com" {...registerForm.register('email')} className="mt-1 h-11" />
                  {registerForm.formState.errors.email && <p className="text-red-500 text-xs mt-1">{registerForm.formState.errors.email.message}</p>}
                </div>
                <div>
                  <Label>Phone Number</Label>
                  <Input placeholder="08012345678" {...registerForm.register('phone')} className="mt-1 h-11" />
                  {registerForm.formState.errors.phone && <p className="text-red-500 text-xs mt-1">{registerForm.formState.errors.phone.message}</p>}
                </div>
                <div>
                  <Label>State</Label>
                  <select {...registerForm.register('state')} className="mt-1 w-full h-11 px-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50">
                    <option value="">Select your state</option>
                    {nigerianStates.filter(s => s !== 'All Nigeria').map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {registerForm.formState.errors.state && <p className="text-red-500 text-xs mt-1">{registerForm.formState.errors.state.message}</p>}
                </div>
                <div>
                  <Label>Password</Label>
                  <div className="relative mt-1">
                    <Input type={showPwd ? 'text' : 'password'} placeholder="At least 8 characters" {...registerForm.register('password')} className="h-11 pr-10" />
                    <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-warm-gray hover:text-obsidian">
                      {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {registerForm.formState.errors.password && <p className="text-red-500 text-xs mt-1">{registerForm.formState.errors.password.message}</p>}
                </div>
                <div>
                  <Label>Confirm Password</Label>
                  <div className="relative mt-1">
                    <Input type={showConfirm ? 'text' : 'password'} placeholder="Repeat your password" {...registerForm.register('confirmPassword')} className="h-11 pr-10" />
                    <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-warm-gray hover:text-obsidian">
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {registerForm.formState.errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{registerForm.formState.errors.confirmPassword.message}</p>}
                </div>
                {registerForm.formState.errors.root && (
                  <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-xl">{registerForm.formState.errors.root.message}</div>
                )}
                <Button type="submit" className="w-full bg-gold text-obsidian hover:bg-gold/90 h-11 font-bold" disabled={registerForm.formState.isSubmitting}>
                  {registerForm.formState.isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <UserPlus className="w-4 h-4 mr-2" />}
                  Create Free Account
                </Button>
                <p className="text-center text-xs text-warm-gray">
                  By registering you agree to our{' '}
                  <a href="/terms" className="text-gold hover:underline">Terms</a> &amp;{' '}
                  <a href="/privacy" className="text-gold hover:underline">Privacy Policy</a>
                </p>
              </form>
            </TabsContent>
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  );
}
