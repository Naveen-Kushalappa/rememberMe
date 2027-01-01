import {headers} from 'next/headers';
import {Suspense} from 'react';
import {SignInButton, SignOutButton} from '@/components/auth-buttons';
import {auth} from '@/lib/auth';
import {AddNewReminder} from "@/components/reminder-form";
import {ReminderList} from "@/components/reminder-list";

export default function Home() {
    return (
        <main>
            <Suspense fallback={<Band title="Loading..."/>}>
                <UserPanel/>
            </Suspense>
        </main>
    );
}

async function UserPanel() {
    const session = await auth.api.getSession({headers: await headers()});
    if (!session) return <Band title="Sign in"><SignInButton/></Band>;

    return (
        <>
            <Band title={`Hello ${session.user.name}`} action={<SignOutButton/>} />
            <div className="mx-auto max-w-3xl space-y-12 px-5 py-10">
                <AddNewReminder/>
                <ReminderList userId={session.user.id}/>
            </div>
        </>
    );
}

function Band({title, action, children}: {
    title: string;
    action?: React.ReactNode;
    children?: React.ReactNode;
}) {
    return (
        <header className="bg-band text-white">
            <div className="mx-auto max-w-3xl px-5 pt-5 pb-12">
                <div className="flex min-h-11 items-center justify-between">
                    <p className="text-lg font-bold">RememberMe</p>
                    {action}
                </div>
                <h1 className="mt-10 text-4xl font-bold sm:text-5xl">{title}</h1>
                {children}
            </div>
        </header>
    );
}