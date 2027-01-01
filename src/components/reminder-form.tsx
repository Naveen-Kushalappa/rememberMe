'use client';

import {addReminder} from "@/app/action";
import {useFormStatus} from "react-dom";

async function handleSubmit(formData: FormData) {

    const local = String(formData.get('remindAt'));
    formData.set('remindAt', new Date(local).toISOString());

    await addReminder(formData);
}

function AddButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className="min-h-12 cursor-pointer rounded-lg bg-band px-5 font-semibold text-white hover:brightness-110 disabled:opacity-60"
        >
            {pending ? 'Adding' : 'Add reminder'}
        </button>
    );
}

export function AddNewReminder() {
    const field =
        'mt-1 block min-h-12 w-full rounded-lg border border-line bg-page px-3 text-base focus-visible:outline-2 focus-visible:outline-string';
    return (
        <form action={handleSubmit} className="grid gap-4 sm:grid-cols-[1fr_auto_auto] sm:items-end">
            <div>
                <label htmlFor="description" className="block text-sm font-medium">
                    What to be reminded?
                </label>
                <input
                    type="text"
                    id="description"
                    name="description"
                    required
                    className={field}
                />
            </div>
            <div>
                <label htmlFor="remindAt" className="block text-sm font-medium">
                    When to be reminded?
                </label>
                <input
                    type="datetime-local"
                    id="remindAt"
                    name="remindAt"
                    required={true}
                    className={field}
                />
            </div>

            <AddButton />
        </form>
    )
}