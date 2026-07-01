import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Shield, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import AuthShell from '../../components/layout/AuthShell';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import AppToaster from '../../components/ui/AppToaster';
import toast from 'react-hot-toast';
import { cn } from '../../utils/cn';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { t, lang } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(email, password);
      toast.success(`${t('common.welcome')}, ${user.name}!`, { icon: '✨' });
      navigate(user.role === 'MANAGER' ? '/manager' : '/admin', { replace: true });
    } catch (err) {
      toast.error(err.message || t('auth.invalid'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      badge="Secure Login"
      title={t('auth.loginTitle')}
      subtitle={t('auth.loginSubtitle')}
    >
      <AppToaster />

      <GlassCard className="p-6 sm:p-8">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="space-y-5"
        >
          <div className="flex items-center gap-2 rounded-xl border border-indigo-500/20 bg-indigo-500/10 px-4 py-2.5 text-xs text-[var(--accent-primary)]">
            <Shield className="h-4 w-4 shrink-0" />
            <span>JWT · bcrypt · PostgreSQL</span>
          </div>

          <Input
            label={t('auth.email')}
            icon={Mail}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@aone.local"
            required
            autoComplete="email"
          />

          <div className="relative">
            <Input
              label={t('auth.password')}
              icon={Lock}
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
            <button
              type="button"
              className="absolute end-4 top-[38px] text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)]"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>

          <div className="flex justify-end">
            <button type="button" className={cn('text-xs text-[var(--accent-primary)] hover:underline', lang === 'ur' && 'font-urdu')}>
              {t('auth.forgot')}
            </button>
          </div>

          <Button type="submit" loading={loading} className="w-full gap-2">
            <Sparkles className="h-4 w-4" />
            {t('auth.submit')}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </motion.form>
      </GlassCard>
    </AuthShell>
  );
}
