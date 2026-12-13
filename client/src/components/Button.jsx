export default function Button({ variant = 'primary', size, block, className = '', type = 'button', ...rest }) {
  const cls = ['btn', `btn-${variant}`, size === 'sm' && 'btn-sm', block && 'btn-block', className].filter(Boolean).join(' ');
  return <button type={type} className={cls} {...rest} />;
}
