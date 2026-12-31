'use client';

import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';

export function SignInButton() {
    return (
        <button onClick={() => authClient.signIn.social({ provider: 'google', callbackURL: '/' })}>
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

    return <button onClick={handleSignOut}>Sign out</button>;
}