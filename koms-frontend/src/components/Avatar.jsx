const sizeMap = { sm: 32, md: 40, lg: 56 };

function getInitials(name) {
  if (!name) return '?';
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function Avatar({ name, src, size = 'md', className = '' }) {
  const px = sizeMap[size] || sizeMap.md;

  const baseStyle = {
    width: px,
    height: px,
    borderRadius: '50%',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: px * 0.4,
    fontWeight: 600,
    flexShrink: 0,
  };

  if (src) {
    return (
      <img
        src={src}
        alt={name || 'User avatar'}
        className={className}
        style={{ ...baseStyle, objectFit: 'cover' }}
      />
    );
  }

  const hue = name
    ? [...name].reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360
    : 200;

  return (
    <div
      className={className}
      style={{
        ...baseStyle,
        backgroundColor: `hsl(${hue}, 55%, 55%)`,
        color: '#fff',
      }}
      aria-label={name || 'User'}
      role="img"
    >
      {getInitials(name)}
    </div>
  );
}
