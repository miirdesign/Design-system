import { forwardRef, useState, type ComponentPropsWithoutRef } from 'react'
import styles from './Avatar.module.css'

export type AvatarSize = 'sm' | 'md' | 'lg'
export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline'

export interface AvatarProps extends Omit<ComponentPropsWithoutRef<'span'>, 'children'> {
  /** Image URL. If it fails to load, the avatar falls back to initials. */
  src?: string
  /** Alternative text for the image. Use `""` only when the name is shown next to the avatar. */
  alt?: string
  /** Full name. Used to derive the initials and as the accessible name of initials avatars. */
  name?: string
  /** Initials override (up to 3 characters are shown, e.g. "+12"). */
  initials?: string
  /** Size (Figma Size): sm 28, md 40, lg 56. */
  size?: AvatarSize
  /** Optional presence dot. Decorative unless `statusLabel` is given. */
  status?: AvatarStatus
  /** Text announced for the status, for example "Online". */
  statusLabel?: string
}

function getInitials(name = ''): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return ''
  const first = parts[0][0]
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}

const cx = (...c: Array<string | false | undefined>) => c.filter(Boolean).join(' ')

const PlaceholderIcon = () => (
  <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
  </svg>
)

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  ({ src, alt, name, initials, size = 'md', status, statusLabel, className, ...rest }, ref) => {
    const [failedSrc, setFailedSrc] = useState<string | undefined>()
    const showImage = Boolean(src) && failedSrc !== src
    const text = (initials ?? getInitials(name)).slice(0, 3).toUpperCase()
    const label = name ?? alt
    const dot = status ? (
      <span className={cx(styles.status, styles[status])} aria-hidden="true" />
    ) : null
    const rootClass = cx(styles.root, styles[size], showImage && styles.image, className)

    if (showImage) {
      return (
        <span ref={ref} className={rootClass} {...rest}>
          <img className={styles.img} src={src} alt={alt ?? name ?? ''} onError={() => setFailedSrc(src)} />
          {dot}
          {status && statusLabel ? <span className={styles.srOnly}>{`, ${statusLabel}`}</span> : null}
        </span>
      )
    }

    const accessibleName = label
      ? statusLabel && status
        ? `${label}, ${statusLabel}`
        : label
      : undefined

    return (
      <span
        ref={ref}
        className={rootClass}
        {...(accessibleName ? { role: 'img', 'aria-label': accessibleName } : { 'aria-hidden': true })}
        {...rest}
      >
        {text ? <span className={styles.text}>{text}</span> : <PlaceholderIcon />}
        {dot}
      </span>
    )
  },
)
Avatar.displayName = 'Avatar'

export interface AvatarGroupItem extends Omit<AvatarProps, 'size' | 'className'> {
  /** Stable key; defaults to name or index. */
  id?: string
}

export interface AvatarGroupProps extends ComponentPropsWithoutRef<'div'> {
  /** Avatars to show. */
  avatars: AvatarGroupItem[]
  /** Maximum avatars shown before collapsing the rest into "+N". */
  max?: number
  /** Size applied to every avatar. */
  size?: AvatarSize
}

export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ avatars, max = 3, size = 'md', className, role = 'group', ...rest }, ref) => {
    const visible = avatars.slice(0, max)
    const extra = avatars.length - visible.length
    return (
      <div ref={ref} role={role} className={cx(styles.group, className)} {...rest}>
        {visible.map(({ id, ...a }, i) => (
          <Avatar key={id ?? a.name ?? i} size={size} className={styles.grouped} {...a} />
        ))}
        {extra > 0 ? (
          <Avatar
            size={size}
            className={styles.grouped}
            initials={`+${extra}`}
            name={`${extra} more`}
          />
        ) : null}
      </div>
    )
  },
)
AvatarGroup.displayName = 'AvatarGroup'
