'use client';

import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { SunIcon } from '@heroicons/react/24/outline';
import { TextPageConfig } from '@/types/page';

interface TextPageProps {
    config: TextPageConfig;
    content: string;
    embedded?: boolean;
}

export default function TextPage({ config, content, embedded = false }: TextPageProps) {
    const isLetter = config.layout === 'letter' && !embedded;

    return (
        <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className={embedded ? "" : isLetter ? "mx-auto max-w-2xl py-4 sm:py-8" : "max-w-3xl mx-auto"}
        >
            <h1 className={isLetter ? "mb-10 flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-neutral-500" : `${embedded ? "text-2xl" : "text-4xl"} font-serif font-bold text-primary mb-4`}>
                {isLetter && <SunIcon className="h-4 w-4 text-accent" aria-hidden="true" />}
                {config.title}
            </h1>
            {config.description && (
                <p className={`${embedded ? "text-base" : "text-lg"} text-neutral-600 dark:text-neutral-500 mb-8 max-w-2xl`}>
                    {config.description}
                </p>
            )}
            <div className={isLetter ? "text-neutral-600" : "text-neutral-700 dark:text-neutral-600 leading-relaxed"}>
                <ReactMarkdown
                    components={{
                        h1: ({ children }) => <h1 className="text-3xl font-serif font-bold text-primary mt-8 mb-4">{children}</h1>,
                        h2: ({ children }) => <h2 className="text-2xl font-serif font-bold text-primary mt-8 mb-4 border-b border-neutral-200 dark:border-neutral-800 pb-2">{children}</h2>,
                        h3: ({ children }) => <h3 className="text-xl font-semibold text-primary mt-6 mb-3">{children}</h3>,
                        p: ({ children }) => (
                            <p className={isLetter ? "mb-7 text-[1.0625rem] leading-[1.9] last:mb-0 first:mb-8 first:font-serif first:text-[1.75rem] first:leading-[1.5] first:tracking-[-0.02em] first:text-primary sm:first:text-[2.125rem]" : "mb-4 last:mb-0"}>
                                {children}
                            </p>
                        ),
                        ul: ({ children }) => <ul className="list-disc list-inside mb-4 space-y-1 ml-4">{children}</ul>,
                        ol: ({ children }) => <ol className="list-decimal list-inside mb-4 space-y-1 ml-4">{children}</ol>,
                        li: ({ children }) => <li className="mb-1">{children}</li>,
                        a: ({ ...props }) => (
                            <a
                                {...props}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-accent font-medium transition-all duration-200 rounded hover:bg-accent/10 hover:shadow-sm"
                            />
                        ),
                        blockquote: ({ children }) => (
                            <blockquote className="border-l-4 border-accent/50 pl-4 italic my-4 text-neutral-600 dark:text-neutral-500">
                                {children}
                            </blockquote>
                        ),
                        strong: ({ children }) => <strong className={isLetter ? "font-medium text-primary" : "font-semibold text-primary"}>{children}</strong>,
                        em: ({ children }) => <em className={isLetter ? "font-serif italic text-neutral-600" : "italic text-neutral-600 dark:text-neutral-500"}>{children}</em>,
                    }}
                >
                    {content}
                </ReactMarkdown>
            </div>
        </motion.div>
    );
}
