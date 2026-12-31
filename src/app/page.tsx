import { headers } from 'next/headers';
import { Suspense } from 'react';
import { SignInButton, SignOutButton } from '@/components/auth-buttons';
import { auth } from '@/lib/auth';

export default function Home() {
    return (
        <main>
            <h1>Remember Me</h1>
            <Suspense fallback={<p>Loading...</p>}>
                <UserPanel />
            </Suspense>
        </main>
    );
}

async function UserPanel() {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) return <SignInButton />;

    return (
        <>
            <p>Signed in!!!</p>
            <SignOutButton />
        </>
    );
}