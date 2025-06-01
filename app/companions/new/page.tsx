import React from 'react';
import CompanionForm from '@/components/CompanionForm';

const NewCompanion: React.FC = () => {
    return (
        <main className="min-lg:w-1/3 min-md:w-2/3 items-center justify-center">
            <article className="w-full gap-4 flex flex-col max-sm:px-4 mb-14">
                <h1>Companion Builder</h1>
                <CompanionForm />
            </article>
        </main>
    );
};

export default NewCompanion;