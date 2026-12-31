'use client';

import {addReminder} from "@/app/action";

async function handleSubmit(formData: FormData) {

    const local = String(formData.get('remindAt'));
    formData.set('remindAt', new Date(local).toISOString());

    await addReminder(formData);
}

export function AddNewReminder() {
    return (
        <form action={handleSubmit} className="max-w-md mx-auto p-6 space-y-4">
            <div>
                <label htmlFor="description" className="block text-sm font-medium">
                    What to be reminded?
                </label>
                <input
                    type="text"
                    id="description"
                    name="description"
                    required
                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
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
                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                />
            </div>

            <button type="submit">Add reminder</button>

        </form>
    )
}