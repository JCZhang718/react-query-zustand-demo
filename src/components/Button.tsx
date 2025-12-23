export function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...props} style={{ padding: '6px 10px', cursor: 'pointer' }} />
  );
}
