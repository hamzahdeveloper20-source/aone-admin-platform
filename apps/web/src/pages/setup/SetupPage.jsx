import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2, Store, UserCircle, Rocket, ArrowRight, ArrowLeft,
  Phone, Coins, MapPin, Mail, Lock, Sparkles, CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { api } from '../../api/client.js';
import AuthShell from '../../components/layout/AuthShell';
import GlassCard from '../../components/ui/GlassCard';
import SetupStepIndicator from '../../components/setup/SetupStepIndicator';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import AppToaster from '../../components/ui/AppToaster';
import toast from 'react-hot-toast';
import { cn } from '../../utils/cn';

const CURRENCIES = ['PKR', 'USD', 'AED', 'SAR', 'GBP'];

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

export default function SetupPage() {
  const { t, lang, isRTL } = useLanguage();
  const { checkSetup } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    businessName: '',
    shopPhone: '',
    currency: 'PKR',
    branchName: 'Main Branch',
    branchCode: 'JM-1',
    branchAddress: '',
    adminName: '',
    adminEmail: '',
    adminPassword: '',
    confirmPassword: '',
  });

  const steps = useMemo(
    () => [
      { key: 'business', short: t('setup.steps.business') },
      { key: 'branch', short: t('setup.steps.branch') },
      { key: 'admin', short: t('setup.steps.admin') },
      { key: 'review', short: t('setup.steps.review') },
    ],
    [t],
  );

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const goNext = () => {
    if (step === 1 && !form.businessName.trim()) {
      toast.error(t('setup.errors.required'));
      return;
    }
    if (step === 2 && (!form.branchName.trim() || !form.branchCode.trim())) {
      toast.error(t('setup.errors.required'));
      return;
    }
    if (step === 3) {
      if (!form.adminEmail.trim() || !form.adminPassword) {
        toast.error(t('setup.errors.required'));
        return;
      }
      if (form.adminPassword !== form.confirmPassword) {
        toast.error(t('setup.errors.passwordMismatch'));
        return;
      }
    }
    setDirection(1);
    setStep((s) => Math.min(s + 1, 4));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleLaunch = async () => {
    setLoading(true);
    try {
      await api.post('/setup/bootstrap', {
        businessName: form.businessName,
        shopPhone: form.shopPhone || undefined,
        currency: form.currency,
        branchName: form.branchName,
        branchCode: form.branchCode,
        branchAddress: form.branchAddress || undefined,
        adminName: form.adminName || undefined,
        adminEmail: form.adminEmail,
        adminPassword: form.adminPassword,
      });
      await checkSetup();
      toast.success(t('setup.success'), { icon: '🚀', duration: 5000 });
      setTimeout(() => navigate('/login', { replace: true }), 1200);
    } catch (err) {
      toast.error(err.message || 'Setup failed');
    } finally {
      setLoading(false);
    }
  };

  const stepMeta = [
    { icon: Building2, title: t('setup.step1.title'), desc: t('setup.step1.desc') },
    { icon: Store, title: t('setup.step2.title'), desc: t('setup.step2.desc') },
    { icon: UserCircle, title: t('setup.step3.title'), desc: t('setup.step3.desc') },
    { icon: Rocket, title: t('setup.step4.title'), desc: t('setup.step4.desc') },
  ][step - 1];

  const StepIcon = stepMeta.icon;

  return (
    <AuthShell
      badge={t('setup.badge')}
      title={t('setup.title')}
      subtitle={t('setup.subtitle')}
    >
      <AppToaster />

      <GlassCard className="p-6 sm:p-8">
        <SetupStepIndicator steps={steps} currentStep={step} />

        <motion.div
          key={`header-${step}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-start gap-4"
        >
          <motion.div
            whileHover={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 0.4 }}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 shadow-lg shadow-indigo-500/30"
          >
            <StepIcon className="h-6 w-6 text-white" />
          </motion.div>
          <div>
            <h2 className={cn('text-lg font-bold', lang === 'ur' && 'font-urdu')}>{stepMeta.title}</h2>
            <p className={cn('text-sm text-[var(--text-secondary)]', lang === 'ur' && 'font-urdu')}>
              {stepMeta.desc}
            </p>
          </div>
        </motion.div>

        <div className="relative min-h-[280px] overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              {step === 1 && (
                <>
                  <Input
                    label={t('setup.step1.businessName')}
                    icon={Building2}
                    value={form.businessName}
                    onChange={update('businessName')}
                    placeholder={t('setup.step1.businessNamePh')}
                    required
                  />
                  <Input
                    label={t('setup.step1.shopPhone')}
                    icon={Phone}
                    value={form.shopPhone}
                    onChange={update('shopPhone')}
                    placeholder={t('setup.step1.shopPhonePh')}
                  />
                  <div>
                    <label className="input-label flex items-center gap-1.5">
                      <Coins className="h-3.5 w-3.5" />
                      {t('setup.step1.currency')}
                    </label>
                    <select
                      value={form.currency}
                      onChange={update('currency')}
                      className="input-field cursor-pointer"
                    >
                      {CURRENCIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <Input
                    label={t('setup.step2.branchName')}
                    icon={Store}
                    value={form.branchName}
                    onChange={update('branchName')}
                    placeholder={t('setup.step2.branchNamePh')}
                    required
                  />
                  <Input
                    label={t('setup.step2.branchCode')}
                    value={form.branchCode}
                    onChange={update('branchCode')}
                    placeholder={t('setup.step2.branchCodePh')}
                    required
                  />
                  <Input
                    label={t('setup.step2.address')}
                    icon={MapPin}
                    value={form.branchAddress}
                    onChange={update('branchAddress')}
                    placeholder={t('setup.step2.addressPh')}
                  />
                </>
              )}

              {step === 3 && (
                <>
                  <Input
                    label={t('setup.step3.adminName')}
                    icon={UserCircle}
                    value={form.adminName}
                    onChange={update('adminName')}
                    placeholder={t('setup.step3.adminNamePh')}
                  />
                  <Input
                    label={t('setup.step3.adminEmail')}
                    icon={Mail}
                    type="email"
                    value={form.adminEmail}
                    onChange={update('adminEmail')}
                    placeholder={t('setup.step3.adminEmailPh')}
                    required
                  />
                  <Input
                    label={t('setup.step3.adminPassword')}
                    icon={Lock}
                    type="password"
                    value={form.adminPassword}
                    onChange={update('adminPassword')}
                    hint={t('setup.step3.passwordHint')}
                    required
                    minLength={8}
                  />
                  <Input
                    label={t('setup.step3.confirmPassword')}
                    icon={Lock}
                    type="password"
                    value={form.confirmPassword}
                    onChange={update('confirmPassword')}
                    required
                    minLength={8}
                  />
                </>
              )}

              {step === 4 && (
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  className="space-y-3"
                >
                  {[
                    [t('setup.step1.businessName'), form.businessName],
                    [t('setup.step1.shopPhone'), form.shopPhone || '—'],
                    [t('setup.step1.currency'), form.currency],
                    [t('setup.step2.branchName'), form.branchName],
                    [t('setup.step2.branchCode'), form.branchCode],
                    [t('setup.step3.adminEmail'), form.adminEmail],
                  ].map(([label, value], i) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="review-row"
                    >
                      <span className="review-label">{label}</span>
                      <span className="review-value">{value}</span>
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <span className={lang === 'ur' ? 'font-urdu' : ''}>{t('setup.nav.skipNote')}</span>
                  </motion.div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-6">
          {step > 1 ? (
            <Button variant="ghost" onClick={goBack} className="gap-2">
              <ArrowLeft className={cn('h-4 w-4', isRTL && 'rotate-180')} />
              {t('setup.nav.back')}
            </Button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <Button onClick={goNext} className="gap-2">
              {t('setup.nav.next')}
              <ArrowRight className={cn('h-4 w-4', isRTL && 'rotate-180')} />
            </Button>
          ) : (
            <Button onClick={handleLaunch} loading={loading} className="gap-2 min-w-[180px]">
              {!loading && <Sparkles className="h-4 w-4" />}
              {loading ? t('setup.step4.launching') : t('setup.step4.launch')}
            </Button>
          )}
        </div>
      </GlassCard>
    </AuthShell>
  );
}
