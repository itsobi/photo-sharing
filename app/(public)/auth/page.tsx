'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RegisterForm } from './_components/register-form';
import { SignInForm } from './_components/sign-in-form';
import { useState } from 'react';

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState('sign-in');

  return (
    <div className="flex flex-col justify-center items-center">
      <div className="text-center mb-10">
        <h1 className="font-semibold lg:text-xl">Join ReelLife</h1>
        <p className="text-muted-foreground text-sm dark:text-primary">
          Where moments and memories last forever.
        </p>
      </div>

      <div className="w-full max-w-md">
        <Tabs onValueChange={setActiveTab} value={activeTab}>
          <div className="flex justify-center mb-5">
            <TabsList className="flex justify-center">
              <TabsTrigger value="sign-in">Sign In</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="sign-in">
            <SignInForm />
          </TabsContent>
          <TabsContent value="register">
            <RegisterForm />
          </TabsContent>
        </Tabs>
      </div>

      <div className="mt-10 text-center">
        {activeTab === 'sign-in' ? (
          <span className="text-sm text-muted-foreground">
            Don't have an account?{' '}
            <button
              onClick={() => setActiveTab('register')}
              className="cursor-pointer text-primary hover:underline"
            >
              Register
            </button>
          </span>
        ) : (
          <span className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <button
              onClick={() => setActiveTab('sign-in')}
              className="cursor-pointer text-primary hover:underline"
            >
              Sign In
            </button>
          </span>
        )}
      </div>
    </div>
  );
}
