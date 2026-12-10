'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Play, Layers, MapPin, ArrowUpRight, X, ExternalLink } from 'lucide-react';
import SectionLabel from '@/components/ui/SectionLabel';
import BrandLogo from '@/components/ui/BrandLogo';

function InstagramGlyph({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function InstagramSiteFeed({ feed }) {
  const [selectedPost, setSelectedPost] = useState(null);
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  const profile = feed?.profile || {
    username: 'clayandbricks_',
    fullName: 'Clay And Bricks Pvt Ltd',
    profileUrl: 'https://www.instagram.com/clayandbricks_/',
  };
  const posts = feed?.posts || [];

  const openPost = (post) => {
    setSelectedPost(post);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closePost = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setSelectedPost(null);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setSelectedPost(null);
    };
    dialog.addEventListener('close', handleClose);

    // Light-dismiss fallback for browsers without <dialog closedby="any">
    let removeOutsideListeners = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onPointerDown = (e) => {
        pressedOutsideRef.current = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutsideRef.current && isOutside(e)) {
          dialog.close();
        }
        pressedOutsideRef.current = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      removeOutsideListeners = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      removeOutsideListeners();
    };
  }, []);

  return (
    <section
      style={{
        background: 'var(--charcoal)',
        paddingTop: 'clamp(112px, 14vh, 155px)',
        paddingBottom: 'clamp(56px, 8vh, 96px)',
        paddingLeft: 'clamp(16px, 4.5vw, 72px)',
        paddingRight: 'clamp(16px, 4.5vw, 72px)',
        borderBottom: '1px solid rgba(242,237,232,0.08)',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: 'clamp(32px, 5vh, 48px)',
          }}
        >
          <div style={{ maxWidth: '720px' }}>
            <SectionLabel number="01" label="Live Site Journal · @clayandbricks_" color="var(--gold)" />
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.4rem, 5.4vw, 4.8rem)',
                fontWeight: 300,
                color: 'var(--off-white)',
                marginTop: '14px',
                lineHeight: 1.06,
                letterSpacing: '-0.025em',
              }}
            >
              Active Sites &amp;{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Work in Progress.</em>
            </h1>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.96rem, 1.25vw, 1.12rem)',
                color: 'rgba(242,237,232,0.78)',
                lineHeight: 1.68,
                marginTop: '16px',
              }}
            >
              Follow our ongoing Bhubaneswar interior executions, CNC joinery installations, and site
              handovers directly from{' '}
              <a
                href={profile.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--gold)', textDecoration: 'underline', textUnderlineOffset: '4px' }}
              >
                @{profile.username}
              </a>
              .
            </p>
          </div>

          {/* Studio Instagram Identity Card */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              flexWrap: 'wrap',
              background: '#1c1b18',
              border: '1px solid rgba(184,151,90,0.28)',
              borderRadius: '4px',
              padding: '14px 18px',
            }}
          >
            {profile.avatarUrl ? (
              <div
                style={{
                  position: 'relative',
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '1.5px solid var(--gold)',
                  flexShrink: 0,
                }}
              >
                <Image
                  src={profile.avatarUrl}
                  alt={`${profile.fullName} Instagram avatar`}
                  fill
                  unoptimized
                  sizes="46px"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            ) : (
              <BrandLogo size={46} />
            )}

            <div style={{ marginRight: '6px' }}>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 600, color: 'var(--off-white)' }}>
                @{profile.username}
              </p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.76rem', color: 'rgba(242,237,232,0.65)' }}>
                {profile.postsCount ? `${profile.postsCount} Posts` : 'Bhubaneswar Studio'}
                {profile.followersCount ? ` · ${profile.followersCount} Followers` : ''}
              </p>
            </div>

            <a
              href={profile.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-expand
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--gold)',
                color: 'var(--charcoal)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.76rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '10px 16px',
                minHeight: '42px',
                borderRadius: '2px',
                textDecoration: 'none',
              }}
            >
              <InstagramGlyph size={14} />
              <span>Follow Live Updates</span>
            </a>
          </div>
        </div>

        {/* Live 6-Card WIP Grid */}
        {posts.length > 0 ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
              gap: 'clamp(16px, 2.4vw, 24px)',
            }}
          >
            {posts.map((post) => (
              <button
                key={post.shortcode}
                type="button"
                onClick={() => openPost(post)}
                data-cursor-expand
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '4/5',
                  background: '#171614',
                  border: '1px solid rgba(242,237,232,0.1)',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  padding: 0,
                  cursor: 'pointer',
                  textAlign: 'left',
                  display: 'block',
                }}
                aria-label={`Open Instagram ${post.typeLabel.toLowerCase()}: ${post.caption}`}
              >
                <Image
                  src={post.thumbUrl}
                  alt={`${post.caption} — ${post.location}`}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
                />

                {/* Scrim */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(20,19,17,0.5) 0%, rgba(20,19,17,0.08) 42%, rgba(20,19,17,0.92) 100%)',
                  }}
                />

                {/* Top Badge */}
                <div
                  style={{
                    position: 'absolute',
                    top: '14px',
                    left: '14px',
                    right: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'rgba(20,19,17,0.85)',
                      border: '1px solid rgba(184,151,90,0.42)',
                      color: 'var(--gold)',
                      padding: '5px 10px',
                      borderRadius: '2px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.68rem',
                      fontWeight: 600,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {post.isVideo ? (
                      <Play size={11} fill="var(--gold)" aria-hidden="true" />
                    ) : (
                      <Layers size={11} aria-hidden="true" />
                    )}
                    <span>{post.typeLabel}</span>
                  </span>
                </div>

                {/* Bottom Caption & Location */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.72rem',
                      fontWeight: 500,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--gold)',
                    }}
                  >
                    <MapPin size={12} aria-hidden="true" />
                    {post.location}
                  </span>

                  <p
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.3rem',
                      fontWeight: 400,
                      color: 'var(--off-white)',
                      lineHeight: 1.25,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {post.caption}
                  </p>

                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'rgba(242,237,232,0.82)',
                      marginTop: '2px',
                    }}
                  >
                    <span>{post.isVideo ? 'Watch Site Reel' : 'View Post'}</span>
                    <ArrowUpRight size={13} color="var(--gold)" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          /* Fallback Official Profile Embed when upstream JSON is unavailable */
          <div
            style={{
              background: '#1c1b18',
              border: '1px solid rgba(184,151,90,0.22)',
              borderRadius: '4px',
              padding: '20px',
            }}
          >
            <iframe
              title="Clay and Bricks Instagram Feed (@clayandbricks_)"
              src="https://www.instagram.com/clayandbricks_/embed/"
              loading="lazy"
              style={{
                width: '100%',
                minHeight: '540px',
                border: 0,
                borderRadius: '4px',
                background: '#ffffff',
              }}
            />
          </div>
        )}

        {/* Bottom Instagram Action Bar */}
        <div
          style={{
            marginTop: '28px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem', color: 'rgba(242,237,232,0.68)' }}>
            Daily site reels, carpentry checks &amp; ongoing Bhubaneswar builds updated on Instagram.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={profile.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-expand
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                border: '1px solid rgba(184,151,90,0.45)',
                color: 'var(--gold)',
                padding: '11px 18px',
                minHeight: '44px',
                borderRadius: '2px',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.78rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              <span>View All {profile.postsCount || ''} Posts on Instagram</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              data-cursor-expand
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(242,237,232,0.06)',
                border: '1px solid rgba(242,237,232,0.2)',
                color: 'var(--off-white)',
                padding: '11px 18px',
                minHeight: '44px',
                borderRadius: '2px',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.78rem',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              <span>Schedule Active Site Tour</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Native Accessible Modal Dialog for Watching Reel / Post Embed */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="ig-modal-title"
        className="ig-modal"
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            padding: '14px 18px',
            borderBottom: '1px solid rgba(242,237,232,0.1)',
            background: '#171614',
          }}
        >
          <div style={{ minWidth: 0 }}>
            <h1
              id="ig-modal-title"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: 'var(--off-white)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {selectedPost ? `@${profile.username} · ${selectedPost.typeLabel}` : 'Site Update'}
            </h1>
            {selectedPost && (
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.74rem', color: 'var(--gold)' }}>
                {selectedPost.location}
              </p>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            {selectedPost && (
              <a
                href={selectedPost.permalink}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                  border: '1px solid rgba(184,151,90,0.35)',
                  padding: '8px 12px',
                  minHeight: '38px',
                  borderRadius: '2px',
                  textDecoration: 'none',
                }}
              >
                <span>Instagram</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              autoFocus
              onClick={closePost}
              aria-label="Close Instagram post preview"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(242,237,232,0.2)',
                color: 'var(--off-white)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', background: '#ffffff' }}>
          {selectedPost && (
            <iframe
              key={selectedPost.shortcode}
              title={selectedPost.caption}
              src={selectedPost.embedUrl}
              style={{ width: '100%', height: 'min(72dvh, 620px)', border: 0, display: 'block' }}
              allowFullScreen
            />
          )}
        </div>
      </dialog>
    </section>
  );
}
