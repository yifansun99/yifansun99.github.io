'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  AcademicCapIcon,
  EnvelopeIcon,
  MapPinIcon,
} from '@heroicons/react/24/outline';
import { Github } from 'lucide-react';
import type { SiteConfig } from '@/lib/config';
import { useMessages } from '@/lib/i18n/useMessages';

interface ProfileProps {
  author: SiteConfig['author'];
  social: SiteConfig['social'];
  features: SiteConfig['features'];
  researchInterests?: string[];
}

function getInitialPhotoIndex(photoCount: number): number {
  const index = Number(document.documentElement.dataset.profilePhoto);
  return Number.isInteger(index) && index >= 0 && index < photoCount ? index : 0;
}

export default function Profile({ author, social, researchInterests }: ProfileProps) {
  const messages = useMessages();
  const photos = author.photos?.length ? author.photos : [
    { src: author.avatar, alt: author.name, object_position: '50% 62%' },
    ...(author.alternate_avatar ? [{
      src: author.alternate_avatar,
      alt: `${author.name} at sunset`,
      object_position: '50% 55%',
    }] : []),
  ];
  const [currentPhoto, setCurrentPhoto] = useState<number | null>(null);
  const photoCount = photos.length;

  useEffect(() => {
    // Adopt the already-visible photo; never randomize again during hydration.
    setCurrentPhoto((current) => current ?? getInitialPhotoIndex(photoCount));
  }, [photoCount]);

  const socialLinks = [
    ...(social.email ? [{
      name: messages.profile.email,
      href: `mailto:${social.email}`,
      icon: EnvelopeIcon,
    }] : []),
    ...(social.google_scholar ? [{
      name: 'Google Scholar',
      href: social.google_scholar,
      icon: AcademicCapIcon,
    }] : []),
    ...(social.github ? [{
      name: 'GitHub',
      href: social.github,
      icon: Github,
    }] : []),
  ];

  return (
    <motion.aside
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      className="lg:sticky lg:top-28"
    >
      <button
        type="button"
        onClick={() => setCurrentPhoto((current) => ((current ?? getInitialPhotoIndex(photoCount)) + 1) % photoCount)}
        disabled={photoCount < 2}
        className="relative mx-auto mb-7 block aspect-[4/5] w-full max-w-[17rem] cursor-pointer overflow-hidden rounded-[1.15rem] border border-neutral-200 bg-neutral-100 shadow-[0_18px_55px_rgba(19,41,75,0.10)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:border-neutral-700"
        aria-label={currentPhoto === null ? 'Show next profile photo' : `Show next profile photo (${currentPhoto + 1} of ${photoCount})`}
        title="Click to change photo"
      >
        {photos.map((photo, index) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            width={680}
            height={850}
            loading="eager"
            draggable={false}
            aria-hidden={index !== (currentPhoto ?? 0)}
            style={{
              objectPosition: photo.object_position || '50% 50%',
              // The head script selects the first visible photo without waiting for React.
              // Without JavaScript, the CSS fallback still displays the original photo.
              opacity: currentPhoto === null
                ? `var(--profile-photo-${index}, ${index === 0 ? 1 : 0})`
                : (index === currentPhoto ? 1 : 0),
            }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 motion-reduce:transition-none"
          />
        ))}
      </button>

      <div className="text-center lg:text-left">
        <h1 className="mb-2 font-serif text-4xl font-semibold tracking-[-0.035em] text-primary">
          {author.name}
        </h1>
        <p className="text-base font-medium leading-snug text-neutral-700 dark:text-neutral-500">
          {author.title}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-neutral-500">
          {author.institution}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-center gap-2 lg:justify-start">
        {socialLinks.map(({ name, href, icon: Icon }) => (
          <a
            key={name}
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            aria-label={name}
            title={name}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition-colors duration-200 hover:border-accent hover:text-accent dark:border-neutral-700 dark:bg-neutral-900"
          >
            <Icon className="h-[1.1rem] w-[1.1rem]" />
          </a>
        ))}
        {social.location_url && (
          <a
            href={social.location_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.location || messages.profile.location}
            title={social.location || messages.profile.location}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition-colors duration-200 hover:border-accent hover:text-accent dark:border-neutral-700 dark:bg-neutral-900"
          >
            <MapPinIcon className="h-[1.1rem] w-[1.1rem]" />
          </a>
        )}
      </div>

      {researchInterests && researchInterests.length > 0 && (
        <div className="mt-8 border-t border-neutral-200 pt-6 dark:border-neutral-700">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
            {messages.profile.researchInterests}
          </h2>
          <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-500">
            {researchInterests.map((interest) => (
              <li key={interest} className="flex items-start gap-2.5">
                <span className="mt-[0.48rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>{interest}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.aside>
  );
}
