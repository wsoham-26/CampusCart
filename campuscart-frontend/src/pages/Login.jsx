import React, { useState } from 'react';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex justify-center items-center py-20 px-4 sm:px-6 lg:px-8">
      <div className="glass-panel w-full max-w-md p-8 animate-slide-up">
        <h2 className="text-3xl font-extrabold text-center text-slate-900 mb-8">
          {isLogin ? 'Sign in to your account' : 'Create an account'}
        </h2>
        
        <form className="space-y-6">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input type="text" required className="input-field" placeholder="John Doe" />
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">College Email address</label>
            <input 
              type="email" 
              required 
              className="input-field" 
              placeholder="student@college.edu" 
            />
            <p className="mt-1 text-xs text-slate-500">Must end in .edu</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input 
              type="password" 
              required 
              className="input-field" 
              placeholder="••••••••" 
            />
          </div>

          <button type="submit" className="w-full btn-primary py-3">
            {isLogin ? 'Sign in' : 'Sign up'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="text-sm font-medium text-brand-600 hover:text-brand-500 transition-colors"
          >
            {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
