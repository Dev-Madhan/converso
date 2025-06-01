import React from 'react';
import { getAllCompanions } from '@/lib/actions/companion.actions';
import CompanionCard from '@/components/CompanionCard';
import { getSubjectColor } from '@/lib/utils';
import SearchInput from '@/components/SearchInput';
import SubjectFilter from '@/components/SubjectFilter';


// Force dynamic rendering for Vercel
export const dynamic = 'force-dynamic';

// Define the props interface for a Next.js page
interface PageProps {
    searchParams: Promise<{ subject?: string; topic?: string }>;
}

const CompanionsLibrary = async ({ searchParams }: PageProps) => {
    // Resolve the searchParams Promise
    const resolvedSearchParams = await searchParams;

    // Directly access subject and topic with fallback to empty string
    const subject = resolvedSearchParams.subject ?? '';
    const topic = resolvedSearchParams.topic ?? '';

    // Fetch companions with subject and topic
    const companions = await getAllCompanions({ subject, topic });

    return (
        <main>
            <section className="flex justify-between gap-4 max-sm:flex-col">
                <h1>Companion Library</h1>
                <div className="flex gap-4">
                    <SearchInput />
                    <SubjectFilter />
                </div>
            </section>

            <section className="companions-grid">
                {companions.map((companion) => (
                    <CompanionCard
                        key={companion.id}
                        {...companion}
                        color={getSubjectColor(companion.subject)}
                    />
                ))}
            </section>
        </main>
    );
};

export default CompanionsLibrary;