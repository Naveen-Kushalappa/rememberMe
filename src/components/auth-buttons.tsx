'use client';

import {useRouter} from 'next/navigation';
import {authClient} from '@/lib/auth-client';

export function SignInButton() {
    return (
        <button className="mt-8 min-h-12 cursor-pointer rounded-full bg-white px-6 font-semibold text-black"
                onClick={() => authClient.signIn.social({provider: 'google', callbackURL: '/'})}>
            Sign in with Google
        </button>
    );
}

export function SignOutButton() {
    const router = useRouter();

    async function handleSignOut() {
        await authClient.signOut();
        router.refresh();
    }

    return <button
        className="min-h-11 cursor-pointer rounded-full px-4 font-medium hover:bg-white/15"
        onClick={handleSignOut}>Sign out</button>;
}