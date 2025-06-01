import React from 'react'
import Image from "next/image";
import Link from "next/link";

const Cta = () => {
    return (
        <section className='cta-section'>
            <div className='cta-badge'>Start learning your way.</div>
            <h2 className='text-3xl font-bold'>Design Your Own Learning Companion</h2>
            <p>Choose a name, subject, voice, and personality for natural, fun voice-based learning.</p>
            <Image src='images/cta.svg' alt='cta' width={362} height={232} />
            <button className='btn-primary'>
                <Image src='/icons/plus.svg' alt='plus' width={12} height={12} />
                <Link href='/companions/new'>
                    <p>Design a New Companion</p>
                </Link>
            </button>
        </section>
    )
}
export default Cta
