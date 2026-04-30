'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { User, Mail, Lock, Eye, EyeOff, ImagePlus, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { postUser } from '@/actions/server/auth';
import { signIn } from 'next-auth/react';
import { toast } from 'react-hot-toast';

const RegisterFrom = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm();


const onSubmit = async (data) => {

  
  setLoading(true);

  try {
    const fromData = new FormData();

    fromData.append('name', data.name);
    fromData.append('email', data.email);
    fromData.append('password', data.password);

    console.log(data.image, "data image check");
    
    if (data.image && data.image.length > 0) {
      fromData.append('image', data.image[0]);
      console.log('Image file:', data.image[0]);
    }

    console.log(fromData, 'Fromdate from');
    
    const result = await postUser(fromData);
    console.log('REGISTER RESULT:', result);

    if (!result.success) {
      throw new Error(result.message || 'Failed to register user');
    }

    alert(result.message || 'User registered successfully');

    await signIn('credentials', {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    toast.success('Account created and logged in successfully!');
    router.push('/');
  } catch (error) {
    toast.error(error.message || 'An error occurred during registration');
  } finally {
    setLoading(false);
  }
};

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };
    

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16">
      {/* Container */}
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-gray-100">
        {/* Left Panel — Branding */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
          <Image src="/bg2.webp" alt="Register Banner" fill className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-br from-emerald-900/80 via-green-800/70 to-black/60" />

          {/* Floating decorative dots */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-12 left-10 w-3 h-3 bg-green-400/30 rounded-full animate-pulse" />
            <div className="absolute top-32 right-16 w-2 h-2 bg-emerald-300/40 rounded-full animate-pulse delay-700" />
            <div className="absolute bottom-20 left-20 w-2.5 h-2.5 bg-green-300/30 rounded-full animate-pulse delay-1000" />
          </div>

          <div className="relative z-10 flex flex-col justify-center px-12 py-16">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 text-green-300 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6 w-fit">
              Welcome
            </div>
            <h2 className="text-4xl font-extrabold text-white leading-tight mb-4">
              Join Our{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-emerald-400">
                Community
              </span>
            </h2>
            <p className="text-gray-300 text-base leading-relaxed max-w-sm">
              Create your account and start exploring the best products curated just for you.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                <div className="w-9 h-9 rounded-full bg-green-400 border-2 border-white/30" />
                <div className="w-9 h-9 rounded-full bg-emerald-500 border-2 border-white/30" />
                <div className="w-9 h-9 rounded-full bg-green-600 border-2 border-white/30" />
              </div>
              <p className="text-sm text-gray-300">
                <span className="text-white font-bold">2,000+</span> happy customers
              </p>
            </div>
          </div>
        </div>

        {/* Right Panel — Form */}
        <div className="w-full lg:w-1/2 px-8 py-12 sm:px-12 md:px-16">
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
              Create Account
            </h1>
            <p className="text-gray-500 text-sm">
              Already have an account?{' '}
              <Link
                href="/login"
                className="text-green-600 font-semibold hover:text-green-700 transition-colors"
              >
                Sign In
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Image Upload */}
            <div className="flex justify-center mb-2">
              <label htmlFor="image-upload" className="relative cursor-pointer group">
                <div className="w-24 h-24 rounded-full border-2 border-dashed border-gray-300 group-hover:border-green-400 flex items-center justify-center overflow-hidden transition-all bg-gray-50 group-hover:bg-green-50">
                  {imagePreview ? (
                    <Image
                      src={imagePreview}
                      alt="Preview"
                      width={96}
                      height={96}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <ImagePlus className="w-8 h-8 text-gray-400 group-hover:text-green-500 transition-colors" />
                  )}
                </div>
                {/* Edit badge */}
                <div className="absolute -bottom-1 -right-1 bg-green-500 text-white p-1.5 rounded-full shadow-lg border-2 border-white group-hover:bg-green-600 transition-colors">
                  <ImagePlus className="w-3 h-3" />
                </div>
                <input
                  {...register('image')}
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  // onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>
            <p className="text-center text-xs text-gray-400 -mt-2">Upload profile photo</p>

            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="w-4.5 h-4.5 text-gray-400" />
                </div>
                <input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  {...register('name', {
                    required: 'Name is required',
                    minLength: { value: 2, message: 'Name must be at least 2 characters' },
                  })}
                  className={`w-full pl-11 pr-4 py-3.5 rounded-xl border bg-gray-50/50 focus:bg-white focus:ring-2 outline-none transition-all text-sm text-gray-900 placeholder:text-gray-400 ${
                    errors.name
                      ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
                      : 'border-gray-200 focus:border-green-400 focus:ring-green-100'
                  }`}
                />
              </div>
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="w-4.5 h-4.5 text-gray-400" />
                </div>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  className={`w-full pl-11 pr-4 py-3.5 rounded-xl border bg-gray-50/50 focus:bg-white focus:ring-2 outline-none transition-all text-sm text-gray-900 placeholder:text-gray-400 ${
                    errors.email
                      ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
                      : 'border-gray-200 focus:border-green-400 focus:ring-green-100'
                  }`}
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-4.5 h-4.5 text-gray-400" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 6, message: 'Password must be at least 6 characters' },
                  })}
                  className={`w-full pl-11 pr-12 py-3.5 rounded-xl border bg-gray-50/50 focus:bg-white focus:ring-2 outline-none transition-all text-sm text-gray-900 placeholder:text-gray-400 ${
                    errors.password
                      ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
                      : 'border-gray-200 focus:border-green-400 focus:ring-green-100'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-green-600 transition-colors"
                >
                  {showPassword ? (
                    <Eye className="w-4.5 h-4.5" />
                  ) : (
                    <EyeOff className="w-4.5 h-4.5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.password.message}</p>
              )}
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-sm font-medium text-green-600 hover:text-green-700 transition-colors hover:underline underline-offset-4"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-linear-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-green-500/20 hover:shadow-green-500/30 transition-all transform active:scale-[0.98] group disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
              {!isSubmitting && (
                <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">or</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-sm font-semibold text-gray-700 transition-all hover:border-gray-300">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.76c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.42 3.44 1.18 4.93l3.66-2.84z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-sm font-semibold text-gray-700 transition-all hover:border-gray-300">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterFrom;
