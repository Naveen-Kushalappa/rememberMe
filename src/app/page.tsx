import { headers } from 'next/headers';
import { Suspense } from 'react';
import { SignInButton, SignOutButton } from '@/components/auth-buttons';
import { auth } from '@/lib/auth';
import {AddNewReminder} from "@/components/reminder-form";
import {ReminderList} from "@/components/reminder-list";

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
            <p>Hello {session.user.name}!!!</p>
            <AddNewReminder />

            <ReminderList userId={session.user.id} />

            <SignOutButton />

        </>
    );
}