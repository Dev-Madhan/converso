'use server';

import { auth } from '@clerk/nextjs/server';
import { createSupabaseClient } from '@/lib/supabase';

// Define interfaces for type safety
interface Companion {
    id: string;
    subject: string;
    name: string;
    topic: string;
    duration: number;
    author: string;
    // Add other fields as needed based on your Supabase table schema
}

interface CreateCompanion extends Omit<Companion, 'id' | 'author'> {
    // Define specific fields for creating a companion, excluding id and author
    subject: string;
    name: string;
    topic: string;
    duration: number;
    // Add other fields as needed
}

interface GetAllCompanions {
    limit?: number;
    page?: number;
    subject?: string;
    topic?: string;
}

export const createCompanion = async (formData: CreateCompanion) => {
    const { userId: author } = await auth();

    if (!author) {
        throw new Error('User not authenticated');
    }

    const supabase = createSupabaseClient();

    const { data, error } = await supabase
        .from('companions')
        .insert({ ...formData, author })
        .select()
        .single(); // Use single() since we expect one record

    if (error || !data) {
        throw new Error(error?.message || 'Failed to create a companion');
    }

    return data as Companion;
};

export const getAllCompanions = async ({
                                           limit = 10,
                                           page = 1,
                                           subject,
                                           topic,
                                       }: GetAllCompanions): Promise<Companion[]> => {
    const supabase = createSupabaseClient();

    let query = supabase.from('companions').select('*'); // Explicitly select all columns

    if (subject && topic) {
        query = query
            .ilike('subject', `%${subject}%`)
            .or(`topic.ilike.%${topic}%,name.ilike.%${topic}%`);
    } else if (subject) {
        query = query.ilike('subject', `%${subject}%`);
    } else if (topic) {
        query = query.or(`topic.ilike.%${topic}%,name.ilike.%${topic}%`);
    }

    // Ensure pagination parameters are positive integers
    const safeLimit = Math.max(1, Math.floor(limit));
    const safePage = Math.max(1, Math.floor(page));

    query = query.range((safePage - 1) * safeLimit, safePage * safeLimit - 1);

    const { data: companions, error } = await query;

    if (error) {
        throw new Error(error.message || 'Failed to fetch companions');
    }

    return companions || []; // Return empty array if no data
};

export const getCompanion = async (id: string) =>{
    const supabase = createSupabaseClient();

    const { data, error } = await supabase
        .from('companions')
        .select()
        .eq('id', id);

    if(error) return console.log(error);

    return data[0];
}